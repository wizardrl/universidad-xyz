const express = require('express');
const sequelize = require('./config/database');
const studentRoutes = require('./routes/student.routes');
require('dotenv').config();

const app = express();
app.use(express.json());

app.use('/api/v1/students', studentRoutes);

const PORT = process.env.PORT || 3001;

if (process.env.NODE_ENV !== 'test') {
  sequelize.sync({ force: false })
    .then(() => {
      console.log('Conexión exitosa a xyz_students de PostgreSQL');
      app.listen(PORT, () => console.log(`Student Service corriendo en puerto ${PORT}`));
    })
    .catch(err => console.error('Error al conectar a la Base de Datos:', err));
}

module.exports = app;