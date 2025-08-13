const express=require('express')
const cors=require('cors')
// In app.js
const { db } = require('./db/db');
const {readdirSync}=require('fs')
const userRoute=require('./routes/user');
const cookieParser = require('cookie-parser');
const { verifyToken } = require('./services/auth');

const app=express()
require('dotenv').config()

const PORT=process.env.PORT

//middlewares
app.use(express.json())
app.use(cors())
app.use(cookieParser())

app.use('/',userRoute)

//routes
app.use(verifyToken)
readdirSync('./routes').map((route)=>app.use('/api/v1',require('./routes/'+route)))



db()
app.listen(PORT,()=>{
    console.log('listening to PORT:',PORT);
})



