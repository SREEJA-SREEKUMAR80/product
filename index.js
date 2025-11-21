// import json-server
const jsonServer=require  ('json-server')

// create a  server using json-server
const server=jsonServer.create()

// Setup a middleware
const middleware = jsonServer.default()

// Setup routes
const route = jsonServer.router('db.json')    

// import cors
const cors=require("cors")

// implement use
server.use(cors())
server.use(middleware)
server.use(route)

// create port 
PORT=process.env.json ||3000


// 8.start server
server.listen(PORT,()=>{
    console.log("server running on port:",PORT);
    
})


           
