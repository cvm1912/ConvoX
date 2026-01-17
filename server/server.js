import express from 'express'
import { Server } from 'socket.io'
import { createServer } from 'http'
import cors from 'cors'

const app = express()
const server = createServer(app);
const port = 8080;

app.use(cors({
        origin:"http://localhost:5173",
        methods:["GET","POST"],
        credentials:true
}));

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true
    }
});

// clircuit is done !!
io.on("connection",(socket)=>{
   console.log("user connected")
   console.log("user Id is ", socket.id)
   
   socket.on("disconnect", () => {
       console.log("user disconnected", socket.id)
   })
})


app.get('/',(req,res)=>{
    res.send('Server is running')
})


server.listen(port,()=>{
    console.log(`server is running on port http://localhost:${port}`);
})

