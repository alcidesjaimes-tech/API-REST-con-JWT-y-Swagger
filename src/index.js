import "dotenv/config"
import express from 'express'
import userRouter from "./routes/users.routes.js"
import authRouter from "./auth.routes.js"
import {apikeyMiddleware} from "./middleware/apikey.middleware.js"
 
// CREAR INSTANCIA
const app = express()
const PORT = process.env.PORT
 
// ESPECIFICAR JSON
app.use(express.json());

//MIDDLEWARE
app.use(apikeyMiddleware);
 
// ENDPOINT

app.use("/", userRouter)
app.use("/auth", authRouter)




// //crear el servidor

app.listen(PORT,()=>{
    console.log(`Servidor corriendo en  ${PORT}👍👍👍`);
})

