import bcrypt from 'bcryptjs';
import Jwt from 'jsonwebtoken';
import userModel from '../models/UserModel.js';
import transporter from '../config/Nodemailer.js';
import { randomInt } from 'node:crypto';

//REGISTER
export const register = async (req,res) => {
const {name,email, password} = req.body ;

if (!name || !email || !password) {
    return res.json({success: false , message:"Missing details"})
}

try {
const existingUser = await userModel.findOne({email})

if(existingUser){
    return res.json({success: false , message:"User already exist"})
}

const hashedPassword = await bcrypt.hash(password, 10);
const user = new userModel({name, email, password: hashedPassword})
await user.save();

//GENERATING TOKEN
const token = Jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

res.cookie('token', token, {
    httpOnly:true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict' ,
    maxAge: 7 * 24 * 60 * 60 * 1000
});

transporter.sendMail({
    from: process.env.SENDER_EMAIL,
    to: user.email,
    subject: 'Welcome to Gmail Assistant',
    text: 'Your Gmail Assistant account has been created.',
}).catch((error) => console.error('Welcome email failed:', error.message));

return res.json({success:true})

}catch  (error){
    res.json({success:false,message:"Something went wrong"})
}
}
//LOGIN
export const login = async (req,res) => {
    const {email, password} = req.body ;

    if (!email || !password) {
        return res.json({success: false, message: 'Email and password are required' })
    }

    try {
        const user = await userModel.findOne({email});

        if (!user){
            return res.json({success: false, message: 'Invalid email' })
        } 
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch){
            return res.json({success: false, message: 'Password incorrect' })
        }

        const token = Jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

        res.cookie('token', token, {
            httpOnly:true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict' ,
            maxAge: 7*24*60 *60 *1000
        });
        return res.json ({success: true});

    }
    catch (error) {
        res.json({success:false,message:error.message})
    }
}

export const logout = async (req,res)=> {
    try {
        res.clearCookie('token', {
            httpOnly:true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        })
        return res.json ({success: true, message: "logged out"});
    }
    
    catch (error) {
        return res.json({success:false,message:error.message})
    }

}
//GENERATING AND SENDING OTP
export const sendVerifyOtp = async (req,res)=> {
    try {
        //WE NEED FOLLOWING DATA
        const {userId} = req.body ; 
        const user = await userModel.findById(userId);
        if (!user) {
            return res.json({ success: false, message: 'User not found' });
        }

        if (user.isAccountVerified) {
            return res.json({success:false, message: "Account already verified"})
        }

        //IF USER IS NOT VERIFIED

        //*GENERATING OTP
       const otp = String(randomInt(100000, 1000000));
        //*ASSIGNING
       user.verifyOtp = otp;
       //*EXPIRE AT
       user.verifyOtpExpireAt = Date.now() +24*60*60*1000
       
       await user.save();

        //SENDING MAIL
        await transporter.sendMail({
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'Account verification OTP',
            text: `Your OTP is ${otp}. Verify your account`,
        });
        return res.send({ success: true, message: 'Verification OTP sent in e-mail' });

    }

    catch (error) {
            res.json({success:false, message:error.message})
    }

}
//VERIFYING ACCOUNT
export const verifyEmail = async (req,res) => {

    //WE NEED FOLLOWING DATA
    const { otp } = req.body;
    const userId = req.body.userId; // userAuth middleware injects this
    //IF FORM IS EMPTY
    if (!userId || !otp) {
        return res.json({success: false, message: 'Missing details'});
    }

    //IF FORM IS FILLED
    try{

        const user = await userModel.findById(userId);

        //IF USER IS NOT FOUND
        if(!user) {
            return res.json({success: false, message:'User not found'})
        }

        //IF OTP IS INCORRECT
        if (  user.verifyOtp === ''|| user.verifyOtp !== otp) {
            return res.json ({success: false, message: 'Incorrect OTP '});
        }
        
        //IF OTP IS CORRECT BUT EXPIRED
        if (  user.verifyOtpExpireAt < Date.now()) {
            return res.json ({success: false, message: 'OTP expired'});
        }

        //IF OTP IS CORRECT
        user.isAccountVerified = true;

        //RE ASSIGNING DEFAULT VALUES
        user.verifyOtp = '';
        user.verifyOtpExpireAt  = 0;

        await user.save();

        return res.json({success: true, message:'Email verified successfully' })

    }
    catch(error){
       return res.json({success:false , message:error.message})
    }


}

export const isAuthenticated = async (req,res) => {
    try{
        return res.json ({success: true , })
    }
    catch (error) {
        res.json({success: false , message:error.message})
    }
}
// //SEND PASSWORD RESET OTP
export const sendResetOtp = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.json({ success: false, message: 'Email is required' });
    }

    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'User not found' });
        }

        const otp = String(randomInt(100000, 1000000));
        user.resetOtp = otp;
        user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000;
        await user.save();

        await transporter.sendMail({
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'Password reset OTP',
            text: `Your OTP is ${otp}. Use it to reset your password.`,
        });

        return res.json({ success: true, message: 'OTP sent to your email' });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};

// RESET USER PASSWORD
// RESET USER PASSWORD
export const resetPassword = async (req, res) => {
    // WE NEED FOLLOWING DATA
    const { email, otp, newPassword } = req.body;

    // IF FORM IS EMPTY
    if (!email || !otp || !newPassword) {
        return res.json({ success: false, message: 'Missing details' });
    }

    // IF FORM IS FILLED
    try {
        const user = await userModel.findOne({ email });

        // IF USER IS NOT FOUND
        if (!user) {
            return res.json({ success: false, message: 'User not found' });
        }

        // IF OTP IS NOT CORRECT
        if (user.resetOtp === '' || user.resetOtp !== otp) {
            return res.json({ success: false, message: 'Invalid OTP' });
        }

        // IF OTP IS EXPIRED
        if (user.resetOtpExpireAt < Date.now()) {
            return res.json({ success: false, message: 'OTP Expired' });
        }

        // IF THE OTP IS CORRECT (CHANGING PASSWORD)
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetOtp = '';
        user.resetOtpExpireAt = 0;

        await user.save();

        return res.json({ success: true, message: 'Password changed successfully' });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};
