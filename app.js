const express = require('express');

const app = express();
const port = 8000;

require('./config/db.config');

const routes = require('./config/routes.config');

app.use(express.json());

app.use('/api', routes);

app.use((req, res) => {
  res.status(404).json({
    message: 'Ruta no encontrada',
    path: req.originalUrl
  });
});

app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      message: 'JSON inválido en el cuerpo de la petición'
    });
  }
  
  res.status(500).json({
    message: 'Error interno del servidor'
  });
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});