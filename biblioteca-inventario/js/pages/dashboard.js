/**
 * dashboard.js — Panel principal con métricas y resumen
 */

import { auth } from '../auth.js';
import { booksApi, loansApi, membersApi } from '../api.js';
import { router } from '../router.js';

function fmtDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });
}

function getDaysLabel(loan) {
  const days = loansApi.getDaysRemaining(loan);
  if (days === null) return '';
  if (days < 0)  return `<span class="days-indicator days-overdue">⚠ ${Math.abs(days)} días vencido</span>`;
  if (days === 0) return `<span class="days-indicator days-warning">Vence hoy</span>`;
  if (days <= 3)  return `<span class="days-indicator days-warning">${days}d restantes</span>`;
  return `<span class="days-indicator days-ok">${days}d restantes</span>`;
}

function getStatusBadge(status) {
  const map = {
    active:   '<span class="badge badge-active">● Activo</span>',
    overdue:  '<span class="badge badge-overdue">⚠ Vencido</span>',
    returned: '<span class="badge badge-returned">✓ Devuelto</span>',
  };
  return map[status] || status;
}

function getInitials(name = '') {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export class DashboardPage {
  render() {
    const user    = auth.currentUser();
    const isAdmin = auth.isAdmin();
    const books   = booksApi.getAll();
    const loans   = loansApi.getAll();
    const loanStats = loansApi.getStats();
    const members = membersApi.getAll();

    const totalBooks     = books.length;
    const availableBooks = books.filter(b => b.availableCopies > 0).length;
    const myLoans        = isAdmin ? loans : loans.filter(l => l.userId === user.id);
    const myActive       = myLoans.filter(l => l.status === 'active' || l.status === 'overdue');

    // Recent loans (last 8)
    const recentLoans = [...loans]
      .sort((a, b) => new Date(b.borrowedAt) - new Date(a.borrowedAt))
      .slice(0, 8);

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Buenos días' : hour < 18 ? 'Buenas tardes' : 'Buenas noches';

    return `
      <div class="animate-in">
        <!-- Welcome -->
        <div class="page-header">
          <div>
            <h1>${greeting}, ${user?.name?.split(' ')[0] || 'Usuario'} 👋</h1>
            <p>${new Date().toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          ${isAdmin ? `
          <button class="btn btn-primary" id="quick-loan-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Nuevo Préstamo
          </button>` : ''}
        </div>

        <!-- Stats -->
        <div class="stat-grid animate-in animate-in-delay-1">
          <div class="stat-card" style="--stat-color:var(--primary)">
            <div class="stat-icon">📚</div>
            <div class="stat-info">
              <div class="stat-value">${totalBooks}</div>
              <div class="stat-label">Total de libros</div>
            </div>
          </div>
          <div class="stat-card" style="--stat-color:var(--secondary)">
            <div class="stat-icon">✅</div>
            <div class="stat-info">
              <div class="stat-value">${availableBooks}</div>
              <div class="stat-label">Libros disponibles</div>
            </div>
          </div>
          ${isAdmin ? `
          <div class="stat-card" style="--stat-color:var(--warning)">
            <div class="stat-icon">📋</div>
            <div class="stat-info">
              <div class="stat-value">${loanStats.active}</div>
              <div class="stat-label">Préstamos activos</div>
            </div>
          </div>
          <div class="stat-card" style="--stat-color:var(--danger)">
            <div class="stat-icon">⚠️</div>
            <div class="stat-info">
              <div class="stat-value">${loanStats.overdue}</div>
              <div class="stat-label">Préstamos vencidos</div>
            </div>
          </div>
          <div class="stat-card" style="--stat-color:#9898B0">
            <div class="stat-icon">👥</div>
            <div class="stat-info">
              <div class="stat-value">${members.length}</div>
              <div class="stat-label">Miembros registrados</div>
            </div>
          </div>` : `
          <div class="stat-card" style="--stat-color:var(--warning)">
            <div class="stat-icon">📖</div>
            <div class="stat-info">
              <div class="stat-value">${myActive.length}</div>
              <div class="stat-label">Mis préstamos activos</div>
            </div>
          </div>
          <div class="stat-card" style="--stat-color:var(--secondary)">
            <div class="stat-icon">✓</div>
            <div class="stat-info">
              <div class="stat-value">${myLoans.filter(l=>l.status==='returned').length}</div>
              <div class="stat-label">Libros devueltos</div>
            </div>
          </div>`}
        </div>

        <!-- Two column layout -->
        <div style="display:grid;grid-template-columns:1fr 340px;gap:1.25rem;align-items:start" id="dashboard-grid">

          <!-- Recent loans table -->
          <div class="card animate-in animate-in-delay-2">
            <div class="section-title">
              📋 ${isAdmin ? 'Últimos préstamos registrados' : 'Mis préstamos recientes'}
              <a href="#/loans" style="margin-left:auto;font-size:0.78rem;color:var(--primary);font-weight:500">Ver todos →</a>
            </div>
            ${recentLoans.length === 0 ? `
              <div class="empty-state" style="padding:2rem">
                <div class="empty-icon">📭</div>
                <p>No hay préstamos registrados aún.</p>
              </div>
            ` : `
            <div class="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Libro</th>
                    ${isAdmin ? '<th>Miembro</th>' : ''}
                    <th>Estado</th>
                    <th>Vence</th>
                  </tr>
                </thead>
                <tbody>
                  ${recentLoans.map(loan => {
                    const book   = booksApi.getById(loan.bookId);
                    const member = auth.currentUser();
                    const lUser  = (store => {
                      // We import store indirectly through api — use membersApi
                    })(null);
                    const allUsers = (() => {
                      try { return JSON.parse(localStorage.getItem('biblioteca_inv_v1'))?.users || []; } catch(e) { return []; }
                    })();
                    const loanUser = allUsers.find(u => u.id === loan.userId);
                    return `
                    <tr>
                      <td>
                        <div style="display:flex;align-items:center;gap:0.6rem">
                          <div class="book-cover" style="background:${book?.coverColor||'#6C63FF'}22;width:32px;height:42px;font-size:1rem">📖</div>
                          <div>
                            <div style="font-weight:600;font-size:0.82rem;max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${book?.title || 'Libro eliminado'}</div>
                            <div style="font-size:0.72rem;color:var(--text-muted)">${book?.author || ''}</div>
                          </div>
                        </div>
                      </td>
                      ${isAdmin ? `<td>
                        <div style="display:flex;align-items:center;gap:0.5rem">
                          <div class="user-avatar" style="width:28px;height:28px;font-size:0.65rem;background:linear-gradient(135deg,var(--primary),var(--secondary))">${getInitials(loanUser?.name)}</div>
                          <span style="font-size:0.82rem">${loanUser?.name || 'N/A'}</span>
                        </div>
                      </td>` : ''}
                      <td>${getStatusBadge(loan.status)}</td>
                      <td>
                        <div style="font-size:0.8rem">${fmtDate(loan.dueDate)}</div>
                        ${!loan.returnedAt ? getDaysLabel(loan) : ''}
                      </td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>`}
          </div>

          <!-- Right column: Quick actions + categories -->
          <div style="display:flex;flex-direction:column;gap:1.25rem">
            <!-- Quick actions -->
            <div class="card animate-in animate-in-delay-3">
              <div class="section-title">⚡ Accesos rápidos</div>
              <div style="display:flex;flex-direction:column;gap:0.5rem">
                <a href="#/books" class="btn btn-ghost" style="justify-content:flex-start;gap:0.75rem">
                  <span>📚</span> Explorar catálogo
                </a>
                <a href="#/loans" class="btn btn-ghost" style="justify-content:flex-start;gap:0.75rem">
                  <span>📋</span> Ver préstamos
                </a>
                ${isAdmin ? `
                <a href="#/members" class="btn btn-ghost" style="justify-content:flex-start;gap:0.75rem">
                  <span>👥</span> Gestionar miembros
                </a>` : ''}
                <a href="#/profile" class="btn btn-ghost" style="justify-content:flex-start;gap:0.75rem">
                  <span>👤</span> Mi perfil
                </a>
              </div>
            </div>

            <!-- Books by category -->
            <div class="card animate-in animate-in-delay-4">
              <div class="section-title">📊 Libros por categoría</div>
              <div style="display:flex;flex-direction:column;gap:0.6rem">
                ${(() => {
                  const cats = {};
                  books.forEach(b => { cats[b.category] = (cats[b.category] || 0) + 1; });
                  const sorted = Object.entries(cats).sort((a,b) => b[1]-a[1]);
                  const max = sorted[0]?.[1] || 1;
                  return sorted.map(([cat, count]) => `
                    <div>
                      <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:3px">
                        <span style="color:var(--text-secondary)">${cat}</span>
                        <span style="font-weight:600">${count}</span>
                      </div>
                      <div style="height:5px;background:var(--border);border-radius:3px;overflow:hidden">
                        <div style="height:100%;width:${(count/max*100).toFixed(0)}%;background:linear-gradient(90deg,var(--primary),var(--secondary));border-radius:3px;transition:width 0.5s ease"></div>
                      </div>
                    </div>
                  `).join('');
                })()}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  mount() {
    // Responsive grid adjustment
    const grid = document.getElementById('dashboard-grid');
    const adjustGrid = () => {
      if (grid) {
        grid.style.gridTemplateColumns = window.innerWidth < 900 ? '1fr' : '1fr 340px';
      }
    };
    adjustGrid();
    window.addEventListener('resize', adjustGrid);

    // Quick loan button
    document.getElementById('quick-loan-btn')?.addEventListener('click', () => {
      router.navigate('/loans');
    });
  }

  destroy() {
    window.removeEventListener('resize', () => {});
  }
}
