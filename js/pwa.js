/**
 * India News 18 — installable app (PWA): service worker registration and the
 * "Get the app" dialog.
 *
 * Android / Chrome / Edge: the browser's own install prompt is held back and
 * opened from the dialog's Install button.
 * iPhone / iPad: Safari has no install prompt, so the dialog shows the
 * Share → Add to Home Screen steps instead.
 * Other browsers: steps for the browser menu.
 *
 * The dialog opens by itself once on phones (after the splash screen), and
 * again only after DISMISS_DAYS; any [data-install-app] button opens it on
 * demand. It never shows inside the installed app.
 */
import { I18n } from './i18n.js';

const DISMISS_KEY = 'in18_install_dismissed_at';
const DISMISS_DAYS = 7;
const AUTO_OPEN_DELAY_MS = 6000;

const ua = navigator.userAgent;
const isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isAndroid = /android/i.test(ua);
const isPhone = isIOS || isAndroid;

let deferredPrompt = null;
let overlay = null;
let mode = null;
let lastFocus = null;

const SHARE_ICON = '<svg class="pwa-inline-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const MENU_ICON = '<svg class="pwa-inline-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';

function isInstalled() {
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}

function recentlyDismissed() {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY) || 0);
    return Date.now() - at < DISMISS_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
  } catch {
    // Storage unavailable (private mode) — the dialog may simply show again later.
  }
}

function currentMode() {
  if (deferredPrompt) return 'prompt';
  if (isIOS) return 'ios';
  return 'manual';
}

function steps(keys) {
  return `<ol class="pwa-steps">${keys.map(([key, icon]) => `
    <li><span class="pwa-step-text">${I18n.t(key).replace('{icon}', icon || '')}</span></li>`).join('')}
  </ol>`;
}

function body() {
  const t = (k) => I18n.t(k);
  const intro = `
    <ul class="pwa-points">
      <li>${t('pwa_point_1')}</li>
      <li>${t('pwa_point_2')}</li>
      <li>${t('pwa_point_3')}</li>
    </ul>`;

  if (mode === 'prompt') {
    return {
      title: t('pwa_title'),
      content: intro,
      actions: `
        <button type="button" class="btn-red pwa-primary" data-pwa-install>${t('pwa_install')}</button>
        <button type="button" class="pwa-secondary" data-pwa-close>${t('pwa_not_now')}</button>`
    };
  }
  if (mode === 'ios') {
    return {
      title: t('pwa_ios_title'),
      content: `${intro}${steps([['pwa_ios_step1', SHARE_ICON], ['pwa_ios_step2'], ['pwa_ios_step3']])}
        <p class="pwa-note">${t('pwa_ios_note')}</p>`,
      actions: `<button type="button" class="btn-red pwa-primary" data-pwa-close>${t('pwa_got_it')}</button>`
    };
  }
  return {
    title: t('pwa_manual_title'),
    content: `${intro}${steps([['pwa_manual_step1', MENU_ICON], ['pwa_manual_step2'], ['pwa_manual_step3']])}`,
    actions: `<button type="button" class="btn-red pwa-primary" data-pwa-close>${t('pwa_got_it')}</button>`
  };
}

function render() {
  const { title, content, actions } = body();
  overlay.innerHTML = `
    <div class="pwa-sheet" role="dialog" aria-modal="true" aria-labelledby="pwaTitle">
      <button type="button" class="pwa-x" data-pwa-close aria-label="${I18n.t('pwa_close')}">✕</button>
      <div class="pwa-app">
        <img src="assets/icons/icon-192.png" alt="" class="pwa-app-icon" width="56" height="56">
        <div>
          <div class="pwa-app-name">India News 18</div>
          <div class="pwa-app-site">indianews18.org</div>
        </div>
      </div>
      <h2 class="pwa-title" id="pwaTitle">${title}</h2>
      <p class="pwa-sub">${I18n.t('pwa_sub')}</p>
      ${content}
      <div class="pwa-actions">${actions}</div>
    </div>`;
}

function ensureOverlay() {
  if (overlay) return;
  overlay = document.createElement('div');
  overlay.className = 'pwa-overlay';
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.closest('[data-pwa-close]')) closeDialog(true);
    else if (e.target.closest('[data-pwa-install]')) runInstall();
  });
  document.body.appendChild(overlay);
}

function openDialog() {
  if (isInstalled()) return;
  ensureOverlay();
  mode = currentMode();
  render();
  lastFocus = document.activeElement;
  // Read layout first so the opening transition plays from the closed state
  void overlay.offsetHeight;
  overlay.classList.add('open');
  const primary = overlay.querySelector('.pwa-primary');
  if (primary) primary.focus({ preventScroll: true });
}

function closeDialog(byUser) {
  if (!overlay || !overlay.classList.contains('open')) return;
  overlay.classList.remove('open');
  if (byUser) rememberDismissal();
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

async function runInstall() {
  if (!deferredPrompt) {
    mode = currentMode();
    render();
    return;
  }
  const promptEvent = deferredPrompt;
  deferredPrompt = null;
  promptEvent.prompt();
  const { outcome } = await promptEvent.userChoice;
  closeDialog(outcome !== 'accepted');
}

function syncInstallButtons() {
  document.querySelectorAll('[data-install-app]').forEach((el) => {
    el.hidden = isInstalled();
  });
}

function scheduleAutoOpen() {
  if (!isPhone || isInstalled() || recentlyDismissed()) return;
  setTimeout(() => {
    // On Android, wait for the browser to say the app can be installed
    if (isAndroid && !deferredPrompt) return;
    if (overlay && overlay.classList.contains('open')) return;
    if (!document.querySelector('.search-modal-overlay.open')) openDialog();
  }, AUTO_OPEN_DELAY_MS);
}

function init() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Not fatal: the site still works, it just can't be used offline.
      });
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (overlay && overlay.classList.contains('open')) {
      mode = currentMode();
      render();
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    closeDialog(false);
    syncInstallButtons();
    if (window.app && window.app.showToast) window.app.showToast(I18n.t('pwa_installed'));
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-install-app]');
    if (trigger) {
      e.preventDefault();
      openDialog();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDialog(true);
  });

  window.addEventListener('in18_lang_changed', () => {
    if (overlay && overlay.classList.contains('open')) render();
  });

  syncInstallButtons();
  scheduleAutoOpen();
}

init();
