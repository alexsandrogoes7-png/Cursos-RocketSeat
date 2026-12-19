import {parseRoutePath} from "./utils/parseRoutePath.js"

export const routes = [
    {
        method:"GET",
        path:"/products",
        controller:({request,response,database})=>{
            const products = database.select("products")

            return response.end(JSON.stringify(products))

        },
        
    },
    {
        method:"POST",
        path:"/products",
        controller:({request,response,database})=>{
            const {id,name,price} = request.body

            database.insert("products",{id,name,price})
            return response.writeHead(201).end()
        }
    },
    {
        method:"DELETE",
        path:"/products/:id",
        controller:({request,response,database})=>{
            database.delete("products",request.params.id)
            return response.end("Produto removido com ID: "+request.params.id)
        },
    },
    {
        method:"GET",
        path:"/products/:id",
        controller:({request,response,database})=>{
            const products = database.select("products")

            const productFound =products.find(product=>product.id === request.params.id)

             
            return response.end(JSON.stringify(productFound))
        },
    },
].map((route)=>({
    ...route,
    path:parseRoutePath(route.path)
}))