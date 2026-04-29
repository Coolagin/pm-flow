---
description: Detect concept diff and cascade updates
---

Выполни `/pm-update`.

Алгоритм:
1. Передай управление Sync Agent → `Change Detector` + `Propagator`.
2. Прочитай `.cursor/skills/sync-skill.md` и `docs/product-concept.md`.
3. Если `docs/product-concept.md` отсутствует или пуст — остановись и попроси выполнить `/pm-concept`.
4. Построй diff (было → стало), план обновлений и запроси подтверждение `да/нет`.
5. Без подтверждения пользователя ничего не меняй.
