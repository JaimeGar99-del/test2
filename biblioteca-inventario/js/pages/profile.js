/**
 * profile.js — Perfil del usuario actual
 */

import { auth } from '../auth.js';
import { booksApi, loansApi } from '../api.js';
import { showToast } from '../app.js';
import { router } from '../router.js';

function fmtDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' });
}

function getInitials(name = '') {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export class ProfilePage {
  render() {
    const user    = auth.currentUser();
    const isAdmin = auth.isAdmin();
    const loans   = loansApi.getByUser(user.id);
    const active  = loans.filter(l => l.status !== 'returned');
    const overdue = loans.filter(l => l.status === 'overdue');

    return `
      <div class="animate-in">
        <div class="page-header">
          <div>
            <h1>👤 Mi Perfil</h1>
            <p>Gestiona tu información personal y revisa tu actividad</p>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:320px 1fr;gap:1.5rem;align-items:start" id="profile-grid">

          <!-- Left column: Avatar + Info -->
          <div style="display:flex;flex-direction:column;gap:1.25rem">

            <!-- Profile card -->
            <div class="card" style="text-align:center;padding:2rem 1.5rem">
              <div class="user-avatar" style="width:72px;height:72px;font-size:1.5rem;margin:0 auto 1rem;background:linear-gradient(135deg,var(--primary),var(--secondary));box-shadow:0 8px 24px var(--primary-glow)">
                ${getInitials(user.name)}
              </div>
              <h2 style="font-size:1.1rem;margin-bottom:0.3rem">${user.name}</h2>
              <div style="color:var(--text-muted);font-size:0.82rem;margin-bottom:0.75rem">${user.email}</div>
              <span class="badge ${isAdmin ? 'badge-admin' : 'badge-member'}">${isAdmin ? '⭐ Administrador' : '👤 Miembro'}</span>

              <div style="margin-top:1.5rem;display:grid;grid-template-columns:1fr 1fr 1fr;gap:0.5rem">
                <div style="padding:0.75rem;background:var(--bg-glass);border-radius:var(--r-md)">
                  <div style="font-size:1.2rem;font-weight:800;color:var(--primary)">${loans.length}</div>
                  <div class="text-muted">Total</div>
                </div>
                <div style="padding:0.75rem;background:var(--bg-glass);border-radius:var(--r-md)">
                  <div style="font-size:1.2rem;font-weight:800;color:var(--secondary)">${active.length}</div>
                  <div class="text-muted">Activos</div>
                </div>
                <div style="padding:0.75rem;background:var(--bg-glass);border-radius:var(--r-md)">
                  <div style="font-size:1.2rem;font-weight:800;color:${overdue.length>0?'var(--danger)':'var(--text-muted)'}">${overdue.length}</div>
                  <div class="text-muted">Vencidos</div>
                </div>
              </div>
            </div>

            <!-- Account info -->
            <div class="card">
              <div class="section-title">ℹ️ Información de cuenta</div>
              <div style="display:flex;flex-direction:column;gap:0.75rem">
                <div>
                  <div class="text-muted">Miembro desde</div>
                  <div style="font-size:0.875rem;font-weight:500">${fmtDate(user.registeredAt)}</div>
                </div>
                <div>
                  <div class="text-muted">Teléfono</div>
                  <div style="font-size:0.875rem;font-weight:500">${user.phone || '—'}</div>
                </div>
                <div>
                  <div class="text-muted">Dirección</div>
                  <div style="font-size:0.875rem;font-weight:500">${user.address || '—'}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right column: Edit forms + Loan history -->
          <div style="display:flex;flex-direction:column;gap:1.25rem">

            <!-- Edit profile form -->
            <div class="card">
              <div class="section-title">✏️ Editar perfil</div>
              <form id="profile-form" novalidate style="display:flex;flex-direction:column;gap:1rem">
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Nombre completo</label>
                    <input class="form-control" id="pf-name" value="${user.name}" required />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Teléfono</label>
                    <input class="form-control" id="pf-phone" value="${user.phone || ''}" placeholder="+57 300 000 0000" />
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Dirección</label>
                  <input class="form-control" id="pf-address" value="${user.address || ''}" placeholder="Calle, ciudad..." />
                </div>
                <div>
                  <button type="submit" class="btn btn-primary" id="save-profile-btn">Guardar cambios</button>
                </div>
              </form>
            </div>

            <!-- Change password -->
            <div class="card">
              <div class="section-title">🔒 Cambiar contraseña</div>
              <form id="password-form" novalidate style="display:flex;flex-direction:column;gap:1rem">
                <div class="form-group">
                  <label class="form-label">Contraseña actual</label>
                  <div class="password-wrap">
                    <input class="form-control" type="password" id="pw-current" placeholder="Tu contraseña actual" />
                    <button type="button" class="password-toggle" id="toggle-pw-current">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Nueva contraseña</label>
                    <input class="form-control" type="password" id="pw-new" placeholder="Mínimo 6 caracteres" />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Confirmar nueva</label>
                    <input class="form-control" type="password" id="pw-confirm" placeholder="Repite la contraseña" />
                  </div>
                </div>
                <span class="form-error" id="pw-err"></span>
                <div>
                  <button type="submit" class="btn btn-secondary" id="save-password-btn">Actualizar contraseña</button>
                </div>
              </form>
            </div>

            <!-- Loan history -->
            <div class="card">
              <div class="section-title">
                📚 Historial de préstamos
                <a href="#/loans" style="margin-left:auto;font-size:0.78rem;color:var(--primary);font-weight:500">Ver completo →</a>
              </div>
              ${loans.length === 0
                ? `<div class="empty-state" style="padding:2rem">
                    <div class="empty-icon">📭</div>
                    <p>No tienes préstamos en tu historial.</p>
                    <a href="#/books" class="btn btn-primary btn-sm mt-md">Explorar catálogo</a>
                   </div>`
                : `<div class="table-responsive">
                    <table>
                      <thead>
                        <tr><th>Libro</th><th>Estado</th><th>Prestado</th><th>Vence / Devuelto</th></tr>
                      </thead>
                      <tbody>
                        ${loans.slice(0, 8).map(loan => {
                          const book = booksApi.getById(loan.bookId);
                          const statusMap = {
                            active:   '<span class="badge badge-active">● Activo</span>',
                            overdue:  '<span class="badge badge-overdue">⚠ Vencido</span>',
                            returned: '<span class="badge badge-returned">✓ Devuelto</span>',
                          };
                          return `
                            <tr>
                              <td>
                                <div style="display:flex;align-items:center;gap:0.5rem">
                                  <div style="width:8px;height:34px;border-radius:2px;background:${book?.coverColor||'#6C63FF'};flex-shrink:0"></div>
                                  <div>
                                    <div style="font-size:0.82rem;font-weight:600">${book?.title||'Libro eliminado'}</div>
                                    <div style="font-size:0.7rem;color:var(--text-muted)">${book?.author||''}</div>
                                  </div>
                                </div>
                              </td>
                              <td>${statusMap[loan.status]||loan.status}</td>
                              <td style="font-size:0.78rem">${fmtDate(loan.borrowedAt)}</td>
                              <td style="font-size:0.78rem">${loan.returnedAt ? `<span style="color:var(--success)">${fmtDate(loan.returnedAt)}</span>` : fmtDate(loan.dueDate)}</td>
                            </tr>`;
                        }).join('')}
                      </tbody>
                    </table>
                   </div>`}
            </div>

            <!-- Danger zone -->
            <div class="card" style="border-color:rgba(255,107,107,0.2)">
              <div class="section-title" style="color:var(--danger)">⚠️ Zona de peligro</div>
              <p style="font-size:0.82rem;margin-bottom:1rem">Cerrar sesión eliminará tu sesión activa del navegador.</p>
              <button class="btn btn-danger" id="logout-profile-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  mount() {
    // Responsive grid
    const grid = document.getElementById('profile-grid');
    const adj = () => { if (grid) grid.style.gridTemplateColumns = window.innerWidth < 900 ? '1fr' : '320px 1fr'; };
    adj();
    window.addEventListener('resize', adj);

    // Profile form
    document.getElementById('profile-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const res = auth.updateProfile({
        name:    document.getElementById('pf-name').value,
        phone:   document.getElementById('pf-phone').value,
        address: document.getElementById('pf-address').value,
      });
      if (res.success) {
        showToast('Perfil actualizado correctamente.', 'success');
        // Re-render sidebar to update name
        router.navigate('/profile');
      } else {
        showToast(res.error || 'Error al actualizar el perfil.', 'error');
      }
    });

    // Password toggle
    document.getElementById('toggle-pw-current')?.addEventListener('click', () => {
      const el = document.getElementById('pw-current');
      el.type = el.type === 'text' ? 'password' : 'text';
    });

    // Password form
    document.getElementById('password-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const errEl = document.getElementById('pw-err');
      const newPw = document.getElementById('pw-new').value;
      const confPw= document.getElementById('pw-confirm').value;

      if (newPw !== confPw) {
        errEl.textContent = 'Las contraseñas no coinciden.';
        errEl.classList.add('visible');
        return;
      }
      errEl.classList.remove('visible');

      const res = auth.changePassword({
        currentPassword: document.getElementById('pw-current').value,
        newPassword: newPw,
      });

      if (res.success) {
        showToast('Contraseña actualizada correctamente.', 'success');
        document.getElementById('pw-current').value = '';
        document.getElementById('pw-new').value = '';
        document.getElementById('pw-confirm').value = '';
      } else {
        errEl.textContent = res.error;
        errEl.classList.add('visible');
      }
    });

    // Logout
    document.getElementById('logout-profile-btn')?.addEventListener('click', () => {
      auth.logout();
      router.navigate('/login');
    });
  }

  destroy() {
    window.removeEventListener('resize', () => {});
  }
}
