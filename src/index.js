import express from 'express';
//CREAR UNA INSTANCIA DE EXPRESS
const app = express();//FUNCION PRINCIPAL DE EXPRESS
//CONFIGURAR EL PUERTO
const PORT = 8000;
//ESPECIFICAR JSON
app.use(express.json());//Antes existia 
//endpoint

app.get("/",(req,res)=>{
    //Buscar en base de datos 
    console.log("Alguien consuto el endpoint principal");
    res.status(200).json({message:"Edpoint principal funcionando"});
});


// Mi primer endpoint
app.get("/test",(req,res)=>{
     res.status(200).json({message:"Endpoint de obtener funcionamiento"});
 });

app.post("/create",(req,res)=>{
   const {name,age} = req.body;
   if(!name || !age){
         return res.status(400).json({message:"Faltan datos: nombre o edad"});
     }
     res.status(201).json({message:`Usuario ${name} de ${age} se ha creado`});
 });
 app.put("/update/:id",(req,res)=>{
     const {id} = req.params;
     const {name,age} = req.body;
     if(!name || !age){
         return res.status(400).json({message:"Faltan datos: nombre o edad"});
     } 
     res.status(200).json({message:`El usuario con ID: ${id} se ha actualizado`});
                
    
});
 app.delete("/delete/:id",(req,res)=>{
     const {id} = req.params;
     res.status(200).json({message:`El usuario con ID: ${id} se ha eliminado`});
 });



// //crear el servidor
app.listen(PORT,()=>{
    console.log(`Servidor corriendo en  ${PORT}👍👍👍`);
})
