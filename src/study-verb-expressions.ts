type CardText = readonly [question: string, answer: string, note: string, example: string, translation: string];
type ExtraNote = readonly [title: string, explanation: string, example: string, translation: string];

function lesson([question, answer, note, example, translation]: CardText, extra: ExtraNote) {
  return { card: { question, answer, note, example, translation }, extra };
}

export const verbExpressionLessons = [
  lesson([
    "재귀동사에서 주어가 단수에서 복수로 바뀌면 무엇을 맞추나요?",
    "재귀대명사와 활용한 동사를 모두 주어의 인칭과 수에 맞춰요.",
    "yo → me, tú → te, él/ella/usted → se, nosotros → nos, vosotros → os, ellos/ellas/ustedes → se예요. 3인칭은 단수와 복수 모두 se지만 동사형은 달라요. 목적어의 수에 맞추는 것이 아니에요.",
    "Ana se lava las manos. / Ana y Luis se lavan las manos.",
    "아나는 손을 씻어요. / 아나와 루이스는 손을 씻어요.",
  ], ["자주 쓰는 재귀동사와 -se 동사", "일상 동작: levantarse(일어나다), ducharse(샤워하다), vestirse(옷을 입다), acostarse(잠자리에 들다). 상태 변화: dormirse(잠들다), despertarse(잠에서 깨다). 소개: llamarse(이름이 ~이다).", "Los niños se acuestan a las nueve.", "아이들은 아홉 시에 잠자리에 들어요."]),
  lesson([
    "재귀동사가 동사원형으로 나올 때 대명사는 어디에 두나요?",
    "querer + 원형에서는 앞 동사 앞에 두거나 재귀동사 원형 뒤에 붙여요.",
    "주어가 nosotros이면 두 위치 모두 nos를 써요. 원형 뒤에 붙일 때는 띄어 쓰지 않아요.",
    "Nos queremos sentar cerca de la ventana. / Queremos sentarnos cerca de la ventana.",
    "우리는 창가에 앉고 싶어요. / 우리는 창가에 앉고 싶어요.",
  ], ["행동이 아닌 상태에서 쓰는 quedarse", "quedarse는 ‘그대로 남다’라는 뜻으로도 쓰여요. 장소를 나타내려면 quedarse en 뒤에 장소를 써요.", "Mis abuelos prefieren quedarse en casa.", "조부모님은 집에 있는 편을 더 좋아하세요."]),
  lesson([
    "전치사 없이 동사원형이 바로 오는 표현에는 무엇이 있나요?",
    "querer, poder, deber, saber, soler 뒤에 동사원형을 바로 쓸 수 있어요.",
    "querer는 바람, poder는 가능, deber는 의무, saber는 할 줄 아는 능력, soler는 습관을 나타낼 수 있어요. 앞 동사만 활용하고 뒤 동사는 원형으로 둬요.",
    "Queremos aprender a bailar. / Mi hermana sabe nadar.",
    "우리는 춤추는 법을 배우고 싶어요. / 제 자매는 수영할 줄 알아요.",
  ], ["다른 사람이 하길 바라는 querer que", "자신이 하려는 일은 querer + 동사원형, 다른 사람이 하길 바라는 일은 querer que + 접속법으로 표현할 수 있어요.", "Quiero salir temprano. / Quiero que salgas temprano.", "나는 일찍 나가고 싶어요. / 네가 일찍 나가면 좋겠어요."]),
  lesson([
    "동사와 동사원형 사이에 a가 오는 표현은 어떤 뜻인가요?",
    "empezar a는 시작, aprender a는 습득, volver a는 반복을 나타내요.",
    "표현마다 필요한 전치사를 함께 외워요. 예를 들어 volver a + 원형은 앞서 했던 행동을 다시 한다는 뜻이에요.",
    "Empezó a llover. / Volvimos a visitar el castillo.",
    "비가 오기 시작했어요. / 우리는 그 성을 다시 방문했어요.",
  ], ["목적지의 ir a와 예정의 ir a", "ir a 뒤에 장소를 두면 이동의 목적지를, 동사원형을 두면 앞으로 할 일을 나타낼 수 있어요.", "Voy al mercado. / Voy a cocinar.", "시장에 가요. / 요리할 거예요."]),
  lesson([
    "동사 뒤에 de + 동사원형을 쓰는 대표 표현은 무엇인가요?",
    "acabar de(막 ~했다), dejar de(~하기를 그만두다), tratar de(~하려고 하다)가 있어요.",
    "현재형 acabar de는 방금 끝난 일을 가리켜요. dejar de는 지금까지 하던 일이나 이어지던 상태가 멈췄다는 뜻이에요.",
    "Acabo de llegar a la oficina. / Dejó de nevar al mediodía.",
    "방금 사무실에 도착했어요. / 정오에 눈이 그쳤어요.",
  ], ["dejar de에 부정을 붙이면", "no dejar de + 동사원형은 문맥에 따라 ‘멈추지 않고 계속 ~하다’라는 뜻이에요.", "El perro no deja de ladrar.", "개가 계속 짖어요."]),
  lesson([
    "a와 de 말고 en이나 con 뒤에도 동사원형이 올 수 있나요?",
    "pensar en(~할 생각을 하다), soñar con(~하기를 꿈꾸다)처럼 쓸 수 있어요.",
    "전치사는 뒤에 오는 동사원형이 아니라 앞의 표현에 따라 정해져요. pensar en mudarse, soñar con viajar처럼 묶어서 외워요.",
    "Pienso en mudarme al campo. / Sueña con viajar en tren por Europa.",
    "시골로 이사할 생각을 하고 있어요. / 유럽을 기차로 여행하는 꿈을 꿔요.",
  ], ["생각 중인 일과 하려는 일", "pensar en + 원형은 어떤 일을 생각하거나 고려한다는 뜻이고, pensar + 원형은 그 일을 할 생각이나 의도를 나타낼 수 있어요.", "Pensamos en pintar la cocina. / Pensamos pintar la cocina en enero.", "부엌에 페인트를 칠할까 생각 중이에요. / 1월에 부엌에 페인트를 칠할 생각이에요."]),
  lesson([
    "tener로 ‘무엇을 가지고 있다’를 어떻게 말하나요?",
    "주어에 맞춘 tener 뒤에 가지고 있는 대상을 써요.",
    "현재형은 tengo, tienes, tiene, tenemos, tenéis, tienen이에요. 가지고 있는 물건이 여러 개여도 동사는 물건이 아니라 주어에 맞춰요.",
    "Tengo dos bicicletas. / Mis vecinos tienen un coche.",
    "저는 자전거가 두 대 있어요. / 제 이웃들은 자동차가 한 대 있어요.",
  ], ["tener와 de로 나타내는 소유의 차이", "tener는 누가 무엇을 가지고 있는지, ser de는 그 물건이 누구 것인지를 말해요.", "Tengo tu paraguas. / El paraguas es de Clara.", "네 우산을 내가 가지고 있어. / 그 우산은 클라라 거예요."]),
  lesson([
    "tener로 나이를 묻고 답하려면 어떻게 하나요?",
    "¿Cuántos años tienes?로 묻고 Tengo + 숫자 + años로 답해요.",
    "나이는 보통 ser나 estar가 아니라 tener로 말해요. 한 살이면 단수 un año를 써요.",
    "¿Cuántos años tiene tu hija? / Tiene un año.",
    "딸은 몇 살이에요? / 한 살이에요.",
  ], ["같은 나이를 말하는 tener la misma edad", "서로 나이가 같을 때는 숫자를 말하지 않고 tener la misma edad를 쓸 수 있어요.", "Raúl y yo tenemos la misma edad.", "라울과 저는 나이가 같아요."]),
  lesson([
    "tener로 배고프다, 목마르다, 덥다, 춥다를 어떻게 표현하나요?",
    "tener hambre, tener sed, tener calor, tener frío라고 해요.",
    "사람이 느끼는 배고픔이나 온도를 말해요. 그 사람이 춥다면 tiene frío, 날씨가 춥다면 hace frío예요. 졸리다는 tener sueño라고 해요.",
    "Tengo hambre y sed. / Los niños tienen calor.",
    "배고프고 목말라요. / 아이들은 더워해요.",
  ], ["상태를 나타내는 명사 앞의 mucho와 mucha", "hambre와 sed는 여성 명사라 mucha를, frío와 calor는 남성 명사라 mucho를 써요. muy는 이 명사들을 직접 꾸미지 않아요.", "Tengo mucha hambre y tú tienes mucho frío.", "나는 배가 많이 고프고 너는 많이 춥구나."]),
  lesson([
    "‘~하고 싶은 마음이 있다’를 tener ganas로 어떻게 말하나요?",
    "tener ganas de + 동사원형이에요.",
    "어떤 행동을 하고 싶은 마음이나 의욕을 나타내요. 이 표현에서는 보통 복수 ganas를 쓰고, 하고 싶은 행동은 de 뒤에 원형으로 써요.",
    "Tenemos ganas de salir a caminar.",
    "우리는 산책하러 나가고 싶어요.",
  ], ["하고 싶은 마음과 해야 할 일", "tener ganas de는 하고 싶다는 뜻이고, tener que는 해야 한다는 뜻이에요. 두 표현에 들어가는 연결어도 달라요.", "Tengo ganas de descansar, pero tengo que estudiar.", "쉬고 싶지만 공부해야 해요."]),
  lesson([
    "‘~에 알레르기가 있어요’를 tener로 어떻게 말하나요?",
    "tener alergia a + 알레르기를 일으키는 대상이에요.",
    "a 뒤에 남성 단수 정관사 el이 오면 al로 합쳐요. a las처럼 다른 관사와는 합치지 않아요.",
    "Tengo alergia al polen. / Mi hermana tiene alergia a las nueces.",
    "저는 꽃가루 알레르기가 있어요. / 제 자매는 호두 알레르기가 있어요.",
  ], ["ser alérgico/a a로 같은 뜻 나타내기", "형용사 alérgico는 사람의 성과 수에 맞춰 alérgica, alérgicos, alérgicas처럼 바뀌어요. 원인을 이어 주는 전치사는 a예요.", "Las dos niñas son alérgicas a los gatos.", "두 여자아이는 모두 고양이 알레르기가 있어요."]),
  lesson([
    "감탄문에서 qué, cuánto, cómo 뒤에는 무엇이 오나요?",
    "qué + 형용사·명사·부사 / cuánto + 명사 / cómo + 동사",
    "qué는 형용사(qué bonito), 명사(qué sorpresa), 부사(qué bien) 앞에 그대로 써요. cuánto는 양이나 수를 강조하며 명사에 맞춰 cuánto, cuánta, cuántos, cuántas로 바뀌어요. cómo는 동사로 나타낸 행동의 방식이나 정도를 강조해요.",
    "¡Qué bonito! / ¡Qué sorpresa! / ¡Qué bien cantas! / ¡Cuántos libros tienes! / ¡Cómo llueve!",
    "정말 예쁘다! / 정말 뜻밖이네! / 노래를 정말 잘하네! / 책이 정말 많구나! / 비가 정말 많이 오네!",
  ], ["감탄문과 의문문을 구별하는 문장부호", "감탄문에서도 qué, cuánto, cómo에 강세 표시를 써요. 직접 감탄문은 ¡로 열고 !로 닫아요. 같은 단어라도 ¿…?를 쓰면 질문이 돼요.", "¡Cuánta gente hay aquí! / ¿Cuánta gente hay aquí?", "여기 사람이 정말 많다! / 여기 사람이 얼마나 있나요?"]),
];

type Exercise = readonly [prompt: string, key: string, wrong1: string, wrong2: string, wrong3: string, note: string, sentence: string, translation: string];

export const verbExpressionExercises: readonly Exercise[] = [
  ["재귀동사: ‘그 여자아이들은 일찍 일어나요.’ Las niñas ___ temprano.", "se levantan", "se levanta", "nos levantamos", "os levantáis", "las niñas는 3인칭 복수예요. 재귀대명사는 se, 동사는 levantan을 써요.", "Las niñas se levantan temprano.", "그 여자아이들은 일찍 일어나요."],
  ["재귀동사: ‘우리는 저녁 식사 전에 손을 씻어요.’ Nosotros ___ las manos antes de cenar.", "nos lavamos", "se lavan", "nos lavan", "me lavo", "동사는 목적어 las manos가 아니라 주어 nosotros에 맞춰요. 대명사는 nos예요.", "Nosotros nos lavamos las manos antes de cenar.", "우리는 저녁 식사 전에 손을 씻어요."],
  ["‘네가 옷을 입고 싶어 해.’ Quieres ___에 들어갈 재귀동사 원형은?", "vestirte", "vestirse", "vestirnos", "te vestir", "tú에 맞는 대명사는 te예요. 이 문장에서 원형 뒤에 붙이면 vestirte이고, 동사구 앞으로 옮기면 Te quieres vestir예요.", "Quieres vestirte.", "너는 옷을 입고 싶어 해."],
  ["‘아기가 잠들었어요.’와 뜻이 같은 문장은?", "El bebé se durmió.", "El bebé se despertó.", "El bebé se duchó.", "El bebé se vistió.", "dormirse는 ‘잠들다’, despertarse는 ‘잠에서 깨다’라는 뜻이에요.", "El bebé se durmió.", "아기가 잠들었어요."],
  ["동사원형: ‘저는 운전할 줄 알아요.’ Sé ___.", "conducir", "a conducir", "de conducir", "conduzco", "할 줄 아는 능력을 뜻하는 saber 뒤에는 전치사 없이 원형을 바로 써요.", "Sé conducir.", "저는 운전할 줄 알아요."],
  ["동사원형: ‘우리는 지금 들어갈 수 없어요.’ No ___ ahora.", "podemos entrar", "podemos a entrar", "podemos de entrar", "podemos entramos", "poder + 동사원형이에요. 주어 nosotros에 맞춘 podemos 뒤에 entrar를 바로 써요.", "No podemos entrar ahora.", "우리는 지금 들어갈 수 없어요."],
  ["동사원형: ‘그는 일본어를 배우기 시작했어요.’ Empezó ___ aprender japonés.", "a", "de", "en", "con", "무엇을 시작했다는 표현은 empezar a + 동사원형이에요.", "Empezó a aprender japonés.", "그는 일본어를 배우기 시작했어요."],
  ["동사원형: ‘방금 문을 닫았어요.’ Acabo ___ cerrar la puerta.", "de", "a", "en", "con", "막 끝난 일을 말할 때 현재형 acabar 뒤에 de와 동사원형을 써요.", "Acabo de cerrar la puerta.", "방금 문을 닫았어요."],
  ["동사원형: ‘그녀는 자기 빵집을 여는 꿈을 꿔요.’ Sueña ___ abrir su propia panadería.", "con", "a", "de", "por", "무엇을 하기를 꿈꾼다는 뜻의 soñar con 뒤에는 동사원형을 쓸 수 있어요.", "Sueña con abrir su propia panadería.", "그녀는 자기 빵집을 여는 꿈을 꿔요."],
  ["동사원형: ‘우리는 좀 더 작은 집에 사는 걸 고려하고 있어요.’ Estamos pensando ___ vivir en una casa más pequeña.", "en", "a", "de", "con", "어떤 일을 고려한다는 뜻에는 pensar en + 동사원형을 쓸 수 있어요.", "Estamos pensando en vivir en una casa más pequeña.", "우리는 좀 더 작은 집에 사는 걸 고려하고 있어요."],
  ["tener: ‘저는 열쇠가 두 개 있어요.’ ___ dos llaves.", "Tengo", "Tiene", "Tienen", "Tenemos", "가지고 있는 물건이 복수여도 tengo는 주어 yo에 맞춰요.", "Tengo dos llaves.", "저는 열쇠가 두 개 있어요."],
  ["tener: ‘그 쌍둥이는 여섯 살이에요.’ Los gemelos ___ seis años.", "tienen", "tiene", "son", "están", "나이에는 tener + 숫자 + años를 써요. los gemelos가 3인칭 복수이므로 tienen이에요.", "Los gemelos tienen seis años.", "그 쌍둥이는 여섯 살이에요."],
  ["tener: ‘운동하고 나니 목말라요.’ Después de hacer ejercicio, tengo ___.", "sed", "hambre", "sueño", "frío", "tener sed는 ‘목마르다’이고, tener hambre는 ‘배고프다’예요.", "Después de hacer ejercicio, tengo sed.", "운동하고 나니 목말라요."],
  ["tener: ‘너는 배가 많이 고프니?’ ¿Tienes ___ hambre?", "mucha", "mucho", "muy", "muchas", "hambre는 여성 단수 명사라 정도가 크면 mucha hambre라고 해요.", "¿Tienes mucha hambre?", "배가 많이 고프니?"],
  ["tener: ‘나는 춥지만 룸메이트는 더워해요.’ Tengo frío, pero mi compañero de piso ___.", "tiene calor", "tiene frío", "hace calor", "tengo calor", "사람이 덥다고 느낄 때는 tener calor를 써요. 룸메이트 한 명은 3인칭 단수라 tiene예요.", "Tengo frío, pero mi compañero de piso tiene calor.", "나는 춥지만 룸메이트는 더워해요."],
  ["tener: ‘오늘은 수영하고 싶어요.’ Hoy tengo ganas ___ nadar.", "de", "a", "que", "en", "어떤 행동을 하고 싶은 마음은 tener ganas de + 동사원형으로 표현해요.", "Hoy tengo ganas de nadar.", "오늘은 수영하고 싶어요."],
  ["tener: ‘쉬고 싶지만 지금 일해야 해요.’ Tengo ganas de descansar, pero ___ trabajar ahora.", "tengo que", "tengo ganas de", "tengo de", "tengo a", "tener ganas de는 ‘하고 싶다’, tener que는 ‘해야 한다’라는 뜻이에요.", "Tengo ganas de descansar, pero tengo que trabajar ahora.", "쉬고 싶지만 지금 일해야 해요."],
  ["tener: ‘이 아이는 우유 알레르기가 있어요.’ Esta niña tiene alergia ___ leche.", "a la", "al", "de la", "con la", "알레르기 원인 앞에는 a를 써요. leche는 여성 명사라 a la leche예요.", "Esta niña tiene alergia a la leche.", "이 여자아이는 우유 알레르기가 있어요."],
];
