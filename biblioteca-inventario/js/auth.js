/**
 * auth.js — Autenticación y manejo de sesión
 */

import { store } from './store.js';

// ── Helpers ──────────────────────────────────────────────────────────────────

function hashPassword(plain) {
  return btoa(plain);
}

function verifyPassword(plain, hashed) {
  return btoa(plain) === hashed;
}

// ── Auth API ─────────────────────────────────────────────────────────────────

export const auth = {
  /**
   * Inicia sesión con email y contraseña.
   * @returns {{ success: boolean, user?: object, error?: string }}
   */
  login(email, password) {
    const users = store.get('users') || [];
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());

    if (!user) {
      return { success: false, error: 'No existe una cuenta con ese correo.' };
    }
    if (!verifyPassword(password, user.password)) {
      return { success: false, error: 'Contraseña incorrecta.' };
    }

    store.set('currentUserId', user.id);
    return { success: true, user };
  },

  /**
   * Registra un nuevo usuario (rol: member por defecto).
   * @returns {{ success: boolean, user?: object, error?: string }}
   */
  register({ name, email, password, phone = '', address = '' }) {
    const users = store.get('users') || [];

    if (!name || name.trim().length < 2) {
      return { success: false, error: 'El nombre debe tener al menos 2 caracteres.' };
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { success: false, error: 'Ingresa un correo electrónico válido.' };
    }
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: 'Ya existe una cuenta con ese correo.' };
    }
    if (!password || password.length < 6) {
      return { success: false, error: 'La contraseña debe tener al menos 6 caracteres.' };
    }

    const newUser = {
      id: 'usr-' + Date.now().toString(36),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashPassword(password),
      role: 'member',
      registeredAt: new Date().toISOString(),
      phone: phone.trim(),
      address: address.trim(),
    };

    store.update('users', list => [...list, newUser]);
    store.set('currentUserId', newUser.id);
    return { success: true, user: newUser };
  },

  /** Cierra sesión */
  logout() {
    store.set('currentUserId', null);
  },

  /** Retorna el usuario actual o null */
  currentUser() {
    const id = store.get('currentUserId');
    if (!id) return null;
    const users = store.get('users') || [];
    return users.find(u => u.id === id) || null;
  },

  /** ¿Hay sesión activa? */
  isAuthenticated() {
    return this.currentUser() !== null;
  },

  /** ¿El usuario actual es admin? */
  isAdmin() {
    const user = this.currentUser();
    return user?.role === 'admin';
  },

  /**
   * Actualiza datos del perfil del usuario actual.
   * @returns {{ success: boolean, error?: string }}
   */
  updateProfile({ name, phone, address }) {
    const user = this.currentUser();
    if (!user) return { success: false, error: 'Sin sesión activa.' };

    store.update('users', list =>
      list.map(u =>
        u.id === user.id
          ? { ...u, name: name?.trim() || u.name, phone: phone?.trim() ?? u.phone, address: address?.trim() ?? u.address }
          : u
      )
    );
    return { success: true };
  },

  /**
   * Cambia la contraseña del usuario actual.
   * @returns {{ success: boolean, error?: string }}
   */
  changePassword({ currentPassword, newPassword }) {
    const user = this.currentUser();
    if (!user) return { success: false, error: 'Sin sesión activa.' };
    if (!verifyPassword(currentPassword, user.password)) {
      return { success: false, error: 'La contraseña actual es incorrecta.' };
    }
    if (!newPassword || newPassword.length < 6) {
      return { success: false, error: 'La nueva contraseña debe tener al menos 6 caracteres.' };
    }

    store.update('users', list =>
      list.map(u =>
        u.id === user.id ? { ...u, password: hashPassword(newPassword) } : u
      )
    );
    return { success: true };
  },
};
