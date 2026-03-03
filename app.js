const express = require('express');
const mysql = require('mysql2/promise');
const app = express();

app.use(express.json());

// Conexión a MySQL
let connection;
(async () => {
  connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',         
    password: '222313', 
    database: 'cuentas_creadas'
  });
  console.log('Conectado a MySQL Workbench');
})();

// Endpoint raíz
app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor activo con MySQL Workbench' });
});

// Crear usuario
app.post('/usuarios', async (req, res) => {
  const { nombres, apellidos, cedula, fecha_nacimiento, correo } = req.body;
  const [result] = await connection.query(
    'INSERT INTO usuarios (nombres, apellidos, cedula, fecha_nacimiento, correo) VALUES (?, ?, ?, ?, ?)',
    [nombres, apellidos, cedula, fecha_nacimiento, correo]
  );
  res.json({ id: result.insertId, mensaje: 'Usuario registrado' });
});

// Obtener todos los usuarios
app.get('/usuarios', async (req, res) => {
  const [rows] = await connection.query('SELECT * FROM usuarios');
  res.json(rows);
});

// Actualizar usuario
app.patch('/usuarios/:id', async (req, res) => {
  const { nombres, apellidos, correo } = req.body;
  await connection.query(
    'UPDATE usuarios SET nombres = ?, apellidos = ?, correo = ? WHERE id = ?',
    [nombres, apellidos, correo, req.params.id]
  );
  res.json({ mensaje: 'Usuario actualizado' });
});

// Eliminar usuario
app.delete('/usuarios/:id', async (req, res) => {
  await connection.query('DELETE FROM usuarios WHERE id = ?', [req.params.id]);
  res.json({ mensaje: 'Usuario eliminado' });
});

// obtener usuario por id
app.get('/usuarios/:id', async (req, res) => {
  const [rows] = await connection.query(
    'SELECT * FROM usuarios WHERE id = ?',
    [req.params.id]
  );

  if (rows.length === 0) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }

  res.json(rows[0]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));  