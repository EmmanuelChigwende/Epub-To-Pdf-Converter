import express from 'express'
import route from './route/epubRoute.js'
import cors from 'cors'

const port  = 1200
const server = express()

server.use(cors({origin:'http://localhost:5173'}))
server.use(express.json())
server.use('/',route)

server.listen(port,()=>{
    console.log(`server listening on http://localhost:${port}`)
})