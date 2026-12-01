/**
 * Hand-over of a question from the dashboard to the assistant page.
 *
 * The dashboard (query box or a card's "Asistana sor" link) saves the question
 * in sessionStorage; the chat screen takes it once and puts it in its input as
 * a draft. The question is never sent automatically: the student reads it,
 * may edit it and sends it (FR-18 acceptance criterion, Delta D-06 / RV-01).
 */
import { MAX_MESSAGE_LENGTH } from './chatStreamClient';

/** sessionStorage key the assistant page reads to prefill a question (task Y-07). */
export const PENDING_CHAT_MESSAGE_KEY = 'campus.pendingChatMessage';

export type PendingMessageStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function browserStorage(): PendingMessageStorage | null {
  try {
    return typeof window === 'undefined' ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

/**
 * Saves a question for the chat screen. Returns false when there is nothing to
 * save or storage is unavailable (private mode); the student can then type it.
 */
export function savePendingChatMessage(
  message: string,
  storage: PendingMessageStorage | null = browserStorage()
): boolean {
  const question = message.trim().slice(0, MAX_MESSAGE_LENGTH);
  if (question.length === 0 || storage === null) return false;
  try {
    storage.setItem(PENDING_CHAT_MESSAGE_KEY, question);
    return true;
  } catch {
    return false;
  }
}

/** Returns the saved question once and removes it, or null when there is none. */
export function takePendingChatMessage(storage: PendingMessageStorage | null = browserStorage()): string | null {
  if (storage === null) return null;
  try {
    const pending = storage.getItem(PENDING_CHAT_MESSAGE_KEY);
    if (pending === null) return null;
    storage.removeItem(PENDING_CHAT_MESSAGE_KEY);
    const question = pending.trim().slice(0, MAX_MESSAGE_LENGTH);
    return question.length > 0 ? question : null;
  } catch {
    return null;
  }
}
