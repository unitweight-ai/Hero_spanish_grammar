import type { GrammarLocation } from "./grammar-locations";

type Example = readonly [question: string, answer: string, note: string, example: string, translation: string];

function section(title: string, x: number, y: number, examples: readonly Example[], detailWidth?: number) {
  const reference: GrammarLocation = { title, x, y, detailWidth };
  return examples.map(([question, answer, note, example, translation]) => ({ question, answer, note, example, translation, reference }));
}

export const addedCards = {
  present: [],
  commands: [],
  hypothetical: [],
  past: [
    ...section("직설법 단순과거", 238, 195, [
      ["‘2년 전에 이사했다’와 ‘2년째 산다’에서 hace의 위치는 어떻게 달라요?", "끝난 사건은 단순과거 + hace dos años, 계속되는 일은 hace dos años que + 현재형이에요.", "hace dos años는 과거의 시점을, hace dos años que는 지금까지 이어지는 기간을 나타낼 수 있어요.", "Me mudé hace dos años. / Hace dos años que vivo aquí.", "2년 전에 이사했어요. / 여기 산 지 2년 됐어요."],
      ["과거의 단 한 번을 강조하는 una sola vez에는 어떤 시제가 어울려요?", "끝난 경험 한 건을 말하면 단순과거예요.", "una sola vez로 횟수를 세어도 언제의 일인지 문맥이 필요해요. 끝난 작년을 기준으로 하면 단순과거가 자연스러워요.", "El año pasado fui al teatro una sola vez.", "작년에 극장에 딱 한 번 갔어요."],
    ]),
    ...section("단순과거 불규칙 활용", 1, 268, [
      ["pude abrir와 podía abrir는 문을 실제로 열었다는 뜻이 같나요?", "pude abrir는 흔히 실제로 열었다는 뜻이고, podía abrir는 열 수 있는 상태를 말해요.", "한 번의 시도에서 성공했다는 말에는 pude가 어울려요. podía만으로는 실제로 열었는지 알 수 없어요.", "Al final pude abrir la puerta. / Podía abrirla, pero no lo hice.", "결국 문을 열 수 있었어요. / 열 수는 있었지만 열지 않았어요."],
      ["단순과거의 no quiso와 불완료과거의 no quería는 어떻게 다른가요?", "no quiso는 그때 거절한 일, no quería는 하고 싶지 않았던 상태에 초점을 둬요.", "문맥에 따라 번역이 달라져요. 한 번의 제안을 받고 거절하는 장면에는 no quiso가 잘 어울려요.", "Le ofrecí ayuda, pero no quiso aceptarla. / No quería molestar a nadie.", "도와주겠다고 했지만 그 사람은 도움을 받으려 하지 않았어요. / 아무에게도 폐를 끼치고 싶지 않았어요."],
      ["단순과거에서 traje와 trajeron은 어떤 어간을 공유해요?", "traer의 불규칙 어간 traj-를 공유해요.", "j로 끝나는 불규칙 과거 어간 뒤에 3인칭 복수 어미 -eron이 와요. *trajieron이 아니에요.", "Traje pan y mis amigos trajeron fruta.", "저는 빵을 가져왔고 친구들은 과일을 가져왔어요."],
      ["tener와 estar는 단순과거에서 각각 어떤 불규칙 어간을 써요?", "tuv-와 estuv-를 써요.", "tuvo와 estuvo의 -o에는 악센트 표시를 쓰지 않아요. 규칙 -ar 동사의 단순과거 -ó와 구별해요.", "Ana tuvo fiebre y estuvo en casa todo el día.", "아나는 열이 나서 온종일 집에 있었어요."],
      ["단순과거 hic- 어간에서 hizo만 c 대신 z를 쓰는 이유는?", "o 앞에서도 hic-의 c 소리를 유지하도록 z로 바꿔요.", "hice, hiciste, hicieron에는 c를 쓰지만 3인칭 단수는 hizo예요.", "Yo hice la sopa y Luis hizo el postre.", "저는 수프를 만들었고 루이스는 디저트를 만들었어요."],
      ["oír의 단순과거에서 oyó와 oyeron에는 왜 y가 들어가요?", "3인칭 단수·복수에서는 i 대신 y를 써요.", "oí와 oíste에는 i를 유지해요. 같은 유형인 caer의 cayó와 cayeron도 비교해 보세요.", "Oí un ruido, pero los demás no oyeron nada.", "저는 소리를 들었지만 다른 사람들은 아무것도 듣지 못했어요."],
      ["dormir의 단순과거에서 o가 u로 바뀌는 건 어느 인칭인가요?", "3인칭 단수·복수인 durmió와 durmieron에서 바뀌어요.", "yo의 dormí나 nosotros의 dormimos에는 o가 그대로 남아요.", "Los niños durmieron bien, pero yo dormí poco.", "아이들은 잘 잤지만 저는 잠을 별로 못 잤어요."],
    ], 213),
    ...section("직설법 불완료과거", 238, 268, [
      ["옛날 이야기의 첫 문장 ‘옛날에 어느 마을이 있었다’는 어떤 시제로 시작해요?", "이야기의 배경으로 존재를 소개할 때는 불완료과거 había가 자연스러워요.", "이때 haber는 비인칭이에요. 뒤에 복수 명사가 와도 había를 써요.", "Había un pueblo pequeño entre las montañas.", "산들 사이에 작은 마을이 하나 있었어요."],
      ["‘그때는 세 시였다’처럼 사건이 일어난 시각을 배경으로 말하려면?", "ser의 불완료과거로 시각을 말해요.", "한 시는 era la una, 나머지 시각은 eran las…예요. 사건 자체는 별도로 단순과거로 말할 수 있어요.", "Eran las tres cuando sonó la alarma.", "경보기가 울렸을 때는 세 시였어요."],
      ["과거에 하려던 계획이 있었지만 실행하지 않았을 때는?", "iba a + 동사원형으로 당시의 계획을 말할 수 있어요.", "이 표현 자체는 계획을 말해요. 실행하지 않았다는 점은 뒤 문장에서 분명히 할 수 있어요.", "Iba a llamarte, pero perdí el teléfono.", "너에게 전화하려고 했는데 전화기를 잃어버렸어."],
      ["‘옛날에는 길이 좁았지만 나중에 넓어졌다’를 어떻게 시제로 구분해요?", "원래의 상태는 불완료과거, 달라진 사건은 단순과거예요.", "era estrecha가 당시의 상태를, la ensancharon이 나중에 길을 넓힌 일을 나타내요.", "La calle era estrecha, pero la ensancharon.", "길이 좁았지만 나중에 길을 넓혔어요."],
      ["과거 시점에 어떤 옷을 입고 있었는지 묘사할 때는?", "llevar의 불완료과거로 당시 모습이나 상태를 표현할 수 있어요.", "llevaba un abrigo는 ‘코트를 입고 있었다’예요. 코트를 입는 순간이 아니라 그때의 모습이에요.", "Cuando la vi, Ana llevaba un abrigo gris.", "제가 아나를 봤을 때 아나는 회색 코트를 입고 있었어요."],
    ]),
    ...section("직설법 과거완료", 468, 195, [
      ["발표가 시작할 때 자료를 아직 못 받았다면 어떤 시제를 써요?", "todavía no + 과거완료로 그때까지 안 된 일을 말해요.", "empezó가 기준 사건이에요. 그때까지 받지 못한 일은 no habíamos recibido로 표현해요.", "Cuando empezó la presentación, todavía no habíamos recibido el material.", "발표가 시작됐을 때 우리는 아직 자료를 받지 못한 상태였어요."],
      ["과거의 한 시점까지 이룬 횟수를 세어 말하고 싶다면?", "과거완료로 그때까지 누적된 일을 말할 수 있어요.", "para entonces는 ‘그때까지는’이라는 뜻으로 누적을 집계하는 과거의 기준점을 나타내요.", "Para entonces, ya había leído el libro tres veces.", "그때까지 저는 그 책을 이미 세 번 읽었어요."],
      ["두 사건에 단순과거를 쓸 때와 과거완료를 섞어 쓸 때 시간 순서는?", "과거완료는 다른 과거 기준점보다 먼저 끝난 쪽을 분명히 해요.", "llegué… y salió는 도착한 뒤 떠난 순서, cuando llegué, ya había salido는 도착하기 전에 떠난 순서예요.", "Llegué y Marta salió. / Cuando llegué, Marta ya había salido.", "제가 도착하자 마르타가 나갔어요. / 제가 도착했을 때 마르타는 이미 나간 뒤였어요."],
      ["과거완료에서 ‘그것들을 써 뒀다’의 las는 어디에 둬요?", "목적격 대명사는 과거완료의 조동사 haber 앞에 둬요.", "las había escrito처럼 써요. 뒤의 escrito는 las가 여성 복수여도 형태를 바꾸지 않아요.", "¿Y las cartas? Ya las había escrito.", "편지는요? 이미 써 둔 상태였어요."],
      ["‘그는 이미 제출했다고 말했다’에서 말한 때보다 앞선 행동은 어떻게 표시해요?", "간접화법에서 제출이 말한 시점보다 앞서면 과거완료를 쓸 수 있어요.", "dijo가 말한 과거 시점이고, ya había entregado가 그 전에 완료한 행동이에요.", "Dijo que ya había entregado el informe.", "그는 보고서를 이미 제출했다고 말했어요."],
      ["지금까지 본 적이 없음과 그때까지 본 적이 없음을 어떻게 나눠요?", "지금이 기준이면 nunca he visto, 과거가 기준이면 nunca había visto예요.", "nunca 자체는 기준 시점을 정하지 않아요. 현재완료와 과거완료가 각각 그 기준을 보여 줘요.", "Nunca he visto el mar. / Antes de aquel viaje, nunca había visto el mar.", "지금까지 바다를 본 적이 없어요. / 그 여행 전까지는 바다를 본 적이 없었어요."],
    ]),
  ],
  future: [
    ...section("직설법 단순미래", 238, 393, [
      ["단순미래에서 hablar, comer, vivir는 1인칭 복수 어미가 서로 다른가요?", "모두 동사원형에 -emos를 붙여요.", "현재형의 -amos, -emos, -imos와 달리 단순미래는 모든 동사 계열에 같은 어미를 써요.", "Mañana hablaremos con Ana, comeremos juntos y viviremos una aventura.", "내일 우리는 아나와 이야기하고, 함께 밥을 먹고, 모험을 겪을 거예요."],
      ["단순미래의 hablará와 hablarán에서 듣거나 볼 수 있는 단수·복수 차이는?", "3인칭 단수 -á와 복수 -án은 마지막 n으로 구별해요.", "두 형태 모두 마지막 음절에 강세가 있고 a에 악센트 표시가 있어요.", "Marta hablará primero; después hablarán sus compañeros.", "마르타가 먼저 말하고, 그다음 동료들이 말할 거예요."],
      ["‘아마 내일 가게가 문을 열 거예요’처럼 확신이 낮은 미래도 직설법으로 말하나요?", "probablemente와 함께 단순미래를 쓸 수 있어요.", "미래를 확실하게 약속하는 대신 가능성이 높다고 전망하는 표현이에요. probablemente 뒤에 접속법이 오는 경우도 있어요.", "Probablemente abrirán la tienda mañana.", "아마 내일 가게 문을 열 거예요."],
      ["‘지금 몇 명쯤 있지?’라고 인원수를 추측하려면?", "비인칭 haber의 단순미래 habrá를 써요.", "이 단순미래는 미래 인원이 아니라 현재 인원을 추정해요. 추정 대상이 복수여도 habrá예요.", "¿Cuánta gente hay? Habrá unas treinta personas.", "사람이 얼마나 있어요? 한 서른 명쯤 있을 거예요."],
      ["현재의 추측 ‘배가 고픈가 봐’와 나중의 예측 ‘배가 고플 거야’를 어떻게 구분해요?", "둘 다 tendrá hambre가 가능하고, 상황이나 시간 표현이 기준을 정해요.", "현재 행동을 근거로 추측할 수도 있고, después 같은 시간 표현으로 나중 상태를 예측할 수도 있어요.", "No ha comido; tendrá hambre. / Después del partido tendrá hambre.", "밥을 안 먹었으니 배가 고픈가 봐요. / 경기 뒤에는 배가 고플 거예요."],
      ["이미 정해진 버스 출발 시각도 반드시 미래형으로 말하나요?", "아니요. 일정이 정해졌으면 현재형도 자연스러워요.", "sale는 정해진 시간표를 안내하는 데 흔히 쓰이고, saldrá도 미래 사실을 설명할 수 있어요.", "El autobús sale mañana a las ocho. / El autobús saldrá mañana a las ocho.", "버스는 내일 여덟 시에 출발해요. / 버스는 내일 여덟 시에 출발할 거예요."],
      ["‘이미 하기로 한 일’을 ir a + 원형으로 말하면 어떤 느낌인가요?", "이미 마음먹었거나 예정된 일을 말하기 좋아요.", "단순미래와 뜻이 겹쳐요. ir a는 가까운 일에만 쓰이는 것이 아니라 이미 세운 계획을 말할 때도 써요.", "El próximo verano vamos a visitar a nuestros abuelos.", "다가오는 여름에는 저희 조부모님을 찾아뵐 예정이에요."],
    ]),
    ...section("단순미래 불규칙 활용", 1, 503, [
      ["‘코트를 입을 거예요’에서 재귀대명사 me는 단순미래 동사의 어디에 놓나요?", "활용한 동사 앞에 두어 me pondré라고 써요.", "ponerse는 poner의 불규칙 미래 어간 pondr-를 그대로 써요. me는 동사 끝이 아니라 앞에 와요.", "Hace frío; me pondré el abrigo.", "날씨가 추워서 코트를 입을 거예요."],
      ["비인칭 ‘있을 거예요’를 haber로 말할 때는 habrán인가요?", "아니요. 복수 명사 앞에서도 habrá예요.", "존재를 나타내는 haber는 표준 스페인어에서 비인칭 단수예요. habrán은 미래완료 조동사로는 쓸 수 있어요.", "Habrá dos reuniones mañana. / Ellos habrán terminado para mañana.", "내일 회의가 두 건 있을 거예요. / 그들은 내일까지 일을 끝내 놓았을 거예요."],
      ["미래에 ‘할 수 없을 거예요’라고 할 때 no의 위치는?", "활용한 단순미래 동사 바로 앞에 no를 둬요.", "poder의 불규칙 미래 어간은 podr-예요. no podré asistir에서 no는 asistir가 아니라 podré 앞에 와요.", "No podré asistir a la reunión del jueves.", "목요일 회의에는 참석할 수 없을 거예요."],
    ], 213),
    ...section("직설법 미래완료", 467, 391, [
      ["미래완료에 para entonces를 붙이면 어느 시점의 완료를 말해요?", "앞서 말한 미래 시점까지 이미 끝날 일이에요.", "para entonces를 ‘그때까지는’으로 읽으면 기준점과 그전에 끝날 행동을 구별하기 쉬워요.", "A las ocho empieza el partido. Para entonces, ya habremos cenado.", "경기는 여덟 시에 시작해요. 그때까지는 저희가 이미 저녁을 먹었을 거예요."],
      ["내일까지 끝낼지 아직 확실하지 않아도 미래완료 부정문을 쓸 수 있나요?", "네. 기준 시점까지 완료되지 않을 거라는 전망을 나타내요.", "no를 미래완료 조동사 앞에 두고, todavía로 ‘아직’을 강조할 수 있어요.", "Para el viernes todavía no habrán terminado las obras.", "금요일까지도 공사는 아직 끝나지 않았을 거예요."],
      ["‘그들은 도착했을까요?’가 이미 일어난 일을 추정하는 질문이라면?", "¿Habrán llegado…?처럼 미래완료로 물을 수 있어요.", "ya와 함께 쓰면 앞으로의 도착 시점보다 지금까지 도착했는지가 궁금하다는 뜻이에요.", "¿Habrán llegado ya al aeropuerto?", "그들은 벌써 공항에 도착했을까요?"],
      ["미래완료에서 ‘그 편지들을 써 두었을 거예요’의 escrito는 복수로 바뀌나요?", "아니요. haber 뒤의 과거분사는 바뀌지 않아요.", "여성 복수 las cartas를 las로 대신하더라도 las habré escrito처럼 써요.", "¿Las cartas? Para mañana ya las habré escrito.", "편지요? 내일까지는 이미 써 두었을 거예요."],
      ["미래 기준점까지 ‘10년째 일하게 된다’고 할 때도 미래완료를 쓸 수 있나요?", "네. 그때까지 누적되는 기간을 나타낼 수 있어요.", "habré trabajado diez años는 미래에 10년이 찬다는 뜻이지, 반드시 그때 그만둔다는 말은 아니에요.", "En junio habré trabajado aquí diez años.", "6월이면 여기에서 일한 지 10년이 돼요."],
      ["커피를 마시지 않는 사람을 보고 ‘아마 이미 마셨을 거예요’라고 추측하려면?", "미래완료로 현재보다 앞선 행동을 추측할 수 있어요.", "habrá tomado는 여기서 미래에 마신다는 뜻이 아니에요. 지금까지 이미 한 일을 추측해요.", "No quiere café. Ya habrá tomado uno.", "커피를 안 마시겠대요. 아마 이미 한 잔 마셨나 봐요."],
    ]),
    ...section("단순조건법(가정미래)", 238, 485, [
      ["‘지금은 못 마시지만 커피를 마시고 싶은데’의 아쉬움은 어떻게 표현해요?", "me gustaría나 me encantaría로 바람을 말할 수 있어요.", "단순조건법으로 바람을 표현하고, pero ahora no puedo처럼 현실의 제약을 덧붙일 수 있어요.", "Me encantaría tomar un café, pero ahora no puedo.", "커피를 마시면 정말 좋겠지만 지금은 못 마셔요."],
      ["지난 일의 시각을 ‘그때 아마 다섯 시쯤이었어요’라고 추정하려면?", "단순조건법 serían las cinco를 쓸 수 있어요.", "현재 시각을 추정하는 serán las cinco와 달리, serían은 문맥상 과거 시각을 가리켜요.", "No miré el reloj, pero serían las cinco.", "시계를 보진 않았지만 아마 다섯 시쯤이었을 거예요."],
      ["부탁할 때 ¿Puede…?보다 더 조심스럽게 묻고 싶다면?", "¿Podría…?처럼 단순조건법으로 완곡하게 부탁할 수 있어요.", "정중함의 정도는 어투와 상황에도 달려 있어요. 여기서는 가정의 결과보다 부탁에 초점이 있어요.", "¿Podría hablar un poco más despacio?", "조금만 더 천천히 말씀해 주실 수 있을까요?"],
    ]),
    ...section("조건법 완료(가정미래 완료)", 467, 486, [
      ["‘금요일까지 끝낼 거라고 말했다’에서 완료를 바라보는 기준이 과거라면?", "과거의 말에서 미래에 완료될 일을 바라보면 조건법 완료를 쓸 수 있어요.", "dijo가 말한 과거 시점, para el viernes가 그때 바라본 마감이에요. 이 문장은 실제로 마감을 지켰다고 단정하지 않아요.", "Dijo que para el viernes ya habría terminado el informe.", "그는 금요일까지는 보고서를 끝내 놓을 거라고 말했어요."],
    ]),
  ],
  subjunctive: [
    ...section("접속법을 쓰는 명사절", 959, 95, [
      ["‘내가 가고 싶다’와 ‘네가 가면 좋겠다’에서 querer 뒤 구조는?", "주어가 같으면 동사원형, 다른 사람에게 바라는 행동은 que + 접속법이에요.", "quiero ir는 내가 가고 싶은 것, quiero que vayas는 내가 상대가 가길 바라는 것이에요.", "Quiero ir contigo. / Quiero que vayas conmigo.", "너와 함께 가고 싶어. / 네가 나와 함께 갔으면 좋겠어."],
      ["sé que와 dudo que는 뒤 사실에 대한 태도가 어떻게 다른가요?", "sé que는 안다는 사실을 직설법으로, dudo que는 의심하는 내용을 접속법으로 이어요.", "동사가 달라지면 화자가 뒤 내용을 사실로 제시하는지, 의심하는지가 달라져요.", "Sé que funciona. / Dudo que funcione.", "작동한다는 걸 알아요. / 작동할지 의심스러워요."],
      ["‘내일 일찍 퇴근해도 돼’처럼 다른 사람에게 허락할 때는?", "permitir que 뒤에 접속법을 쓸 수 있어요.", "te permito는 허락을 받는 사람을 가리키고, salgas는 그 사람이 할 행동이에요.", "Te permito que salgas temprano mañana.", "내일은 일찍 퇴근해도 돼."],
      ["‘너무 늦을까 봐 걱정돼요’에서 temer que 뒤에는 어떤 법을 써요?", "두려워하는 내용을 접속법으로 이어요.", "sea demasiado tarde가 실제로 너무 늦었다는 단정은 아니에요. 화자가 걱정하는 상황이에요.", "Temo que ya sea demasiado tarde.", "이미 너무 늦었을까 봐 걱정돼요."],
      ["이미 사실인 일에 짜증을 표현할 때도 접속법을 쓸 수 있나요?", "네. me molesta que 뒤에서는 감정의 대상에 접속법을 써요.", "사실인지 아닌지와 별개로, 화자는 늦는 행동을 감정의 대상으로 표현해요.", "Me molesta que siempre llegues tarde.", "네가 늘 늦는 게 짜증 나."],
      ["‘하루 더 기다리는 게 낫다’고 평가할 때 es mejor que 뒤에는?", "특정 사람이 할 행동을 권하면 es mejor que + 접속법이에요.", "행동의 주체를 굳이 정하지 않고 일반적으로 말할 때는 es mejor + 동사원형도 가능해요.", "Es mejor que esperemos un día más. / Es mejor esperar un día más.", "우리는 하루 더 기다리는 게 낫겠어요. / 하루 더 기다리는 게 나아요."],
    ], 210),
    ...section("기원과 가능성", 959, 251, [
      ["quizá와 tal vez 뒤에는 접속법만 가능한가요?", "아니요. 직설법과 접속법 모두 가능해요.", "아직 모르는 가능성으로 열어 둘 때 접속법이 자연스러워요. 직설법은 가능성이 있는 상황을 더 사실에 가깝게 제시할 수 있어요.", "Tal vez esté en casa. / Tal vez está en casa.", "어쩌면 집에 있을지도 몰라요. / 아마 집에 있는 것 같아요."],
    ], 210),
    ...section("접속법을 쓰는 형용사절", 959, 273, [
      ["‘그 주제를 다루는 책은 한 권도 없어요’에서 왜 trate를 쓰나요?", "그 조건을 충족하는 책이 없다고 말하므로 접속법을 써요.", "ningún libro que trate…는 존재하는 특정 책을 묘사하는 게 아니라 찾는 책의 조건을 말해요.", "No tengo ningún libro que trate de ese tema.", "저는 그 주제를 다루는 책을 한 권도 갖고 있지 않아요."],
      ["‘이 호텔이 조식이 나오는 곳이에요’와 ‘조식이 나오는 호텔이 있나요?’의 차이는?", "같은 조건이라도 확인된 호텔은 직설법, 있는지 모르는 호텔은 접속법이에요.", "어느 형태가 맞는지는 실제 호텔에 대한 정보가 있는지, 그런 곳을 찾는지에 달려 있어요.", "Este es el hotel que ofrece desayuno. / ¿Hay algún hotel que ofrezca desayuno?", "여기가 조식을 제공하는 호텔이에요. / 조식을 제공하는 호텔이 있나요?"],
    ]),
    ...section("접속법을 쓰는 시간 부사절", 959, 307, [
      ["‘집에 갈 때마다’와 ‘오늘 집에 도착하면’의 cuando절은 어떻게 달라요?", "반복하는 일은 직설법, 아직 오지 않은 한 번의 일은 접속법이에요.", "cuando 뒤에 한국어로 ‘~할 때’라고 번역하더라도 이미 반복되는 일인지 앞으로 일어날 일인지 살펴요.", "Cuando llego a casa, llamo a mi madre. / Hoy, cuando llegue a casa, la llamaré.", "집에 도착하면 어머니께 전화하곤 해요. / 오늘 집에 도착하면 어머니께 전화할 거예요."],
      ["‘회의가 끝나자마자’가 아직 미래의 일이라면 en cuanto 뒤에는?", "접속법 현재를 써요.", "en cuanto는 ‘~하자마자’라는 뜻이에요. acabar가 앞으로 일어날 일이므로 acabe를 써요.", "En cuanto acabe la reunión, te escribiré.", "회의가 끝나자마자 너에게 메시지를 보낼게."],
      ["‘도착한 뒤에’라고 할 때 después de와 después de que는 어떻게 나눠 써요?", "주어가 같으면 después de + 동사원형, 다른 사람의 미래 행동이면 después de que + 접속법을 쓸 수 있어요.", "después de llegar에서는 도착과 일을 하는 사람이 같아요. después de que llegues에서는 도착하는 사람이 상대예요.", "Después de llegar, haré la cena. / Haré la cena después de que llegues.", "제가 도착한 뒤에 저녁을 만들게요. / 네가 도착한 뒤에 제가 저녁을 만들게요."],
    ], 210),
    ...section("접속법을 쓰는 조건 부사절", 959, 363, [
      ["‘비가 올 경우를 대비해서’의 en caso de que 뒤에는?", "일어날지 모르는 조건이므로 접속법을 써요.", "en caso de que llueva는 비가 온다는 말이 아니라 그 경우에 대비한다는 뜻이에요.", "Lleva un paraguas en caso de que llueva.", "비가 올 수도 있으니 우산을 가져가."],
      ["‘조용히 하겠다는 조건으로 들어와도 돼’의 연결 표현은?", "con tal de que + 접속법으로 필요한 조건을 말해요.", "허락 자체는 먼저 말하고, 허락을 받을 조건을 con tal de que 뒤에서 설명할 수 있어요.", "Puedes entrar con tal de que no hagas ruido.", "소리 내지 않으면 들어와도 돼."],
    ], 210),
    ...section("접속법을 쓰는 양보와 관용 표현", 959, 406, [
      ["‘아무리 힘들어도 포기하지 않겠다’의 por muy 구조는?", "por muy + 형용사 + que + 접속법을 써요.", "방해가 될 만한 상태가 얼마나 심하든 결과는 달라지지 않는다는 양보 표현이에요.", "Por muy difícil que sea, no me rendiré.", "아무리 어렵더라도 포기하지 않을 거예요."],
      ["pase lo que pase는 왜 같은 동사가 두 번 나오나요?", "‘무슨 일이 일어나든’이라는 뜻의 반복 관용 표현이에요.", "어떤 일이 생길지 정하지 않고 모든 경우를 포함해요. pase는 pasar의 접속법 현재형이에요.", "Pase lo que pase, estaré a tu lado.", "무슨 일이 있어도 네 곁에 있을게."],
    ], 210),
    ...section("접속법 불완료과거", 1186, 51, [
      ["접속법 불완료과거 hablara와 hablase는 뜻이 다른가요?", "이 예문에서는 둘 다 가능하고 기본 뜻이 같아요.", "-ra형과 -se형은 과거의 바람, 요청 등을 말하는 명사절에서 서로 바꿔 쓸 수 있어요.", "Quería que hablaras con Ana. / Quería que hablases con Ana.", "네가 아나와 이야기하길 바랐어. / 네가 아나와 이야기하길 바랐어."],
      ["‘선생님은 우리가 질문하길 원했다’에서 질문이 먼저 끝났다는 뜻인가요?", "아니요. 접속법 불완료과거가 그때의 바람 속 행동을 나타내요.", "주절 quería보다 질문이 먼저 있었다는 뜻은 아니에요. 당시 기대하거나 원했던 행동이에요.", "La profesora quería que hiciéramos preguntas.", "선생님은 우리가 질문을 하길 바라셨어요."],
    ], 210),
    ...section("접속법 현재완료", 958, 474, [
      ["주절이 현재일 때 ‘벌써 출발했는지 의심해요’라면?", "접속법 현재완료 haya(n) + 과거분사를 써요.", "dudo가 지금의 판단이고, hayan salido가 그보다 먼저 일어났을 수 있는 행동이에요.", "Dudo que ya hayan salido.", "그들이 벌써 출발했는지는 의심스러워요."],
    ], 210),
    ...section("접속법 과거완료", 1186, 475, [
      ["‘도착하기 전에 이미 예약해 둬서 기뻤다’에서 예약의 시제는?", "과거의 기쁨보다 앞서 끝난 예약은 접속법 과거완료로 나타낼 수 있어요.", "me alegró는 과거의 감정이고, hubieran reservado는 그전에 끝난 행동이에요.", "Me alegró que ya hubieran reservado una mesa.", "그들이 이미 자리를 예약해 둬서 기뻤어요."],
    ], 210),
  ],
  essentials: [
    ...section("여성 명사의 관사", 239, 744, [
      ["el agua가 여성 명사라면 ‘찬물’은 el agua frío인가요?", "아니요. el agua fría예요.", "강세가 있는 a로 시작하는 여성 단수 명사 앞의 el은 명사의 성을 바꾸지 않아요. 그래서 형용사는 fría, 복수 관사는 las예요.", "El agua está fría. / Las aguas de este río están frías.", "물이 차가워요. / 이 강의 물은 차가워요."],
    ]),
    ...section("중성관사와 중성대명사 lo", 237, 900, [
      ["lo importante에서 importante 앞의 lo는 무엇을 하나요?", "형용사를 ‘중요한 것’이라는 추상 표현으로 바꿔요.", "el libro처럼 특정 명사를 가리키는 정관사가 아니에요. lo + 형용사만으로 ‘~한 것’이라는 뜻이 돼요.", "Lo importante es llegar a tiempo.", "중요한 건 제시간에 도착하는 거예요."],
      ["¿Sabías…?에 No lo sabía라고 답할 때 lo는 무엇을 대신하나요?", "앞에서 말한 사실 전체를 대신할 수 있어요.", "이 lo는 남성 명사 한 개가 아니라 문장으로 언급한 내용 전체에 해당해요.", "¿Sabías que Ana se muda? No, no lo sabía.", "아나가 이사 간다는 거 알고 있었어요? 아뇨, 몰랐어요."],
    ]),
    ...section("지시대명사", 237, 845, [
      ["이름이나 성을 모르는 물건을 가리켜 ‘이게 뭐예요?’라고 물으려면?", "¿Qué es esto?라고 해요.", "esto, eso, aquello는 중성 지시대명사예요. 명사 바로 앞에 두어 꾸미는 형태는 este, esta 등과 구별해요.", "¿Qué es esto? Es una llave.", "이게 뭐예요? 열쇠예요."],
    ]),
    ...section("장소를 나타내는 관계사", 706, 860, [
      ["‘우리가 식사하는 식당’에서 donde는 무엇을 가리키나요?", "관계부사 donde는 앞에 나온 장소를 가리켜요.", "el restaurante donde comemos에서 donde는 ‘그곳에서’라는 뜻이에요. 질문이 아니라면 악센트가 없어요.", "El restaurante donde comemos está cerca de la estación.", "우리가 밥을 먹는 식당은 역 근처에 있어요."],
    ]),
    ...section("소유 관계형용사 cuyo", 706, 821, [
      ["‘아들이 둘인 여자’에서 cuyos는 소유자인 여자에 맞추나요?", "아니요. 뒤의 소유 대상 hijos에 맞춰 남성 복수 cuyos를 써요.", "cuyo는 ‘~의’라는 관계를 나타내지만, 성과 수는 그 뒤의 명사에 일치해요.", "Conozco a una mujer cuyos hijos estudian aquí.", "저는 자녀들이 여기에서 공부하는 여성을 한 분 알아요."],
    ]),
    ...section("목적격 대명사", 237, 764, [
      ["‘아나에게 책을 줄 거예요’의 se lo는 ir a와 함께 어디에 놓을 수 있나요?", "Se lo voy a dar 또는 Voy a dárselo 둘 다 가능해요.", "두 대명사를 따로 배치하지 않아요. 둘 다 활용 동사 앞에 두거나 둘 다 동사원형 끝에 붙여요.", "Se lo voy a dar mañana. / Voy a dárselo mañana.", "내일 아나에게 그 책을 줄 거예요. / 내일 아나에게 그 책을 줄 거예요."],
    ]),
    ...section("진행형과 현재분사", 237, 80, [
      ["‘메시지를 읽고 있어요’에서 lo를 현재분사 뒤에 붙이면 어떻게 쓰나요?", "Estoy leyéndolo라고 쓰고 yén 음절에 악센트 표시를 써요.", "Lo estoy leyendo처럼 활용 동사 앞에 두는 것도 가능해요. 뒤에 붙여도 leyendo의 원래 강세를 유지해요.", "Lo estoy leyendo. / Estoy leyéndolo.", "그걸 읽고 있어요. / 그걸 읽고 있어요."],
    ]),
    ...section("시각과 시간대", 943, 859, [
      ["‘지금 한 시예요’와 ‘한 시에 시작해요’에서 관사 앞에 무엇이 오나요?", "시각을 말하면 Es la una, 행사 시간을 말하면 a la una예요.", "두 시부터는 las를 써요. 약속 시간이면 a las dos처럼 a가 붙어요.", "Es la una. / La clase empieza a la una.", "지금 한 시예요. / 수업은 한 시에 시작해요."],
    ], 205),
    ...section("계절 표현", 943, 934, [
      ["‘여름에’는 en verano인데 ‘여름은 덥다’에는 왜 el이 있나요?", "일반적인 때를 나타내는 en verano에는 보통 관사를 빼고, 주어 el verano에는 관사를 써요.", "계절이라는 같은 명사라도 문장 안에서 어떤 역할을 하는지에 따라 관사 사용이 달라져요.", "En verano hace calor. / El verano es caluroso aquí.", "여름에는 더워요. / 이곳의 여름은 더워요."],
    ], 205),
  ],
};
