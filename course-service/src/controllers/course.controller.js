const Course = require('../models/course.model');

exports.createCourse = async (req, res) => {
  try {
    const { codigo, nombre, creditos, docente } = req.body;
    if (!codigo || !nombre || !creditos || !docente) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const courseExists = await Course.findOne({ where: { codigo } });
    if (courseExists) return res.status(400).json({ error: 'El código del curso ya existe' });

    const course = await Course.create({ codigo, nombre, creditos, docente });
    return res.status(201).json(course);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.findAll();
    return res.status(200).json(courses);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) return res.status(404).json({ error: 'Curso no encontrado' });
    return res.status(200).json(course);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) return res.status(404).json({ error: 'Curso no encontrado' });

    await course.update(req.body);
    return res.status(200).json(course);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) return res.status(404).json({ error: 'Curso no encontrado' });

    await course.destroy();
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};