// import http from 'http'// give file extension .mjs 

const http=require('http') ; //-file extension will be .js

const app=http.createServer((request,response)=>{

    console.log("welcome to nodeJS server on Terminal") //terminal output

    // response.write :must be string and can be write multiple times
    response.write("welcome to nodeJS Server")  //browser output

    // you should end the response
    response.end()
})

// you must listern response on specific port no.
app.listen(3000,()=>{
    console.log("Server IS UP......")
})

// -------------------------------------------------------------

//client side execution :run on browser
//Server side execution :run on browser,secure