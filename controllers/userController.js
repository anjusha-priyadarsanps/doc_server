const users = require('../models/userModel')
const jwt = require('jsonwebtoken')
const Appointments = require('../models/bookModel');  // ✅ correct
exports.registerController = async (req, res) => {
    console.log("inside registerController");

    const { name, email, password } = req.body
    console.log(name, email, password);

    try {

        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(409).json("User Alreday Exist")
        }
        else {
            const newUser = new users({ username: name, email, password })
            await newUser.save()
            res.status(200).json(newUser)

        }
    }
    catch (err) {
        res.status(400).json(err)
    }

}

exports.loginController = async (req, res) => {

    console.log("inside loginController");

    const { email, password } = req.body



    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            if (existingUser.password == password) {
                // token
                const token = jwt.sign({ UserEmail: existingUser.email }, process.env.jwt_password)
                res.status(200).json({ user: existingUser, token })

            }
            else {
                res.status(404).json("Invalid Email/Password")

            }

        }
        else {
            req.status(401).json("Account doesnot Exist")
        }
    }
    catch (err) {
        res.status(500).json(err)
    }






}
// book appointent

exports.createAppointment = async (req, res) => {
    console.log("inside booking");

    const MAX_TOKENS = 10;

    try {
        const { date, doctor } = req.body;
        const email = req.payload;

        console.log("email:", email);

        const existingbook = await Appointments.findOne({ email, date, doctor });
        if (existingbook) {
            return res.status(400).json({ message: "Already Booked" });
        }

        const count = await Appointments.countDocuments({ date, doctor });

        if (count >= MAX_TOKENS) {
            return res.status(400).json({ message: "All slots are full" });
        }

        const token = count + 1;

        const appointment = await Appointments.create({
            ...req.body,
            email,
            token,
        });

        res.json({ message: "Appointment booked", token, appointment });

    } catch (err) {
        console.log("ERROR:", err);   // 👈 debug
        res.status(500).json({ message: "Error", error: err.message });
    }
};

// get appointment
exports.getAppointments = async (req, res) => {
    const email=req.payload
    const appointments = await Appointments.find({email}).sort({ date: 1 });
    res.json(appointments);
};

//admin gets  appointments
exports.adminGetAppointments = async (req, res) => {
    const email=req.payload
    const appointments = await Appointments.find().sort({ date: 1 ,token:1});
    res.json(appointments);
};

// get all user
exports.getAllUser = async (req, res) => {
    
    const user = await users.find({role:"User"});
    res.status(200).json(user);
};

// update profile

exports.updateProfile = async (req, res) => {
    try {
        const email = req.payload;  // from JWT
        const { username, password } = req.body;

        const user = await users.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (username) user.username = username;
        if (password) user.password = password;

        await user.save();

        res.json({ message: "Profile updated successfully", user });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Error", error: err.message });
    }
};

// delete user appointment
exports.deleteAppointment = async (req, res) => {
    const { id } = req.params

    try {
        await Appointments.findByIdAndDelete(id)
        res.status(200).json({ message: "Appointment deleted successfully" })
    } catch (err) {
        res.status(500).json(err)
    }
}

