import type { DirectIntent } from '../../router/routeStudentQuery';

/**
 * The related question each dashboard card puts into the chat input (FR-18:
 * "Clicking any card populates the conversational input field with a related
 * inquiry"). Each one goes beyond what the card itself shows, because it needs
 * the student's own timetable, so the FR-16 router sends it to the agent
 * (tests/cardQuestions.test.ts checks this).
 */
export const CARD_CHAT_QUESTIONS: Readonly<Record<DirectIntent, string>> = {
  CAFETERIA: 'Bugünkü derslerime göre öğle yemeğine ne zaman gidebilirim, menüde ne var?',
  SHUTTLE: 'Son dersimden sonra hangi ringe yetişebilirim?',
  LIBRARY: 'Bugünkü derslerimden sonra kütüphanede yer bulabilir miyim?',
};
