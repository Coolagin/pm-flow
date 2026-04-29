---
description: Build roadmap.md from product concept
---

Выполни `/pm-roadmap`.

Алгоритм:
1. Передай управление PM Agent → `Roadmap Builder`.
2. Прочитай `.cursor/skills/roadmap-skill.md` и `docs/product-concept.md`.
3. Если `docs/product-concept.md` отсутствует или пуст — остановись и попроси выполнить `/pm-concept`.
4. Сгенерируй `docs/roadmap.md`.
5. После завершения предложи `/pm-tasks phase-1`.
