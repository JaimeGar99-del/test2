/**
 * members.js — Gestión de miembros (solo admin)
 */

import { auth } from '../auth.js';
import { booksApi, loansApi, membersApi } from '../api.js';
import { showToast, showModal } from '../app.js';

function fmtDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });
}

function getInitials(name = '') {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function avatarColor(id = '') {
  const colors = ['#6C63FF','#00D4AA','#FF6B6B','#FFD93D','#4ECDC4','#FD79A8','#74B9FF'];
  const idx = id.charCodeAt(id.length - 1) % colors.length;
  return colors[idx];
}

export class MembersPage {
  constructor() {
    this._search = '';
    this._selectedMember = null;
  }

  render() {
    return `
      <div class="animate-in">
        <div class="page-header">
          <div>
            <h1>👥 Gestión de Miembros</h1>
            <p>${membersApi.getAll().length} miembros registrados</p>
          </div>
        </div>

        <!-- Filters -->
        <div class="filters-bar" style="margin-bottom:1.25rem">
          <div class="search-input-wrap" style="flex:1;max-width:400px">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input class="form-control" type="search" id="member-search"
              placeholder="Buscar por nombre o correo..." />
          </div>
        </div>

        <!-- Layout: Member list + Detail panel -->
        <div style="display:grid;grid-template-columns:1fr 380px;gap:1.25rem;align-items:start" id="members-grid">

          <!-- Members list -->
          <div id="members-list-container"></div>

          <!-- Detail panel -->
          <div id="member-detail-panel">
            <div class="card" style="text-align:center;padding:3rem 1.5rem">
              <div style="font-size:3rem;margin-bottom:1rem;opacity:0.3">👤</div>
              <p style="color:var(--text-muted)">Selecciona un miembro para ver sus detalles</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  mount() {
    this._renderList();
    this._bindSearch();
    this._adjustLayout();
    window.addEventListener('resize', () => this._adjustLayout());
  }

  destroy() {
    window.removeEventListener('resize', () => {});
  }

  _adjustLayout() {
    const grid = document.getElementById('members-grid');
    if (grid) {
      grid.style.gridTemplateColumns = window.innerWidth < 960 ? '1fr' : '1fr 380px';
    }
  }

  _getFiltered() {
    const members = membersApi.getWithLoanStats();
    if (!this._search) return members;
    const q = this._search.toLowerCase();
    return members.filter(m =>
      m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q)
    );
  }

  _renderList() {
    const members   = this._getFiltered();
    const container = document.getElementById('members-list-container');
    if (!container) return;

    if (members.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3>Sin resultados</h3>
          <p>No se encontraron miembros con esa búsqueda.</p>
        </div>`;
      return;
    }

    container.innerHTML = `
      <div class="table-container">
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Miembro</th>
                <th>Registro</th>
                <th>Activos</th>
                <th>Vencidos</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${members.map(m => `
                <tr class="member-row" data-id="${m.id}" style="cursor:pointer">
                  <td>
                    <div style="display:flex;align-items:center;gap:0.75rem">
                      <div class="user-avatar" style="width:36px;height:36px;background:linear-gradient(135deg,${avatarColor(m.id)},${avatarColor(m.id)}88)">
                        ${getInitials(m.name)}
                      </div>
                      <div>
                        <div style="font-weight:600;font-size:0.875rem">${m.name}</div>
                        <div style="font-size:0.72rem;color:var(--text-muted)">${m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style="font-size:0.8rem">${fmtDate(m.registeredAt)}</td>
                  <td>
                    <span style="font-weight:600;color:${m.activeLoans>0?'var(--secondary)':'var(--text-muted)'}">${m.activeLoans}</span>
                  </td>
                  <td>
                    <span style="font-weight:600;color:${m.overdueLoans>0?'var(--danger)':'var(--text-muted)'}">${m.overdueLoans}</span>
                  </td>
                  <td style="font-size:0.875rem">${m.totalLoans}</td>
                  <td>
                    <div style="display:flex;gap:0.4rem">
                      <button class="btn btn-ghost btn-sm view-member-btn" data-id="${m.id}" title="Ver detalles">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                        </svg>
                      </button>
                      <button class="btn btn-danger btn-sm delete-member-btn" data-id="${m.id}" data-name="${m.name}" title="Eliminar miembro">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    // Bind row click to show details
    document.querySelectorAll('.view-member-btn').forEach(btn => {
      btn.addEventListener('click', () => this._showDetail(btn.dataset.id));
    });
    document.querySelectorAll('.member-row').forEach(row => {
      row.addEventListener('click', e => {
        if (e.target.closest('button')) return;
        this._showDetail(row.dataset.id);
      });
    });

    // Delete
    document.querySelectorAll('.delete-member-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        showModal({
          title: 'Eliminar miembro',
          body: `<p>¿Estás seguro de eliminar a <strong>"${btn.dataset.name}"</strong>?</p>
                 <p style="color:var(--danger);font-size:0.8rem;margin-top:0.5rem">Esta acción eliminará al miembro del sistema. No se puede deshacer.</p>`,
          confirmText: 'Eliminar miembro',
          danger: true,
          onConfirm: () => {
            const res = membersApi.delete(btn.dataset.id);
            if (res.success) {
              showToast('Miembro eliminado.', 'success');
              if (this._selectedMember === btn.dataset.id) {
                this._clearDetail();
                this._selectedMember = null;
              }
              this._renderList();
            } else {
              showToast(res.error, 'error');
            }
          },
        });
      });
    });
  }

  _showDetail(memberId) {
    this._selectedMember = memberId;
    const member  = membersApi.getById(memberId);
    if (!member) return;

    const loans   = loansApi.getByUser(memberId);
    const active  = loans.filter(l => l.status !== 'returned');
    const returned= loans.filter(l => l.status === 'returned');

    const panel = document.getElementById('member-detail-panel');
    if (!panel) return;

    // Highlight selected row
    document.querySelectorAll('.member-row').forEach(r => {
      r.style.background = r.dataset.id === memberId ? 'rgba(124,108,255,0.06)' : '';
    });

    const color = avatarColor(memberId);

    panel.innerHTML = `
      <div class="card animate-in" style="padding:0;overflow:hidden">
        <!-- Header -->
        <div style="padding:1.5rem;background:linear-gradient(135deg,${color}22,transparent);border-bottom:1px solid var(--border);text-align:center">
          <div class="user-avatar" style="width:60px;height:60px;font-size:1.2rem;background:linear-gradient(135deg,${color},${color}99);margin:0 auto 0.75rem">
            ${getInitials(member.name)}
          </div>
          <h3 style="font-size:1rem;margin-bottom:0.2rem">${member.name}</h3>
          <div style="font-size:0.78rem;color:var(--text-muted)">${member.email}</div>
          <span class="badge badge-member" style="margin-top:0.5rem">Miembro</span>
        </div>

        <!-- Info -->
        <div style="padding:1.25rem;border-bottom:1px solid var(--border)">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem">
            <div>
              <div class="text-muted">Teléfono</div>
              <div style="font-size:0.85rem;font-weight:500">${member.phone || '—'}</div>
            </div>
            <div>
              <div class="text-muted">Registro</div>
              <div style="font-size:0.85rem;font-weight:500">${fmtDate(member.registeredAt)}</div>
            </div>
            <div style="grid-column:1/-1">
              <div class="text-muted">Dirección</div>
              <div style="font-size:0.85rem;font-weight:500">${member.address || '—'}</div>
            </div>
          </div>
        </div>

        <!-- Stats -->
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;border-bottom:1px solid var(--border)">
          ${[
            { label: 'Activos', val: active.length, color: 'var(--secondary)' },
            { label: 'Vencidos', val: active.filter(l=>l.status==='overdue').length, color: 'var(--danger)' },
            { label: 'Historial', val: loans.length, color: 'var(--text-secondary)' },
          ].map(s => `
            <div style="padding:1rem;text-align:center;border-right:1px solid var(--border)">
              <div style="font-size:1.4rem;font-weight:800;color:${s.color}">${s.val}</div>
              <div class="text-muted">${s.label}</div>
            </div>
          `).join('')}
        </div>

        <!-- Active Loans -->
        <div style="padding:1.25rem">
          <div class="section-title" style="margin-bottom:0.75rem">
            📖 Libros actualmente prestados (${active.length})
          </div>
          ${active.length === 0
            ? `<p style="color:var(--text-muted);font-size:0.82rem;text-align:center;padding:0.5rem">Sin préstamos activos</p>`
            : active.map(loan => {
                const book = booksApi.getById(loan.bookId);
                const days = loansApi.getDaysRemaining(loan);
                const isOverdue = loan.status === 'overdue';
                return `
                  <div style="display:flex;align-items:center;gap:0.6rem;padding:0.6rem 0;border-bottom:1px solid var(--border)">
                    <div style="width:8px;height:38px;border-radius:2px;background:${book?.coverColor||'#6C63FF'};flex-shrink:0"></div>
                    <div style="flex:1;min-width:0">
                      <div style="font-size:0.82rem;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${book?.title||'Libro eliminado'}</div>
                      <div style="font-size:0.72rem;color:var(--text-muted)">Vence ${fmtDate(loan.dueDate)}</div>
                    </div>
                    ${isOverdue
                      ? `<span class="badge badge-overdue" style="font-size:0.68rem">⚠ ${Math.abs(days)}d</span>`
                      : `<span class="badge badge-active" style="font-size:0.68rem">${days}d</span>`}
                  </div>`;
              }).join('')}

          ${returned.length > 0 ? `
            <div class="section-title" style="margin-top:1rem;margin-bottom:0.6rem">
              ✓ Historial de devoluciones (${returned.length})
            </div>
            ${returned.slice(0,5).map(loan => {
              const book = booksApi.getById(loan.bookId);
              return `
                <div style="display:flex;align-items:center;gap:0.6rem;padding:0.5rem 0;border-bottom:1px solid var(--border)">
                  <div style="width:8px;height:34px;border-radius:2px;background:${book?.coverColor||'#9898B0'}55;flex-shrink:0"></div>
                  <div style="flex:1;min-width:0">
                    <div style="font-size:0.8rem;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${book?.title||'Libro eliminado'}</div>
                    <div style="font-size:0.7rem;color:var(--text-muted)">Devuelto ${fmtDate(loan.returnedAt)}</div>
                  </div>
                  <span class="badge badge-returned" style="font-size:0.68rem">✓</span>
                </div>`;
            }).join('')}
          ` : ''}
        </div>
      </div>
    `;
  }

  _clearDetail() {
    const panel = document.getElementById('member-detail-panel');
    if (panel) {
      panel.innerHTML = `
        <div class="card" style="text-align:center;padding:3rem 1.5rem">
          <div style="font-size:3rem;margin-bottom:1rem;opacity:0.3">👤</div>
          <p style="color:var(--text-muted)">Selecciona un miembro para ver sus detalles</p>
        </div>`;
    }
  }

  _bindSearch() {
    document.getElementById('member-search')?.addEventListener('input', e => {
      this._search = e.target.value;
      this._renderList();
    });
  }
}
