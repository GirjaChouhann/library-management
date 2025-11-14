import axios from "axios"

const api = axios.create({
    baseUrl:"https://jsonplaceholder.typicode.com",
    timeout:5000
})

api.get("/users").then(res=>{
console.log(res.data)
}).catch(err=>{
    console.log("error message")
})

api.get("http://httpbin.org/delay/6").then(res=>{
    console.log(res.data)
}).catch(err=>console.log(err.message))
    


