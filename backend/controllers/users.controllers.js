import userModel from "../model/user.model.js"
import bcrypt from "bcrypt"

export async function login(req, res) {
    try {

        let { password, email } = req.body;
        let user =await userModel.findOne({ email })
        if (!user) {
            return res.json({ message: "Invalid email" })
        }
        if (!bcrypt.compareSync(password, user.password)) {
            return res.json({ message: "Invalid password" })
        }
        return res.json({
            message: "Login Successfully..",
            toke: {
                accessToken: user.genrateAccessToken(),
                refreshToken: user.refreshtoken
            }
        })
    } catch (error) {
        console.log(error)
    }
}

export async function ragister(req, res) {
    try {
        const newUser = req.body;
        console.log(newUser)
        const olduser =await userModel.findOne({email:newUser.email});
        if (olduser) {
            return res.json({ message: "User already exists" })
        }
        else {
           const user = await userModel.create(newUser)
            return res.json({
                message: "User Created Successfully...",
                toke: {
                    accessToken: user.genrateAccessToken(),
                    refreshToken: user.refreshtoken
                }
            })
        }
    } catch (error) {
        console.log(error)
    }



}
