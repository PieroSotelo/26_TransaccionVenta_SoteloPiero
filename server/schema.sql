IF DB_ID('crud_sqlserver') IS NULL
BEGIN
  CREATE DATABASE crud_sqlserver;
END
GO

USE crud_sqlserver;
GO

IF OBJECT_ID('dbo.clients', 'U') IS NULL
BEGIN
  CREATE TABLE dbo.clients (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    apellido NVARCHAR(100) NOT NULL,
    email NVARCHAR(150) NOT NULL,
    telefono NVARCHAR(20) NOT NULL,
    activo BIT NOT NULL DEFAULT 1,
    eliminado BIT NOT NULL DEFAULT 0
  );
END
GO

IF OBJECT_ID('dbo.productos', 'U') IS NULL
BEGIN
  CREATE TABLE dbo.productos (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    descripcion NVARCHAR(250) NOT NULL,
    tipo NVARCHAR(80) NOT NULL,
    stock INT NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    estado BIT NOT NULL DEFAULT 1,
    eliminado BIT NOT NULL DEFAULT 0
  );
END
GO

IF OBJECT_ID('dbo.trabajadores', 'U') IS NULL
BEGIN
  CREATE TABLE dbo.trabajadores (
    identificador INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    celular NVARCHAR(20) NOT NULL,
    cargo NVARCHAR(80) NOT NULL,
    numero_documento NVARCHAR(30) NOT NULL,
    fecha_ingreso DATE NOT NULL,
    departamento NVARCHAR(80) NOT NULL,
    provinciaId NVARCHAR(80) NULL,
    ubigeoId NVARCHAR(80) NULL,
    estado NCHAR(1) NOT NULL DEFAULT 'A'
  );
END
GO

SELECT * FROM dbo.clients;
GO

SELECT * FROM dbo.productos;
GO

SELECT * FROM dbo.trabajadores;
GO