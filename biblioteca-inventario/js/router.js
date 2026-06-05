/**
 * router.js — Router SPA hash-based
 */

import { auth } from './auth.js';

// ── Importar páginas ─────────────────────────────────────────────────────────

import { LoginPage } from './pages/login.js';
import { RegisterPage } from './pages/register.js';
import { DashboardPage } from './pages/dashboard.js';
import { BooksPage } from './pages/books.js';
import { LoansPage } from './pages/loans.js';
import { MembersPage } from './pages/members.js';
import { ProfilePage } from './pages/profile.js';

// ── Definición de rutas ──────────────────────────────────────────────────────

const routes = {
  '/login':     { Page: LoginPage,     auth: false, adminOnly: false },
  '/register':  { Page: RegisterPage,  auth: false, adminOnly: false },
  '/dashboard': { Page: DashboardPage, auth: true,  adminOnly: false },
  '/books':     { Page: BooksPage,     auth: true,  adminOnly: false },
  '/loans':     { Page: LoansPage,     auth: true,  adminOnly: false },
  '/members':   { Page: MembersPage,   auth: true,  adminOnly: true  },
  '/profile':   { Page: ProfilePage,   auth: true,  adminOnly: false },
};

const DEFAULT_AUTH_ROUTE   = '/dashboard';
const DEFAULT_PUBLIC_ROUTE = '/login';

// ── Router ───────────────────────────────────────────────────────────────────

class Router {
  constructor() {
    this._currentPage = null;
    this._onRender = null;  // callback when a new page renders
  }

  /** Registra callback que se llama tras cada render de página */
  onRender(fn) {
    this._onRender = fn;
  }

  /** Navega a una ruta (cambia el hash) */
  navigate(path) {
    window.location.hash = path;
  }

  /** Vuelve al historial anterior o al dashboard */
  back() {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      this.navigate(DEFAULT_AUTH_ROUTE);
    }
  }

  /** Obtiene la ruta actual desde el hash */
  currentPath() {
    const hash = window.location.hash.slice(1) || '';
    return hash.split('?')[0] || DEFAULT_PUBLIC_ROUTE;
  }

  /** Inicializa el router y escucha cambios de hash */
  init() {
    window.addEventListener('hashchange', () => this._resolve());
    this._resolve();
  }

  _resolve() {
    const path = this.currentPath();
    const route = routes[path];
    const isLoggedIn = auth.isAuthenticated();

    // Ruta desconocida → dashboard o login
    if (!route) {
      this.navigate(isLoggedIn ? DEFAULT_AUTH_ROUTE : DEFAULT_PUBLIC_ROUTE);
      return;
    }

    // Ruta pública cuando ya está logueado → redirigir al dashboard
    if (!route.auth && isLoggedIn) {
      this.navigate(DEFAULT_AUTH_ROUTE);
      return;
    }

    // Ruta protegida sin sesión → redirigir al login
    if (route.auth && !isLoggedIn) {
      this.navigate(DEFAULT_PUBLIC_ROUTE);
      return;
    }

    // Ruta solo admin pero usuario no es admin
    if (route.adminOnly && !auth.isAdmin()) {
      this.navigate(DEFAULT_AUTH_ROUTE);
      return;
    }

    // Destruir página anterior si existe
    if (this._currentPage && typeof this._currentPage.destroy === 'function') {
      this._currentPage.destroy();
    }

    // Instanciar y renderizar nueva página
    this._currentPage = new route.Page();
    if (this._onRender) {
      this._onRender(this._currentPage, path);
    }
  }
}

export const router = new Router();
