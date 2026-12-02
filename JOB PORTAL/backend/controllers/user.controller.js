import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

export const register = async (req, res) => {
    try {
        const { fullName, email, phoneNumber, password, role } = req.body
        if (!fullName || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: "something is missing",
            })
        }
        const file=req.file
        const fileUri=getDataUri(file)
        const cloudResponse=await cloudinary.uploader.upload(fileUri.content)

        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({ message: "User already exist with this email" })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        await User.create({
            fullName,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            profile:{
                profilePhoto:cloudResponse.secure_url
            }
        })

        return res.status(200).json({
            message: "account created successfully",
            success: true
        })
    } catch (error) {
        return res.status(500).json({ message: `register error ${error}` })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body
        if (!email || !password || !role) {
            return res.status(400).json({ message: "something is missing" })
        }
        let user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "Incorrect email or password" })
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password)
        if (!isPasswordMatch) {
            return res.status(400).json({ message: "Incorrect password" })
        }
        if (role !== user.role) {
            return res.status(400).json({ message: "account doesn't exist with correct role" })
        }
        const tokenData = {
            userId: user._id
        }
        const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '7d' })

        user = {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }
        return res.status(200).cookie("token", token, {
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true,
            secure: true,
            sameSite: "none",
        }).json({
            message: `Welcome Back ${user.fullName}`,
            user,
            success: true
        });
    } catch (error) {
        return res.status(500).json({ message: `login error ${error}` })
    }
}

export const logout = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({
            message: "logout successfully"
        })
    } catch (error) {
        return res.status(500).json({ message: `logout error ${error}` })
    }
}

export const updateProfile = async (req, res) => {
    try {
        const { fullName, email, phoneNumber, bio, skills } = req.body
        const file = req.file

        const fileUri=getDataUri(file)
        const cloudResponse=await cloudinary.uploader.upload(fileUri.content)
        

        const userId = req.id //middleware authentication
        let user = await User.findById(userId)
        if (!user) {
            return res.status(400).json({ message: "user not found" })
        }
        //updating data

        if (fullName) user.fullName = fullName
        if (email) user.email = email
        if (phoneNumber) user.phoneNumber = phoneNumber
        if (bio) user.profile.bio = bio
        if (skills !== undefined) {
            user.profile.skills = skills
                .split(",")
                .map(skill => skill.trim())
                .filter(Boolean)
        }

        if(cloudResponse){
            user.profile.resume=cloudResponse.secure_url
            user.profile.resumeOriginalName=file.originalname
        }
        await user.save()
        user = {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }
        return res.status(200).json({ message: "profile updated successfully", user })
    } catch (error) {
        return res.status(500).json({ message: `update profile error ${error}` })
    }
}
