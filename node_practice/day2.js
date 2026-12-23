const http = require('http');
const app=http.createServer((request,respons)=>{
    console.log("node server is running on terminal")
    respons.write("node server running on server")

    respons.end()
})
app.listen(3000,()=>{
    console.log("server is up.............")
})