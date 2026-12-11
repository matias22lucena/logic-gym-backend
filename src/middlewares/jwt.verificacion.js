
import jwt from "jsonwebtoken";
import Usuario from "../models/usuario.model.js";

const jwtVerificacion = async (req, res, next) => {
  try {
    const token = req.headers["x-token"];

    if (!token || typeof token !== "string") {
      return res.status(401).json({
        mensaje: "No hay token en la petición",
      });
    }

    const payload = jwt.verify(token, process.env.SECRETJWT, {
      algorithms: ["HS256"],
    });

    const usuario = await Usuario.findById(payload.usuario)
      .select("-contrasenia");

    if (!usuario) {
      return res.status(401).json({
        mensaje: "La cuenta ya no existe",
      });
    }

    if (usuario.bloqueo) {
      return res.status(403).json({
        mensaje: "Usuario bloqueado",
      });
    }

    req.usuarioId = usuario._id;
    req.usuario = usuario;

    next();
  } catch (error) {
    return res.status(401).json({
      mensaje: "Token inválido o vencido",
    });
  }
};

export default jwtVerificacion;
