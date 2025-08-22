
require('dotenv').config()    

const express = require('express')

const cors = require('cors')

const router = require('./routes')

require('./connection')

const roboticsserver = express()

roboticsserver.use(cors())

roboticsserver.use(express.json())

roboticsserver.use(router)

PORT = 5004 || process.env.PORT

pfserver.listen(PORT,()=>{
    console.log(`Server Running Successfully at ${PORT}`);
})