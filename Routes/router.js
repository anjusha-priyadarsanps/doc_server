const express=require('express')
const userController=require('../controllers/userController')
const jwtMiddleware=require('../middleware/jwtMiddleware')
const router=express.Router()

// register
router.post('/register',userController.registerController)
// login
router.post('/login',userController.loginController)
// booking
router.post('/book-appointment',jwtMiddleware,userController.createAppointment)
// get user booking
router.get('/get-user-booking',jwtMiddleware,userController.getAppointments)
//admin get  booking
router.get('/admin-get-booking',jwtMiddleware,userController.adminGetAppointments)
//admin get  users
router.get('/userlist',jwtMiddleware,userController.getAllUser)
// profile update
router.put('/update-profile', jwtMiddleware, userController.updateProfile)
// delete user appointment
router.delete('/user-appointment/delete/:id', jwtMiddleware, userController.deleteAppointment)

module.exports=router