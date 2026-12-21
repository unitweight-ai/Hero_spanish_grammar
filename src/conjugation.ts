const sixPeople = ["yo", "tú", "él / ella / usted", "nosotros/as", "vosotros/as", "ellos / ellas / ustedes"];
const commandPeople = ["tú", "usted", "nosotros/as", "vosotros/as", "ustedes"];

export type Paradigm = { verb: string; rows: { person: string; form: string }[] };
type Conjugation = { question: string; title: string; forms: Paradigm[]; comparison?: Paradigm[]; comparisonTitle?: string; rule?: string };

function table(verb: string, forms: string, command = false): Paradigm {
  return { verb, rows: forms.split("|").map((form, i) => ({ person: (command ? commandPeople : sixPeople)[i], form })) };
}

function regular(verb: string, endings: string, keepInfinitive = false): Paradigm {
  const stem = keepInfinitive ? verb : verb.slice(0, -2);
  return table(verb, endings.split(" ").map((ending) => stem + ending).join("|"));
}

function command(verb: string, forms: string, negative = false): Paradigm {
  return table(verb, negative ? forms.split("|").map((form) => `no ${form}`).join("|") : forms, true);
}

function study(verbs: string, tense: string, forms: Paradigm[], rule?: string, comparison?: Paradigm[], comparisonTitle?: string): Conjugation {
  return { question: `${verbs}: ${tense}의 인칭별 활용형은?`, title: `${tense} 인칭별 활용`, forms, comparison, comparisonTitle, rule };
}

const presentAr = regular("hablar", "o as a amos áis an");
const presentEr = regular("comer", "o es e emos éis en");
const presentIr = regular("vivir", "o es e imos ís en");
const pastEr = regular("comer", "í iste ió imos isteis ieron");
const pastIr = regular("vivir", "í iste ió imos isteis ieron");
const imperfectAr = regular("hablar", "aba abas aba ábamos abais aban");
const imperfectEr = regular("comer", "ía ías ía íamos íais ían");
const futureEndings = "é ás á emos éis án";
const conditionalEndings = "ía ías ía íamos íais ían";
const futureTitle = "직설법 단순미래 인칭별 활용";
const conditionalTitle = "조건미래(가정미래) 인칭별 활용";
const haberPresent = table("haber", "he|has|ha|hemos|habéis|han");
const haberImperfect = table("haber", "había|habías|había|habíamos|habíais|habían");
const haberFuture = table("haber", "habré|habrás|habrá|habremos|habréis|habrán");
const haberConditional = table("haber", "habría|habrías|habría|habríamos|habríais|habrían");
const haberSubPresent = table("haber", "haya|hayas|haya|hayamos|hayáis|hayan");
const haberSubPast = table("haber", "hubiera|hubieras|hubiera|hubiéramos|hubierais|hubieran");
const subAr = regular("hablar", "e es e emos éis en");
const subEr = regular("comer", "a as a amos áis an");
const subIr = regular("vivir", "a as a amos áis an");
const subPastAr = regular("hablar", "ara aras ara áramos arais aran");
const subPastEr = regular("comer", "iera ieras iera iéramos ierais ieran");
const posRule = "긍정 명령에서 규칙 tú형은 직설법 현재 3인칭 단수와 같아요. vosotros형은 동사원형 끝의 -r을 -d로 바꿔요. 나머지 인칭은 접속법 현재형을 써요.";
const negRule = "부정 명령은 no + 접속법 현재형이에요.";
const raRule = "직설법 단순과거 ellos형에서 -ron을 빼고 -ra, -ras, -ra, -ramos, -rais, -ran을 붙여요. nosotros형은 -ramos 앞 모음에 악센트를 표시해요.";

function withParticiple(base: Paradigm, participle: string, verb: string): Paradigm {
  return { verb, rows: base.rows.map(({ person, form }) => ({ person, form: `${form} ${participle}` })) };
}

const venirSubPresent = table("venir", "venga|vengas|venga|vengamos|vengáis|vengan");
const venirPast = study("venir", "접속법 불완료과거(-ra형)", [table("venir", "viniera|vinieras|viniera|viniéramos|vinierais|vinieran")], raRule, [venirSubPresent], "접속법 현재 인칭별 활용");

export const conjugations: Readonly<Partial<Record<string, Conjugation>>> = {
  "ir와 ser의 단순과거 변화형은?": study("ir와 ser", "직설법 단순과거", [table("ir / ser", "fui|fuiste|fue|fuimos|fuisteis|fueron")], "두 동사의 형태가 같아요. 문맥으로 ‘가다’와 ‘~이다’를 구별해요.", [pastIr, pastEr]),
  "venir의 yo 단순미래형은?": study("venir", "직설법 단순미래", [table("venir", "vendré|vendrás|vendrá|vendremos|vendréis|vendrán")], "규칙형은 동사원형 뒤에 -é, -ás, -á, -emos, -éis, -án을 붙여요. venir는 두 시제에서 모두 불규칙 어간 vendr-를 써요.", [table("venir", "vendría|vendrías|vendría|vendríamos|vendríais|vendrían")], conditionalTitle),
  "규칙 -ar 동사의 tú 직설법 현재 어미는?": study("hablar (규칙 -ar 동사)", "직설법 현재", [presentAr], "어간 habl-에 -o, -as, -a, -amos, -áis, -an을 붙여요."),
  "comer의 nosotros 직설법 현재형은?": study("comer", "직설법 현재", [presentEr], "규칙 -er 동사는 어간에 -o, -es, -e, -emos, -éis, -en을 붙여요."),
  "vivir의 vosotros 직설법 현재형은?": study("vivir", "직설법 현재", [presentIr], "규칙 -ir 동사는 어간에 -o, -es, -e, -imos, -ís, -en을 붙여요."),
  "poder의 yo 직설법 현재형은?": study("poder", "직설법 현재", [table("poder", "puedo|puedes|puede|podemos|podéis|pueden")], "강세를 받는 어간의 o가 ue로 바뀌어요. nosotros/as와 vosotros/as의 어간에는 강세가 없어 pod-를 유지해요.", [presentEr]),
  "querer의 ella 직설법 현재형은?": study("querer", "직설법 현재", [table("querer", "quiero|quieres|quiere|queremos|queréis|quieren")], "강세를 받는 어간의 e가 ie로 바뀌어요. nosotros/as와 vosotros/as는 quer-를 유지해요.", [presentEr]),
  "규칙 -ar 동사의 él 단순과거 어미는?": study("llegar (규칙 -ar 어미)", "직설법 단순과거", [table("llegar", "llegué|llegaste|llegó|llegamos|llegasteis|llegaron")], "-ar 어미는 -é, -aste, -ó, -amos, -asteis, -aron이에요. llegué의 gu는 g 발음을 유지하는 철자 변화예요.", [regular("hablar", "é aste ó amos asteis aron")]),
  "규칙 -er와 -ir 동사의 ellos 단순과거 어미는?": study("comer와 vivir (규칙 -er·-ir 동사)", "직설법 단순과거", [pastEr, pastIr], "규칙 -er와 -ir 동사는 같은 단순과거 어미를 써요: -í, -iste, -ió, -imos, -isteis, -ieron."),
  "hacer의 él 단순과거형은?": study("hacer", "직설법 단순과거", [table("hacer", "hice|hiciste|hizo|hicimos|hicisteis|hicieron")], "불규칙 어간 hic-를 쓰지만 3인칭 단수는 hizo예요.", [pastEr]),
  "decir의 ellos 단순과거형은?": study("decir", "직설법 단순과거", [table("decir", "dije|dijiste|dijo|dijimos|dijisteis|dijeron")], "불규칙 어간 dij- 뒤에 3인칭 복수 어미 -eron을 붙여요. 규칙 -ir 동사의 -ieron과 구별해요.", [pastIr]),
  "dar의 él 단순과거형에는 악센트가 붙나요?": study("dar", "직설법 단순과거", [table("dar", "di|diste|dio|dimos|disteis|dieron")], "-ar 동사지만 -er·-ir형과 비슷한 어미를 써요. 단음절 di와 dio에는 악센트를 쓰지 않아요.", [regular("hablar", "é aste ó amos asteis aron")]),
  "ir, ser, ver의 yo 불완료과거형은?": study("ir, ser, ver", "직설법 불완료과거", [table("ir", "iba|ibas|iba|íbamos|ibais|iban"), table("ser", "era|eras|era|éramos|erais|eran"), table("ver", "veía|veías|veía|veíamos|veíais|veían")], "ir·ser는 고유한 형태를 쓰고, ver는 어간 ve-를 써요. 규칙형은 -ar의 -aba 계열과 -er·-ir의 -ía 계열로 나뉘어요.", [imperfectAr, imperfectEr]),
  "poder의 직설법 단순미래형은?": study("poder", "직설법 단순미래", [table("poder", "podré|podrás|podrá|podremos|podréis|podrán")], "poder는 불규칙 어간 podr-에 일반 미래 어미를 붙여요. 단순조건법(가정미래) podría와 어미가 달라요.", [table("poder", "podría|podrías|podría|podríamos|podríais|podrían")], conditionalTitle),
  "직설법 현재완료는 어떻게 만들어요?": study("escribir", "직설법 현재완료", [withParticiple(haberPresent, "escrito", "escribir")], "조동사 haber의 직설법 현재형 뒤에 과거분사를 붙여요. escribir의 과거분사는 escrito이고, 규칙 -ir 동사 vivir는 vivido예요.", [withParticiple(haberPresent, "vivido", "vivir")]),
  "직설법 과거완료는 어떻게 만들고 언제 써요?": study("salir", "직설법 과거완료", [withParticiple(haberImperfect, "salido", "salir")], "haber의 불완료과거형 뒤에 salido를 붙여요. 다른 과거 사건보다 먼저 끝난 일을 나타내요."),
  "직설법 미래완료를 만드는 공식은?": study("terminar", "직설법 미래완료", [withParticiple(haberFuture, "terminado", "terminar")], "haber의 단순미래형(habr- + 미래 어미)에 규칙 과거분사 terminado를 붙여요.", [regular("terminar", futureEndings, true)], futureTitle),
  "조건법 완료(가정미래 완료)의 기본 공식은?": study("ir", "조건법 완료(가정미래 완료)", [withParticiple(haberConditional, "ido", "ir")], "haber의 단순조건법(가정미래)에 과거분사 ido를 붙여요. haber의 어간은 habr-이고 어미는 규칙 동사와 같아요.", [regular("ir", conditionalEndings, true)], conditionalTitle),
  "미래완료에서 ellos에 해당하는 haber 형태는?": study("haber (미래완료 조동사)", "직설법 단순미래", [haberFuture], "미래완료는 haber의 단순미래형에, 조건법 완료(가정미래 완료)는 haber의 조건미래형에 과거분사를 붙여요.", [haberConditional], conditionalTitle),
  "hacer의 긍정 tú 명령은?": study("hacer", "긍정 명령법", [command("hacer", "haz|haga|hagamos|haced|hagan")], posRule, [command("hacer", "hagas|haga|hagamos|hagáis|hagan", true)], "부정 명령법 인칭별 활용"),
  "venir의 부정 tú 명령은?": study("venir", "부정 명령법", [command("venir", "vengas|venga|vengamos|vengáis|vengan", true)], `${negRule} venir는 veng-를 써요.`, [command("venir", "ven|venga|vengamos|venid|vengan")], "긍정 명령법 인칭별 활용"),
  "규칙 동사의 접속법 현재 어미는 어떻게 달라져요?": study("hablar, comer, vivir (규칙 동사)", "접속법 현재", [subAr, subEr, subIr], "-ar는 e 계열, -er와 -ir는 a 계열의 어미를 써요."),
  "접속법 불완료과거의 -ra형은 어떻게 만들어요?": venirPast,
  "접속법 현재완료는 어떻게 만들어요?": study("venir", "접속법 현재완료", [withParticiple(haberSubPresent, "venido", "venir")], "haber의 접속법 현재형 뒤에 과거분사를 붙여요. venir의 과거분사 venido는 규칙형이에요.", [venirSubPresent], "접속법 현재 인칭별 활용"),
  "접속법 현재완료의 haber 활용형은?": study("haber (접속법 현재완료 조동사)", "접속법 현재", [haberSubPresent], "vosotros/as의 접속법 현재완료에는 hayáis를, 직설법 현재완료에는 habéis를 써요. 두 경우 모두 뒤에 과거분사를 붙여요."),
  "과거의 불신보다 더 앞선 사건을 어떻게 나타내나요?": study("encontrar", "접속법 과거완료(-ra형)", [withParticiple(haberSubPast, "encontrado", "encontrar")], "haber의 접속법 불완료과거형 뒤에 과거분사를 붙여요. encontrado는 규칙 과거분사예요.", [subPastEr]),
  "antes de que 뒤에 오는 salir의 tú 접속법 현재형은?": study("salir", "접속법 현재", [table("salir", "salga|salgas|salga|salgamos|salgáis|salgan")], "직설법 현재 yo형 salgo에 쓰이는 salg-를 유지해요.", [subIr]),
  "dormir의 nosotros 접속법 현재형은?": study("dormir", "접속법 현재", [table("dormir", "duerma|duermas|duerma|durmamos|durmáis|duerman")], "어간 모음이 강세가 있는 곳에서는 ue, nosotros/as와 vosotros/as에서는 u로 바뀌어요.", [subIr]),
  "dar의 usted 접속법 현재형 표기는?": study("dar", "접속법 현재", [table("dar", "dé|des|dé|demos|deis|den")], "yo와 él/ella/usted의 dé는 전치사 de와 구별하기 위해 악센트를 써요.", [subAr]),
  "hablar의 nosotros 접속법 불완료과거 -ra형은?": study("hablar", "접속법 불완료과거(-ra형)", [subPastAr], raRule, [subAr], "접속법 현재 인칭별 활용"),
};
