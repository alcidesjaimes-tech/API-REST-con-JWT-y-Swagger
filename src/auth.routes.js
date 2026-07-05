import {Router} from 'express';
import { success, z } from 'zod';
import bcrypt from 'bcryptjs';
import prisma from '../lib/prisma.js';
import jwt from 'jsonwebtoken';


const authRouter = Router();//INSTANCIA DEL ROUTER

const loginSchema = z.object({
  email: z.string().email("El email enviado es inválido"),
  password: z.string().min(8, "La clave es muy corta").max(24, "La clave es muy larga"),

});

const validate = (schema)=>(req,res,next)=>{
    
        const result=schema.safeParse(req.body);  
        if(!result.success){
            //const errors=result.error.errors.map((
            res.status(400).json({success:false, errors:result.error.flatten().fieldErrors});
        }
        req.validatedData=result.data;
        next();
}

authRouter.post('/login', validate(loginSchema), async (req, res) => {
   const { email, password } = req.body;
    try {
   
    // Lógica de inicio de sesión
    const student = await prisma.student.findUnique({where: {email }});
    if (!student) {
      //Mala practica  
      return res.status(401).json({success: false, message: 'El email no encontrado' });
    }
    const isPasswordValid = await bcrypt.compare(password, student.password);
    if (!isPasswordValid) {
      return res.status(401).json({success: false, message: 'La clave es invalida' });
    }

    const payload = {
      id: student.id,
      email: student.email,
      studentCode: student.studentCode
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });

    res.status(200).json({success: true, access_token: token });

  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
});

export default authRouter;
