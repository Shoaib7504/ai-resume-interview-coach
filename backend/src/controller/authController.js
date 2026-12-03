import { prisma } from "../config/dbConnect.js";
import bcrypt from "bcrypt"
import generateToken from "../utils/generateToken.js"
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body
        // check if user already exists

        const userExist = await prisma.user.findUnique({ where: { email: email } })
        if (userExist) {
            return res.status(400).json({ message: 'User already exists' })
        }

        // hash password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        // create new user
        const user = await prisma.user.create({
            data: { name, email, password: hashedPassword }
        })

        // generate jwt token
        const token = generateToken(user.id, res)

        // return response
        res.status(201).json({
            success: true,
            statusCode: 201,
            message: 'User registered successfully',
            user,
            token
        })


    } catch (error) {
        console.log("Error during registration", error)
        res.status(500).json({ message: 'Internal server error' })
    }
}
