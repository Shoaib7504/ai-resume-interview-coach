import { prisma } from "../config/dbConnect.js";
import bcrypt from "bcrypt"
import generateToken from "../utils/generateToken.js"
import { verifyGoogleToken } from "../utils/googleAuth.js";
import { updateProfileSchema } from "../Validators/profileValidator.js";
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


export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide email and password' })
        }

        //  checke the user is exists or not
        const userExist = await prisma.user.findUnique({ where: { email: email } })
        if (!userExist) {
            return res.status(404).json({ message: 'User not found' })
        }

        // Google accounts have no password — stop here with a friendly message
        if (!userExist.password) {
            return res.status(400).json({ message: 'This account uses Google sign-in. Please continue with Google.' })
        }

        //compare password
        const isPasswordValid = await bcrypt.compare(password, userExist.password)
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid password' })
        }
        // generate jwt token
        const token = generateToken(userExist.id, res)
        //return response
        res.status(200).json({
            success: true,
            statusCode: 200,
            message: 'User logged in successfully',
            user: userExist,
            token
        })

    } catch (error) {
        console.log('Error during login', error)
        res.status(500).json({ message: 'Internal server error' })
    }
}



export // logOut
    const LogOut = async (req, res) => {
        try {
            res.clearCookie('jwt', {
                httpOnly: true,
                sameSite: 'strict',
                secure: process.env.NODE_ENV !== 'development',
            })
            res.status(200).json({ message: 'User logged out successfully' })
        } catch (error) {
            console.log('Error during logout', error)
            res.status(500).json({ message: 'Internal server error' })
        }
    }


export const getMe = async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            statusCode: 200,
            user: req.user,
        });
    } catch (error) {
        console.log("Error getting user Profile", error);
        res.status(500).json({ message: "Internal server error" });

    }
}

export const googleAuth = async (req, res) => {
    try {
        const { credential } = req.body
        if (!credential) {
            return res.status(400).json({ message: 'Missing Google credential' })
        }

        const { sub, email, name, picture } = await verifyGoogleToken(credential)

        let user = await prisma.user.findUnique({ where: { email: email } })

        if (!user) {
            user = await prisma.user.create({
                data: { name, email, password: null, googleId: sub, avatar: picture }
            })
        } else if (!user.googleId) {
            user = await prisma.user.update({
                where: { email: email },
                data: { googleId: sub, avatar: user.avatar ?? picture }
            })
        }

        const token = generateToken(user.id, res)
        const { password: _pw, ...safeUser } = user

        res.status(200).json({
            success: true,
            statusCode: 200,
            message: 'Google sign-in successful',
            user: safeUser,
            token
        })
    } catch (error) {
        console.log("Error during Google sign-in", error)
        res.status(401).json({ message: 'Google sign-in failed' })
    }
}

export const updateMe = async (req, res) => {
    try {
        const parsed = updateProfileSchema.safeParse(req.body)
        if (!parsed.success) {
            return res.status(400).json({ message: parsed.error.issues[0].message })
        }
        const user = await prisma.user.update({
            where: { id: req.user.id },
            data: parsed.data
        })
        const { password: _pw, ...safeUser } = user
        res.status(200).json({
            success: true,
            statusCode: 200,
            message: 'Profile updated successfully',
            user: safeUser
        })
    } catch (error) {
        console.log("Error updating profile", error)
        res.status(500).json({ message: 'Internal server error' })
    }
}