export type GrammarLocation = { title: string; x: number; y: number; detailWidth?: number; full?: boolean };
type Rule = [RegExp, GrammarLocation];
const at = (title: string, x: number, y: number): GrammarLocation => ({ title, x, y });
const rule = (pattern: RegExp, title: string, x: number, y: number): Rule => [pattern, at(title, x, y)];
const part = rule(/과거\s*분사|participio/i, "과거분사 불규칙 동사", 1, 156);
const gerund = rule(/현재\s*분사|현재\s*진행|gerundio|\b(?:sigue|seguir)\b.*(?:계속|진행)/i, "현재분사와 진행형", 239, 83);
const presentPerfect = rule(/현재\s*완료|perfecto compuesto/i, "직설법 현재완료", 469, 33);
const pronouns = rule(/대명사|목적격|직접\s*목적어|간접\s*목적어/i, "인칭대명사와 목적격", 237, 781);

// Coordinates are positions on the 1400×993 reference rendition of the original PDF.
const chapters: { fallback: GrammarLocation; rules: Rule[] }[] = [
  { fallback: at("직설법 현재", 239, 33), rules: [
    presentPerfect,
    rule(/과거\s*분사.*(?:일치|성[·ㆍ·\s]*수)|\bestar\b.*(?:분사|상태)|\b(?:abierta|abiertas|cerrada|cerradas|escrito)\b.*(?:상태|일치)/i, "과거분사와 성·수 일치", 468, 129),
    part, gerund,
    rule(/불규칙|어간.*바뀌|어간.*변|\b(?:salgo|pongo|voy|duerm|empiez)\w*\b/i, "현재 변화형 불규칙 동사", 1, 10),
  ] },
  { fallback: at("직설법 단순과거", 239, 198), rules: [
    rule(/과거\s*완료|pluscuamperfecto/i, "직설법 과거완료", 469, 198),
    // Both blue boxes are stacked in the same column; start above the first one.
    rule(/(?=.*단순\s*과거)(?=.*불완료\s*과거)|(?=.*\bsupe\b)(?=.*\bsabía\b)|알게\s*됐|알고\s*있었다|습관.*어제\s*한\s*번|(?=.*배경)(?=.*(?:일어난|발생한)\s*사건)/i, "단순과거와 불완료과거 비교", 238, 195),
    rule(/불완료\s*과거|imperfecto|\b(?:iba|ibas|íbamos|ibais|iban|solía)\b/i, "직설법 불완료과거", 239, 271),
    rule(/불규칙|\b(?:fui|fue|fueron|tuve|pudo|trajeron|busqué|almorcé)\b/i, "단순과거 불규칙 활용", 1, 271),
  ] },
  { fallback: at("직설법 단순미래", 239, 397), rules: [
    rule(/조건법\s*완료|가정\s*미래\s*완료|condicional compuesto/i, "조건법 완료", 468, 490),
    rule(/미래\s*완료|futuro compuesto/i, "직설법 미래완료", 468, 397),
    rule(/조건법|가정\s*미래|condicional|과거에서 본 미래/i, "단순조건법(가정미래)", 239, 490),
    rule(/불규칙|\b(?:tendr|pondr|saldr|querr|sabr|har|dir)[áé]\w*\b/i, "단순미래 불규칙 활용", 1, 510),
  ] },
  { fallback: at("긍정·부정 명령형", 707, 33), rules: [
    rule(/대명사|재귀|\b(?:dímelo|dámelo|sácala|siéntate|ponte)\b/i, "명령문에서 대명사의 위치", 707, 83),
    rule(/금지\s*표지|동사\s*원형|no pisar/i, "동사원형으로 하는 명령", 707, 108),
    rule(/불규칙|\b(?:hacer|venir|poner|decir|salir|tener)\b/i, "불규칙 명령형 활용표", 707, 166),
  ] },
  { fallback: at("접속법 현재와 용법", 959, 54), rules: [
    rule(/과거\s*완료|pluscuamperfecto|hubier[ae]/i, "접속법 과거완료", 1186, 481),
    rule(/현재\s*완료|\bhaya(?:s|mos|n|is)?\b/i, "접속법 현재완료", 959, 481),
    rule(/불완료\s*과거|(?:-ra|-se)형|imperfecto/i, "접속법 불완료과거", 1186, 54),
    rule(/para que|antes de que|hasta que|cuando|부사절|시간절/i, "접속법을 쓰는 부사절", 959, 281),
    rule(/형용사절|특정되지|정해지지|주차장이 있는 호텔/i, "접속법을 쓰는 형용사절", 959, 223),
    rule(/불규칙|활용형|규칙\s*변화|\b(?:elija|cierre|vayamos|sepa)\b/i, "접속법 현재형 활용표", 707, 367),
  ] },
  { fallback: at("가정문", 959, 539), rules: [
    rule(/como si|마치/i, "como si 구문", 1293, 551),
    rule(/혼합|현재의 결과|지금.*(?:상황|텐데|결과)|과거의 가정.*현재|현재의 가상 결과|\bahora\b/i, "과거 조건과 현재 결과", 1184, 551),
    rule(/과거.*(?:사실|반대)|조건법\s*완료|hubier[ae]|habría/i, "과거 사실과 반대되는 가정", 1074, 551),
    rule(/실현 가능|실제로 일어날|직설법\s*현재/i, "실현 가능한 조건에 참고할 직설법 현재", 239, 33),
    rule(/현재.*(?:사실|반대)|불완료\s*과거|단순조건법|tuviera/i, "현재 사실과 반대되는 가정", 960, 551),
  ] },
  { fallback: at("주요 문법사항", 705, 605), rules: [
    [/^정확히 100과 101은 어떻게 구분해 읽나요\?$/, { ...at("100·101 읽기와 서수", 1178, 690), detailWidth: 211 }],
    [/매주\s*(?:[월화수목금토일]요일|los\b)|(?:요일|평일|주말).{0,24}관사|관사.{0,24}요일|\blos\s+(?:lunes|martes|miércoles|jueves|viernes|sábados|domingos)\b/i, { ...at("요일과 관사", 943, 884), detailWidth: 172 }],
    rule(/계절|봄에|여름에|가을에|겨울에|\ben\s+(?:primavera|verano|otoño|invierno)\b/i, "계절 표현", 943, 935),
    rule(/날짜|\bfecha\b|\d+\s*월\s*\d+\s*일/i, "날짜 표현", 943, 909),
    rule(/몇\s*시|[0-9일이삼사오육칠팔구십한두세네]\s*시(?:에|각|쯤|\s|[’'”?.]|$)|정각|반이에요|십\s*분|\b(?:la una|en punto|y media|menos cuarto|por la tarde)\b|시각|시간 표현/i, "시각과 시간대", 943, 859),
    rule(/절대\s*최상급|상대\s*최상급|최상급|ísim[oa]/i, "최상급", 940, 813),
    rule(/비교|만큼|\b(?:preferir|tanto|tantos)\b/i, "비교급과 동등 비교", 940, 638),
    rule(/관계\s*(?:사|대명사|부사|형용사)/i, "관계사", 706, 747),
    rule(/수동(?:의|태)?\s*se|비인칭\s*se|상호(?:의|\s*행동)|\bse\b.*(?:수동|비인칭)/i, "수동의 se·비인칭 se·상호의 se", 467, 752),
    rule(/\b(?:gustar|interesar|faltar|convenir|hace falta)\b|\bme gusta\b/i, "gustar류 동사", 467, 834),
    rule(/재귀|\b(?:llamarse|dormirse|ducharse)\b/i, "재귀동사", 467, 638),
    rule(/지시|\b(?:esto|aquell[oa]s?)\b/i, "지시대명사", 237, 848),
    rule(/중성.*\blo\b/i, "중성관사와 중성대명사 lo", 237, 905),
    rule(/\b(?:por qué|porque|porqué|cuál|cuánto|quién|dónde)\b|의문사|왜.*묻/i, "의문사", 706, 638),
    rule(/정관사|부정관사|\bel agua\b|관사/i, "정관사와 부정관사", 237, 702),
    rule(/발음|강세|악센트|\bque·qui\b/i, "발음과 강세", 237, 638),
    rule(/날씨|기온|\bhace (?:frío|calor)\b/i, "날씨 표현", 1172, 906),
    rule(/숫자|기수|나이|\baños\b|\bmillón\b/i, "기수와 수 표현", 1172, 638),
    rule(/전치사|\b(?:conmigo|contigo)\b|\b(?:por|para)\b.*(?:용도|목적|경로|이유)/i, "전치사에 참고할 문장 예시", 706, 638),
    rule(/소유|\b(?:mío|míos|suyo)\b/i, "소유 표현에 참고할 대명사 표", 237, 781),
    gerund, presentPerfect, part, pronouns,
  ] },
];

export function grammarLocation(topic: number, prompt: string, note: string) {
  const { rules, fallback } = chapters[topic];
  const text = (value: string) => value.normalize("NFC");
  return rules.find(([pattern]) => pattern.test(text(prompt)))?.[1]
    ?? rules.find(([pattern]) => pattern.test(text(note)))?.[1]
    ?? fallback;
}
