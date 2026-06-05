/**
 * books.js — Catálogo de libros con CRUD (admin) y préstamos
 */

import { auth } from '../auth.js';
import { booksApi, loansApi, membersApi } from '../api.js';
import { showToast, showModal } from '../app.js';
import { router } from '../router.js';

const COVER_COLORS = [
  '#6C63FF','#FF6B6B','#00D4AA','#FF8C42','#FFD93D',
  '#4ECDC4','#A29BFE','#E17055','#74B9FF','#FD79A8',
  '#6C5CE7','#00B894','#D63031','#FDCB6E','#B2BAC4',
];

const CATEGORIES = [
  'Literatura','Historia','Ciencia','Ciencia Ficción','Filosofía',
  'Fantasía','Thriller','Misterio','Psicología','Desarrollo Personal',
  'Economía','Arte','Tecnología','Otra',
];

function availabilityBadge(book) {
  if (book.availableCopies === 0)  return '<span class="badge badge-none">Agotado</span>';
  if (book.availableCopies <= 1)   return '<span class="badge badge-low">Pocas copias</span>';
  return '<span class="badge badge-available">Disponible</span>';
}

export class BooksPage {
  constructor() {
    this._filter = { search: '', category: '', availability: '' };
    this._view = 'grid'; // 'grid' | 'list'
  }

  render() {
    const isAdmin = auth.isAdmin();
    const categories = booksApi.getCategories();

    return `
      <div class="animate-in">
        <div class="page-header">
          <div>
            <h1>📚 Catálogo de Libros</h1>
            <p>${booksApi.getAll().length} libros en inventario</p>
          </div>
          <div style="display:flex;gap:0.6rem">
            <button class="btn btn-ghost btn-sm" id="view-toggle-btn" title="Cambiar vista">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" id="view-icon">
                <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
              </svg>
            </button>
            ${isAdmin ? `
            <button class="btn btn-primary" id="add-book-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Agregar libro
            </button>` : ''}
          </div>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
          <div class="search-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input class="form-control" type="search" id="book-search"
              placeholder="Buscar por título, autor o ISBN..." value="${this._filter.search}" />
          </div>
          <select class="form-control" id="cat-filter" style="width:auto;min-width:160px">
            <option value="">Todas las categorías</option>
            ${categories.map(c => `<option value="${c}" ${this._filter.category===c?'selected':''}>${c}</option>`).join('')}
          </select>
          <select class="form-control" id="avail-filter" style="width:auto;min-width:150px">
            <option value="">Disponibilidad</option>
            <option value="available" ${this._filter.availability==='available'?'selected':''}>Disponible</option>
            <option value="low"       ${this._filter.availability==='low'?'selected':''}>Pocas copias</option>
            <option value="none"      ${this._filter.availability==='none'?'selected':''}>Agotado</option>
          </select>
          <button class="btn btn-ghost btn-sm" id="clear-filters-btn">Limpiar</button>
        </div>

        <!-- Count -->
        <div style="margin-bottom:1rem;font-size:0.82rem;color:var(--text-muted)" id="books-count"></div>

        <!-- Books Container -->
        <div id="books-container"></div>
      </div>

      <!-- Book Form Modal -->
      <div class="modal-overlay" id="book-modal-overlay">
        <div class="modal modal-lg" id="book-modal">
          <div class="modal-header">
            <h2 class="modal-title" id="book-modal-title">Agregar libro</h2>
          </div>
          <div class="modal-body">
            <form class="modal-form" id="book-form" novalidate>
              <div class="form-row">
                <div class="form-group" style="grid-column:1/-1">
                  <label class="form-label">Título *</label>
                  <input class="form-control" id="bf-title" placeholder="Título del libro" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Autor *</label>
                  <input class="form-control" id="bf-author" placeholder="Nombre del autor" required />
                </div>
                <div class="form-group">
                  <label class="form-label">ISBN</label>
                  <input class="form-control" id="bf-isbn" placeholder="978-..." />
                </div>
                <div class="form-group">
                  <label class="form-label">Categoría *</label>
                  <select class="form-control" id="bf-category">
                    <option value="">Seleccionar...</option>
                    ${CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Año de publicación</label>
                  <input class="form-control" id="bf-year" type="number" placeholder="${new Date().getFullYear()}" min="0" max="2100" />
                </div>
                <div class="form-group">
                  <label class="form-label">Número de copias *</label>
                  <input class="form-control" id="bf-copies" type="number" value="1" min="1" max="999" required />
                </div>
                <div class="form-group" style="grid-column:1/-1">
                  <label class="form-label">Descripción</label>
                  <textarea class="form-control" id="bf-desc" rows="2" placeholder="Sinopsis breve del libro..."></textarea>
                </div>
                <div class="form-group" style="grid-column:1/-1">
                  <label class="form-label">Color de portada</label>
                  <div class="color-grid" id="color-grid">
                    ${COVER_COLORS.map(c => `
                      <div class="color-swatch" style="background:${c}" data-color="${c}" title="${c}"></div>
                    `).join('')}
                  </div>
                  <input type="hidden" id="bf-color" value="${COVER_COLORS[0]}" />
                </div>
              </div>
              <span class="form-error" id="book-form-err"></span>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-ghost" id="book-modal-cancel">Cancelar</button>
            <button class="btn btn-primary" id="book-modal-save">Guardar libro</button>
          </div>
        </div>
      </div>

      <!-- Loan Modal (admin: register loan) -->
      <div class="modal-overlay" id="loan-modal-overlay">
        <div class="modal" id="loan-modal">
          <div class="modal-header">
            <h2 class="modal-title" id="loan-modal-title">Registrar préstamo</h2>
          </div>
          <div class="modal-body">
            <div id="loan-book-info" style="margin-bottom:1rem;padding:0.75rem;background:var(--bg-glass);border-radius:var(--r-md)"></div>
            <div class="form-group">
              <label class="form-label">Miembro *</label>
              <select class="form-control" id="loan-member-select">
                <option value="">Seleccionar miembro...</option>
                ${membersApi.getAll().map(m => `<option value="${m.id}">${m.name} — ${m.email}</option>`).join('')}
              </select>
            </div>
            <div class="form-group mt-sm">
              <label class="form-label">Notas <span style="color:var(--text-muted)">(opcional)</span></label>
              <textarea class="form-control" id="loan-notes" rows="2" placeholder="Observaciones del préstamo..."></textarea>
            </div>
            <span class="form-error" id="loan-form-err" style="margin-top:0.5rem"></span>
          </div>
          <div class="modal-footer">
            <button class="btn btn-ghost" id="loan-modal-cancel">Cancelar</button>
            <button class="btn btn-primary" id="loan-modal-save">Registrar préstamo</button>
          </div>
        </div>
      </div>
    `;
  }

  mount() {
    this._renderBooks();
    this._bindFilters();
    this._bindBookModal();
    this._bindLoanModal();
  }

  _getFiltered() {
    let books = booksApi.getAll();
    const { search, category, availability } = this._filter;

    if (search) {
      const q = search.toLowerCase();
      books = books.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.isbn.toLowerCase().includes(q)
      );
    }
    if (category) books = books.filter(b => b.category === category);
    if (availability === 'available') books = books.filter(b => b.availableCopies > 1);
    if (availability === 'low')       books = books.filter(b => b.availableCopies === 1);
    if (availability === 'none')      books = books.filter(b => b.availableCopies === 0);

    return books;
  }

  _renderBooks() {
    const books   = this._getFiltered();
    const isAdmin = auth.isAdmin();
    const user    = auth.currentUser();
    const loans   = loansApi.getAll();
    const container = document.getElementById('books-container');
    const countEl   = document.getElementById('books-count');
    if (!container) return;

    if (countEl) countEl.textContent = `Mostrando ${books.length} libro${books.length !== 1 ? 's' : ''}`;

    if (books.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3>No se encontraron libros</h3>
          <p>Intenta ajustar los filtros de búsqueda.</p>
          ${isAdmin ? `<button class="btn btn-primary mt-md" id="add-book-btn-empty">Agregar primer libro</button>` : ''}
        </div>`;
      document.getElementById('add-book-btn-empty')?.addEventListener('click', () => this._openBookModal());
      return;
    }

    if (this._view === 'grid') {
      container.innerHTML = `<div class="books-grid">${books.map(b => this._bookCard(b, isAdmin, user, loans)).join('')}</div>`;
    } else {
      container.innerHTML = `
        <div class="table-container">
          <div class="table-responsive">
            <table>
              <thead><tr>
                <th>Libro</th><th>Categoría</th><th>Copias</th><th>Disponibles</th><th>Estado</th>
                ${isAdmin ? '<th>Acciones</th>' : '<th></th>'}
              </tr></thead>
              <tbody>
                ${books.map(b => this._bookRow(b, isAdmin, user, loans)).join('')}
              </tbody>
            </table>
          </div>
        </div>`;
    }

    this._bindBookActions(isAdmin, user);
  }

  _bookCard(book, isAdmin, user, loans) {
    const myActiveLoan = loans.find(l => l.bookId === book.id && l.userId === user.id && !l.returnedAt);
    const canBorrow = !isAdmin && book.availableCopies > 0 && !myActiveLoan;

    return `
      <div class="book-card" data-id="${book.id}">
        <div class="book-cover-large" style="background:${book.coverColor}22">
          <span style="font-size:3.5rem;z-index:1">📖</span>
          <div style="position:absolute;top:0.6rem;right:0.6rem;z-index:2">${availabilityBadge(book)}</div>
        </div>
        <div class="book-card-body">
          <div class="book-title">${book.title}</div>
          <div class="book-author">${book.author}</div>
          <div class="book-meta">
            <span class="badge" style="background:${book.coverColor}22;color:${book.coverColor};border:none;font-size:0.68rem">${book.category}</span>
            <span class="book-copies">${book.availableCopies}/${book.totalCopies} copias</span>
          </div>
        </div>
        <div class="book-actions">
          ${isAdmin ? `
            <button class="btn btn-secondary btn-sm flex-1 loan-book-btn" data-id="${book.id}"
              ${book.availableCopies === 0 ? 'disabled' : ''}>
              📤 Prestar
            </button>
            <button class="btn btn-ghost btn-sm edit-book-btn" data-id="${book.id}" title="Editar">✏️</button>
            <button class="btn btn-danger btn-sm delete-book-btn" data-id="${book.id}" title="Eliminar">🗑</button>
          ` : myActiveLoan ? `
            <span style="font-size:0.78rem;color:var(--text-muted);flex:1;text-align:center">Ya tienes este libro</span>
          ` : `
            <button class="btn btn-secondary btn-sm flex-1 member-borrow-btn" data-id="${book.id}"
              ${!canBorrow ? 'disabled' : ''}>
              📤 ${book.availableCopies === 0 ? 'Sin copias' : 'Solicitar'}
            </button>
          `}
        </div>
      </div>`;
  }

  _bookRow(book, isAdmin, user, loans) {
    const myActiveLoan = loans.find(l => l.bookId === book.id && l.userId === user.id && !l.returnedAt);
    return `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:0.7rem">
            <div style="width:10px;height:40px;border-radius:3px;background:${book.coverColor};flex-shrink:0"></div>
            <div>
              <div style="font-weight:600;font-size:0.875rem">${book.title}</div>
              <div style="font-size:0.75rem;color:var(--text-muted)">${book.author} • ${book.year > 0 ? book.year : 'Antiguo'}</div>
            </div>
          </div>
        </td>
        <td><span class="badge" style="background:${book.coverColor}22;color:${book.coverColor}">${book.category}</span></td>
        <td style="font-size:0.875rem">${book.totalCopies}</td>
        <td style="font-size:0.875rem">${book.availableCopies}</td>
        <td>${availabilityBadge(book)}</td>
        <td>
          <div style="display:flex;gap:0.4rem">
            ${isAdmin ? `
              <button class="btn btn-secondary btn-sm loan-book-btn" data-id="${book.id}" ${book.availableCopies===0?'disabled':''}>Prestar</button>
              <button class="btn btn-ghost btn-sm edit-book-btn" data-id="${book.id}">✏️</button>
              <button class="btn btn-danger btn-sm delete-book-btn" data-id="${book.id}">🗑</button>
            ` : `
              <button class="btn btn-secondary btn-sm member-borrow-btn" data-id="${book.id}"
                ${(book.availableCopies===0||myActiveLoan)?'disabled':''}>
                ${myActiveLoan ? 'Ya tienes este libro' : 'Solicitar'}
              </button>
            `}
          </div>
        </td>
      </tr>`;
  }

  _bindBookActions(isAdmin, user) {
    // Edit
    document.querySelectorAll('.edit-book-btn').forEach(btn => {
      btn.addEventListener('click', () => this._openBookModal(btn.dataset.id));
    });
    // Delete
    document.querySelectorAll('.delete-book-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const book = booksApi.getById(btn.dataset.id);
        showModal({
          title: 'Eliminar libro',
          body: `<p>¿Estás seguro de eliminar <strong>"${book?.title}"</strong>? Esta acción no se puede deshacer.</p>`,
          confirmText: 'Eliminar',
          danger: true,
          onConfirm: () => {
            const res = booksApi.delete(btn.dataset.id);
            if (res.success) {
              showToast('Libro eliminado correctamente.', 'success');
              this._renderBooks();
            } else {
              showToast(res.error, 'error');
            }
          },
        });
      });
    });
    // Admin loan
    document.querySelectorAll('.loan-book-btn').forEach(btn => {
      btn.addEventListener('click', () => this._openLoanModal(btn.dataset.id));
    });
    // Member request (self-borrow not available without admin — show info)
    document.querySelectorAll('.member-borrow-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        showModal({
          title: 'Solicitar préstamo',
          body: `<p>Para solicitar el préstamo de este libro, contacta al administrador de la biblioteca o acércate al mostrador.</p>
                 <p style="margin-top:0.5rem;font-size:0.8rem;color:var(--text-muted)">El administrador registrará el préstamo en el sistema.</p>`,
          confirmText: 'Entendido',
          onConfirm: () => {},
        });
      });
    });
  }

  _bindFilters() {
    document.getElementById('book-search')?.addEventListener('input', e => {
      this._filter.search = e.target.value;
      this._renderBooks();
    });
    document.getElementById('cat-filter')?.addEventListener('change', e => {
      this._filter.category = e.target.value;
      this._renderBooks();
    });
    document.getElementById('avail-filter')?.addEventListener('change', e => {
      this._filter.availability = e.target.value;
      this._renderBooks();
    });
    document.getElementById('clear-filters-btn')?.addEventListener('click', () => {
      this._filter = { search: '', category: '', availability: '' };
      document.getElementById('book-search').value = '';
      document.getElementById('cat-filter').value = '';
      document.getElementById('avail-filter').value = '';
      this._renderBooks();
    });
    document.getElementById('view-toggle-btn')?.addEventListener('click', () => {
      this._view = this._view === 'grid' ? 'list' : 'grid';
      this._renderBooks();
    });
    document.getElementById('add-book-btn')?.addEventListener('click', () => this._openBookModal());
  }

  // ── Book Modal ─────────────────────────────────────────────────────────────

  _openBookModal(bookId = null) {
    const overlay  = document.getElementById('book-modal-overlay');
    const titleEl  = document.getElementById('book-modal-title');
    const formErr  = document.getElementById('book-form-err');
    formErr.classList.remove('visible');

    const book = bookId ? booksApi.getById(bookId) : null;
    titleEl.textContent = book ? 'Editar libro' : 'Agregar libro';

    document.getElementById('bf-title').value   = book?.title || '';
    document.getElementById('bf-author').value  = book?.author || '';
    document.getElementById('bf-isbn').value    = book?.isbn || '';
    document.getElementById('bf-category').value= book?.category || '';
    document.getElementById('bf-year').value    = book?.year || '';
    document.getElementById('bf-copies').value  = book?.totalCopies || 1;
    document.getElementById('bf-desc').value    = book?.description || '';
    document.getElementById('bf-color').value   = book?.coverColor || COVER_COLORS[0];

    // Update color swatches
    document.querySelectorAll('.color-swatch').forEach(s => {
      s.classList.toggle('selected', s.dataset.color === (book?.coverColor || COVER_COLORS[0]));
    });

    overlay.classList.add('active');
    document.body.classList.add('modal-open');
    document.getElementById('bf-title').focus();

    // Save action
    const saveBtn = document.getElementById('book-modal-save');
    const newSave = saveBtn.cloneNode(true);
    saveBtn.replaceWith(newSave);
    newSave.addEventListener('click', () => this._saveBook(bookId));

    this._editingBookId = bookId;
  }

  _closeBookModal() {
    document.getElementById('book-modal-overlay')?.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  _bindBookModal() {
    document.getElementById('book-modal-cancel')?.addEventListener('click', () => this._closeBookModal());
    document.getElementById('book-modal-overlay')?.addEventListener('click', e => {
      if (e.target.id === 'book-modal-overlay') this._closeBookModal();
    });
    document.getElementById('color-grid')?.addEventListener('click', e => {
      const swatch = e.target.closest('.color-swatch');
      if (!swatch) return;
      document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
      swatch.classList.add('selected');
      document.getElementById('bf-color').value = swatch.dataset.color;
    });
  }

  _saveBook(bookId) {
    const formErr = document.getElementById('book-form-err');
    const data = {
      title:       document.getElementById('bf-title').value,
      author:      document.getElementById('bf-author').value,
      isbn:        document.getElementById('bf-isbn').value,
      category:    document.getElementById('bf-category').value,
      year:        document.getElementById('bf-year').value,
      totalCopies: document.getElementById('bf-copies').value,
      description: document.getElementById('bf-desc').value,
      coverColor:  document.getElementById('bf-color').value,
    };

    const res = bookId ? booksApi.update(bookId, data) : booksApi.create(data);

    if (res.success) {
      showToast(bookId ? 'Libro actualizado.' : 'Libro agregado al catálogo.', 'success');
      this._closeBookModal();
      this._renderBooks();
    } else {
      formErr.textContent = res.error;
      formErr.classList.add('visible');
    }
  }

  // ── Loan Modal ─────────────────────────────────────────────────────────────

  _openLoanModal(bookId) {
    const overlay = document.getElementById('loan-modal-overlay');
    const book    = booksApi.getById(bookId);
    const infoEl  = document.getElementById('loan-book-info');
    const errEl   = document.getElementById('loan-form-err');
    errEl.classList.remove('visible');
    document.getElementById('loan-notes').value = '';
    document.getElementById('loan-member-select').value = '';

    infoEl.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.75rem">
        <div style="width:12px;height:48px;border-radius:3px;background:${book?.coverColor};flex-shrink:0"></div>
        <div>
          <div style="font-weight:600">${book?.title}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">${book?.author} • ${book?.availableCopies} copia${book?.availableCopies!==1?'s':''} disponible${book?.availableCopies!==1?'s':''}</div>
        </div>
      </div>`;

    overlay.classList.add('active');
    document.body.classList.add('modal-open');

    const saveBtn  = document.getElementById('loan-modal-save');
    const newSave  = saveBtn.cloneNode(true);
    saveBtn.replaceWith(newSave);
    newSave.addEventListener('click', () => this._saveLoan(bookId));
  }

  _closeLoanModal() {
    document.getElementById('loan-modal-overlay')?.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  _bindLoanModal() {
    document.getElementById('loan-modal-cancel')?.addEventListener('click', () => this._closeLoanModal());
    document.getElementById('loan-modal-overlay')?.addEventListener('click', e => {
      if (e.target.id === 'loan-modal-overlay') this._closeLoanModal();
    });
  }

  _saveLoan(bookId) {
    const userId = document.getElementById('loan-member-select').value;
    const notes  = document.getElementById('loan-notes').value;
    const errEl  = document.getElementById('loan-form-err');

    if (!userId) {
      errEl.textContent = 'Selecciona un miembro.';
      errEl.classList.add('visible');
      return;
    }

    const res = loansApi.create({ bookId, userId, notes });
    if (res.success) {
      showToast('Préstamo registrado exitosamente.', 'success');
      this._closeLoanModal();
      this._renderBooks();
    } else {
      errEl.textContent = res.error;
      errEl.classList.add('visible');
    }
  }
}
