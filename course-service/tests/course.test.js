const request = require('supertest');
const app = require('../src/app');
const sequelize = require('../src/config/database');
const Course = require('../src/models/course.model');

let courseId;

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('Course Microservice Endpoints', () => {
  it('Debería registrar un curso correctamente (Caso Éxito 201)', async () => {
    const res = await request(app)
      .post('/api/v1/courses')
      .send({
        codigo: 'MAT-302',
        nombre: 'Matemática Discreta',
        creditos: 4,
        docente: 'Dr. Alejandro Magno'
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    courseId = res.body.id;
  });

  it('Debería fallar al crear un curso si faltan datos (Caso Fallo 400)', async () => {
    const res = await request(app)
      .post('/api/v1/courses')
      .send({ codigo: 'MAT-FAIL' });
    expect(res.statusCode).toEqual(400);
  });

  it('Debería listar todos los cursos (Caso Éxito 200)', async () => {
    const res = await request(app).get('/api/v1/courses');
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('Debería obtener un curso por ID válido (Caso Éxito 200)', async () => {
    const res = await request(app).get(`/api/v1/courses/${courseId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.codigo).toEqual('MAT-302');
  });

  it('Debería retornar 404 para un curso inexistente (Caso Fallo 404)', async () => {
    const fakeId = '00000000-0000-0000-0000-000000000000';
    const res = await request(app).get(`/api/v1/courses/${fakeId}`);
    expect(res.statusCode).toEqual(404);
  });

  it('Debería actualizar los datos de un curso (Caso Éxito 200)', async () => {
    const res = await request(app)
      .put(`/api/v1/courses/${courseId}`)
      .send({ creditos: 5 });
    expect(res.statusCode).toEqual(200);
    expect(res.body.creditos).toEqual(5);
  });

  it('Debería eliminar el curso (Caso Éxito 204)', async () => {
    const res = await request(app).delete(`/api/v1/courses/${courseId}`);
    expect(res.statusCode).toEqual(204);
  });
});