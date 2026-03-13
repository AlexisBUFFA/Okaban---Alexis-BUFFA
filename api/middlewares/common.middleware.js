import { StatusCodes } from 'http-status-codes';
import jwt from "jsonwebtoken";
import "dotenv/config";
import { User } from "../models/index.js"

export function validateId(req, res, next) {
  const id = parseInt(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(StatusCodes.BAD_REQUEST).json({ error: 'Invalid ID' });
  }
  next();
}

export function errorHandler(err, _req, res, next) {
  console.log(err);
  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: true,
      message: err.message,
      details: err.stack
  });
  next();
}
// A pour role de verifier si un token est fourni avec la requete et si ce token est valide
export function authenticate(req, res, next){
  const authHeader = req.headers.authorization;
// Si le token n'existe pas ou si le token ne commencer pas par Bearer
  if(!authHeader || !authHeader.startsWith("Bearer ") ){
    return res.status(StatusCodes.UNAUTHORIZED).json({error: "No token found"});
  }
// On récupere uniquement le token sans Bearer
  const token = authHeader.split(' ')[1];

  try {
    // On verifie que le token est valide et que sa date d'expiration n'est pas passée.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // On rajoute l'id de l'utilisateur connecté dans la requete pour pouvoir s'en servir plus tard
    req.user = decoded;
    next()
  } catch (error) {
    return res.status(StatusCodes.UNAUTHORIZED).json({error: "Invalid or expired token"});
  }
}

export function isAllowed(requiredRole){
  return async(req, res, next) => {
    //Ici, on a accès à req, res et next ainsi qu'a requiredRole.
    const user = await User.findByPk(req.user.user_id, {
      include: 'role'
    });
    if(!user){
      return res.status(StatusCodes.NOT_FOUND).json({error: "User not found"})
    }

    if(user.role.name === "admin"){
      return next()
    }
    if(user.role.name !== requiredRole){
      return res.status(StatusCodes.UNAUTHORIZED).json({error: "acces denied"});
    }
    next();
  }
}