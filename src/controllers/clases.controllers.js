
import Clase from "../models/clase.model.js";

// VALIDAR QUE LA FECHA Y HORA SEAN FUTURAS
const validarFechaHora = (fecha, hora) => {
  if (typeof fecha !== "string" || typeof hora !== "string") {
    return false;
  }

  const fechaComprobada = new Date(`${fecha}T12:00:00Z`);
  const fechaHoraClase = new Date(`${fecha}T${hora}:00-03:00`);

  return (
    !isNaN(fechaComprobada.getTime()) &&
    fechaComprobada.toISOString().slice(0, 10) === fecha &&
    !isNaN(fechaHoraClase.getTime()) &&
    fechaHoraClase > new Date()
  );
};


export const crearClase = async (req, res) => {
  try {
    const { detalleClase, profesor, fecha, hora } = req.body;

    if (!detalleClase || !profesor || !fecha || !hora) {
      return res.status(400).json({
        mensaje: "Todos los campos son obligatorios",
      });
    }

    if (!validarFechaHora(fecha, hora)) {
      return res.status(400).json({
        mensaje: "La fecha y hora de la clase deben ser futuras",
      });
    }

    const nuevaClase = new Clase({
      detalleClase: detalleClase.trim(),
      profesor: profesor.trim(),
      fecha,
      hora,
    });

    await nuevaClase.save();

    return res.status(201).json({
      mensaje: "Clase creada correctamente",
      clase: nuevaClase,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      mensaje: "Error al crear la clase",
    });
  }
};


export const obtenerClases = async (req, res) => {
  try {
    const clases = await Clase.find().sort({ fecha: 1, hora: 1 });

    return res.status(200).json(clases);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      mensaje: "Error al obtener las clases",
    });
  }
};


export const editarClase = async (req, res) => {
  try {
    const { id } = req.params;
    const { detalleClase, profesor, fecha, hora } = req.body;

    if (!detalleClase || !profesor || !fecha || !hora) {
      return res.status(400).json({
        mensaje: "Todos los campos son obligatorios",
      });
    }

    if (!validarFechaHora(fecha, hora)) {
      return res.status(400).json({
        mensaje: "La fecha y hora de la clase deben ser futuras",
      });
    }

    const claseEditada = await Clase.findByIdAndUpdate(
      id,
      {
        detalleClase: detalleClase.trim(),
        profesor: profesor.trim(),
        fecha,
        hora,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!claseEditada) {
      return res.status(404).json({
        mensaje: "Clase no encontrada",
      });
    }

    return res.status(200).json({
      mensaje: "Clase editada correctamente",
      clase: claseEditada,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      mensaje: "Error al editar la clase",
    });
  }
};


export const eliminarClase = async (req, res) => {
  try {
    const { id } = req.params;

    const claseEliminada = await Clase.findByIdAndDelete(id);

    if (!claseEliminada) {
      return res.status(404).json({
        mensaje: "Clase no encontrada",
      });
    }

    return res.status(200).json({
      mensaje: "Clase eliminada correctamente",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      mensaje: "Error al eliminar la clase",
    });
  }
};
