const request = require('supertest');
const app = require('../src/app');
const sequelize = require('../src/config/database');
const Student = require('../src/models/student.model');

let studentId;

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('Student Microservice Endpoints', () => {
  it('Debería registrar un estudiante correctamente (Caso Éxito 201)', async () => {
    const res = await request(app)
      .post('/api/v1/students')
      .send({
        codigo: 'INF-2026',
        nombres: 'David',
        apellidos: 'Romero',
        correo: 'david.romero@xyz.edu.pe',
        carrera: 'Ingeniería de Sistemas e Informática'
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    studentId = res.body.id;
  });

  it('Debería fallar al registrar si faltan campos obligatorios (Caso Fallo 400)', async () => {
    const res = await request(app)
      .post('/api/v1/students')
      .send({ codigo: 'INF-ERR' });
    expect(res.statusCode).toEqual(400);
  });

  it('Debería listar todos los estudiantes (Caso Éxito 200)', async () => {
    const res = await request(app).get('/api/v1/students');
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('Debería obtener un estudiante por ID válido (Caso Éxito 200)', async () => {
    const res = await request(app).get(`/api/v1/students/${studentId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.codigo).toEqual('INF-2026');
  });

  it('Debería retornar 404 si el ID buscado no existe (Caso Fallo 404)', async () => {
    const fakeId = '00000000-0000-0000-0000-000000000000';
    const res = await request(app).get(`/api/v1/students/${fakeId}`);
    expect(res.statusCode).toEqual(404);
  });

  it('Debería actualizar los datos de un estudiante (Caso Éxito 200)', async () => {
    const res = await request(app)
      .put(`/api/v1/students/${studentId}`)
      .send({ nombres: 'David Alejandro' });
    expect(res.statusCode).toEqual(200);
    expect(res.body.nombres).toEqual('David Alejandro');
  });

  it('Debería eliminar físicamente al estudiante (Caso Éxito 204)', async () => {
    const res = await request(app).delete(`/api/v1/students/${studentId}`);
    expect(res.statusCode).toEqual(204);
  });
});