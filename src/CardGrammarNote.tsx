import content from "./card-grammar-notes.json";
import { verbExpressionLessons } from "./study-verb-expressions";

type GrammarNote = readonly [title: string, explanation: string, example: string, translation: string];

const notes = new Map<string, GrammarNote>([
  ...Object.entries<string[]>(content).map(([question, [title, explanation, example, translation]]): [string, GrammarNote] => [question, [title, explanation, example, translation]]),
  ...verbExpressionLessons.map(({ card, extra }): [string, GrammarNote] => [card.question, extra]),
]);

export function getCardGrammarNote(question: string) {
  return notes.get(question);
}

export default function CardGrammarNote({ note }: { note: GrammarNote }) {
  const [title, explanation, example, translation] = note;
  const meanings = translation.split(" / ");
  return <section aria-labelledby="related-grammar-title" className="rounded-xl border border-[#d9cfee] bg-white/80 px-4 py-4 [overflow-wrap:anywhere] sm:px-5">
    <h2 id="related-grammar-title" className="text-sm font-bold text-[#5635a7]">함께 보는 문법</h2>
    <p className="mt-2 text-base font-extrabold text-pretty text-[#211345]">{title}</p>
    <p className="mt-1 max-w-[52ch] text-sm leading-relaxed text-[#574a70]">{explanation}</p>
    <div className="mt-3 space-y-2 border-t border-[#e5dff2] pt-3 text-sm leading-relaxed">
      {example.split(" / ").map((sentence, index) => <div key={index}>
        <p lang="es" className="font-bold text-[#482788]">{sentence}</p>
        <p className="text-[#574a70]">{meanings[index]}</p>
      </div>)}
    </div>
  </section>;
}
