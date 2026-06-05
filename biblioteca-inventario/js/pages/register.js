/**
 * register.js — Página de registro de nuevos miembros
 */

import { auth } from '../auth.js';
import { router } from '../router.js';
import { showToast } from '../app.js';

export class RegisterPage {
  render() {
    return `
      <div class="auth-card animate-in" style="max-width:500px">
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

        <h1 class="auth-title">Crear cuenta</h1>
        <p class="auth-subtitle">Regístrate como miembro de la biblioteca</p>

        <form class="auth-form" id="register-form" novalidate>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="reg-name">Nombre completo</label>
              <input class="form-control" type="text" id="reg-name"
                placeholder="Juan Pérez" autocomplete="name" required />
              <span class="form-error" id="reg-name-err"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="reg-phone">Teléfono <span style="color:var(--text-muted)">(opcional)</span></label>
              <input class="form-control" type="tel" id="reg-phone"
                placeholder="+57 300 000 0000" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="reg-email">Correo electrónico</label>
            <input class="form-control" type="email" id="reg-email"
              placeholder="tu@correo.com" autocomplete="email" required />
            <span class="form-error" id="reg-email-err"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="reg-address">Dirección <span style="color:var(--text-muted)">(opcional)</span></label>
            <input class="form-control" type="text" id="reg-address"
              placeholder="Calle 1 #2-3, Ciudad" />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="reg-password">Contraseña</label>
              <div class="password-wrap">
                <input class="form-control" type="password" id="reg-password"
                  placeholder="Mínimo 6 caracteres" autocomplete="new-password" required />
                <button type="button" class="password-toggle" id="toggle-reg-pass" aria-label="Ver">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
              </div>
              <span class="form-error" id="reg-pass-err"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="reg-confirm">Confirmar contraseña</label>
              <input class="form-control" type="password" id="reg-confirm"
                placeholder="Repite la contraseña" required />
              <span class="form-error" id="reg-confirm-err"></span>
            </div>
          </div>

          <!-- Password strength -->
          <div id="pass-strength-bar" style="display:none">
            <div style="height:4px;background:var(--border);border-radius:2px;overflow:hidden;margin-top:-0.5rem">
              <div id="strength-fill" style="height:100%;width:0%;transition:all 0.3s ease;border-radius:2px"></div>
            </div>
            <span id="strength-label" style="font-size:0.72rem;color:var(--text-muted)"></span>
          </div>

          <span class="form-error" id="reg-global-err" style="text-align:center;font-size:0.85rem"></span>

          <button type="submit" class="btn btn-primary btn-full btn-lg" id="reg-btn">
            Crear cuenta
          </button>
        </form>

        <div class="auth-footer">
          ¿Ya tienes cuenta?
          <a href="#/login">Iniciar sesión</a>
        </div>
      </div>
    `;
  }

  mount() {
    const form       = document.getElementById('register-form');
    const nameEl     = document.getElementById('reg-name');
    const emailEl    = document.getElementById('reg-email');
    const phoneEl    = document.getElementById('reg-phone');
    const addressEl  = document.getElementById('reg-address');
    const passEl     = document.getElementById('reg-password');
    const confirmEl  = document.getElementById('reg-confirm');
    const globalErr  = document.getElementById('reg-global-err');
    const btn        = document.getElementById('reg-btn');
    const toggleBtn  = document.getElementById('toggle-reg-pass');

    // Toggle password
    toggleBtn?.addEventListener('click', () => {
      const isText = passEl.type === 'text';
      passEl.type = isText ? 'password' : 'text';
    });

    // Password strength
    passEl?.addEventListener('input', () => {
      const val = passEl.value;
      const bar = document.getElementById('pass-strength-bar');
      const fill = document.getElementById('strength-fill');
      const label = document.getElementById('strength-label');
      if (!val) { bar.style.display = 'none'; return; }
      bar.style.display = 'block';

      let score = 0;
      if (val.length >= 6) score++;
      if (val.length >= 10) score++;
      if (/[A-Z]/.test(val)) score++;
      if (/[0-9]/.test(val)) score++;
      if (/[^A-Za-z0-9]/.test(val)) score++;

      const levels = [
        { pct: '15%',  color: '#FF6B6B', text: 'Muy débil' },
        { pct: '30%',  color: '#FF8C42', text: 'Débil' },
        { pct: '55%',  color: '#FFD93D', text: 'Regular' },
        { pct: '80%',  color: '#00D4AA', text: 'Fuerte' },
        { pct: '100%', color: '#00B894', text: 'Muy fuerte' },
      ];
      const lvl = levels[Math.min(score, 4)];
      fill.style.width = lvl.pct;
      fill.style.background = lvl.color;
      label.textContent = lvl.text;
      label.style.color = lvl.color;
    });

    form?.addEventListener('submit', e => {
      e.preventDefault();
      globalErr.classList.remove('visible');

      // Validate confirm
      if (passEl.value !== confirmEl.value) {
        document.getElementById('reg-confirm-err').textContent = 'Las contraseñas no coinciden.';
        document.getElementById('reg-confirm-err').classList.add('visible');
        return;
      }
      document.getElementById('reg-confirm-err').classList.remove('visible');

      btn.disabled = true;
      btn.textContent = 'Creando cuenta...';

      const result = auth.register({
        name:     nameEl.value,
        email:    emailEl.value,
        password: passEl.value,
        phone:    phoneEl.value,
        address:  addressEl.value,
      });

      if (result.success) {
        showToast('¡Cuenta creada exitosamente!', 'success');
        router.navigate('/dashboard');
      } else {
        globalErr.textContent = result.error;
        globalErr.classList.add('visible');
        btn.disabled = false;
        btn.textContent = 'Crear cuenta';
      }
    });

    nameEl?.focus();
  }
}
