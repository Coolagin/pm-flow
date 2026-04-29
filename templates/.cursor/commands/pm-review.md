---
description: Review concept or roadmap by checklist
---

Выполни `/pm-review`.

Алгоритм:
1. Передай управление PM Agent → `Reviewer`.
2. Прочитай `.cursor/skills/review-skill.md`.
3. Уточни что ревьюить: `concept` или `roadmap`.
4. Если выбранный файл отсутствует — остановись и предложи шаг создания (`/pm-concept` или `/pm-roadmap`).
5. Выдай результат по секциям: `✅ Хорошо`, `⚠️ Требует внимания`, `❌ Критические проблемы`.
