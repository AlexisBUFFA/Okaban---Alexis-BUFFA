import { User } from "../models/user.model.js";
import argon2, { argon2d } from "argon2";
import { StatusCodes } from "http-status-codes";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { where } from "sequelize";
import { Role } from "../models/role.model.js";

export async function register(req, res) {
    const user = await User.findOne({ where: { username: req.body.username } });
    if (user) {
        return res.status(401).json({ error: "Username already taken" });
    }
    try {
        const userCreate = await User.create({
            username: req.body.username,
            password: await argon2.hash(req.body.password)
        });
        res.status(StatusCodes.CREATED).json({
            id: userCreate.id,
            username: userCreate.username
        })
    } catch (error) {
        console.log(error);
        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(StatusCodes.CONFLICT)
        }
        throw new Error("Internal Server Error !")
    }
}

export async function loginUser(req, res) {
    // On récupere l'utilisateur via son username
    const user = await User.findOne({
        where: {
            username: req.body.username
        }
    });
    // On verifie si l'utilisateur n'existe pas ou si le mot de passe n'est pas le bon
    if (!user || !argon2.verify(user.password, req.body.password)) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ error: 'Invalid username or password' })
    }
    const token = jwt.sign({ user_id: user.id }, process.env.JWT_SECRET, {
        expiresIn: "1d"
    });
    res.status(StatusCodes.OK).json({ token: token });
}

export async function GetInformation(req, res) {
    const user = await User.findByPk(req.user.user_id,
        {
            attributes: ["id", "username"],
            include: ['role']
        }
    );
    if(!user)[
        res.status(StatusCodes.NOT_FOUND).json({error: "User not"})
    ]
    return res.json(user);
}