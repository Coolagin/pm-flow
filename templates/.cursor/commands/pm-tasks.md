---
description: Generate task-list-phase-N.md from roadmap phase
---

Выполни `/pm-tasks $ARGUMENTS`.

Ожидаемый аргумент: `phase-N` (например, `phase-1`).

Алгоритм:
1. Передай управление PjM Agent → `Task Decomposer` + `Estimator` + `Dependency Mapper`.
2. Прочитай `.cursor/skills/task-skill.md` и `docs/roadmap.md`.
3. Если `docs/roadmap.md` отсутствует или пуст — остановись и попроси выполнить `/pm-roadmap`.
4. Если `$ARGUMENTS` не задан или не соответствует формату `phase-N` — остановись и попроси: `Укажи фазу в формате phase-N`.
5. Если в roadmap нет указанной фазы — остановись и сообщи: `Фаза не найдена в docs/roadmap.md`.
6. Создай `docs/task-list-$ARGUMENTS.md`.
