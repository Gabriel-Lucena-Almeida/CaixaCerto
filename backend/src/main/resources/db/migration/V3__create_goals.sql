-- V3: metas/objetivos do usuário (US08)

CREATE TABLE IF NOT EXISTS goals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    name VARCHAR(100) NOT NULL,
    target_value_cents BIGINT NOT NULL,
    deadline DATE NOT NULL,
    objective VARCHAR(50),
    contributed_cents BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Índice para listagem ordenada por prazo
CREATE INDEX IF NOT EXISTS idx_goals_user_deadline ON goals(user_id, deadline);
