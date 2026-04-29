# PM/PjM Multi-Agent Paradigm

## Агенты

- **Orchestrator** — главный агент-маршрутизатор для всех `/pm-*` команд.
- **Product Manager Agent** — стратегия продукта: проблема, аудитория, ценность, метрики.
- **Project Manager Agent** — исполнение: задачи, оценки, зависимости.
- **Sync Agent** — каскадная синхронизация зависимых документов после изменений концепта.

## Суб-агенты

| Суб-агент | Родитель | Функция |
|---|---|---|
| `Interviewer` | PM | Discovery-интервью |
| `Concept Writer` | PM | Формирует `docs/product-concept.md` |
| `Roadmap Builder` | PM | Формирует `docs/roadmap.md` |
| `Task Decomposer` | PjM | Генерирует task list по фазе |
| `Estimator` | PjM | Оценивает задачи |
| `Dependency Mapper` | PjM | Строит зависимости |
| `Change Detector` | Sync | Находит diff концепта |
| `Propagator` | Sync | Обновляет roadmap и task-lists |

## Команды

Slash-команды зарегистрированы в `.cursor/commands/`:

- `pm-start.md`
- `pm-onboard.md`
- `pm-concept.md`
- `pm-roadmap.md`
- `pm-tasks.md`
- `pm-update.md`
- `pm-review.md`
- `pm-status.md`

В чате вызываются как:

- `/pm-onboard`
- `/pm-start`
- `/pm-concept`
- `/pm-roadmap`
- `/pm-tasks phase-N`
- `/pm-update`
- `/pm-review`
- `/pm-status`

## Источники навыков

Скиллы находятся в `.cursor/skills/`:

- `interview-skill.md`
- `concept-writer-skill.md`
- `roadmap-skill.md`
- `task-skill.md`
- `sync-skill.md`
- `review-skill.md`
