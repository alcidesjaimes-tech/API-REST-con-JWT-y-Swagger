import {Router} from "express";
import prisma from "../lib/prisma.js";
import {z} from "zod";
import bcrypt from "bcryptjs";


const userRouter = Router();

const studentSchema=z.object({
    studentCode:z.string().min(5,"El codigo del estudiante debe tener minimo 5 cacateres"),
    firstName:z.string().min(3,"El nombre del estudiante deber tener minimo 3 caracteres").max(20,"El nombre es muy Largo"),
    lastName:z.string().min(3,"El apellido debe tener minimo 3 caracter").max(20,"El apellido es muy largo"),
    email:z.string().email("El email no tiene un formato valido"),
    password:z.string().min(8,"La clave es muy corta").max(24,"La clave es muy larga"),
    phone:z.string().optional(),
    birthDate:z.string().optional()
    //birthDate:z.date({message:"La fecha de nacimiento no es valida"})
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


    
/*userRouter.get("/",(req,res)=>{
    
   
    console.log("Alguien consuto el endpoint principal");
    res.status(200).json({message:"Edpoint principal funcionando"});
});
*/
// BUSCAR EN LA BASE DE DATOS
userRouter.get("/",async(req,res)=>{
    try{
        const students = await prisma.student.findMany(); 
        res.status(200).json({success:true, data:students});
    }catch(error){
        console.error(error);
        res.status(500).json({success:false, message:"Error interno del servidor"});
    }
});

//Para Actualizar
userRouter.put("/update/:id",async(req,res)=>{  
  const {id} = req.params;
  const {studentCode, firstName, lastName, email, password, phone, birthDate} = req.body;
  try{
    const updatedStudent = await prisma.student.update({
      where: { id: parseInt(id) },
      data: {
        studentCode: studentCode,
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password,
        phone: phone,
        birthDate: birthDate? new Date(birthDate):null
      }
    });
    res.status(200).json({success:true, message:"Registro actualizado exitosamente"});
  }catch(error){
    console.error(error);
    res.status(500).json({success:false, message:"Error interno del servidor"});
  }
});

userRouter.post("/create", validate(studentSchema), async(req,res)=>{
  //Extraer de los datos   
  const {studentCode, firstName, lastName, email, password, phone, birthDate} = req.body;

  
 /*
 //Validaion de datos
  if(!studentCode || !firstName || !lastName || !email || !password || !phone || !birthDate){
      return res.status(400).json({
        success:false,
        message:"Faltan datos: studentCode, firstName, lastName, email, password, phone o birthDate son requeridos"
    });
  }*/
    try{
      const hashedPassword = await bcrypt.hash(password, 12);
      const newStudent = await prisma.student.create({
        
          data:{
          studentCode: studentCode,
          firstName: firstName,
          lastName: lastName,
          email: email,
          password: hashedPassword,
          phone: phone,
          birthDate: birthDate? new Date(birthDate):null
          }
        
      });
      res.status(201).json({success:true, message:"Nuevo estudiante registrado exitosamente"});

    }catch(error){
      console.error(error);
      res.status(500).json({success:false, message:"Error interno del servidor"});
      
      
    }
  //  res.status(201).json({      
    //    message:"Usuario creado exitosamente"});
});

//Para Eliminar
userRouter.delete("/delete/:id",async(req,res)=>{
  const {id} = req.params;        
  try{
    const deletedStudent = await prisma.student.delete({
      where: { id: parseInt(id) }
    });
    res.status(200).json({success:true,data: deletedStudent, message:"Registro eliminado exitosamente"});
  }
  catch(error){

    if(error.code === 'P2025'){
      return res.status(404).json({success:false, message:"El id selecionado no fue encontrado"});
    }
 
    console.error(error);
    res.status(500).json({success:false, message:"Error interno del servidor"});
  }
  });

/*
userRouter.put("/update/:id",(req,res)=>{
     const {id} = req.params;
     const {name,age} = req.body;
     if(!name || !age){
         return res.status(400).json({message:"Faltan datos: nombre o edad"});
     } 
     res.status(200).json({message:`El usuario con ID: ${id} se ha actualizado`});
                
    
});

userRouter.delete("/delete/:id",(req,res)=>{
     const {id} = req.params;
     res.status(200).json({message:`El usuario con ID: ${id} se ha eliminado`});
 });

 userRouter.get("/test", (req, res) => {
    res.status(200).json({ mensaje: "Hola a la formacion de docentes del MINEDUCYT como estas?🙌"})
})

 */

export default userRouter;
