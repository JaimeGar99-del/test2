/**
 * loans.js — Gestión de préstamos
 */

import { auth } from '../auth.js';
import { booksApi, loansApi, membersApi } from '../api.js';
import { showToast, showModal } from '../app.js';

function fmtDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });
}

function fmtDateFull(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('es-CO', { weekday: 'short', day: '2-digit', month: 'long', year: 'numeric' });
}

function getStatusBadge(status) {
  const map = {
    active:   '<span class="badge badge-active">● Activo</span>',
    overdue:  '<span class="badge badge-overdue">⚠ Vencido</span>',
    returned: '<span class="badge badge-returned">✓ Devuelto</span>',
  };
  return map[status] || status;
}

function getDaysIndicator(loan) {
  const days = loansApi.getDaysRemaining(loan);
  if (days === null) return '<span style="color:var(--text-muted);font-size:0.75rem">—</span>';
  if (days < 0)  return `<span class="days-indicator days-overdue" style="font-size:0.75rem">⚠ ${Math.abs(days)}d de retraso</span>`;
  if (days === 0) return `<span class="days-indicator days-warning" style="font-size:0.75rem">Vence hoy</span>`;
  if (days <= 3)  return `<span class="days-indicator days-warning" style="font-size:0.75rem">${days}d restantes</span>`;
  return `<span class="days-indicator days-ok" style="font-size:0.75rem">${days}d restantes</span>`;
}

function getInitials(name = '') {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export class LoansPage {
  constructor() {
    this._filter = { status: '', search: '' };
  }

  render() {
    const isAdmin = auth.isAdmin();
    const stats   = loansApi.getStats();

    return `
      <div class="animate-in">
        <div class="page-header">
          <div>
            <h1>📋 ${isAdmin ? 'Gestión de Préstamos' : 'Mis Préstamos'}</h1>
            <p>${isAdmin ? 'Control de todos los préstamos de la biblioteca' : 'Historial de libros prestados'}</p>
          </div>
          ${isAdmin ? `
          <button class="btn btn-primary" id="new-loan-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Nuevo préstamo
          </button>` : ''}
        </div>

        <!-- Stats row -->
        <div class="stat-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));margin-bottom:1.5rem">
          <div class="stat-card filter-stat-btn" data-status="" style="cursor:pointer;--stat-color:#9898B0">
            <div class="stat-icon">📋</div>
            <div class="stat-info">
              <div class="stat-value">${stats.total}</div>
              <div class="stat-label">Total</div>
            </div>
          </div>
          <div class="stat-card filter-stat-btn" data-status="active" style="cursor:pointer;--stat-color:var(--secondary)">
            <div class="stat-icon">📖</div>
            <div class="stat-info">
              <div class="stat-value">${stats.active}</div>
              <div class="stat-label">Activos</div>
            </div>
          </div>
          <div class="stat-card filter-stat-btn" data-status="overdue" style="cursor:pointer;--stat-color:var(--danger)">
            <div class="stat-icon">⚠️</div>
            <div class="stat-info">
              <div class="stat-value">${stats.overdue}</div>
              <div class="stat-label">Vencidos</div>
            </div>
          </div>
          <div class="stat-card filter-stat-btn" data-status="returned" style="cursor:pointer;--stat-color:var(--text-muted)">
            <div class="stat-icon">✅</div>
            <div class="stat-info">
              <div class="stat-value">${stats.returned}</div>
              <div class="stat-label">Devueltos</div>
            </div>
          </div>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
          <div class="search-input-wrap" style="flex:1;min-width:200px">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input class="form-control" type="search" id="loan-search"
              placeholder="Buscar por libro${isAdmin ? ', miembro' : ''}..." />
          </div>
          <select class="form-control" id="status-filter" style="width:auto;min-width:150px">
            <option value="">Todos los estados</option>
            <option value="active">Activos</option>
            <option value="overdue">Vencidos</option>
            <option value="returned">Devueltos</option>
          </select>
          <button class="btn btn-ghost btn-sm" id="clear-loan-filters">Limpiar</button>
        </div>

        <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:1rem" id="loans-count"></div>

        <!-- Loans Table -->
        <div id="loans-container"></div>
      </div>

      <!-- New Loan Modal -->
      <div class="modal-overlay" id="new-loan-overlay">
        <div class="modal modal-lg" id="new-loan-modal">
          <div class="modal-header">
            <h2 class="modal-title">Registrar nuevo préstamo</h2>
          </div>
          <div class="modal-body">
            <div class="modal-form">
              <div class="form-group">
                <label class="form-label">Libro *</label>
                <select class="form-control" id="nl-book">
                  <option value="">Seleccionar libro...</option>
                  ${booksApi.getAll().filter(b=>b.availableCopies>0).map(b =>
                    `<option value="${b.id}">${b.title} — ${b.author} (${b.availableCopies} disponibles)</option>`
                  ).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Miembro *</label>
                <select class="form-control" id="nl-member">
                  <option value="">Seleccionar miembro...</option>
                  ${membersApi.getAll().map(m =>
                    `<option value="${m.id}">${m.name} — ${m.email}</option>`
                  ).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Notas <span style="color:var(--text-muted)">(opcional)</span></label>
                <textarea class="form-control" id="nl-notes" rows="2" placeholder="Observaciones del préstamo..."></textarea>
              </div>
              <div style="padding:0.75rem;background:rgba(124,108,255,0.07);border:1px solid rgba(124,108,255,0.15);border-radius:var(--r-md);font-size:0.8rem;color:var(--text-secondary)">
                📅 El préstamo tendrá una duración de <strong>14 días</strong> a partir de hoy.
              </div>
              <span class="form-error" id="nl-err"></span>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-ghost" id="nl-cancel">Cancelar</button>
            <button class="btn btn-primary" id="nl-save">Registrar préstamo</button>
          </div>
        </div>
      </div>
    `;
  }

  mount() {
    this._renderLoans();
    this._bindFilters();
    this._bindNewLoanModal();
  }

  _getLoans() {
    const isAdmin = auth.isAdmin();
    const user    = auth.currentUser();
    let loans = isAdmin ? loansApi.getAll() : loansApi.getByUser(user.id);

    const { status, search } = this._filter;
    if (status) loans = loans.filter(l => l.status === status);
    if (search) {
      const q = search.toLowerCase();
      loans = loans.filter(l => {
        const book   = booksApi.getById(l.bookId);
        const allUsers = (() => {
          try { return JSON.parse(localStorage.getItem('biblioteca_inv_v1'))?.users || []; } catch(e) { return []; }
        })();
        const lUser  = allUsers.find(u => u.id === l.userId);
        return (
          book?.title.toLowerCase().includes(q) ||
          book?.author.toLowerCase().includes(q) ||
          lUser?.name.toLowerCase().includes(q) ||
          lUser?.email.toLowerCase().includes(q)
        );
      });
    }

    return loans.sort((a, b) => new Date(b.borrowedAt) - new Date(a.borrowedAt));
  }

  _renderLoans() {
    const isAdmin = auth.isAdmin();
    const loans   = this._getLoans();
    const container = document.getElementById('loans-container');
    const countEl   = document.getElementById('loans-count');
    if (!container) return;

    if (countEl) countEl.textContent = `${loans.length} préstamo${loans.length !== 1 ? 's' : ''}`;

    if (loans.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📭</div>
          <h3>No hay préstamos</h3>
          <p>No se encontraron préstamos con los filtros actuales.</p>
        </div>`;
      return;
    }

    const allUsers = (() => {
      try { return JSON.parse(localStorage.getItem('biblioteca_inv_v1'))?.users || []; } catch(e) { return []; }
    })();

    container.innerHTML = `
      <div class="table-container">
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Libro</th>
                ${isAdmin ? '<th>Miembro</th>' : ''}
                <th>Estado</th>
                <th>Prestado</th>
                <th>Vence / Devuelto</th>
                <th>Tiempo</th>
                ${isAdmin ? '<th>Acción</th>' : '<th></th>'}
              </tr>
            </thead>
            <tbody>
              ${loans.map(loan => {
                const book  = booksApi.getById(loan.bookId);
                const lUser = allUsers.find(u => u.id === loan.userId);
                return `
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:0.6rem">
                        <div style="width:10px;height:44px;border-radius:3px;background:${book?.coverColor||'#6C63FF'};flex-shrink:0"></div>
                        <div>
                          <div style="font-weight:600;font-size:0.85rem;max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${book?.title || '<em style="color:var(--text-muted)">Libro eliminado</em>'}</div>
                          <div style="font-size:0.72rem;color:var(--text-muted)">${book?.author || ''}</div>
                        </div>
                      </div>
                    </td>
                    ${isAdmin ? `
                    <td>
                      <div style="display:flex;align-items:center;gap:0.5rem">
                        <div class="user-avatar" style="width:30px;height:30px;font-size:0.68rem;background:linear-gradient(135deg,var(--primary),var(--secondary))">${getInitials(lUser?.name)}</div>
                        <div>
                          <div style="font-size:0.82rem;font-weight:500">${lUser?.name || 'N/A'}</div>
                          <div style="font-size:0.7rem;color:var(--text-muted)">${lUser?.email || ''}</div>
                        </div>
                      </div>
                    </td>` : ''}
                    <td>${getStatusBadge(loan.status)}</td>
                    <td style="font-size:0.8rem;white-space:nowrap">${fmtDate(loan.borrowedAt)}</td>
                    <td style="font-size:0.8rem;white-space:nowrap">
                      ${loan.returnedAt ? `<span style="color:var(--success)">${fmtDate(loan.returnedAt)}</span>` : fmtDate(loan.dueDate)}
                    </td>
                    <td>${getDaysIndicator(loan)}</td>
                    <td>
                      ${!loan.returnedAt ? `
                        <button class="btn btn-secondary btn-sm return-btn" data-id="${loan.id}"
                          ${(!isAdmin && loan.userId !== auth.currentUser()?.id) ? 'disabled' : ''}>
                          ↩ Devolver
                        </button>
                      ` : `<span style="color:var(--text-muted);font-size:0.78rem">—</span>`}
                    </td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    // Return buttons
    document.querySelectorAll('.return-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const loan = loansApi.getAll().find(l => l.id === btn.dataset.id);
        const book = booksApi.getById(loan?.bookId);
        showModal({
          title: 'Confirmar devolución',
          body: `<p>¿Confirmar la devolución de <strong>"${book?.title}"</strong>?</p>
                 <p style="margin-top:0.5rem;font-size:0.8rem;color:var(--text-muted)">La copia quedará disponible de nuevo en el catálogo.</p>`,
          confirmText: 'Confirmar devolución',
          onConfirm: () => {
            const res = loansApi.returnBook(btn.dataset.id);
            if (res.success) {
              showToast('Devolución registrada correctamente.', 'success');
              this._renderLoans();
            } else {
              showToast(res.error, 'error');
            }
          },
        });
      });
    });
  }

  _bindFilters() {
    document.getElementById('loan-search')?.addEventListener('input', e => {
      this._filter.search = e.target.value;
      this._renderLoans();
    });
    document.getElementById('status-filter')?.addEventListener('change', e => {
      this._filter.status = e.target.value;
      this._renderLoans();
    });
    document.getElementById('clear-loan-filters')?.addEventListener('click', () => {
      this._filter = { status: '', search: '' };
      document.getElementById('loan-search').value = '';
      document.getElementById('status-filter').value = '';
      this._renderLoans();
    });
    document.querySelectorAll('.filter-stat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this._filter.status = btn.dataset.status;
        const sel = document.getElementById('status-filter');
        if (sel) sel.value = btn.dataset.status;
        this._renderLoans();
      });
    });
    document.getElementById('new-loan-btn')?.addEventListener('click', () => this._openNewLoanModal());
  }

  _openNewLoanModal() {
    document.getElementById('new-loan-overlay')?.classList.add('active');
    document.body.classList.add('modal-open');
    document.getElementById('nl-err')?.classList.remove('visible');
    document.getElementById('nl-book').value = '';
    document.getElementById('nl-member').value = '';
    document.getElementById('nl-notes').value = '';
  }

  _closeNewLoanModal() {
    document.getElementById('new-loan-overlay')?.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  _bindNewLoanModal() {
    document.getElementById('nl-cancel')?.addEventListener('click', () => this._closeNewLoanModal());
    document.getElementById('new-loan-overlay')?.addEventListener('click', e => {
      if (e.target.id === 'new-loan-overlay') this._closeNewLoanModal();
    });
    document.getElementById('nl-save')?.addEventListener('click', () => {
      const bookId = document.getElementById('nl-book').value;
      const userId = document.getElementById('nl-member').value;
      const notes  = document.getElementById('nl-notes').value;
      const errEl  = document.getElementById('nl-err');

      if (!bookId || !userId) {
        errEl.textContent = 'Selecciona un libro y un miembro.';
        errEl.classList.add('visible');
        return;
      }

      const res = loansApi.create({ bookId, userId, notes });
      if (res.success) {
        showToast('Préstamo registrado exitosamente.', 'success');
        this._closeNewLoanModal();
        this._renderLoans();
      } else {
        errEl.textContent = res.error;
        errEl.classList.add('visible');
      }
    });
  }
}
