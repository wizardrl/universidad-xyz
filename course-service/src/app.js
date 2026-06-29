const express = require('express');
const sequelize = require('./config/database');
const courseRoutes = require('./routes/course.routes');
require('dotenv').config();

const app = express();
app.use(express.json());

app.use('/api/v1/courses', courseRoutes);

const PORT = process.env.PORT || 3002;

if (process.env.NODE_ENV !== 'test') {
  sequelize.sync({ force: false })
    .then(() => {
      console.log('Conexión exitosa a xyz_courses de PostgreSQL');
      app.listen(PORT, () => console.log(`Course Service corriendo en puerto ${PORT}`));
    })
    .catch(err => console.error('Error al conectar a la Base de Datos:', err));
}

module.exports = app;