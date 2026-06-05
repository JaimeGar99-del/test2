/**
 * login.js — Página de inicio de sesión
 */

import { auth } from '../auth.js';
import { router } from '../router.js';
import { showToast } from '../app.js';

export class LoginPage {
  render() {
    return `
      <div class="auth-card animate-in">
        <div class="auth-logo">
          <div class="logo-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </div>
          <div>
            <span class="logo-title" style="font-size:1.3rem">BiblioTech</span>
            <span class="logo-subtitle">Sistema de Inventario</span>
          </div>
        </div>

        <h1 class="auth-title">Iniciar sesión</h1>
        <p class="auth-subtitle">Ingresa tus credenciales para continuar</p>

        <form class="auth-form" id="login-form" novalidate>
          <div class="form-group">
            <label class="form-label" for="login-email">Correo electrónico</label>
            <input
              class="form-control" type="email" id="login-email"
              placeholder="tu@correo.com" autocomplete="email" required
            />
            <span class="form-error" id="login-email-err"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="login-password">Contraseña</label>
            <div class="password-wrap">
              <input
                class="form-control" type="password" id="login-password"
                placeholder="••••••••" autocomplete="current-password" required
              />
              <button type="button" class="password-toggle" id="toggle-login-pass" aria-label="Ver contraseña">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" id="eye-icon">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </button>
            </div>
            <span class="form-error" id="login-pass-err"></span>
          </div>

          <span class="form-error" id="login-global-err" style="text-align:center;font-size:0.85rem"></span>

          <button type="submit" class="btn btn-primary btn-full btn-lg" id="login-btn">
            Iniciar sesión
          </button>
        </form>

        <div class="auth-footer">
          ¿No tienes cuenta?
          <a href="#/register">Regístrate aquí</a>
        </div>

        <div class="demo-credentials">
          <strong>🔑 Cuentas demo</strong>
          <div style="display:flex;flex-direction:column;gap:0.3rem">
            <div>Admin: <code>admin@biblioteca.com</code> / <code>Admin123</code></div>
            <div>Miembro: <code>maria@mail.com</code> / <code>Maria123</code></div>
            <div>Miembro: <code>carlos@mail.com</code> / <code>Carlos123</code></div>
          </div>
        </div>
      </div>
    `;
  }

  mount() {
    const form     = document.getElementById('login-form');
    const emailEl  = document.getElementById('login-email');
    const passEl   = document.getElementById('login-password');
    const toggleBtn= document.getElementById('toggle-login-pass');
    const globalErr= document.getElementById('login-global-err');
    const btn      = document.getElementById('login-btn');

    // Toggle password visibility
    toggleBtn?.addEventListener('click', () => {
      const isText = passEl.type === 'text';
      passEl.type = isText ? 'password' : 'text';
      toggleBtn.querySelector('svg').innerHTML = isText
        ? `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`
        : `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>`
          + `<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>`
          + `<line x1="1" y1="1" x2="23" y2="23"/>`;
    });

    // Demo credential quick-fill
    document.querySelectorAll('.demo-credentials code').forEach((el, i) => {
      if (i % 2 === 0) {
        el.style.cursor = 'pointer';
        el.title = 'Click para rellenar';
        el.addEventListener('click', () => {
          emailEl.value = el.textContent;
          // Next sibling code is the password
          const next = el.parentElement.querySelectorAll('code');
          if (next[1]) passEl.value = next[1].textContent;
        });
      }
    });

    form?.addEventListener('submit', async e => {
      e.preventDefault();
      globalErr.classList.remove('visible');
      btn.disabled = true;
      btn.textContent = 'Verificando...';

      const result = auth.login(emailEl.value, passEl.value);

      if (result.success) {
        showToast(`¡Bienvenido, ${result.user.name}!`, 'success');
        router.navigate('/dashboard');
      } else {
        globalErr.textContent = result.error;
        globalErr.classList.add('visible');
        btn.disabled = false;
        btn.textContent = 'Iniciar sesión';
        passEl.value = '';
        passEl.focus();
      }
    });

    // Auto-focus
    emailEl?.focus();
  }
}
