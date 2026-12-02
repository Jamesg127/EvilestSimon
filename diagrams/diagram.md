```mermaid
erDiagram
player{
    varchar playerName PK
    integer bestRunId FK
}

runInfo {
    integer id PK
    varchar playerName FK
    integer Score
    decimal timeTaken
}

colors {
    integer runId PK
    integer round PK
    varchar color
}

player |o--o{ runInfo : "plays"
runInfo |o--o{ player : "best run for"
runInfo ||--o{ colors : "records"
```
