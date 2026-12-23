# Project memory

## Product intent & audience

- **Héroe Español**: Spanish grammar learning app based on 정영웅's personal grammar reference material; Korean-speaking learner.
- Content totals after 2024 content-expansion request: 암기카드 360장, 퀴즈 706문 across 7 단원 (직설법 현재/과거/미래, 명령법, 접속법, 가정문, 기타 필수 문법).
- Owner-facing `/admin` screen exists for settings (separate from learner UI).
- User plans continued development on top of the existing project.

## Brand personality & voice

- Friendly, respectful Korean (존댓말) tone in UI/copy; education-focused, encyclopedic grammar detail (동사 활용표, 규칙동사 비교, hay/estar 비교 등).

## Visual design & UX direction

- Single learning screen (home): sidebar with 단원 선택 (PC left / mobile top collapsed horizontal) + main study area; 2-column on PC, stacked on mobile.
- Tech: React + Vite + Tailwind; deployed on Cloudflare Workers with D1 (not Supabase) — keep this structure.
- Flashcards: tap-to-flip, reverse shows Spanish example + Korean translation, plus special comparison tables/examples for irregulars.
- Quiz: 4-choice, shows only 정답·내 답·해설 after answer, "문제 다시보기", re-do wrong answers, per-단원 previous-quiz review.
- 문법지도 보기: opens relevant PDF location in 자료 창; falls back to nearest topic when exact position unknown.
- 복습 체크 (cards & quizzes tracked separately) + "체크한 항목만 보기" filter; stores last 2 completed quizzes per 단원.
- Touch-sized targets on mobile; accessibility care (screen-reader guidance, focus management) — preserve these.

## Decisions, constraints & rationale

- **Preservation mandate**: keep existing design, screen composition, and all features; additive-only development ("더하기만"); no arbitrary deletion/simplification.
- Large structural changes require user approval first; analysis before action.
- Learning content is static in source files (no external API) — fast and stable; keep.
- **Data architecture**: cards merge from `coreCards` + `extraByTopic` + `addedCards` (+ essentials 동사표현 강의); quizzes merge from card-embedded quizzes + `quizPractice` + `quizExpansion` + 동사표현 연습. Unit keys: present/past/future/commands/subjunctive/hypothetical/essentials.
- Expansion content added as per-unit files following existing Entry format (질문·답·해설·예문) and quiz tuple format `[질문, 정답, 오답3, 해설]`; answers auto-shuffled; 문법지도 위치 optional (falls back to nearest topic). New cards' Korean sentence translations may be absent — UI degrades gracefully.
- D1 database used only for admin settings, 문의 기록, rate limiting.
- 복습 체크/완료 기록 are browser-local only (by design); not synced across devices.
- Known issue (left untouched): admin page file exists but is not registered in the route list — entry method needs user confirmation.
- Content topics added by user request: 현재시제 sentence structure/word order (동사원형 as subject, preposition usage), discourse markers (ahora sí, y si, a ver, es dice→es decir 등) with rich explanations, 감탄문; expanded 과거/미래/접속법/기타필수 with broader grammar coverage.

## Open questions & assumptions

- Is the admin screen's unregistered route intentional? Confirm intended entry method.
- Actual D1 connection status unverified (code-level check only; needs deploy-environment test).
- Which feature to build/improve next — awaiting user direction.
- Assumption: local-only learning progress is acceptable (original design intent) — confirm if sync/stats features are later requested.
- Some new quiz Korean sentence translations pending display data; verify rendering once available.