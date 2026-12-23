import { cards, quizzes, topics } from "./study";

export type StudyQuiz = (typeof quizzes)[number];
export type QuizAnswer = { quiz: StudyQuiz; selected: number };
export type QuizRun = QuizAnswer[];
type Marks = { cards: Set<string>; quiz: Set<string> };
type History = Record<number, QuizRun[]>;

const quizByPrompt = new Map(quizzes.map((quiz) => [quiz.prompt, quiz]));
const cardKeys = new Set(cards.map(cardKey));
const marksKey = "hero-espanol:checks:v1";
const historyKey = "hero-espanol:completed:v1";

export function cardKey(card: (typeof cards)[number]) {
  return `${card.topic}:${card.question}`;
}

function readSaved(key: string): unknown {
  try { return JSON.parse(localStorage.getItem(key) ?? "null"); } catch { return null; }
}

function save(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Keep the current session usable. */ }
}

function readMarks(value: unknown, has: (key: string) => boolean) {
  return new Set<string>(Array.isArray(value) ? value.filter((key) => typeof key === "string" && has(key)) : []);
}

export function loadMarks(): Marks {
  const value = readSaved(marksKey) as Partial<Record<keyof Marks, unknown>> | null;
  return { cards: readMarks(value?.cards, (key) => cardKeys.has(key)), quiz: readMarks(value?.quiz, (key) => quizByPrompt.has(key)) };
}

export function saveMarks(marks: Marks) {
  save(marksKey, { cards: [...marks.cards], quiz: [...marks.quiz] });
}

function readRun(value: unknown, topic: number): QuizRun | null {
  if (!Array.isArray(value) || !value.length || value.length > quizzes.length) return null;
  const run: QuizRun = [];
  for (const entry of value) {
    if (!Array.isArray(entry) || typeof entry[0] !== "string") return null;
    const quiz = quizByPrompt.get(entry[0]);
    // 옛 기록은 고른 답을 번호로 저장했으므로 문자열 보기와 번호 형식을 모두 읽는다.
    const selected = typeof entry[1] === "number" ? entry[1] : quiz?.options.indexOf(entry[1]) ?? -1;
    if (!quiz || selected < 0 || selected >= quiz.options.length) continue;
    if (topic !== -1 && quiz.topic !== topic) return null;
    run.push({ quiz, selected });
  }
  return run.length ? run : null;
}

export function loadHistory(): History {
  const saved = readSaved(historyKey) as Record<number, unknown> | null;
  const history: History = {};
  for (let topic = -1; topic < topics.length; topic++) {
    const runs = saved?.[topic];
    if (Array.isArray(runs)) history[topic] = runs.slice(0, 2).map((value) => readRun(value, topic)).filter((run) => run !== null);
  }
  return history;
}

export function saveHistory(history: History) {
  save(historyKey, Object.fromEntries(Object.entries(history).map(([topic, runs]) => [topic,
    runs.map((run) => run.map(({ quiz, selected }) => [quiz.prompt, quiz.options[selected]])),
  ])));
}
