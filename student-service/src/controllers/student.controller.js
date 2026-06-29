const Student = require('../models/student.model');

exports.createStudent = async (req, res) => {
  try {
    const { codigo, nombres, apellidos, correo, carrera } = req.body;
    if (!codigo || !nombres || !apellidos || !correo || !carrera) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }
    
    const studentExists = await Student.findOne({ where: { codigo } });
    if (studentExists) return res.status(400).json({ error: 'El código ya está registrado' });

    const student = await Student.create({ codigo, nombres, apellidos, correo, carrera });
    return res.status(201).json(student);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.findAll();
    return res.status(200).json(students);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ error: 'Estudiante no encontrado' });
    return res.status(200).json(student);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ error: 'Estudiante no encontrado' });

    await student.update(req.body);
    return res.status(200).json(student);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ error: 'Estudiante no encontrado' });

    await student.destroy();
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};