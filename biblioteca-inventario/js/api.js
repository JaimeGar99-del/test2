/**
 * api.js — Capa de datos simulada (CRUD sobre localStorage via store)
 */

import { store } from './store.js';

// ── Helpers ──────────────────────────────────────────────────────────────────

function uid() {
  return 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function computeLoanStatus(loan) {
  if (loan.returnedAt) return 'returned';
  const now = new Date();
  const due = new Date(loan.dueDate);
  return now > due ? 'overdue' : 'active';
}

// ── Books API ────────────────────────────────────────────────────────────────

export const booksApi = {
  getAll() {
    return store.get('books') || [];
  },

  getById(id) {
    return (store.get('books') || []).find(b => b.id === id) || null;
  },

  create({ title, author, isbn, category, totalCopies, description, coverColor, year }) {
    if (!title?.trim()) return { success: false, error: 'El título es requerido.' };
    if (!author?.trim()) return { success: false, error: 'El autor es requerido.' };
    if (!category?.trim()) return { success: false, error: 'La categoría es requerida.' };
    const copies = parseInt(totalCopies) || 1;

    const book = {
      id: uid(),
      title: title.trim(),
      author: author.trim(),
      isbn: isbn?.trim() || '',
      category: category.trim(),
      totalCopies: copies,
      availableCopies: copies,
      description: description?.trim() || '',
      coverColor: coverColor || '#6C63FF',
      addedAt: new Date().toISOString(),
      year: parseInt(year) || new Date().getFullYear(),
    };

    store.update('books', list => [...list, book]);
    return { success: true, book };
  },

  update(id, fields) {
    let found = false;
    store.update('books', list =>
      list.map(b => {
        if (b.id !== id) return b;
        found = true;
        const newTotal = fields.totalCopies !== undefined ? parseInt(fields.totalCopies) : b.totalCopies;
        const diff = newTotal - b.totalCopies;
        return {
          ...b,
          ...fields,
          totalCopies: newTotal,
          availableCopies: Math.max(0, b.availableCopies + diff),
        };
      })
    );
    if (!found) return { success: false, error: 'Libro no encontrado.' };
    return { success: true };
  },

  delete(id) {
    const activeLoans = (store.get('loans') || []).filter(
      l => l.bookId === id && !l.returnedAt
    );
    if (activeLoans.length > 0) {
      return { success: false, error: 'No se puede eliminar: hay préstamos activos de este libro.' };
    }
    store.update('books', list => list.filter(b => b.id !== id));
    // Remove associated loans history too
    store.update('loans', list => list.filter(l => l.bookId !== id));
    return { success: true };
  },

  getCategories() {
    const books = store.get('books') || [];
    return [...new Set(books.map(b => b.category))].sort();
  },
};

// ── Loans API ────────────────────────────────────────────────────────────────

export const loansApi = {
  getAll() {
    const loans = store.get('loans') || [];
    // Recalculate statuses
    return loans.map(l => ({ ...l, status: computeLoanStatus(l) }));
  },

  getByUser(userId) {
    return this.getAll().filter(l => l.userId === userId);
  },

  getActive() {
    return this.getAll().filter(l => l.status === 'active' || l.status === 'overdue');
  },

  getOverdue() {
    return this.getAll().filter(l => l.status === 'overdue');
  },

  /**
   * Crea un nuevo préstamo (admin)
   */
  create({ bookId, userId, notes = '' }) {
    const book = booksApi.getById(bookId);
    if (!book) return { success: false, error: 'Libro no encontrado.' };
    if (book.availableCopies <= 0) return { success: false, error: 'No hay copias disponibles de este libro.' };

    const users = store.get('users') || [];
    if (!users.find(u => u.id === userId)) return { success: false, error: 'Miembro no encontrado.' };

    // Check if this member already has an active loan for this book
    const existingLoan = this.getAll().find(
      l => l.bookId === bookId && l.userId === userId && !l.returnedAt
    );
    if (existingLoan) return { success: false, error: 'Este miembro ya tiene un préstamo activo de este libro.' };

    const now = new Date();
    const due = new Date(now);
    due.setDate(due.getDate() + 14); // 2 weeks loan period

    const loan = {
      id: uid(),
      bookId,
      userId,
      borrowedAt: now.toISOString(),
      dueDate: due.toISOString(),
      returnedAt: null,
      status: 'active',
      notes: notes.trim(),
    };

    store.update('loans', list => [...list, loan]);
    // Decrease available copies
    booksApi.update(bookId, { availableCopies: book.availableCopies - 1 });

    return { success: true, loan };
  },

  /**
   * Registra devolución de libro
   */
  returnBook(loanId) {
    let loanBook = null;
    let found = false;

    store.update('loans', list =>
      list.map(l => {
        if (l.id !== loanId) return l;
        if (l.returnedAt) return l; // Already returned
        found = true;
        loanBook = l.bookId;
        return { ...l, returnedAt: new Date().toISOString(), status: 'returned' };
      })
    );

    if (!found) return { success: false, error: 'Préstamo no encontrado.' };

    // Restore available copy
    if (loanBook) {
      const book = booksApi.getById(loanBook);
      if (book) {
        booksApi.update(loanBook, {
          availableCopies: Math.min(book.totalCopies, book.availableCopies + 1),
        });
      }
    }

    return { success: true };
  },

  /**
   * Estadísticas rápidas
   */
  getStats() {
    const all = this.getAll();
    return {
      total: all.length,
      active: all.filter(l => l.status === 'active').length,
      overdue: all.filter(l => l.status === 'overdue').length,
      returned: all.filter(l => l.status === 'returned').length,
    };
  },

  /**
   * Días restantes (positivo) o días de retraso (negativo)
   */
  getDaysRemaining(loan) {
    if (loan.returnedAt) return null;
    const now = new Date();
    const due = new Date(loan.dueDate);
    return Math.ceil((due - now) / (1000 * 60 * 60 * 24));
  },
};

// ── Members API ──────────────────────────────────────────────────────────────

export const membersApi = {
  getAll() {
    return (store.get('users') || []).filter(u => u.role === 'member');
  },

  getById(id) {
    return (store.get('users') || []).find(u => u.id === id) || null;
  },

  getWithLoanStats() {
    const members = this.getAll();
    const loans = loansApi.getAll();

    return members.map(m => {
      const memberLoans = loans.filter(l => l.userId === m.id);
      const activeLoans = memberLoans.filter(l => l.status === 'active' || l.status === 'overdue');
      const overdueLoans = memberLoans.filter(l => l.status === 'overdue');
      return {
        ...m,
        totalLoans: memberLoans.length,
        activeLoans: activeLoans.length,
        overdueLoans: overdueLoans.length,
      };
    });
  },

  delete(id) {
    const activeLoans = loansApi.getAll().filter(
      l => l.userId === id && !l.returnedAt
    );
    if (activeLoans.length > 0) {
      return { success: false, error: 'Este miembro tiene préstamos activos pendientes.' };
    }
    store.update('users', list => list.filter(u => u.id !== id));
    return { success: true };
  },
};
