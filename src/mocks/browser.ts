import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export async function enableMocking() {
  if (process.env.NODE_ENV === 'test') return;
  const worker = setupWorker(...handlers);
  await worker.start({ onUnhandledRequest: 'bypass' });
}