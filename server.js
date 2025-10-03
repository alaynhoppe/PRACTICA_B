const express = require("express");
const app = express();
//funcion que simula el proceso sincrono
//voy a pasar un parametro en tiempo
function esperarSincrono(ms){
    const inicio=Date.now();
    //bucle "ocupado" hasta alcnzar el tiempo solicitado
    while(Date.now() - inicio < ms){
        //no hacemos nada solo consumimos CPU
    }

}

//funcion que simula el proceso ASINCRONO
function esperarAsincrono(ms){
    return new Promise ((resolver)=>{
    setTimeout(()=> resolver(),ms);
})
}



//creamos una instacnias
//protocolo http
//tipo: GET, POST, PUT, DELETE
//UNA API ES ACCESIBLE EN EL NAVEGADOR A TRAVES DE LA URL, PERO EL NAVEGADOR TIENE UNA LIMITACION, SOLO PUEDE PROCESAR APIS DE TIPO "GET"
//GET htpp://localhost:3000

//hacemos uso de esta instancia
//SOLICITUD DE TIPO GET
  //necesito darle una ubicacion o algo donde dirigirse, o podemos acceder a una direccion raiz o de partida solo funcional en local host, un servicio como APACHE(PRODUCCION), LA RAIZ SERA LA CARPETA QUE CONTENGA ESTO
                // EN BACKEND NECESITAMOS CREAR ESTAS RUTAS Y DECLARARLAS, SIMEPRE HAY QUE DAR UNA RUTA DE ACCSEO PARA ENTRAR A ESE RECURSO
                //TIPO DE PETICION, DIRECCION O RUTA, PARAMETRO (REQUERIMIENTO, RESPUESTA)
app.get("/", (req,res) => {
    res.send("Hola Mundo")
})


//API QUE LLAMA LA FUNCION DE SINCRONA

// http://localhost:3000/asincrona?ms=2000

app.get("/sincrona", (req,res) => {
    //leemos el tiempo en ms desde la query, si no envian, usamis 2000ms
    const ms = Number(req.query.ms ?? 2000)
    const t0 = Date.now();
    esperarSincrono(ms);//bloqueo
    const transcurrido = Date.now() - t0;
    res.json({
        endpoint:"/sincrona",
        descripcion:"API que simula un proceso sincrono",
        solicitado:ms,
        transcurrido_ms:transcurrido,
        nota:"BLOQUEO: mientras esto se ejecuta las peticiones deben esperar"   
    });
})

// progaramcion asincrona
app.get("/asincrona", async (req,res) => {
    //leemos el tiempo en ms desde la query, si no envian, usamis 2000ms
    const ms = Number(req.query.ms ?? 2000)
    const t0 = Date.now();
   await esperarAsincrono(ms);//no bloqueo
    const transcurrido = Date.now() - t0;
    res.json({
        endpoint:"/asincrona",
        descripcion:"API que simula un proceso asincrono",
        solicitado:ms,
        transcurrido_ms:transcurrido,
        nota:"mientras esto se ejecuta las peticiones NO deben esperar"   
    });
})


//DECLARAMOS EL PUERTO A USAR
const PORT = 3000

//LEVANTAR EL R¿SERVICIO EN ORDEN CON LISTEN para escuchar lo que te da el puerto
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
})



