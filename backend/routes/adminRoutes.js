import express from 'express'
import { adminProtect } from '../middleware/authMiddleware.js'
import multer from '../multer.js'
import { addUser, adminLogin, getUsers, deleteUser, updateUser, getSingleUser, logoutAdmin } from '../controllers/adminController.js'
import upload from '../multer.js'

const router = express.Router()

router.post('/login', adminLogin)
router.post('/logout', logoutAdmin)
router.get('/getUsers', adminProtect, getUsers);
router.post('/addUser', adminProtect, multer.single('image'), addUser);
router.delete('/deleteUser/:id', adminProtect, deleteUser)
router.post('/updateUser/:id', adminProtect, upload.single('image'), updateUser);
router.get('/getSingleUser/:id', adminProtect, getSingleUser);



export default router