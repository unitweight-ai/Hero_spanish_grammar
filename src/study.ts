import { extraByTopic } from "./study-extra";
import { quizPractice } from "./quiz-practice";
import { quizExpansion } from "./quiz-expansion";
import { addedCards } from "./study-card-expansion";
import { expansionCards, expansionQuizzes } from "./study-expansion";
import { verbExpressionExercises, verbExpressionLessons } from "./study-verb-expressions";
import type { GrammarLocation } from "./grammar-locations";
import translations from "./study-translations.json";

const cardTranslations = new Map<string, string>(Object.entries(translations.cards));
const quizTranslations = new Map<string, readonly [string, string]>(
  Object.entries<string[]>(translations.quizzes).map(([prompt, [sentence, meaning]]) => [prompt, [sentence, meaning]]),
);

type Topic = keyof typeof extraByTopic;
const labels = {
  present: "직설법 현재",
  past: "직설법 과거",
  future: "직설법 미래",
  commands: "명령법",
  subjunctive: "접속법",
  hypothetical: "가정문",
  essentials: "기타 필수 문법",
} satisfies Record<Topic, string>;
const topicOrder = Object.keys(labels) as Topic[];
export const topics = topicOrder.map((key) => labels[key]);

export const cardComparisons: Readonly<Partial<Record<string, { title: string; examples: readonly (readonly [string, string])[] }>>> = {
  "limpísimo는 비교 대상이 필요한 최상급인가요?": {
    title: "다른 절대최상급과 비교",
    examples: [
      ["rápido → rapidísimo", "매우 빠른"],
      ["caro → carísimo", "매우 비싼"],
      ["rico → riquísimo", "매우 맛있는"],
    ],
  },
};

type Card = { topic: number; question: string; answer: string; note: string; example: string; translation?: string; reference?: GrammarLocation };
type Quiz = { prompt: string; options: string[]; correct: number; note?: string };
type Item = Omit<Card, "topic"> & { topic: Topic; quiz?: Quiz };

function card(topic: Topic, question: string, answer: string, note: string, example: string, quiz?: Quiz): Item {
  return { topic, question, answer, note, example, quiz };
}

const coreCards = [
  card("past", "단순과거는 어떤 사건에 쓰나요?", "과거에 끝난 사건", "ayer, anoche처럼 끝난 과거 시점과 함께 자주 써요. hablar의 yo 단순과거형은 hablé예요.", "Ayer hablé con ella.",
    { prompt: "어제 그녀와 한 번 이야기했어요. Ayer ___ con ella.", options: ["hablaba", "hablé", "hablaré", "hablo"], correct: 1 }),
  card("past", "불완료과거는 어떤 상황에 쓰나요?", "과거의 습관, 진행 중인 행동, 배경 묘사", "반복된 습관이나 한 장면의 배경을 보여 줄 때 써요. solía + 동사원형도 과거 습관을 나타내요.", "De niño, iba a la piscina todos los sábados.",
    { prompt: "어린 시절의 습관을 나타내는 형태는? De niño, ___ a la piscina todos los sábados.", options: ["fui", "iré", "voy", "iba"], correct: 3 }),
  card("past", "ir와 ser의 단순과거 변화형은?", "fui, fuiste, fue, fuimos, fuisteis, fueron", "두 동사의 단순과거 활용형이 같아요. 문맥을 보고 ‘가다’인지 ‘~이다’인지 판단해요.", "El año pasado fuimos a la piscina.",
    { prompt: "Laura fue médica.에서 fue는 어느 동사에서 왔나요?", options: ["ir", "ser", "estar", "hacer"], correct: 1 }),
  card("future", "venir의 yo 단순미래형은?", "vendré", "venir는 원형에 바로 어미를 붙이지 않고 불규칙 어간 vendr-를 써요.", "Mañana vendré.",
    { prompt: "venir의 yo 단순미래형으로 빈칸을 채우세요. Mañana ___.", options: ["vendré", "veniré", "vendría", "vengo"], correct: 0 }),
  card("future", "Volverán과 volverían의 기준 시점은 어떻게 다른가요?", "volverán은 현재에서 본 미래, volverían은 과거에서 본 미래를 나타낼 수 있어요.", "지금 내다보는 일에는 단순미래 volverán을 써요. 과거에 말했던 미래라면 단순조건법(가정미래) volverían을 쓸 수 있어요.", "Volverán en Navidad. / Dijeron que volverían en Navidad.",
    { prompt: "지금 내다보는 미래 ‘그들은 12월에 돌아올 거예요.’를 단순미래로 쓰면?", options: ["Volvieron en diciembre.", "Volvían en diciembre.", "Dijeron que volverían en diciembre.", "Volverán en diciembre."], correct: 3 }),
  card("present", "직설법 현재완료는 어떻게 만들어요?", "haber의 직설법 현재형 + 과거분사", "he, has, ha, hemos, habéis, han을 써요. vosotros/as에는 habéis를 써요. haber와 결합하는 과거분사는 성·수에 따라 바뀌지 않아요.", "Hoy he escrito una carta. / ¿Habéis visto la película?",
    { prompt: "직설법 현재완료로 빈칸을 채우세요. Hoy he ___ una carta.", options: ["escribir", "escribiendo", "escrito", "escrita"], correct: 2 }),
  card("past", "직설법 과거완료는 어떻게 만들고 언제 써요?", "haber의 불완료과거형 + 과거분사", "과거의 기준 시점보다 먼저 끝난 일을 나타내요. 예문에서 도착보다 떠난 일이 먼저예요.", "Cuando llegué, ya habían salido.",
    { prompt: "내가 도착했을 때 그들은 이미 떠났어요. Cuando llegué, ya ___.", options: ["han salido", "habían salido", "habrán salido", "salen"], correct: 1 }),
  card("future", "직설법 미래완료를 만드는 공식은?", "haber의 미래형 + 과거분사", "미래의 기준 시점까지 끝날 일을 말하거나, 이미 일어난 일을 추측할 때 써요.", "Para mañana habré terminado el trabajo.",
    { prompt: "‘내일까지 그 일을 끝냈을 거예요.’를 yo의 미래완료로 표현하면?", options: ["Para mañana habré terminado el trabajo.", "Para mañana habría terminado el trabajo.", "Mañana terminaré el trabajo.", "Ayer había terminado el trabajo."], correct: 0 }),
  card("present", "hacer, poner, abrir의 불규칙 과거분사는?", "hecho, puesto, abierto", "규칙형은 -ar에 -ado, -er와 -ir에 -ido를 붙이지만 이 세 동사는 따로 외워요.", "La puerta está abierta.",
    { prompt: "세 가지 불규칙 과거분사가 모두 맞는 보기를 고르세요. (hacer / poner / abrir)", options: ["hecho / ponido / abierto", "hacido / puesto / abrido", "hecho / puesto / abrido", "hecho / puesto / abierto"], correct: 3 }),
  card("present", "estar + 과거분사와 ser + 과거분사의 차이는?", "estar는 상태, ser는 행위에 초점", "está abierta는 열려 있는 상태예요. ser 수동문에서는 por로 행위자를 나타낼 수 있어요.", "La puerta está abierta. / El pan fue cortado por Juan.",
    { prompt: "누가 문을 열었는지가 아니라 ‘문이 지금 열려 있어요’라는 상태만 말하려면?", options: ["La puerta fue abierta por Ana.", "Ana abrió la puerta.", "La puerta se abrirá.", "La puerta está abierta."], correct: 3 }),
  card("commands", "hacer의 긍정 tú 명령은?", "Haz", "긍정 tú 명령에서 hacer는 불규칙이에요. 목적격 대명사 lo를 붙이면 Hazlo가 돼요.", "Hazlo ahora.",
    { prompt: "친구에게 ‘지금 그걸 해’라고 하려면?", options: ["Hazlo ahora.", "Hagas lo ahora.", "No lo hagas ahora.", "Hacerlo ahora."], correct: 0 }),
  card("commands", "venir의 부정 tú 명령은?", "No vengas", "부정 tú 명령은 no + 접속법 현재 tú형이에요. 긍정 명령 Ven과 구별해요.", "No vengas todavía.",
    { prompt: "‘아직 오지 마’에 맞는 표현은?", options: ["No ven todavía.", "No vienes todavía.", "No vengas todavía.", "No venga todavía."], correct: 2 }),
  card("commands", "명령문에서 대명사의 위치는?", "긍정은 동사 뒤에 붙이고, 부정은 동사 앞에 둬요.", "Dímelo는 ‘내게 그걸 말해 줘’, No me lo digas는 ‘내게 그걸 말하지 마’예요.", "Dímelo. / No me lo digas.",
    { prompt: "친구에게 ‘내게 그걸 말하지 마’라고 하려면?", options: ["No dígamelo.", "No me lo digas.", "No digas me lo.", "Dímelo."], correct: 1 }),
  card("subjunctive", "규칙 동사의 접속법 현재 어미는 어떻게 달라져요?", "-ar는 e 계열, -er와 -ir는 a 계열", "보통 직설법 현재 yo형에서 -o를 빼고 반대 계열 어미를 붙여요. 예: hablo → hable, vivo → viva.", "Espero que hables con ella.",
    { prompt: "둘 다 tú의 접속법 현재형인 것은? (hablar / vivir)", options: ["hablas / vives", "hablas / vivas", "hables / vivas", "hables / vives"], correct: 2 }),
  card("subjunctive", "권유나 바람을 나타내는 que절에는 무엇을 쓰나요?", "접속법", "다른 사람의 행동을 권유하거나 바라면 que절에 접속법을 써요. proponer, aconsejar 등이 단서예요.", "Propongo que vayamos juntos.",
    { prompt: "‘함께 가자고 제안해요.’ Propongo que ___ juntos.", options: ["vamos", "iremos", "fuimos", "vayamos"], correct: 3 }),
  card("subjunctive", "누군지 정해지지 않은 사람을 찾는 형용사절에서는?", "형용사절에 접속법을 써요.", "영어를 잘하는 학생이면 누구든 된다는 뜻이에요. 특정해서 알고 있는 학생을 가리키면 직설법을 쓸 수 있어요.", "Busco un estudiante que hable bien inglés.",
    { prompt: "아직 특정하지 않은 학생을 찾고 있어요. Busco un estudiante que ___ bien inglés.", options: ["hable", "habla", "habló", "hablará"], correct: 0 }),
  card("subjunctive", "아직 일어나지 않은 일을 hasta que로 말할 때는?", "시간절에 접속법을 써요.", "예문에서는 그 사람이 아직 오지 않았어요. 이미 일어난 일이나 반복되는 사실이면 직설법을 쓸 수 있어요.", "La esperaré hasta que venga.",
    { prompt: "그녀가 올 때까지 기다릴 거예요. La esperaré hasta que ___.", options: ["viene", "vino", "venga", "vendrá"], correct: 2 }),
  card("subjunctive", "접속법 불완료과거의 -ra형은 어떻게 만들어요?", "단순과거 ellos형에서 -ron을 빼고 -ra 계열 어미를 붙여요.", "vinieron → vinie- → viniera. -ras는 tú형이고, -se 계열도 쓸 수 있어요.", "Era importante que vinieras.",
    { prompt: "venir의 tú 접속법 불완료과거(-ra형)는?", options: ["vengas", "vinieras", "venías", "viniste"], correct: 1 }),
  card("subjunctive", "접속법 현재완료는 어떻게 만들어요?", "haber의 접속법 현재형 + 과거분사", "이미 일어난 일에 대한 현재의 기쁨, 의심 등을 말할 때 써요. hayas는 tú에 맞는 형태예요.", "Me alegra que hayas venido.",
    { prompt: "‘네가 벌써 돌아와서 기뻐.’ 접속법 현재완료를 넣으세요. Me alegra que ya ___ vuelto. (tú)", options: ["hayas", "has", "haya", "habías"], correct: 0 }),
  card("subjunctive", "과거의 불신보다 더 앞선 사건을 어떻게 나타내나요?", "접속법 과거완료: hubiera 계열 + 과거분사", "완료했다는 일이 믿지 않았다는 과거 시점보다 앞서요. tú형은 hubieras예요.", "No creía que ya hubieras encontrado la solución.",
    { prompt: "그때는 네가 이미 끝냈으리라고 믿지 않았어. 접속법 과거완료를 넣으세요. No creía que ya ___ terminado. (tú)", options: ["hayas", "habías", "habrías", "hubieras"], correct: 3 }),
  card("hypothetical", "현재 사실과 반대되는 가정문의 공식은?", "Si + 접속법 불완료과거, 단순조건법(가정미래)", "지금 돈이 많지 않지만, 많다면 집을 사겠다는 가정이에요.", "Si tuviera mucho dinero, compraría una casa.",
    { prompt: "Si tuviera mucho dinero, ___ una casa. (현재 사실과 반대되는 가정)", options: ["compré", "compraré", "habría comprado", "compraría"], correct: 3 }),
  card("hypothetical", "과거 사실과 반대되는 가정문의 공식은?", "Si + 접속법 과거완료, 조건법 완료(가정미래 완료)", "과거에 다른 행동을 했다면 과거 결과도 달랐을 거라고 말해요.", "Si hubiera tenido valor, le habría pedido una cita.",
    { prompt: "용기를 냈더라면 데이트를 신청했을 텐데. Si hubiera tenido valor, le ___ una cita.", options: ["habría pedido", "pediré", "he pedido", "hubiera pedir"], correct: 0 }),
  card("hypothetical", "과거의 가정에 현재의 결과를 붙이는 공식은?", "Si + 접속법 과거완료, 단순조건법(가정미래)", "과거에 다른 일이 있었다면 지금의 상황이 어떨지를 말해요.", "Si hubiera tenido valor, ahora ella estaría a mi lado.",
    { prompt: "‘과거의 반대 가정 → 현재의 가상 결과’의 시제 조합은?", options: ["접속법 불완료과거 → 단순조건법(가정미래)", "접속법 과거완료 → 단순조건법(가정미래)", "접속법 과거완료 → 조건법 완료(가정미래 완료)", "직설법 현재 → 단순미래"], correct: 1 }),
  card("hypothetical", "como si로 ‘마치 ~인 것처럼’을 말할 때는?", "접속법 불완료과거 또는 접속법 과거완료", "말하는 상황과 동시에 그런 것처럼 꾸미면 estuviera, 그보다 앞선 일을 말하면 hubiera estado를 쓸 수 있어요.", "Como si estuviera feliz. / Como si hubiera estado feliz.",
    { prompt: "‘그때 행복했던 것처럼’이 아니라 ‘지금 행복한 것처럼’에 맞는 표현은?", options: ["Como si hubiera estado feliz.", "Como si está feliz.", "Como si estuviera feliz.", "Como si estaría feliz."], correct: 2 }),
  card("essentials", "gustar류 동사는 무엇에 맞춰 단수·복수를 정하나요?", "좋아하는 대상, 즉 문법상 주어", "Me는 간접목적어라서 동사 수를 정하지 않아요. la música는 단수, los libros는 복수예요.", "Me gusta la música. / Me gustan los libros.",
    { prompt: "책을 좋아해요. Me ___ los libros.", options: ["gusta", "gusto", "gustan", "gustas"], correct: 2 }),
  card("essentials", "수동의 se와 비인칭 se는 어떻게 구별해요?", "수동의 se는 주어와 수 일치, 비인칭 se는 3인칭 단수", "Se venden casas에서 casas가 복수 주어예요. No se fuma aquí는 행위자를 특정하지 않는 비인칭 표현이에요.", "Se venden casas. / No se fuma aquí.",
    { prompt: "수동의 se로 ‘주택을 판매합니다’를 표현하면?", options: ["Se vende casas.", "Se venden casas.", "Se vendes casas.", "Se vendemos casas."], correct: 1 }),
  card("essentials", "현재진행형의 공식은?", "estar + 현재분사(gerundio)", "규칙형은 -ar에 -ando, -er와 -ir에 -iendo를 붙여요. limpiar의 현재분사는 limpiando예요.", "Ellos están limpiando la casa.",
    { prompt: "‘그들은 지금 집을 청소하고 있어요.’ Ellos están ___ la casa.", options: ["limpiando", "limpiado", "limpiarán", "limpando"], correct: 0 }),
];

function multipleChoice(prompt: string, key: string, decoys: readonly string[]): Quiz {
  // Vary the answer position without changing it in the error-review round.
  const hash = Array.from(prompt).reduce((value, char) => (Math.imul(value, 31) + char.charCodeAt(0)) | 0, 0);
  const correct = (hash ^ (hash >>> 16)) & 3;
  const options = [...decoys];
  options.splice(correct, 0, key);
  return { prompt, options, correct };
}

export const cards = topicOrder.flatMap<Card & { quiz?: Quiz }>((topic, index) => [
  ...coreCards.filter((entry) => entry.topic === topic).map((entry) => ({ ...entry, topic: index })),
  ...extraByTopic[topic].map(([question, answer, note, example, prompt, key, one, two, three, quizNote]) => ({
    ...card(topic, question, answer, note, example, { ...multipleChoice(prompt, key, [one, two, three]), note: quizNote }), topic: index,
  })),
  ...addedCards[topic].map((entry) => ({ ...entry, topic: index })),
  ...(expansionCards[topic] ?? []).map(([question, answer, note, example, translation]) => ({
    ...card(topic, question, answer, note, example), topic: index, translation,
  })),
  ...(topic === "essentials" ? verbExpressionLessons.map(({ card }) => ({ ...card, topic: index })) : []),
]).map((entry) => ({ ...entry, translation: entry.translation ?? cardTranslations.get(entry.example) }));

export const quizzes = [
  ...cards.flatMap(({ quiz, topic, note }) => quiz ? [{ topic, ...quiz, note: quiz.note ?? note }] : []),
  ...topicOrder.flatMap((key, topic) => [...quizPractice[key], ...quizExpansion[key], ...(expansionQuizzes[key] ?? [])].map(([prompt, answer, wrong1, wrong2, wrong3, note]) => ({
    topic, ...multipleChoice(prompt, answer, [wrong1, wrong2, wrong3]), note,
  }))),
].map((entry) => ({ ...entry, translation: quizTranslations.get(entry.prompt) })).concat(
  verbExpressionExercises.map(([prompt, key, one, two, three, note, sentence, meaning]) => ({
    ...multipleChoice(prompt, key, [one, two, three]), topic: topicOrder.indexOf("essentials"), note,
    translation: [sentence, meaning] as const,
  })),
);
