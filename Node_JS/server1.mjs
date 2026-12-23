import http from 'http'// give file extension .mjs 

// const http=required('http') -file extension will be .js

const app=http.createServer((request,response)=>{

    console.log("welcome to nodeJS server on Terminal") //terminal output
    response.write("welcome to nodeJS Server")  //browser output

    // you should end the response
    response.end()
})

// you must listern response on specific port no.
app.listen(3000,()=>{
    console.log("Server IS UP......")
})
