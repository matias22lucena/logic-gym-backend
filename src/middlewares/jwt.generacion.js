
import jwt from "jsonwebtoken";

const jwtGeneracion = (usuario) => {
  try {
    const payload = {
      usuario: usuario._id.toString(),
      rolUsuario: usuario.rolUsuario,
    };

    const token = jwt.sign(payload, process.env.SECRETJWT, {
      expiresIn: "1h",
      algorithm: "HS256",
    });

    return token;
  } catch (error) {
    console.error(error);
    throw new Error("Error al generar el token JWT");
  }
};

export default jwtGeneracion;
