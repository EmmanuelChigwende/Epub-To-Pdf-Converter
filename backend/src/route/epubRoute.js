import express from 'express'
import Convert from '../logic/convertor.js'
import multer from 'multer'

const storage = multer.memoryStorage()
const uploadedFile = multer({storage})
const route = express.Router()

route.post('/epub',uploadedFile.single('epub'),Convert)

export default route