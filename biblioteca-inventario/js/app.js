/**
 * app.js — Entry point principal de la SPA
 */

import { auth } from './auth.js';
import { router } from './router.js';
import { loansApi } from './api.js';

// ── Toast Notifications ──────────────────────────────────────────────────────

export function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-msg">${message}</span>
    <button class="toast-close" aria-label="Cerrar">✕</button>
  `;

  toast.querySelector('.toast-close').addEventListener('click', () => removeToast(toast));
  container.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => toast.classList.add('toast-show'));

  // Auto remove
  const timer = setTimeout(() => removeToast(toast), duration);
  toast._timer = timer;
}

function removeToast(toast) {
  clearTimeout(toast._timer);
  toast.classList.remove('toast-show');
  toast.classList.add('toast-hide');
  setTimeout(() => toast.remove(), 350);
}

// ── Modal ────────────────────────────────────────────────────────────────────

export function showModal({ title, body, onConfirm, confirmText = 'Confirmar', danger = false }) {
  const overlay = document.getElementById('modal-overlay');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const btnConfirm = document.getElementById('modal-confirm');
  const btnCancel = document.getElementById('modal-cancel');

  modalTitle.textContent = title;
  modalBody.innerHTML = body;
  btnConfirm.textContent = confirmText;
  btnConfirm.className = `btn ${danger ? 'btn-danger' : 'btn-primary'}`;

  overlay.classList.add('active');
  document.body.classList.add('modal-open');

  const close = () => {
    overlay.classList.remove('active');
    document.body.classList.remove('modal-open');
    btnConfirm.replaceWith(btnConfirm.cloneNode(true));
    btnCancel.replaceWith(btnCancel.cloneNode(true));
  };

  document.getElementById('modal-confirm').addEventListener('click', () => {
    if (onConfirm) onConfirm();
    close();
  });

  document.getElementById('modal-cancel').addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
}

// ── Sidebar ──────────────────────────────────────────────────────────────────

const publicRoutes = ['/login', '/register'];

function getInitials(name = '') {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function renderSidebar() {
  const user = auth.currentUser();
  const isAdmin = auth.isAdmin();
  const overdue = loansApi.getOverdue().length;

  return `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-header">
        <div class="sidebar-logo">
          <div class="logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </div>
          <div>
            <span class="logo-title">BiblioTech</span>
            <span class="logo-subtitle">Sistema de Inventario</span>
          </div>
        </div>
        <button class="sidebar-toggle" id="sidebar-close-btn" aria-label="Cerrar menú">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <nav class="sidebar-nav">
        <a href="#/dashboard" class="nav-item" data-route="/dashboard">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
            <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
          </svg>
          <span>Dashboard</span>
        </a>
        <a href="#/books" class="nav-item" data-route="/books">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
          <span>Catálogo de Libros</span>
        </a>
        <a href="#/loans" class="nav-item" data-route="/loans">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 11 12 14 22 4"/>
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
          </svg>
          <span>Préstamos</span>
          ${overdue > 0 ? `<span class="nav-badge">${overdue}</span>` : ''}
        </a>
        ${isAdmin ? `
        <a href="#/members" class="nav-item" data-route="/members">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          <span>Miembros</span>
        </a>` : ''}
      </nav>

      <div class="sidebar-footer">
        <a href="#/profile" class="user-card" id="user-card-link">
          <div class="user-avatar" style="background: linear-gradient(135deg, var(--primary), var(--secondary))">
            ${getInitials(user?.name)}
          </div>
          <div class="user-info">
            <span class="user-name">${user?.name || 'Usuario'}</span>
            <span class="user-role ${isAdmin ? 'role-admin' : 'role-member'}">${isAdmin ? '⭐ Admin' : '👤 Miembro'}</span>
          </div>
        </a>
        <button class="btn-logout" id="logout-btn" title="Cerrar sesión">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </button>
      </div>
    </aside>
    <div class="sidebar-overlay" id="sidebar-overlay"></div>
  `;
}

function updateNavActive(currentPath) {
  document.querySelectorAll('.nav-item').forEach(el => {
    const route = el.getAttribute('data-route');
    el.classList.toggle('active', route === currentPath);
  });
}

// ── App Init ─────────────────────────────────────────────────────────────────

function initApp() {
  const appEl = document.getElementById('app');

  router.onRender((page, path) => {
    const isPublic = publicRoutes.includes(path);
    const isLoggedIn = auth.isAuthenticated();

    if (isPublic || !isLoggedIn) {
      // Render page without sidebar
      appEl.innerHTML = `
        <div class="auth-layout">
          <div id="page-content"></div>
        </div>
      `;
    } else {
      // Render full layout with sidebar
      appEl.innerHTML = `
        ${renderSidebar()}
        <div class="main-layout">
          <header class="main-header">
            <button class="hamburger-btn" id="hamburger-btn" aria-label="Abrir menú">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
            <div id="page-breadcrumb" class="page-breadcrumb"></div>
            <div class="header-right">
              <div class="header-time" id="header-time"></div>
            </div>
          </header>
          <main class="page-main" id="page-content"></main>
        </div>
      `;

      // Hamburger
      document.getElementById('hamburger-btn')?.addEventListener('click', () => {
        document.getElementById('sidebar')?.classList.add('open');
        document.getElementById('sidebar-overlay')?.classList.add('active');
      });
      document.getElementById('sidebar-close-btn')?.addEventListener('click', closeSidebar);
      document.getElementById('sidebar-overlay')?.addEventListener('click', closeSidebar);

      // Logout
      document.getElementById('logout-btn')?.addEventListener('click', () => {
        auth.logout();
        router.navigate('/login');
      });

      // Clock
      updateClock();

      // Active nav
      updateNavActive(path);
    }

    // Mount page into #page-content
    const contentEl = document.getElementById('page-content');
    if (contentEl) {
      contentEl.innerHTML = page.render();
      if (typeof page.mount === 'function') page.mount();
    }
  });

  router.init();
}

function closeSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebar-overlay')?.classList.remove('active');
}

function updateClock() {
  const el = document.getElementById('header-time');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  setTimeout(() => {
    if (document.getElementById('header-time')) updateClock();
  }, 30000);
}

// Boot
document.addEventListener('DOMContentLoaded', initApp);
