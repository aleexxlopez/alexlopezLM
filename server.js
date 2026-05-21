const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'datos.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/datos', (req, res) => {
  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Error al leer el archivo de datos' });
    }
    res.json(JSON.parse(data));
  });
});

app.post('/api/datos', (req, res) => {
  const newData = req.body;
  if (!newData || !newData.pilotos || !newData.escuderias || !newData.calendario_2026) {
    return res.status(400).json({ error: 'Estructura de datos incorrecta' });
  }

  fs.writeFile(DATA_FILE, JSON.stringify(newData, null, 2), 'utf8', (err) => {
    if (err) {
      return res.status(500).json({ error: 'Error al guardar los datos' });
    }
    res.json({ message: 'Datos guardados correctamente' });
  });
});

app.listen(PORT, 'localhost', () => {
  console.log(`Servidor de Motorsport corriendo en http://localhost:${PORT}`);
});
