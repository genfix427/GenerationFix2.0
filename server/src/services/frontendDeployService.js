import { env } from '../config/env.js';

export async function triggerFrontendDeploy() {
  if (!env.FRONTEND_DEPLOY_HOOK_URL) return false;
  const response = await fetch(env.FRONTEND_DEPLOY_HOOK_URL, {
    method: 'POST',
    signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) throw new Error(`Frontend deploy hook returned HTTP ${response.status}.`);
  return true;
}
