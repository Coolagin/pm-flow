# Sync Skill

## Матрица влияния изменений

При изменении секции концепта — какие части других документов затрагиваются:

### Изменился Vision
→ roadmap.md: проверить соответствие Goal каждой фазы
→ task-list: review acceptance criteria критических задач

### Изменился Problem Statement
→ product-concept.md: проверить Target Audience и Key Features
→ roadmap.md: проверить Phase 1 Goal

### Добавлена новая фича в Key Features
→ roadmap.md: добавить в Deliverables подходящей фазы
→ task-list соответствующей фазы: добавить задачи декомпозиции

### Убрана фича из Key Features
→ roadmap.md: убрать из Deliverables
→ task-list: отметить задачи как [CANCELLED] (не удалять)

### Изменились Success Metrics
→ roadmap.md: обновить Success Criteria всех фаз где метрика упоминалась

### Изменились Risks
→ roadmap.md: возможно добавить Phase 0 или переставить задачи

### Изменились Constraints
→ roadmap.md: проверить Dependencies фаз
→ task-list: проверить технические задачи

## Формат отчёта об изменении

```markdown
## Изменение [дата]
**Секция:** [название секции концепта]
**Было:** [старое значение]
**Стало:** [новое значение]
**Затронуто:** [список файлов и секций]
```
