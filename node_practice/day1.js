const http=require('http');
const app=http.createServer((request,response)=>{
    console.log("hello welcome to node server")
    respond.write("hello its node server............")

    respond.end()
})
app.listen(5000,()=>{
    console.log("server is up.............")
})