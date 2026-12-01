SELECT TABLE_NAME
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_TYPE = 'BASE TABLE'
ORDER BY TABLE_NAME;




SELECT *
FROM __EFMigrationsHistory
ORDER BY MigrationId;




SELECT
    fk.name AS NomeRelacionamento,
    OBJECT_NAME(fk.parent_object_id) AS TabelaOrigem,
    COL_NAME(fkc.parent_object_id, fkc.parent_column_id) AS ColunaOrigem,
    OBJECT_NAME(fk.referenced_object_id) AS TabelaDestino,
    COL_NAME(fkc.referenced_object_id, fkc.referenced_column_id) AS ColunaDestino
FROM sys.foreign_keys fk
INNER JOIN sys.foreign_key_columns fkc
    ON fk.object_id = fkc.constraint_object_id
WHERE OBJECT_NAME(fk.parent_object_id) = 'SalaRecursos';








EXEC sp_help 'dbo.Recursos';
EXEC sp_help 'dbo.SalaRecursos';




SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    DATA_TYPE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME IN (
    'Salas',
    'Usuarios',
    'Recursos',
    'SalaRecursos',
    'Reservas',
    'Atividades',
    'SolicitacoesAcesso'
)
ORDER BY TABLE_NAME, ORDINAL_POSITION;




SELECT
    fk.name AS ChaveEstrangeira,
    OBJECT_NAME(fk.parent_object_id) AS TabelaOrigem,
    COL_NAME(fkc.parent_object_id, fkc.parent_column_id) AS ColunaOrigem,
    OBJECT_NAME(fk.referenced_object_id) AS TabelaDestino,
    COL_NAME(fkc.referenced_object_id, fkc.referenced_column_id) AS ColunaDestino
FROM sys.foreign_keys fk
INNER JOIN sys.foreign_key_columns fkc
    ON fk.object_id = fkc.constraint_object_id
ORDER BY TabelaOrigem;











SELECT
    t.name AS Tabela,
    i.name AS Indice,
    i.is_primary_key AS ChavePrimaria,
    i.is_unique AS IndiceUnico
FROM sys.indexes i
INNER JOIN sys.tables t
    ON i.object_id = t.object_id
WHERE i.name IS NOT NULL
  AND i.name <> ' '
ORDER BY t.name, i.name;






EXEC sp_helpindex 'dbo.Reservas';



SELECT
    TABLE_NAME AS Tabela,
    COLUMN_NAME AS Coluna,
    DATA_TYPE AS Tipo,
    CHARACTER_MAXIMUM_LENGTH AS Tamanho
FROM INFORMATION_SCHEMA.COLUMNS
ORDER BY TABLE_NAME, ORDINAL_POSITION;




SELECT
    'Recursos' AS Tabela,
    COUNT(*) AS Quantidade
FROM Recursos

UNION ALL

SELECT 'SalaRecursos', COUNT(*) FROM SalaRecursos

UNION ALL

SELECT 'Reservas', COUNT(*) FROM Reservas

UNION ALL

SELECT 'Atividades', COUNT(*) FROM Atividades

UNION ALL

SELECT 'SolicitacoesAcesso', COUNT(*) FROM SolicitacoesAcesso;



SELECT COUNT(*) AS QuantidadeUsuarios
FROM Usuarios;


SELECT
    t.name AS Tabela,
    c.name AS Coluna,
    c.is_nullable AS PermiteNulo,
    c.is_identity AS Identidade,
    dc.definition AS ValorPadrao
FROM sys.tables t
INNER JOIN sys.columns c
    ON t.object_id = c.object_id
LEFT JOIN sys.default_constraints dc
    ON c.default_object_id = dc.object_id
WHERE t.name IN (
    'Salas',
    'Usuarios',
    'Recursos',
    'SalaRecursos',
    'Reservas',
    'Atividades',
    'SolicitacoesAcesso'
)
ORDER BY t.name, c.column_id;








SELECT
    t.name AS Tabela,
    i.name AS Indice,
    i.is_unique AS Unico,
    STRING_AGG(c.name, ', ') AS Colunas
FROM sys.indexes i
INNER JOIN sys.tables t
    ON i.object_id = t.object_id
INNER JOIN sys.index_columns ic
    ON i.object_id = ic.object_id
    AND i.index_id = ic.index_id
INNER JOIN sys.columns c
    ON ic.object_id = c.object_id
    AND ic.column_id = c.column_id
WHERE i.is_primary_key = 0
  AND i.is_unique_constraint = 0
  AND i.name IS NOT NULL
GROUP BY t.name, i.name, i.is_unique
ORDER BY t.name, i.name;







SELECT
    fk.name AS ChaveEstrangeira,
    OBJECT_NAME(fk.parent_object_id) AS Tabela,
    fk.delete_referential_action_desc AS AoExcluir
FROM sys.foreign_keys fk
ORDER BY Tabela, ChaveEstrangeira;




SELECT
    t.name AS Tabela,
    kc.name AS ChavePrimaria
FROM sys.key_constraints kc
INNER JOIN sys.tables t
    ON kc.parent_object_id = t.object_id
WHERE kc.type = 'PK'
ORDER BY t.name;












SELECT
    t.name AS Tabela,
    i.name AS Indice,
    STRING_AGG(c.name, ', ') AS Colunas
FROM sys.indexes i
INNER JOIN sys.tables t
    ON i.object_id = t.object_id
INNER JOIN sys.index_columns ic
    ON i.object_id = ic.object_id
    AND i.index_id = ic.index_id
INNER JOIN sys.columns c
    ON ic.object_id = c.object_id
    AND ic.column_id = c.column_id
WHERE i.is_primary_key = 0
  AND i.is_unique_constraint = 0
  AND i.name IS NOT NULL
  AND i.name IN (
      'IX_Atividades_ReservaId',
      'IX_Reservas_UsuarioId',
      'IX_SalaRecursos_RecursoId',
      'IX_SolicitacoesAcesso_GestorId',
      'IX_SolicitacoesAcesso_UsuarioId'
  )
GROUP BY t.name, i.name
ORDER BY t.name, i.name;






EXEC sp_helpindex 'dbo.Salas';
EXEC sp_helpindex 'dbo.SalaRecursos';










SELECT
    OBJECT_NAME(i.object_id) AS Tabela,
    i.name AS Indice,
    c.name AS Coluna
FROM sys.indexes i
INNER JOIN sys.index_columns ic
    ON i.object_id = ic.object_id
    AND i.index_id = ic.index_id
INNER JOIN sys.columns c
    ON ic.object_id = c.object_id
    AND ic.column_id = c.column_id
WHERE i.is_primary_key = 0
  AND i.is_unique_constraint = 0
  AND i.name IS NOT NULL
  AND OBJECT_NAME(i.object_id) IN (
      'Atividades',
      'Reservas',
      'SalaRecursos',
      'SolicitacoesAcesso'
  )
ORDER BY Tabela, Indice, ic.key_ordinal;




















EXEC sp_helpindex 'dbo.Recursos';
EXEC sp_helpindex 'dbo.Usuarios';
EXEC sp_helpindex 'dbo.Reservas';
EXEC sp_helpindex 'dbo.Atividades';
EXEC sp_helpindex 'dbo.SolicitacoesAcesso';







ALTER TABLE SalaRecursos
ADD Quantidade INT NOT NULL
    CONSTRAINT DF_SalaRecursos_Quantidade DEFAULT 1;


















    
USE LinetechDB;
GO

-- ==========================================
-- TABELA CONFIGURACOES SALA
-- ==========================================

IF OBJECT_ID('dbo.ConfiguracoesSala', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.ConfiguracoesSala
    (
        SalaId INT NOT NULL,

        AntecedenciaMinima INT NOT NULL DEFAULT 1,
        DuracaoMaxima INT NOT NULL DEFAULT 4,

        ReservasRecorrentes BIT NOT NULL DEFAULT 0,
        PermitirCancelamento BIT NOT NULL DEFAULT 1,
        PrazoCancelamento INT NOT NULL DEFAULT 2,

        Manutencao BIT NOT NULL DEFAULT 0,
        MotivoManutencao NVARCHAR(500) NULL,

        DataAtualizacao DATETIME2 NOT NULL
            DEFAULT SYSDATETIME(),

        CONSTRAINT PK_ConfiguracoesSala
            PRIMARY KEY (SalaId),

        CONSTRAINT FK_ConfiguracoesSala_Salas
            FOREIGN KEY (SalaId)
            REFERENCES dbo.Salas(Id),

        CONSTRAINT CK_ConfiguracoesSala_Antecedencia
            CHECK (AntecedenciaMinima >= 0),

        CONSTRAINT CK_ConfiguracoesSala_Duracao
            CHECK (DuracaoMaxima > 0),

        CONSTRAINT CK_ConfiguracoesSala_Prazo
            CHECK (PrazoCancelamento >= 0)
    );
END;
GO

-- Conferir a tabela criada
SELECT *
FROM dbo.ConfiguracoesSala;
GO




USE LinetechDB;
GO

SELECT Id, Nome, Email, Ativo
FROM Usuarios
WHERE Id = 1;


USE LinetechDB;
GO

SELECT Id, Nome, Email, Ativo
FROM Usuarios
ORDER BY Id;














USE LinetechDB;
GO

CREATE TABLE dbo.PermissoesSala
(
    SalaId INT NOT NULL PRIMARY KEY,

    Professor BIT NOT NULL DEFAULT 1,

    Gestor BIT NOT NULL DEFAULT 1,

    PermitirReservas BIT NOT NULL DEFAULT 1,

    AcessoRestrito BIT NOT NULL DEFAULT 0,

    CONSTRAINT FK_PermissoesSala_Salas
        FOREIGN KEY (SalaId)
        REFERENCES dbo.Salas(Id)
);
GO


USE LinetechDB;
GO

IF COL_LENGTH('dbo.Salas', 'Descricao') IS NULL
BEGIN
    ALTER TABLE dbo.Salas
    ADD Descricao NVARCHAR(500) NULL;
END;
GO































USE LinetechDB;
GO

-- ==========================================
-- TABELA NOTIFICACOES
-- ==========================================

IF OBJECT_ID('dbo.Notificacoes', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Notificacoes
    (
        Id INT IDENTITY(1,1) PRIMARY KEY,

        UsuarioId INT NOT NULL,

        Titulo NVARCHAR(150) NOT NULL,

        Mensagem NVARCHAR(500) NOT NULL,

        Tipo NVARCHAR(50) NOT NULL,

        ReservaId INT NULL,

        SalaId INT NULL,

        Lida BIT NOT NULL DEFAULT 0,

        DataCriacao DATETIME2 NOT NULL
            DEFAULT SYSDATETIME(),

        CONSTRAINT FK_Notificacoes_Usuarios
            FOREIGN KEY (UsuarioId)
            REFERENCES dbo.Usuarios(Id),

        CONSTRAINT FK_Notificacoes_Reservas
            FOREIGN KEY (ReservaId)
            REFERENCES dbo.Reservas(Id),

        CONSTRAINT FK_Notificacoes_Salas
            FOREIGN KEY (SalaId)
            REFERENCES dbo.Salas(Id)
    );
END;
GO

-- ==========================================
-- INDICE PARA BUSCAR NOTIFICACOES DO USUARIO
-- ==========================================

IF NOT EXISTS (
    SELECT 1
    FROM sys.indexes
    WHERE name = 'IX_Notificacoes_UsuarioId'
      AND object_id = OBJECT_ID('dbo.Notificacoes')
)
BEGIN
    CREATE INDEX IX_Notificacoes_UsuarioId
        ON dbo.Notificacoes(UsuarioId, DataCriacao);
END;
GO

-- ==========================================
-- CONFERIR A TABELA
-- ==========================================

SELECT *
FROM dbo.Notificacoes;
GO





SELECT *
FROM dbo.Notificacoes
ORDER BY DataCriacao DESC;


SELECT COUNT(*) AS TotalNotificacoes
FROM dbo.Notificacoes;


SELECT *
FROM dbo.Notificacoes
WHERE ReservaId = 10;


SELECT Id, Nome, Email, Perfil, Ativo
FROM Usuarios
ORDER BY Id DESC;

USE LinetechDB;
GO

SELECT * FROM dbo.Reservas;
SELECT * FROM dbo.Notificacoes;
SELECT * FROM dbo.Salas;






USE LinetechDB;
GO

BEGIN TRY
    BEGIN TRANSACTION;

    -- Apagar todas as notificações
    DELETE FROM dbo.Notificacoes;

    -- Apagar todas as reservas
    DELETE FROM dbo.Reservas;

    -- Apagar todas as salas
    DELETE FROM dbo.Salas;

    -- Reiniciar os contadores de ID
    DBCC CHECKIDENT ('dbo.Notificacoes', RESEED, 0);
    DBCC CHECKIDENT ('dbo.Reservas', RESEED, 0);
    DBCC CHECKIDENT ('dbo.Salas', RESEED, 0);

    COMMIT TRANSACTION;

    PRINT 'Limpeza realizada com sucesso!';
END TRY
BEGIN CATCH
    ROLLBACK TRANSACTION;
    THROW;
END CATCH;
GO






USE LinetechDB;
GO

SELECT *
FROM dbo.SalaRecursos;

SELECT *
FROM dbo.Recursos;
















USE LinetechDB;
GO

BEGIN TRY
    BEGIN TRANSACTION;

    -- Apagar notificações
    DELETE FROM dbo.Notificacoes;

    -- Apagar reservas
    DELETE FROM dbo.Reservas;

    -- Apagar vínculos entre salas e recursos
    DELETE FROM dbo.SalaRecursos;

    -- Apagar salas
    DELETE FROM dbo.Salas;

    -- Reiniciar os IDs
    DBCC CHECKIDENT ('dbo.Notificacoes', RESEED, 0);
    DBCC CHECKIDENT ('dbo.Reservas', RESEED, 0);
    DBCC CHECKIDENT ('dbo.Salas', RESEED, 0);
    DBCC CHECKIDENT ('dbo.SalaRecursos', RESEED, 0);

    COMMIT TRANSACTION;

    PRINT 'Limpeza realizada com sucesso!';
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0
        ROLLBACK TRANSACTION;

    THROW;
END CATCH;
GO





USE LinetechDB;
GO

SELECT *
FROM dbo.ConfiguracoesSala;





USE LinetechDB;
GO

BEGIN TRY
    BEGIN TRANSACTION;

    DELETE FROM dbo.Notificacoes;
    DELETE FROM dbo.Reservas;
    DELETE FROM dbo.SalaRecursos;
    DELETE FROM dbo.ConfiguracoesSala;
    DELETE FROM dbo.Salas;

    DBCC CHECKIDENT ('dbo.Notificacoes', RESEED, 0);
    DBCC CHECKIDENT ('dbo.Reservas', RESEED, 0);
    DBCC CHECKIDENT ('dbo.SalaRecursos', RESEED, 0);
    DBCC CHECKIDENT ('dbo.ConfiguracoesSala', RESEED, 0);
    DBCC CHECKIDENT ('dbo.Salas', RESEED, 0);

    COMMIT TRANSACTION;

    PRINT 'Limpeza realizada com sucesso!';
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0
        ROLLBACK TRANSACTION;

    THROW;
END CATCH;
GO





USE LinetechDB;
GO

SELECT *
FROM dbo.PermissoesSala;












USE LinetechDB;
GO

BEGIN TRY
    BEGIN TRANSACTION;

    -- 1. Apagar notificações e reservas
    DELETE FROM dbo.Notificacoes;
    DELETE FROM dbo.Reservas;

    -- 2. Apagar vínculos e configurações das salas
    DELETE FROM dbo.SalaRecursos;
    DELETE FROM dbo.ConfiguracoesSala;
    DELETE FROM dbo.PermissoesSala;

    -- 3. Apagar as salas
    DELETE FROM dbo.Salas;

    -- 4. Reiniciar os contadores
    DBCC CHECKIDENT ('dbo.Notificacoes', RESEED, 0);
    DBCC CHECKIDENT ('dbo.Reservas', RESEED, 0);
    DBCC CHECKIDENT ('dbo.SalaRecursos', RESEED, 0);
    DBCC CHECKIDENT ('dbo.ConfiguracoesSala', RESEED, 0);
    DBCC CHECKIDENT ('dbo.PermissoesSala', RESEED, 0);
    DBCC CHECKIDENT ('dbo.Salas', RESEED, 0);

    COMMIT TRANSACTION;

    PRINT 'Limpeza realizada com sucesso!';
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0
        ROLLBACK TRANSACTION;

    THROW;
END CATCH;
GO










USE LinetechDB;
GO

BEGIN TRY
    BEGIN TRANSACTION;

    -- 1. Apagar notificações e reservas
    DELETE FROM dbo.Notificacoes;
    DELETE FROM dbo.Reservas;

    -- 2. Apagar vínculos e configurações das salas
    DELETE FROM dbo.SalaRecursos;
    DELETE FROM dbo.ConfiguracoesSala;
    DELETE FROM dbo.PermissoesSala;

    -- 3. Apagar as salas
    DELETE FROM dbo.Salas;

    -- 4. Reiniciar os IDs das tabelas principais
    DBCC CHECKIDENT ('dbo.Notificacoes', RESEED, 0);
    DBCC CHECKIDENT ('dbo.Reservas', RESEED, 0);
    DBCC CHECKIDENT ('dbo.Salas', RESEED, 0);

    COMMIT TRANSACTION;

    PRINT 'Limpeza realizada com sucesso!';
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0
        ROLLBACK TRANSACTION;

    THROW;
END CATCH;
GO








USE LinetechDB;
GO

SELECT
    name,
    definition
FROM sys.check_constraints
WHERE name = 'CK_Reservas_Status';





USE LinetechDB;
GO

ALTER TABLE dbo.Reservas
DROP CONSTRAINT CK_Reservas_Status;
GO

ALTER TABLE dbo.Reservas
ADD CONSTRAINT CK_Reservas_Status
CHECK (
    [Status] IN (
        N'Pendente',
        N'Confirmada',
        N'Cancelada',
        N'Concluida',
        N'Recusada'
    )
);
GO