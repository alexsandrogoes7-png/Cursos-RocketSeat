import http from "node:http"

const server = http.createServer((request,response)=>{
    return response.end("Minha Primeira API")
})

server.listen(3333)