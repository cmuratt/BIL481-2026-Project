/**
 * FR-18 "clicking a card fills the chat input" (Delta D-06, review finding RV-01):
 * the related question of each card, and the hand-over through sessionStorage
 * that the query box, the cards and the chat screen share.
 */
import { describe, expect, it } from 'vitest';
import { CARD_CHAT_QUESTIONS } from '../src/lib/chat/cardQuestions';
import { MAX_MESSAGE_LENGTH } from '../src/lib/chat/chatStreamClient';
import {
  PENDING_CHAT_MESSAGE_KEY,
  savePendingChatMessage,
  takePendingChatMessage,
  type PendingMessageStorage,
} from '../src/lib/chat/pendingMessage';
import { routeStudentQuery, type DirectIntent } from '../src/router/routeStudentQuery';

function memoryStorage(): PendingMessageStorage & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
    removeItem: (key) => void data.delete(key),
  };
}

const throwingStorage: PendingMessageStorage = {
  getItem: () => {
    throw new Error('blocked');
  },
  setItem: () => {
    throw new Error('blocked');
  },
  removeItem: () => {
    throw new Error('blocked');
  },
};

describe('card questions (FR-18)', () => {
  const intents: DirectIntent[] = ['CAFETERIA', 'SHUTTLE', 'LIBRARY'];

  it('has one question per dashboard card', () => {
    expect(Object.keys(CARD_CHAT_QUESTIONS).sort()).toEqual([...intents].sort());
  });

  it.each(intents)('%s question is routed to the agent, not back to the card', (intent) => {
    const decision = routeStudentQuery(CARD_CHAT_QUESTIONS[intent]);
    expect(decision.route).toBe('LLM_AGENT');
  });

  it.each(intents)('%s question fits in the chat input', (intent) => {
    const question = CARD_CHAT_QUESTIONS[intent];
    expect(question.trim()).toBe(question);
    expect(question.length).toBeGreaterThan(0);
    expect(question.length).toBeLessThanOrEqual(MAX_MESSAGE_LENGTH);
  });
});

describe('pending chat message hand-over', () => {
  it('saves a question and gives it back once', () => {
    const storage = memoryStorage();
    expect(savePendingChatMessage(CARD_CHAT_QUESTIONS.SHUTTLE, storage)).toBe(true);
    expect(storage.data.get(PENDING_CHAT_MESSAGE_KEY)).toBe(CARD_CHAT_QUESTIONS.SHUTTLE);

    expect(takePendingChatMessage(storage)).toBe(CARD_CHAT_QUESTIONS.SHUTTLE);
    expect(storage.data.has(PENDING_CHAT_MESSAGE_KEY)).toBe(false);
    expect(takePendingChatMessage(storage)).toBeNull();
  });

  it('a later question replaces an earlier one', () => {
    const storage = memoryStorage();
    savePendingChatMessage(CARD_CHAT_QUESTIONS.CAFETERIA, storage);
    savePendingChatMessage(CARD_CHAT_QUESTIONS.LIBRARY, storage);
    expect(takePendingChatMessage(storage)).toBe(CARD_CHAT_QUESTIONS.LIBRARY);
  });

  it('trims the question and does not save an empty one', () => {
    const storage = memoryStorage();
    expect(savePendingChatMessage('   ', storage)).toBe(false);
    expect(storage.data.size).toBe(0);

    savePendingChatMessage('  Bugün yemekte ne var?  ', storage);
    expect(takePendingChatMessage(storage)).toBe('Bugün yemekte ne var?');
  });

  it('cuts a question to the chat limit', () => {
    const storage = memoryStorage();
    savePendingChatMessage('a'.repeat(MAX_MESSAGE_LENGTH + 50), storage);
    expect(takePendingChatMessage(storage)).toHaveLength(MAX_MESSAGE_LENGTH);

    // A value written by something else is cut too, and a blank one is ignored and removed.
    storage.setItem(PENDING_CHAT_MESSAGE_KEY, 'b'.repeat(MAX_MESSAGE_LENGTH + 1));
    expect(takePendingChatMessage(storage)).toHaveLength(MAX_MESSAGE_LENGTH);
    storage.setItem(PENDING_CHAT_MESSAGE_KEY, '  ');
    expect(takePendingChatMessage(storage)).toBeNull();
    expect(storage.data.size).toBe(0);
  });

  it('does not throw when storage is missing or blocked (private mode)', () => {
    expect(savePendingChatMessage(CARD_CHAT_QUESTIONS.SHUTTLE, null)).toBe(false);
    expect(takePendingChatMessage(null)).toBeNull();
    expect(savePendingChatMessage(CARD_CHAT_QUESTIONS.SHUTTLE, throwingStorage)).toBe(false);
    expect(takePendingChatMessage(throwingStorage)).toBeNull();
  });
});
