import { useEffect, useRef, useState } from "react";
import { content } from "../content";
import { cardComparisons, cards, quizzes, topics } from "../study";
import { conjugations, type Paradigm } from "../conjugation";
import GrammarReference, { GrammarMapButton } from "../GrammarReference";
import HayEstarReference, { hayEstarQuestion } from "../HayEstarReference";
import CardGrammarNote, { getCardGrammarNote } from "../CardGrammarNote";
import { cardKey, loadHistory, loadMarks, saveHistory, saveMarks, type QuizAnswer, type QuizRun, type StudyQuiz } from "../study-progress";

const outline = "min-h-11 rounded-xl border border-[#d9cfee] bg-white px-4 py-2 text-sm font-bold text-[#482788] hover:bg-[#f1e9ff] disabled:cursor-not-allowed disabled:opacity-45";
const primary = "min-h-11 rounded-xl bg-[#5635a7] px-4 py-2 text-sm font-bold text-white hover:bg-[#442585]";
const toggleStyle = `${outline} aria-pressed:border-[#9d80d1] aria-pressed:bg-[#eee5ff]`;
const optionRow = "flex min-h-12 w-full items-center gap-3 rounded-xl border px-3 py-2 text-left [overflow-wrap:anywhere]";

function CheckButton({ checked, onClick }: { checked: boolean; onClick: () => void }) {
  return <button type="button" aria-pressed={checked} className={`${toggleStyle} shrink-0 px-3`} onClick={onClick}>
    <span aria-hidden="true" className="mr-1.5">{checked ? "☑" : "☐"}</span>복습 체크
  </button>;
}

function ChoiceText({ option, index }: { option: string; index: number }) {
  return <>
    <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-md bg-white/80 text-sm font-bold">{index + 1}</span>
    <span lang={/[가-힣]/.test(option) ? "ko" : "es"}>{option}</span>
  </>;
}

function ExampleTranslation({ children }: { children: string }) {
  return <span className="mt-1 block text-sm leading-relaxed text-[#574a70]"><b className="mr-2">해석</b>{children}</span>;
}

function AnswerReview({ answer, expanded }: { answer: QuizAnswer; expanded: boolean }) {
  const { quiz, selected } = answer;
  return <>
    <ol className="grid gap-2">
      {quiz.options.map((option, index) => {
        const correct = quiz.correct === index;
        if (!expanded && !correct) return null;
        const mine = selected === index;
        return <li key={option} className={`${optionRow} ${correct ? "border-[#569177] bg-[#eaf8ef] text-[#165437]" : mine ? "border-[#c7818a] bg-[#fff1f3] text-[#852938]" : "border-[#e5dff2] bg-[#faf8ff]"}`}>
          <ChoiceText option={option} index={index} />
          {(correct || mine) && <b className="ml-auto shrink-0 text-right text-xs">{correct ? expanded && mine ? "정답 · 내 답" : "정답" : "내 답"}</b>}
        </li>;
      })}
    </ol>
    <div className="mt-4 rounded-xl bg-[#f7f2ff] p-4">
      <p className="font-bold">{selected === quiz.correct ? "맞혔어요!" : `정답은 ${quiz.correct + 1}번이에요.`}</p>
      <p className="mt-1 leading-relaxed text-[#574a70]">{quiz.note}</p>
      {quiz.translation && <div className="mt-3 border-t border-[#d9cfee] pt-3">
        <p lang="es" className="font-semibold leading-relaxed text-[#482788]">{quiz.translation[0]}</p>
        <ExampleTranslation>{quiz.translation[1]}</ExampleTranslation>
      </div>}
    </div>
  </>;
}

function shuffled<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function buildDecks(nextTopic: number) {
  return {
    cards: shuffled(nextTopic === -1 ? cards : cards.filter((item) => item.topic === nextTopic)),
    quizzes: shuffled(nextTopic === -1 ? quizzes : quizzes.filter((item) => item.topic === nextTopic)),
  };
}

function ConjugationTables({ paradigms }: { paradigms: Paradigm[] }) {
  return (
    <div className={`grid gap-3 ${paradigms.length > 1 ? "sm:grid-cols-2" : ""}`}>
      {paradigms.map(({ verb, rows }) => (
        <div key={verb} className="min-w-0 overflow-hidden rounded-xl border border-[#d9cfee] bg-white/80">
          <table className="w-full border-collapse text-left text-sm">
            <caption lang="es" className="border-b border-[#e5dff2] bg-[#f7f2ff] px-3 py-2 text-left font-bold text-[#482788]">{verb}</caption>
            <thead className="sr-only"><tr><th scope="col">인칭</th><th scope="col">활용형</th></tr></thead>
            <tbody className="divide-y divide-[#e5dff2]">
              {rows.map(({ person, form }) => <tr key={person}><th scope="row" lang="es" className="w-[48%] px-3 py-1.5 font-medium text-[#574a70]">{person}</th><td lang="es" className="px-3 py-1.5 font-bold [overflow-wrap:anywhere]">{form}</td></tr>)}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [topic, setTopic] = useState(-1);
  const [decks, setDecks] = useState(() => buildDecks(-1));
  const [mode, setMode] = useState<"cards" | "quiz">("cards");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizRun>([]);
  const [review, setReview] = useState<StudyQuiz[] | null>(null);
  const [completed, setCompleted] = useState(false);
  const [history, setHistory] = useState(loadHistory);
  const [marks, setMarks] = useState(loadMarks);
  const [cardFilter, setCardFilter] = useState(false);
  const [quizFilter, setQuizFilter] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [archive, setArchive] = useState<{ kind: "previous" | "current"; index: number } | null>(null);
  const [noPrevious, setNoPrevious] = useState(false);
  const quizHeading = useRef<HTMLHeadingElement>(null);
  const quizFeedback = useRef<HTMLDivElement>(null);
  const moveQuizFocus = useRef(false);

  useEffect(() => {
    if (moveQuizFocus.current && quizHeading.current) {
      moveQuizFocus.current = false;
      quizHeading.current.focus();
    }
  }, [quizIndex, review, completed, archive]);

  const cardDeck = decks.cards;
  const quizDeck = decks.quizzes;
  const checkedCards = cardDeck.filter((item) => marks.cards.has(cardKey(item)));
  const checkedQuizzes = quizDeck.filter((item) => marks.quiz.has(item.prompt));
  const deck = cardFilter ? checkedCards : cardDeck;
  const card = deck[cardIndex];
  const conjugation = card ? conjugations[card.question] : undefined;
  const textComparison = card ? cardComparisons[card.question] : undefined;
  const hasHayEstarReference = card?.question === hayEstarQuestion;
  const grammarNote = card && getCardGrammarNote(card.question);
  const hasBackDetails = Boolean(conjugation || hasHayEstarReference || grammarNote);
  const answered = new Set(answers.map(({ quiz }) => quiz));
  const remaining = (review ?? (quizFilter ? checkedQuizzes : quizDeck))
    .filter((item) => !answered.has(item) && (!quizFilter || marks.quiz.has(item.prompt)));
  const round = completed ? answers.map(({ quiz }) => quiz) : [...answered, ...remaining];
  const quiz = round[quizIndex];
  const answer = answers[quizIndex];
  const misses = answers.filter(({ quiz, selected }) => quiz.correct !== selected).map(({ quiz }) => quiz);
  const activeLabel = topic === -1 ? "전체 단원" : topics[topic];
  const previousRun = history[topic]?.[completed ? 1 : 0];
  const archivedRun = archive?.kind === "current" ? answers : previousRun;
  const archivedAnswer = archive && archivedRun?.[archive.index];

  useEffect(() => {
    if (answer) quizFeedback.current?.focus({ preventScroll: true });
  }, [answer]);

  function startQuiz(nextReview: StudyQuiz[] | null = null) {
    setReview(nextReview);
    setQuizIndex(0);
    setAnswers([]);
    setCompleted(false);
    setExpanded(false);
    setArchive(null);
    setNoPrevious(false);
  }

  function finishQuiz() {
    if (!answers.length) return;
    if (!review) {
      const next = { ...history, [topic]: [answers, ...(history[topic] ?? []).slice(0, 1)] };
      saveHistory(next);
      setHistory(next);
    }
    moveQuizFocus.current = true;
    setCompleted(true);
  }

  function showArchive(kind: "previous" | "current") {
    if (kind === "previous" && !previousRun) {
      setNoPrevious(true);
      return;
    }
    setNoPrevious(false);
    moveQuizFocus.current = true;
    setArchive({ kind, index: 0 });
  }

  function toggleMark(kind: "cards" | "quiz", key: string) {
    const nextSet = new Set(marks[kind]);
    const removing = nextSet.has(key);
    if (removing) nextSet.delete(key);
    else nextSet.add(key);
    const next = { ...marks, [kind]: nextSet };
    saveMarks(next);
    setMarks(next);
    if (kind === "cards" && cardFilter && removing) goToCard(Math.max(0, Math.min(cardIndex, deck.length - 2)));
  }

  function toggleFilter() {
    if (mode === "cards") {
      setCardFilter(!cardFilter);
      goToCard(0);
    } else {
      setQuizFilter(!quizFilter);
      startQuiz();
    }
  }

  function chooseTopic(value: number) {
    if (value === topic) return;
    setDecks(buildDecks(value));
    setTopic(value);
    goToCard(0);
    startQuiz();
  }

  function restartQuiz() {
    setDecks((current) => ({ ...current, quizzes: shuffled(current.quizzes) }));
    startQuiz();
  }

  function goToCard(index: number) {
    setCardIndex(index);
    setFlipped(false);
  }

  return (
    <div className="min-h-screen bg-[#f8f6ff] text-[#211345] [word-break:keep-all] [&_button]:touch-manipulation">
      <a href="#study" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-lg focus:bg-white focus:p-3">학습으로 바로 가기</a>
      <header className="border-b border-[#e5dff2] bg-white/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-4 sm:px-9">
          <div className="flex items-center gap-3 font-bold"><span aria-hidden="true" className="grid size-10 place-items-center rounded-xl bg-[#5635a7] font-serif text-2xl leading-none text-white">ñ</span><span lang="es">{content.title}</span></div>
          <span className="text-sm text-[#574a70]">강의자료 기반 학습</span>
        </div>
      </header>
      <main id="study" tabIndex={-1} className="mx-auto max-w-6xl px-5 pt-7 pb-12 sm:px-9 sm:pt-14">
        <header className="mb-6 sm:mb-9">
          <p lang="es" className="mb-2 font-serif text-lg text-[#5635a7]">Gramática española</p>
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-4xl font-extrabold tracking-heading text-balance sm:text-5xl">스페인어 문법</h1>
            <GrammarMapButton />
          </div>
        </header>
        <div className="grid gap-6 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8">
          <aside aria-labelledby="chapter-heading" className="rounded-2xl border border-[#e5dff2] bg-white p-3 md:p-4 md:self-start">
            <h2 id="chapter-heading" className="px-2 pb-2 text-sm font-bold text-[#574a70] md:pt-1">단원 선택</h2>
            <ul className="flex flex-wrap gap-x-1 text-sm md:grid md:gap-1">
              {["전체 단원", ...topics].map((label, i) => (
                <li key={label}>
                  <button type="button" aria-pressed={topic === i - 1} onClick={() => chooseTopic(i - 1)} className={`flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 text-left md:gap-3 ${topic === i - 1 ? "bg-[#eee5ff] font-bold text-[#482788]" : "text-[#574a70] hover:bg-[#f7f2ff]"}`}>
                    <span aria-hidden="true" className="text-xs font-bold tabular-nums text-[#63439a]">{i === 0 ? "✦" : `0${i}`}</span>{label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-1 border-t border-[#e5dff2] pt-2 md:mt-3 md:pt-3">
              <button type="button" aria-pressed={mode === "cards" ? cardFilter : quizFilter} onClick={toggleFilter}
                aria-describedby={mode === "quiz" && answers.length > 0 && !completed ? "quiz-filter-note" : undefined}
                className={`flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 text-left text-sm ${mode === "cards" ? cardFilter : quizFilter ? "bg-[#eee5ff] font-bold text-[#482788]" : "text-[#574a70] hover:bg-[#f7f2ff]"}`}>
                복습하기 보기
              </button>
            </div>
          </aside>
          <section aria-label={`${activeLabel} 학습`}>
            <div className="mb-5">
              <div role="group" aria-label="학습 방식" className="inline-flex gap-1 rounded-2xl border border-[#e5dff2] bg-white p-1">
                <button type="button" aria-pressed={mode === "cards"} onClick={() => setMode("cards")} className={mode === "cards" ? primary : "min-h-11 rounded-xl px-4 text-sm font-bold text-[#574a70] hover:bg-[#f1e9ff]"}>암기카드 <span className="ml-1 tabular-nums">{cardDeck.length}</span></button>
                <button type="button" aria-pressed={mode === "quiz"} onClick={() => setMode("quiz")} className={mode === "quiz" ? primary : "min-h-11 rounded-xl px-4 text-sm font-bold text-[#574a70] hover:bg-[#f1e9ff]"}>퀴즈 <span className="ml-1 tabular-nums">{quizDeck.length}</span></button>
              </div>
              <p className="mt-2 text-xs text-[#574a70]">암기카드로 개념을 떠올리고, 퀴즈로 실력을 확인해요.</p>
            </div>

            {mode === "quiz" && !archivedAnswer ? <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="복습 도구">
              {answers.length > 0 && !completed && <p id="quiz-filter-note" className="basis-full text-xs leading-relaxed text-[#574a70]">필터를 바꾸면 새 퀴즈를 시작해요.</p>}
              {noPrevious && <p role="status" className="basis-full text-sm leading-relaxed text-[#574a70]">이 단원에서 다시 볼 이전 퀴즈가 아직 없어요.</p>}
            </div> : null}

            {mode === "cards" ? (
              card ? <>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm font-bold text-[#574a70]">
                  <div className="flex flex-wrap gap-x-3 gap-y-1"><span>{topics[card.topic]}</span><span role="status" className="tabular-nums">{cardIndex + 1} / {deck.length} 카드</span></div>
                  <div className="flex flex-wrap gap-2">
                    <GrammarReference topic={card.topic} prompt={card.question} note={`${card.answer} ${card.note}`} reference={card.reference} />
                    <CheckButton checked={marks.cards.has(cardKey(card))} onClick={() => toggleMark("cards", cardKey(card))} />
                  </div>
                </div>
                <button type="button" aria-expanded={hasBackDetails ? flipped : undefined} aria-controls={hasBackDetails ? "card-back-details" : undefined} onClick={() => setFlipped(!flipped)} className={`relative flex w-full cursor-pointer flex-col items-start justify-center overflow-hidden border border-[#d9c7fb] px-6 py-7 text-left sm:px-10 ${flipped && hasBackDetails ? "min-h-0 rounded-t-3xl" : "min-h-64 rounded-3xl sm:min-h-[19rem]"} ${flipped ? "bg-[#f0e8ff] hover:bg-[#ebe0ff]" : "bg-[#e8defd] hover:bg-[#e1d3fc]"}`}>
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-17 right-4 font-serif text-[17rem] leading-none text-[#5635a7]/10 sm:right-10">ñ</span>
                  <span aria-live="polite" className="relative block max-w-[37rem]">
                    <span className="block text-sm font-bold text-[#5635a7]">{flipped ? "카드 뒷면" : "카드 앞면"}</span>
                    <span className="mt-4 block text-2xl font-bold leading-snug tracking-heading text-pretty sm:text-[2rem]">{flipped ? conjugation?.title ?? card.answer : conjugation?.question ?? card.question}</span>
                    {flipped && !conjugation && <>
                      <span className="mt-2 block leading-relaxed text-[#574a70]">{card.note}</span>
                      <span lang="es" className="mt-3 block font-semibold text-[#482788]">{card.example}</span>
                      {card.translation && <ExampleTranslation>{card.translation}</ExampleTranslation>}
                      {textComparison && <span className="mt-5 block border-t border-[#d9c7fb] pt-4 leading-relaxed">
                        <span className="mb-2 block font-bold text-[#482788]">{textComparison.title}</span>
                        {textComparison.examples.map(([form, meaning]) => (
                          <span key={form} className="block text-[#574a70]"><span lang="es" className="font-semibold">{form}</span> · {meaning}</span>
                        ))}
                      </span>}
                    </>}
                  </span>
                  <span className="relative mt-5 inline-flex min-h-9 items-center rounded-lg bg-white/65 px-3 text-sm font-bold text-[#482788]"><span aria-hidden="true" className="mr-1.5">↻</span>{flipped ? "질문 다시 보기" : "카드를 눌러 정답 보기"}</span>
                </button>
                {hasBackDetails && <div id="card-back-details" hidden={!flipped} className="rounded-b-3xl border-x border-b border-[#d9c7fb] bg-[#f0e8ff] px-4 pt-5 pb-6 sm:px-7">
                  {flipped && conjugation && <>
                    <ConjugationTables paradigms={conjugation.forms} />
                    {topics[card.topic] === "명령법" && <p className="mt-3 text-sm text-[#574a70]">명령법에는 1인칭 단수 <span lang="es">yo</span> 형태가 없어요.</p>}
                    {conjugation.rule && <p className="mt-4 max-w-[52ch] leading-relaxed text-[#574a70]">{conjugation.rule}</p>}
                    {conjugation.comparison && <div className="mt-5 border-t border-[#d9cfee] pt-4">
                      <h2 className="mb-3 text-sm font-bold text-[#482788]">{conjugation.comparisonTitle ?? "규칙 동사와 비교"}</h2>
                      <ConjugationTables paradigms={conjugation.comparison} />
                    </div>}
                    <p className="mt-4 text-sm">
                      <b className="mr-2 text-[#574a70]">예문</b><span lang="es" className="font-semibold text-[#482788]">{card.example}</span>
                      {card.translation && <ExampleTranslation>{card.translation}</ExampleTranslation>}
                    </p>
                  </>}
                  {flipped && grammarNote && <div className={conjugation ? "mt-5" : undefined}><CardGrammarNote note={grammarNote} /></div>}
                  {flipped && hasHayEstarReference && <div className={grammarNote ? "mt-5" : undefined}><HayEstarReference /></div>}
                </div>}
                <div className="mt-5 flex items-center justify-between gap-3">
                  <button type="button" className={outline} disabled={cardIndex === 0} onClick={() => goToCard(cardIndex - 1)}><span aria-hidden="true">‹ </span>이전 카드</button>
                  {cardIndex + 1 < deck.length ? <button type="button" className={outline} onClick={() => goToCard(cardIndex + 1)}>다음 카드 <span aria-hidden="true">›</span></button> : <button type="button" className={primary} onClick={() => goToCard(0)}>첫 카드로</button>}
                </div>
              </> : <div className="rounded-3xl border border-[#e5dff2] bg-white p-6">
                <h2 className="text-xl font-bold">체크한 암기카드가 없어요</h2>
                <p className="mt-2 text-[#574a70]">전체 카드에서 다시 보고 싶은 항목에 복습 체크를 해 보세요.</p>
                <button type="button" className={`${outline} mt-4`} onClick={toggleFilter}>전체 카드 보기</button>
              </div>
            ) : archive && archivedRun && archivedAnswer ? (
              <div className="rounded-3xl border border-[#d9c7fb] bg-white p-5 sm:p-8">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-[#574a70]">
                  <span>{archive.kind === "previous" ? "이전 퀴즈 복습" : "완료 퀴즈 복습"}</span>
                  <span className="tabular-nums">{archive.index + 1} / {archivedRun.length} 문제</span>
                </div>
                <h2 ref={quizHeading} tabIndex={-1} className="mb-4 text-xl font-bold leading-snug tracking-heading text-pretty sm:text-2xl">{archivedAnswer.quiz.prompt}</h2>
                <div className="mb-4"><GrammarReference topic={archivedAnswer.quiz.topic} prompt={archivedAnswer.quiz.prompt} note={archivedAnswer.quiz.note} /></div>
                <AnswerReview answer={archivedAnswer} expanded />
                <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="다시보기 이동">
                  <button type="button" className={outline} disabled={archive.index === 0} onClick={() => { moveQuizFocus.current = true; setArchive({ ...archive, index: archive.index - 1 }); }}>이전 문제</button>
                  <button type="button" className={outline} disabled={archive.index + 1 === archivedRun.length} onClick={() => { moveQuizFocus.current = true; setArchive({ ...archive, index: archive.index + 1 }); }}>다음 문제</button>
                  <button type="button" className={primary} onClick={() => { moveQuizFocus.current = true; setArchive(null); }}>{completed ? "결과로 돌아가기" : "퀴즈로 돌아가기"}</button>
                  <CheckButton checked={marks.quiz.has(archivedAnswer.quiz.prompt)} onClick={() => toggleMark("quiz", archivedAnswer.quiz.prompt)} />
                </div>
              </div>
            ) : completed ? (
              <div className="rounded-3xl border border-[#d9c7fb] bg-[#eee5ff] p-6 sm:p-9">
                <div role="status">
                  <h2 ref={quizHeading} tabIndex={-1} className="text-2xl font-bold">{review ? "오답 복습 완료" : "퀴즈 완료"}</h2>
                  <p className="mt-3 text-lg"><b className="text-[#482788]">{round.length}문제 중 {round.length - misses.length}문제</b>를 맞혔어요.</p>
                  <p className="mt-2 text-[#574a70]">{misses.length ? `틀린 ${misses.length}문제만 골라 다시 풀 수 있어요.` : "이번에 푼 문제를 모두 맞혔어요."}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {misses.length > 0 && <button type="button" className={primary} onClick={() => { moveQuizFocus.current = true; startQuiz(misses); }}>오답만 다시 풀기</button>}
                  <button type="button" className={outline} onClick={() => showArchive("current")}>문제 다시보기</button>
                  <button type="button" className={outline} onClick={() => { moveQuizFocus.current = true; restartQuiz(); }}>{quizFilter ? "체크한 퀴즈 처음부터" : topic === -1 ? "전체 퀴즈 다시 섞기" : "단원 퀴즈 처음부터"}</button>
                </div>
              </div>
            ) : quiz ? (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm font-bold text-[#574a70]">
                  <div className="flex flex-wrap gap-x-3 gap-y-1"><span>{review ? "오답 복습" : topics[quiz.topic]}</span><span className="tabular-nums">{quizIndex + 1} / {round.length} 문제</span></div>
                  <div className="flex flex-wrap gap-2">
                    <GrammarReference topic={quiz.topic} prompt={quiz.prompt} note={quiz.note} />
                    <CheckButton checked={marks.quiz.has(quiz.prompt)} onClick={() => toggleMark("quiz", quiz.prompt)} />
                  </div>
                </div>
                <progress aria-label="푼 문제 수" value={answers.length} max={round.length} className="mb-3 block h-1.5 w-full overflow-hidden rounded-full bg-[#eee5ff] [&::-moz-progress-bar]:bg-[#5635a7] [&::-webkit-progress-bar]:bg-[#eee5ff] [&::-webkit-progress-value]:bg-[#5635a7]" />
                <div className="rounded-3xl border border-[#e5dff2] bg-white p-5 sm:p-8">
                  <h2 ref={quizHeading} tabIndex={-1} className="mb-4 text-xl font-bold leading-snug tracking-heading text-pretty sm:text-2xl">{quiz.prompt}</h2>
                  {!answer ? (
                    <ol className="grid gap-2">
                      {quiz.options.map((option, index) => (
                        <li key={option}><button type="button" onClick={() => setAnswers((current) => current.length === quizIndex ? [...current, { quiz, selected: index }] : current)} className={`${optionRow} cursor-pointer border-[#e5dff2] bg-[#faf8ff] text-[#211345] hover:bg-[#f1e9ff]`}>
                          <ChoiceText option={option} index={index} />
                        </button></li>
                      ))}
                    </ol>
                  ) : (
                    <div id="quiz-feedback" ref={quizFeedback} tabIndex={-1} className="rounded-xl">
                      <AnswerReview answer={answer} expanded={expanded} />
                    </div>
                  )}
                </div>
                {answer && <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <button type="button" aria-expanded={expanded} aria-controls="quiz-feedback" className={outline} onClick={() => setExpanded(!expanded)}>{expanded ? "보기 접기" : "문제 다시보기"}</button>
                  <div className="flex flex-wrap items-center gap-2">
                    <button type="button" className={`${outline} text-xs`} onClick={() => showArchive("previous")}>이전 퀴즈 다시보기</button>
                    <button type="button" className={primary} onClick={() => {
                      if (!remaining.length) finishQuiz();
                      else {
                        moveQuizFocus.current = true;
                        setExpanded(false);
                        setQuizIndex(quizIndex + 1);
                      }
                    }}>{remaining.length ? "다음 문제" : "결과 보기"}</button>
                  </div>
                </div>}
              </div>
            ) : (
              <div className="rounded-3xl border border-[#e5dff2] bg-white p-6">
                <h2 ref={quizHeading} tabIndex={-1} className="text-xl font-bold">{answers.length ? "남은 문제가 없어요" : review ? "복습할 오답이 없어요" : "체크한 퀴즈가 없어요"}</h2>
                <p className="mt-2 text-[#574a70]">{answers.length ? "지금까지 푼 문제의 결과를 볼 수 있어요." : "전체 퀴즈에서 다시 보고 싶은 문제에 복습 체크를 해 보세요."}</p>
                {answers.length ? <button type="button" className={`${primary} mt-4`} onClick={finishQuiz}>결과 보기</button>
                  : <button type="button" className={`${outline} mt-4`} onClick={toggleFilter}>전체 퀴즈 보기</button>}
              </div>
            )}
          </section>
        </div>
        <footer className="mt-10 overflow-x-auto border-t border-[#e5dff2] pt-4 text-xs whitespace-nowrap text-[#574a70]">출처 : 이 프로그램은 정영웅님의 스페인어 문법 정리자료를 토대로 하였음</footer>
      </main>
    </div>
  );
}
