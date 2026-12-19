import http from "node:http"

import { jsonHandler } from "./middlewares/jsonHandler.js"
import { routeHandle } from "./middlewares/routeHandle.js"

async function listener(request,response){
    await jsonHandler(request,response)
    routeHandle(request,response)
}

http.createServer(listener).listen(3333)