const mongoose = require('mongoose')

const appointmentSchema = new mongoose.Schema({
    name: String,
    phone: String,
    date: String,
    doctor: String,
    email: String,
    token: Number
})

const Appointments = mongoose.model("appointments", appointmentSchema)

module.exports = Appointments   // ✅ VERY IMPORTANT
