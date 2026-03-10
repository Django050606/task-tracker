import { getPool, sql } from './connection';

export const initializeDatabase = async (): Promise<void> => {
  const pool = await getPool();

  await pool.request().query(`
    IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='tickets' AND xtype='U')
    CREATE TABLE tickets (
      id          INT IDENTITY(1,1) PRIMARY KEY,
      title       NVARCHAR(255)     NOT NULL,
      description NVARCHAR(MAX)     NULL,
      status      NVARCHAR(20)      NOT NULL CHECK (status IN ('Open', 'In Progress', 'Done')),
      priority    NVARCHAR(10)      NOT NULL CHECK (priority IN ('Low', 'Medium', 'High')),
      created_at  DATETIME2         NOT NULL DEFAULT GETDATE(),
      updated_at  DATETIME2         NOT NULL DEFAULT GETDATE()
    )
  `);

  console.log('✅ Database initialized');
};
