// Completes web sign-in redirects (e.g. OpenRouter or TensorPass plan) back into the opener tab.

import { finishSignIn } from '@tensorpass/aiconnect';

const statusEl = document.getElementById('status');

try {
  const result = finishSignIn();
  if (statusEl) {
    statusEl.textContent = result
      ? 'Sign-in completed. You can return to AtlasPass.'
      : 'No active sign-in flow found. You can close this tab.';
  }
} catch (error) {
  if (statusEl) {
    statusEl.textContent = error instanceof Error
      ? `Sign-in could not complete: ${error.message}`
      : 'Sign-in could not complete.';
  }
}
