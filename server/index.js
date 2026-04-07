require('dotenv').config({ path: `${__dirname}/.env` });

const cors = require('cors');
const express = require('express');
const { getPool, sql } = require('./db');

const app = express();
const port = Number(process.env.API_PORT || 3000);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/clients', async (_req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT id, nombre, apellido, email, telefono, activo, eliminado FROM clients ORDER BY id DESC');
    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({ message: 'Error al listar clientes', error: error.message });
  }
});

app.get('/api/clients/:id', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('id', sql.Int, Number(req.params.id))
      .query('SELECT id, nombre, apellido, email, telefono, activo, eliminado FROM clients WHERE id = @id');

    if (result.recordset.length === 0) {
      res.status(404).json({ message: 'Cliente no encontrado' });
      return;
    }

    res.json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener cliente', error: error.message });
  }
});

app.post('/api/clients', async (req, res) => {
  try {
    const { nombre, apellido, email, telefono, activo } = req.body;
    const pool = await getPool();

    const result = await pool
      .request()
      .input('nombre', sql.NVarChar(100), nombre)
      .input('apellido', sql.NVarChar(100), apellido)
      .input('email', sql.NVarChar(150), email)
      .input('telefono', sql.NVarChar(20), telefono)
      .input('activo', sql.Bit, Boolean(activo))
      .query(`
        INSERT INTO clients (nombre, apellido, email, telefono, activo, eliminado)
        OUTPUT INSERTED.id, INSERTED.nombre, INSERTED.apellido, INSERTED.email, INSERTED.telefono, INSERTED.activo, INSERTED.eliminado
        VALUES (@nombre, @apellido, @email, @telefono, @activo, 0)
      `);

    res.status(201).json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear cliente', error: error.message });
  }
});

app.put('/api/clients/:id', async (req, res) => {
  try {
    const { nombre, apellido, email, telefono, activo } = req.body;
    const id = Number(req.params.id);
    const pool = await getPool();

    const result = await pool
      .request()
      .input('id', sql.Int, id)
      .input('nombre', sql.NVarChar(100), nombre)
      .input('apellido', sql.NVarChar(100), apellido)
      .input('email', sql.NVarChar(150), email)
      .input('telefono', sql.NVarChar(20), telefono)
      .input('activo', sql.Bit, Boolean(activo))
      .query(`
        UPDATE clients
        SET nombre = @nombre,
            apellido = @apellido,
            email = @email,
            telefono = @telefono,
            activo = @activo
        OUTPUT INSERTED.id, INSERTED.nombre, INSERTED.apellido, INSERTED.email, INSERTED.telefono, INSERTED.activo, INSERTED.eliminado
        WHERE id = @id
      `);

    if (result.recordset.length === 0) {
      res.status(404).json({ message: 'Cliente no encontrado' });
      return;
    }

    res.json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar cliente', error: error.message });
  }
});

app.patch('/api/clients/:id/delete', async (req, res) => {
  try {
    const pool = await getPool();
    await pool
      .request()
      .input('id', sql.Int, Number(req.params.id))
      .query('UPDATE clients SET activo = 0, eliminado = 1 WHERE id = @id');

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar cliente', error: error.message });
  }
});

app.patch('/api/clients/:id/restore', async (req, res) => {
  try {
    const pool = await getPool();
    await pool
      .request()
      .input('id', sql.Int, Number(req.params.id))
      .query('UPDATE clients SET activo = 1, eliminado = 0 WHERE id = @id');

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error al restaurar cliente', error: error.message });
  }
});

app.get('/api/productos', async (_req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT id, nombre, descripcion, tipo, stock, precio, estado, eliminado FROM productos ORDER BY id DESC');
    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({ message: 'Error al listar productos', error: error.message });
  }
});

app.get('/api/productos/:id', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('id', sql.Int, Number(req.params.id))
      .query('SELECT id, nombre, descripcion, tipo, stock, precio, estado, eliminado FROM productos WHERE id = @id');

    if (result.recordset.length === 0) {
      res.status(404).json({ message: 'Producto no encontrado' });
      return;
    }

    res.json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener producto', error: error.message });
  }
});

app.post('/api/productos', async (req, res) => {
  try {
    const { nombre, descripcion, tipo, stock, precio, estado } = req.body;
    const pool = await getPool();

    const result = await pool
      .request()
      .input('nombre', sql.NVarChar(100), nombre)
      .input('descripcion', sql.NVarChar(250), descripcion)
      .input('tipo', sql.NVarChar(80), tipo)
      .input('stock', sql.Int, Number(stock))
      .input('precio', sql.Decimal(10, 2), Number(precio))
      .input('estado', sql.Bit, Boolean(estado))
      .query(`
        INSERT INTO productos (nombre, descripcion, tipo, stock, precio, estado, eliminado)
        OUTPUT INSERTED.id, INSERTED.nombre, INSERTED.descripcion, INSERTED.tipo, INSERTED.stock, INSERTED.precio, INSERTED.estado, INSERTED.eliminado
        VALUES (@nombre, @descripcion, @tipo, @stock, @precio, @estado, 0)
      `);

    res.status(201).json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear producto', error: error.message });
  }
});

app.put('/api/productos/:id', async (req, res) => {
  try {
    const { nombre, descripcion, tipo, stock, precio, estado } = req.body;
    const id = Number(req.params.id);
    const pool = await getPool();

    const result = await pool
      .request()
      .input('id', sql.Int, id)
      .input('nombre', sql.NVarChar(100), nombre)
      .input('descripcion', sql.NVarChar(250), descripcion)
      .input('tipo', sql.NVarChar(80), tipo)
      .input('stock', sql.Int, Number(stock))
      .input('precio', sql.Decimal(10, 2), Number(precio))
      .input('estado', sql.Bit, Boolean(estado))
      .query(`
        UPDATE productos
        SET nombre = @nombre,
            descripcion = @descripcion,
            tipo = @tipo,
            stock = @stock,
            precio = @precio,
            estado = @estado
        OUTPUT INSERTED.id, INSERTED.nombre, INSERTED.descripcion, INSERTED.tipo, INSERTED.stock, INSERTED.precio, INSERTED.estado, INSERTED.eliminado
        WHERE id = @id
      `);

    if (result.recordset.length === 0) {
      res.status(404).json({ message: 'Producto no encontrado' });
      return;
    }

    res.json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar producto', error: error.message });
  }
});

app.patch('/api/productos/:id/delete', async (req, res) => {
  try {
    const pool = await getPool();
    await pool
      .request()
      .input('id', sql.Int, Number(req.params.id))
      .query('UPDATE productos SET estado = 0, eliminado = 1 WHERE id = @id');

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar producto', error: error.message });
  }
});

app.patch('/api/productos/:id/restore', async (req, res) => {
  try {
    const pool = await getPool();
    await pool
      .request()
      .input('id', sql.Int, Number(req.params.id))
      .query('UPDATE productos SET estado = 1, eliminado = 0 WHERE id = @id');

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error al restaurar producto', error: error.message });
  }
});

app.get('/api/trabajadores', async (_req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT identificador, nombre, celular, cargo, numero_documento, fecha_ingreso, departamento, provinciaId, ubigeoId, estado
      FROM trabajadores
      ORDER BY identificador DESC
    `);
    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({ message: 'Error al listar trabajadores', error: error.message });
  }
});

app.post('/api/trabajadores', async (req, res) => {
  try {
    const { nombre, celular, cargo, numero_documento, fecha_ingreso, departamento, provinciaId, ubigeoId, estado } = req.body;
    const pool = await getPool();

    const result = await pool
      .request()
      .input('nombre', sql.NVarChar(100), nombre)
      .input('celular', sql.NVarChar(20), celular)
      .input('cargo', sql.NVarChar(80), cargo)
      .input('numero_documento', sql.NVarChar(30), numero_documento)
      .input('fecha_ingreso', sql.Date, fecha_ingreso)
      .input('departamento', sql.NVarChar(80), departamento)
      .input('provinciaId', sql.NVarChar(80), String(provinciaId ?? ''))
      .input('ubigeoId', sql.NVarChar(80), String(ubigeoId ?? ''))
      .input('estado', sql.NVarChar(1), estado || 'A')
      .query(`
        INSERT INTO trabajadores (nombre, celular, cargo, numero_documento, fecha_ingreso, departamento, provinciaId, ubigeoId, estado)
        OUTPUT INSERTED.identificador, INSERTED.nombre, INSERTED.celular, INSERTED.cargo, INSERTED.numero_documento, INSERTED.fecha_ingreso, INSERTED.departamento, INSERTED.provinciaId, INSERTED.ubigeoId, INSERTED.estado
        VALUES (@nombre, @celular, @cargo, @numero_documento, @fecha_ingreso, @departamento, @provinciaId, @ubigeoId, @estado)
      `);

    res.status(201).json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear trabajador', error: error.message });
  }
});

app.put('/api/trabajadores/:id', async (req, res) => {
  try {
    const { nombre, celular, cargo, numero_documento, fecha_ingreso, departamento, provinciaId, ubigeoId, estado } = req.body;
    const id = Number(req.params.id);
    const pool = await getPool();

    const result = await pool
      .request()
      .input('identificador', sql.Int, id)
      .input('nombre', sql.NVarChar(100), nombre)
      .input('celular', sql.NVarChar(20), celular)
      .input('cargo', sql.NVarChar(80), cargo)
      .input('numero_documento', sql.NVarChar(30), numero_documento)
      .input('fecha_ingreso', sql.Date, fecha_ingreso)
      .input('departamento', sql.NVarChar(80), departamento)
      .input('provinciaId', sql.NVarChar(80), String(provinciaId ?? ''))
      .input('ubigeoId', sql.NVarChar(80), String(ubigeoId ?? ''))
      .input('estado', sql.NVarChar(1), estado || 'A')
      .query(`
        UPDATE trabajadores
        SET nombre = @nombre,
            celular = @celular,
            cargo = @cargo,
            numero_documento = @numero_documento,
            fecha_ingreso = @fecha_ingreso,
            departamento = @departamento,
            provinciaId = @provinciaId,
            ubigeoId = @ubigeoId,
            estado = @estado
        OUTPUT INSERTED.identificador, INSERTED.nombre, INSERTED.celular, INSERTED.cargo, INSERTED.numero_documento, INSERTED.fecha_ingreso, INSERTED.departamento, INSERTED.provinciaId, INSERTED.ubigeoId, INSERTED.estado
        WHERE identificador = @identificador
      `);

    if (result.recordset.length === 0) {
      res.status(404).json({ message: 'Trabajador no encontrado' });
      return;
    }

    res.json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar trabajador', error: error.message });
  }
});

app.patch('/api/trabajadores/:id/delete', async (req, res) => {
  try {
    const pool = await getPool();
    await pool
      .request()
      .input('id', sql.Int, Number(req.params.id))
      .query("UPDATE trabajadores SET estado = 'I' WHERE identificador = @id");

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar trabajador', error: error.message });
  }
});

app.patch('/api/trabajadores/:id/restore', async (req, res) => {
  try {
    const pool = await getPool();
    await pool
      .request()
      .input('id', sql.Int, Number(req.params.id))
      .query("UPDATE trabajadores SET estado = 'A' WHERE identificador = @id");

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error al restaurar trabajador', error: error.message });
  }
});

app.listen(port, () => {
  console.log(`API SQL Server corriendo en http://localhost:${port}`);
});
