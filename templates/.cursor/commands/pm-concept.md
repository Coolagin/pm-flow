---
description: Generate product-concept.md from interview log
---

Выполни `/pm-concept`.

Алгоритм:
1. Передай управление PM Agent → `Concept Writer`.
2. Прочитай `.cursor/skills/concept-writer-skill.md` и `docs/interview-log.md`.
3. Если `docs/interview-log.md` отсутствует или содержит только заголовок без ответов — остановись и попроси выполнить `/pm-start`.
4. Сгенерируй `docs/product-concept.md`.
5. После завершения предложи `/pm-roadmap`.
