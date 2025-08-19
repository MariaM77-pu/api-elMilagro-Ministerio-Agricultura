const db = require('../db');

// Insertar PermisoTransporte6
exports.registrarPermisoTransporte = (req, res) => {
  const {
    identificacion_animal,
    especie,
    fecha_emision,
    fecha_vencimiento,
    finca_destino,
    finca_origen,       // ← nuevo
    autorizado_por,
    observaciones
  } = req.body;

  // Validación de todos los campos
  const missing = [];
  if (!identificacion_animal) missing.push('identificacion_animal');
  if (!especie)             missing.push('especie');
  if (!fecha_emision)       missing.push('fecha_emision');
  if (!fecha_vencimiento)   missing.push('fecha_vencimiento');
  if (!finca_destino)       missing.push('finca_destino');
  if (!finca_origen)        missing.push('finca_origen');
  if (!autorizado_por)      missing.push('autorizado_por');
  if (!observaciones)       missing.push('observaciones');
  if (missing.length) {
    return res.status(400).json({ error: 'Faltan campos: ' + missing.join(', ') });
  }

  const query = `
    INSERT INTO permiso_transporte
      (identificacion_animal, especie, fecha_emision, fecha_vencimiento,
       finca_destino, finca_origen, autorizado_por, observaciones)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const params = [
    identificacion_animal,
    especie,
    fecha_emision,
    fecha_vencimiento,
    finca_destino,
    finca_origen,
    autorizado_por,
    observaciones
  ];

  db.query(query, params, (err, result) => {
    if (err) {
      console.error('Error al registrar el permiso de transporte:', err);
      return res.status(500).json({ error: 'Error al registrar el permiso de transporte' });
    }
    res.status(201).json({
      message: 'Permiso de transporte registrado correctamente',
      data: { id: result.insertId }
    });
  });
};

// GET /verificar-permiso/:id
exports.consultarPermisoTransporte = (req, res) => {
  const id = req.params.id;
  const q = 'SELECT * FROM permiso_transporte WHERE id = ?';
  db.query(q, [id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Error al consultar el permiso' });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Permiso no encontrado' });
    }
    res.json({ data: results[0] });
  });
};

// Consultar todos los pagos asociados a un número de plano
exports.consultarRegistroSanidad  = (req, res) => {
  const identificacion_animal = req.params.identificacion_animal;

  const query = `
    SELECT 
      id,
      identificacion_animal,
      especie,
      estado_sanitario,
      ultima_revision,
      vacunado,
      tratamiento_actual,
      observaciones
    FROM sanidad_animal
    WHERE identificacion_animal = ?
  `;

  db.query(query, [identificacion_animal], (err, results) => {
    if (err) {
      console.error('Error al consultar sanidad animal:', err);
      return res.status(500).json({ error: 'Error al consultar sanidad animal' });
    }

    if (results.length === 0) {
      return res.status(404).json({ mensaje: 'No se encontró información de sanidad para este animal.' });
    }

    res.status(200).json({
      message: 'Información de sanidad encontrada',
      data: results[0]
    });
  });
};


// POST /registrar-sanidad
exports.registrarRegistroSanidad = (req, res) => {
  const { identificacion_animal, especie, estado_sanitario, ultima_revision, vacunado, tratamiento_actual, observaciones } = req.body;
  if (!identificacion_animal || !especie /* …todos los campos… */) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
  }
  const q = `
    INSERT INTO sanidad_animal
      (identificacion_animal, especie, estado_sanitario, ultima_revision, vacunado, tratamiento_actual, observaciones)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(q, [identificacion_animal, especie, estado_sanitario, ultima_revision, vacunado, tratamiento_actual, observaciones], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Error al registrar sanidad animal' });
    }
    res.status(201).json({ message: 'Sanidad registrada', data: { identificacion_animal, especie, /*…*/ } });
  });
};