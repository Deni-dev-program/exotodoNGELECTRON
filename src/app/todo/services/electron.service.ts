import { Injectable } from '@angular/core';
import type { ElectronApi } from '../../../types/electron';

/**
 * Seul point d’accès à `window.api` (preload Electron).
 * Hors Electron, utilisez `isElectron()` avant tout appel à `getApi()`.
 */
@Injectable({ providedIn: 'root' })
export class ElectronService {
  isElectron(): boolean {
    return typeof window !== 'undefined' && window.api != null;
  }

  getApi(): ElectronApi {
    if (!this.isElectron() || !window.api) {
      throw new Error(
        'window.api est introuvable — cette action nécessite Electron.',
      );
    }
    return window.api;
  }
}
