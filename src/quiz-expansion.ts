import { usagePractice } from "./quiz-usage";

type Practice = readonly [prompt: string, answer: string, wrong1: string, wrong2: string, wrong3: string, note: string];
type Forms = readonly [string, string, string, string, string, string];
type Commands = readonly [string, string, string, string, string];
type Contexts = readonly [string, string, string];
const subjects = ["yo", "tú", "ella", "nosotros", "vosotros", "ellos"];
const recipients = ["tú", "usted", "nosotros", "vosotros", "ustedes"];

function alternatives(forms: readonly string[], index: number): [string, string, string] {
  const rotated = [...forms.slice(index + 1), ...forms.slice(0, index)];
  const [one, two, three] = [...new Set(rotated.filter((form) => form !== forms[index]))];
  return [one, two, three];
}

function drill(verb: string, tense: string, frames: Contexts, forms: Forms, rule: string): Practice[] {
  return forms.map((answer, i) => [
    `${verb} · ${tense}: ${frames[i % frames.length].replace("{주어}", subjects[i])}`,
    answer, ...alternatives(forms, i), `${rule} 여기서는 ${subjects[i]}에 맞춰 ${answer}를 써요.`,
  ]);
}

function imperative(verb: string, positive: Commands, negative: Commands, phrases: Contexts, negatives: readonly number[]): Practice[] {
  return recipients.map((person, i) => {
    const isNegative = negatives.includes(i);
    const forms = isNegative ? negative : positive;
    const answer = forms[i];
    const decoys = alternatives(forms, i);
    return [
      `${verb} · ${person} ${isNegative ? "부정" : "긍정"} 명령: ${isNegative ? "No " : ""}___ ${phrases[i % phrases.length]}.`,
      answer, ...decoys, `${person}에게 ${isNegative ? `금지하거나 말릴 때는 no + 접속법 현재형인 no ${answer}` : `긍정 명령을 할 때는 ${answer}`}를 써요.`,
    ];
  });
}

export const quizExpansion = {
  present: [
    ...drill("buscar", "직설법 현재", ["Normalmente {주어} ___ noticias en internet.", "Cada lunes {주어} ___ libros en la biblioteca.", "A menudo {주어} ___ una mesa libre."], ["busco", "buscas", "busca", "buscamos", "buscáis", "buscan"], "buscar는 직설법 현재에서 어간 busc-에 -ar 동사 어미를 붙여요."),
    ...drill("beber", "직설법 현재", ["En verano {주어} ___ mucha agua.", "Por la mañana {주어} ___ té.", "Con la cena {주어} ___ leche."], ["bebo", "bebes", "bebe", "bebemos", "bebéis", "beben"], "beber는 규칙 -er 동사예요."),
    ...drill("recibir", "직설법 현재", ["Cada mes {주어} ___ una carta.", "Los lunes {주어} ___ un informe.", "Cada tarde {주어} ___ varios mensajes."], ["recibo", "recibes", "recibe", "recibimos", "recibís", "reciben"], "recibir는 규칙 -ir 동사예요. nosotros와 vosotros에는 -imos와 -ís를 써요."),
    ...drill("preferir", "직설법 현재", ["Para desayunar {주어} ___ fruta.", "En invierno {주어} ___ el té caliente.", "Normalmente {주어} ___ un asiento cerca de la ventana."], ["prefiero", "prefieres", "prefiere", "preferimos", "preferís", "prefieren"], "preferir는 어간에 강세가 있을 때 e가 ie로 바뀌지만 nosotros와 vosotros는 prefer-를 유지해요."),
    ...drill("ver", "직설법 현재완료", ["Esta semana {주어} ya ___ el primer episodio.", "Hoy {주어} ___ a Laura en la biblioteca.", "Este mes {주어} ___ dos películas."], ["he visto", "has visto", "ha visto", "hemos visto", "habéis visto", "han visto"], "현재형 haber에 불규칙 과거분사 visto를 붙여요."),
  ],
  past: [
    ...drill("buscar", "직설법 단순과거", ["Ayer {주어} ___ las llaves.", "El lunes pasado {주어} ___ una dirección.", "Anoche {주어} ___ un taxi."], ["busqué", "buscaste", "buscó", "buscamos", "buscasteis", "buscaron"], "buscar의 yo 단순과거는 e 앞에서 c가 qu로 바뀌어 busqué가 돼요."),
    ...drill("traducir", "직설법 단순과거", ["Ayer {주어} ___ el primer párrafo.", "El mes pasado {주어} ___ un cuento.", "El lunes {주어} ___ dos páginas."], ["traduje", "tradujiste", "tradujo", "tradujimos", "tradujisteis", "tradujeron"], "traducir의 단순과거 어간은 traduj-이며 3인칭 복수 어미는 -eron이에요."),
    ...drill("leer", "직설법 불완료과거", ["En aquellos años {주어} ___ en el tren todas las mañanas.", "Por entonces {주어} ___ novelas cada noche.", "Antes {주어} ___ el periódico los domingos."], ["leía", "leías", "leía", "leíamos", "leíais", "leían"], "과거에 반복되던 독서는 불완료과거로 나타내고, leer의 어간 뒤에 -ía 계열 어미를 붙여요."),
    ...drill("ir", "직설법 불완료과거", ["Antes {주어} ___ a la playa cada verano.", "En aquella época {주어} ___ al mercado a pie.", "Por entonces {주어} ___ a clase los sábados."], ["iba", "ibas", "iba", "íbamos", "ibais", "iban"], "ir의 불완료과거는 불규칙이며 nosotros형 íbamos에 악센트를 써요."),
    ...drill("poner", "직설법 과거완료", ["Antes de que llegara Ana, {주어} ya ___ la mesa.", "Cuando abrió la oficina, {주어} ya ___ los carteles.", "Antes de la reunión, {주어} ya ___ los papeles en orden."], ["había puesto", "habías puesto", "había puesto", "habíamos puesto", "habíais puesto", "habían puesto"], "과거완료는 haber의 불완료과거에 불규칙 과거분사 puesto를 붙여 만들어요."),
  ],
  future: [
    ...drill("abrir", "직설법 단순미래", ["Mañana {주어} ___ la tienda a las nueve.", "El próximo lunes {주어} ___ la oficina más temprano.", "Dentro de un minuto {주어} ___ la puerta."], ["abriré", "abrirás", "abrirá", "abriremos", "abriréis", "abrirán"], "단순미래는 동사원형 abrir에 미래 어미를 붙여요."),
    ...drill("salir", "직설법 단순미래", ["Mañana {주어} ___ de casa antes del amanecer.", "El viernes {주어} ___ del trabajo a las cinco.", "Después de comer {주어} ___ a pasear."], ["saldré", "saldrás", "saldrá", "saldremos", "saldréis", "saldrán"], "salir의 단순미래 어간은 saldr-예요."),
    ...drill("escribir", "직설법 미래완료", ["Para el viernes {주어} ya ___ el informe.", "Para mañana {주어} ya ___ dos páginas.", "Antes del lunes {주어} ya ___ todas las invitaciones."], ["habré escrito", "habrás escrito", "habrá escrito", "habremos escrito", "habréis escrito", "habrán escrito"], "미래의 기준 시점까지 끝날 일을 나타낼 때 haber의 단순미래형에 escrito를 붙여요."),
    ...drill("querer", "단순조건법(가정미래)", ["En su lugar, {주어} ___ saber la verdad.", "Con más tiempo, {주어} ___ visitar el museo.", "Si fuera gratis, {주어} ___ probarlo."], ["querría", "querrías", "querría", "querríamos", "querríais", "querrían"], "querer는 어간 querr-에 -ía 계열 어미를 붙여요."),
    ...drill("hacer", "조건법 완료(가정미래 완료)", ["De haber tenido los ingredientes, {주어} ___ la cena.", "Con más tiempo, {주어} ___ el trabajo ayer.", "De haber sido posible, {주어} ___ una copia."], ["habría hecho", "habrías hecho", "habría hecho", "habríamos hecho", "habríais hecho", "habrían hecho"], "실현되지 않은 과거 결과는 haber의 조건형과 과거분사 hecho로 나타낼 수 있어요."),
  ],
  commands: [
    ...imperative("mirar", ["mira", "mire", "miremos", "mirad", "miren"], ["mires", "mire", "miremos", "miréis", "miren"], ["por la ventana", "la pantalla", "hacia la salida"], [1, 3]),
    ...imperative("beber", ["bebe", "beba", "bebamos", "bebed", "beban"], ["bebas", "beba", "bebamos", "bebáis", "beban"], ["agua fría", "agua durante la pausa", "de esa botella"], [0, 4]),
    ...imperative("escribir", ["escribe", "escriba", "escribamos", "escribid", "escriban"], ["escribas", "escriba", "escribamos", "escribáis", "escriban"], ["en esta hoja", "con lápiz", "en la pizarra"], [2, 4]),
    ...imperative("poner", ["pon", "ponga", "pongamos", "poned", "pongan"], ["pongas", "ponga", "pongamos", "pongáis", "pongan"], ["el vaso aquí", "las bolsas en el suelo", "la música tan alta"], [1, 2]),
    ...imperative("decir", ["di", "diga", "digamos", "decid", "digan"], ["digas", "diga", "digamos", "digáis", "digan"], ["nada todavía", "la respuesta en voz alta", "la verdad"], [0, 3]),
  ],
  subjunctive: [
    ...drill("cerrar", "접속법 현재", ["Es mejor que {주어} ___ la puerta.", "Es posible que {주어} ___ la ventana esta tarde.", "Es importante que {주어} ___ bien la caja."], ["cierre", "cierres", "cierre", "cerremos", "cerréis", "cierren"], "cerrar는 접속법 현재에서 강세가 있는 어간의 e가 ie로 바뀌어요."),
    ...drill("elegir", "접속법 현재", ["Es necesario que {주어} ___ un solo número.", "Es conveniente que {주어} ___ un asiento.", "Es mejor que {주어} ___ otro color."], ["elija", "elijas", "elija", "elijamos", "elijáis", "elijan"], "elegir의 직설법 현재 yo형 elijo에서 -o를 빼고 접속법 어미를 붙여요."),
    ...drill("hacer", "접속법 불완료과거(-ra형)", ["Era importante que {주어} ___ una copia.", "El director quería que {주어} ___ el informe.", "Era mejor que {주어} ___ una pausa."], ["hiciera", "hicieras", "hiciera", "hiciéramos", "hicierais", "hicieran"], "hicieron의 -ron을 빼고 -ra 계열 어미를 붙여요."),
    ...drill("resolver", "접속법 현재완료", ["Es posible que {주어} ya ___ el problema.", "Me alegra que {주어} ya ___ el misterio.", "Es una suerte que {주어} ya ___ la duda."], ["haya resuelto", "hayas resuelto", "haya resuelto", "hayamos resuelto", "hayáis resuelto", "hayan resuelto"], "haber의 접속법 현재형에 불규칙 과거분사 resuelto를 붙여요."),
    ...drill("romper", "접속법 과거완료(-ra형)", ["Dudaban que {주어} ___ el vaso antes de la cena.", "Les sorprendió que {주어} ___ el papel antes de la reunión.", "No creían que {주어} ___ aquella taza."], ["hubiera roto", "hubieras roto", "hubiera roto", "hubiéramos roto", "hubierais roto", "hubieran roto"], "haber의 접속법 불완료과거형에 불규칙 과거분사 roto를 붙여요."),
  ],
  ...usagePractice,
};
