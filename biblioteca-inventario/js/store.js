/**
 * store.js — Estado global con persistencia en localStorage
 */

const STORAGE_KEY = 'biblioteca_inv_v1';

// ── Datos semilla (demo) ─────────────────────────────────────────────────────

const seedData = {
  currentUserId: null,
  users: [
    {
      id: 'usr-001',
      name: 'Admin Principal',
      email: 'admin@biblioteca.com',
      password: btoa('Admin123'),
      role: 'admin',
      registeredAt: '2025-01-01T08:00:00Z',
      phone: '+57 300 000 0001',
      address: 'Biblioteca Central, Piso 2',
    },
    {
      id: 'usr-002',
      name: 'María García',
      email: 'maria@mail.com',
      password: btoa('Maria123'),
      role: 'member',
      registeredAt: '2025-02-10T10:30:00Z',
      phone: '+57 300 000 0002',
      address: 'Calle 15 #45-23, Bogotá',
    },
    {
      id: 'usr-003',
      name: 'Carlos López',
      email: 'carlos@mail.com',
      password: btoa('Carlos123'),
      role: 'member',
      registeredAt: '2025-03-05T09:00:00Z',
      phone: '+57 300 000 0003',
      address: 'Carrera 7 #90-12, Bogotá',
    },
    {
      id: 'usr-004',
      name: 'Ana Martínez',
      email: 'ana@mail.com',
      password: btoa('Ana12345'),
      role: 'member',
      registeredAt: '2025-04-20T14:00:00Z',
      phone: '+57 300 000 0004',
      address: 'Av. Eldorado #68-70, Bogotá',
    },
  ],
  books: [
    { id: 'bk-001', title: 'El Principito', author: 'Antoine de Saint-Exupéry', isbn: '978-84-261-3279-8', category: 'Literatura', totalCopies: 3, availableCopies: 2, description: 'Un clásico de la literatura universal sobre un pequeño príncipe que viaja por el universo.', coverColor: '#6C63FF', addedAt: '2025-01-05T00:00:00Z', year: 1943 },
    { id: 'bk-002', title: 'Cien Años de Soledad', author: 'Gabriel García Márquez', isbn: '978-0-06-088328-7', category: 'Literatura', totalCopies: 2, availableCopies: 1, description: 'La saga de la familia Buendía a través de siete generaciones en el pueblo ficticio de Macondo.', coverColor: '#FF6B6B', addedAt: '2025-01-05T00:00:00Z', year: 1967 },
    { id: 'bk-003', title: 'Sapiens: De animales a dioses', author: 'Yuval Noah Harari', isbn: '978-0-06-231609-7', category: 'Historia', totalCopies: 4, availableCopies: 4, description: 'Un recorrido por la historia de la humanidad desde los primeros humanos hasta la actualidad.', coverColor: '#00D4AA', addedAt: '2025-01-08T00:00:00Z', year: 2011 },
    { id: 'bk-004', title: '1984', author: 'George Orwell', isbn: '978-0-452-28423-4', category: 'Ciencia Ficción', totalCopies: 3, availableCopies: 3, description: 'Una novela distópica sobre una sociedad totalitaria bajo el control del Gran Hermano.', coverColor: '#FF8C42', addedAt: '2025-01-10T00:00:00Z', year: 1949 },
    { id: 'bk-005', title: 'El Alquimista', author: 'Paulo Coelho', isbn: '978-0-06-231500-7', category: 'Literatura', totalCopies: 2, availableCopies: 0, description: 'Un joven pastor viaja desde España hasta Egipto en busca de un tesoro.', coverColor: '#FFD93D', addedAt: '2025-01-12T00:00:00Z', year: 1988 },
    { id: 'bk-006', title: 'Breve Historia del Tiempo', author: 'Stephen Hawking', isbn: '978-0-553-38016-3', category: 'Ciencia', totalCopies: 2, availableCopies: 2, description: 'Una exploración del universo, desde el Big Bang hasta los agujeros negros.', coverColor: '#4ECDC4', addedAt: '2025-01-15T00:00:00Z', year: 1988 },
    { id: 'bk-007', title: 'El Arte de la Guerra', author: 'Sun Tzu', isbn: '978-84-9877-152-4', category: 'Filosofía', totalCopies: 5, availableCopies: 4, description: 'Un antiguo tratado militar chino considerado la obra definitiva sobre estrategia.', coverColor: '#A29BFE', addedAt: '2025-02-01T00:00:00Z', year: -512 },
    { id: 'bk-008', title: 'Harry Potter y la Piedra Filosofal', author: 'J.K. Rowling', isbn: '978-84-9838-014-5', category: 'Fantasía', totalCopies: 4, availableCopies: 3, description: 'El inicio de las aventuras del joven mago Harry Potter en el Colegio Hogwarts.', coverColor: '#E17055', addedAt: '2025-02-05T00:00:00Z', year: 1997 },
    { id: 'bk-009', title: 'Don Quijote de la Mancha', author: 'Miguel de Cervantes', isbn: '978-84-376-0494-7', category: 'Literatura', totalCopies: 2, availableCopies: 2, description: 'Las aventuras del ingenioso hidalgo don Quijote y su escudero Sancho Panza.', coverColor: '#74B9FF', addedAt: '2025-02-10T00:00:00Z', year: 1605 },
    { id: 'bk-010', title: 'Inteligencia Emocional', author: 'Daniel Goleman', isbn: '978-84-8088-356-0', category: 'Psicología', totalCopies: 3, availableCopies: 2, description: 'Cómo las emociones pueden determinar nuestra capacidad de triunfar en la vida.', coverColor: '#FD79A8', addedAt: '2025-02-15T00:00:00Z', year: 1995 },
    { id: 'bk-011', title: 'El Código Da Vinci', author: 'Dan Brown', isbn: '978-84-08-06884-4', category: 'Thriller', totalCopies: 3, availableCopies: 1, description: 'Un criptólogo y una investigadora descubren una conspiración relacionada con el Santo Grial.', coverColor: '#6C5CE7', addedAt: '2025-03-01T00:00:00Z', year: 2003 },
    { id: 'bk-012', title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', isbn: '978-0-374-53355-7', category: 'Psicología', totalCopies: 2, availableCopies: 2, description: 'Un recorrido por la mente humana y los dos sistemas que guían cómo pensamos.', coverColor: '#00B894', addedAt: '2025-03-10T00:00:00Z', year: 2011 },
    { id: 'bk-013', title: 'La Sombra del Viento', author: 'Carlos Ruiz Zafón', isbn: '978-84-08-07461-6', category: 'Misterio', totalCopies: 2, availableCopies: 2, description: 'Un misterioso libro en el Cementerio de los Libros Olvidados conduce a una aventura.', coverColor: '#D63031', addedAt: '2025-03-20T00:00:00Z', year: 2001 },
    { id: 'bk-014', title: 'Atomic Habits', author: 'James Clear', isbn: '978-0-7352-1129-2', category: 'Desarrollo Personal', totalCopies: 4, availableCopies: 3, description: 'Cómo construir buenos hábitos y eliminar los malos mediante pequeños cambios.', coverColor: '#FDCB6E', addedAt: '2025-04-01T00:00:00Z', year: 2018 },
    { id: 'bk-015', title: 'Dune', author: 'Frank Herbert', isbn: '978-0-441-17271-9', category: 'Ciencia Ficción', totalCopies: 2, availableCopies: 2, description: 'La historia de Paul Atreides en el planeta desértico Arrakis, único productor de la especia.', coverColor: '#B2BAC4', addedAt: '2025-04-10T00:00:00Z', year: 1965 },
  ],
  loans: [
    { id: 'ln-001', bookId: 'bk-001', userId: 'usr-002', borrowedAt: '2026-05-15T09:00:00Z', dueDate: '2026-05-29T09:00:00Z', returnedAt: null, status: 'overdue', notes: '' },
    { id: 'ln-002', bookId: 'bk-002', userId: 'usr-003', borrowedAt: '2026-05-25T10:00:00Z', dueDate: '2026-06-08T10:00:00Z', returnedAt: null, status: 'active', notes: '' },
    { id: 'ln-003', bookId: 'bk-005', userId: 'usr-002', borrowedAt: '2026-05-20T11:00:00Z', dueDate: '2026-06-03T11:00:00Z', returnedAt: null, status: 'overdue', notes: 'Miembro solicitó extensión' },
    { id: 'ln-004', bookId: 'bk-005', userId: 'usr-004', borrowedAt: '2026-05-22T14:00:00Z', dueDate: '2026-06-05T14:00:00Z', returnedAt: null, status: 'active', notes: '' },
    { id: 'ln-005', bookId: 'bk-007', userId: 'usr-003', borrowedAt: '2026-04-01T09:00:00Z', dueDate: '2026-04-15T09:00:00Z', returnedAt: '2026-04-12T11:00:00Z', status: 'returned', notes: '' },
    { id: 'ln-006', bookId: 'bk-008', userId: 'usr-004', borrowedAt: '2026-05-28T16:00:00Z', dueDate: '2026-06-11T16:00:00Z', returnedAt: null, status: 'active', notes: '' },
    { id: 'ln-007', bookId: 'bk-010', userId: 'usr-002', borrowedAt: '2026-05-01T09:00:00Z', dueDate: '2026-05-15T09:00:00Z', returnedAt: '2026-05-14T10:00:00Z', status: 'returned', notes: '' },
    { id: 'ln-008', bookId: 'bk-011', userId: 'usr-002', borrowedAt: '2026-05-10T09:00:00Z', dueDate: '2026-05-24T09:00:00Z', returnedAt: null, status: 'overdue', notes: '' },
    { id: 'ln-009', bookId: 'bk-011', userId: 'usr-003', borrowedAt: '2026-05-30T10:00:00Z', dueDate: '2026-06-13T10:00:00Z', returnedAt: null, status: 'active', notes: '' },
    { id: 'ln-010', bookId: 'bk-014', userId: 'usr-004', borrowedAt: '2026-05-28T11:00:00Z', dueDate: '2026-06-11T11:00:00Z', returnedAt: null, status: 'active', notes: '' },
  ],
};

// ── Store class ──────────────────────────────────────────────────────────────

class Store {
  constructor() {
    this._data = null;
    this._subscribers = [];
    this._load();
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        this._data = JSON.parse(raw);
      } else {
        this._data = JSON.parse(JSON.stringify(seedData));
        this._save();
      }
    } catch (e) {
      console.error('Store: error cargando datos', e);
      this._data = JSON.parse(JSON.stringify(seedData));
    }
  }

  _save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this._data));
    } catch (e) {
      console.error('Store: error guardando datos', e);
    }
  }

  get(key) {
    return this._data[key];
  }

  set(key, value) {
    this._data[key] = value;
    this._save();
    this._notify();
  }

  update(key, updater) {
    this._data[key] = updater(this._data[key]);
    this._save();
    this._notify();
  }

  subscribe(fn) {
    this._subscribers.push(fn);
    return () => {
      this._subscribers = this._subscribers.filter(s => s !== fn);
    };
  }

  _notify() {
    this._subscribers.forEach(fn => fn(this._data));
  }

  /** Reinicia a datos semilla (útil para testing) */
  reset() {
    this._data = JSON.parse(JSON.stringify(seedData));
    this._save();
    this._notify();
  }

  /** Genera un UUID simple */
  static uuid() {
    return 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
}

export const store = new Store();
