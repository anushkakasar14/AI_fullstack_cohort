const express=require("express");
const app=express();

// Middlewares:

// Three type of middleware:
// 1.User define(developer define)
// 2.Thirdparty middleware(need to install)
// 3.Builtin middleware (already build just use it)

// static file serve in express.js using middleware
// public folder contains all statics files (img,audio,video,.css file)

// app.use (use to define middleware)
app.use(express.static('public/'))  //built in middle ware


// routing configuration 
app.get('/',(req,res)=>{
    res.send("Welcome to Express JS Middleware")
})

app.get('/about',(req,res)=>{
    // console.log("welcom to express")

    res.send(`
        //we have imported static files from public folder (css file,img,audio,)
    <link rel='stylesheet' href='about.css'>
    <h1>WELCOME TO MIDDLEWARE</h1>
    <img src="images.jpg"/>`)
})



  // data travelsing /data rendering
app.get('/api/users',(req,res)=>{
const data={
    id:122,
    name:"Anushka",
    skill:"AI ",
    city:"Pune"
}
res.send(data)
})


// fallback routing 
app.use((req,res)=>{
    res.send("<h1>404 page</h1>")

})
// --------------------------------------------------------------

// Template Engine:helps to write dynamic html page by mixing HTML with data from server .

// EJS(embedded javascript templet):Uses normal HTML+JS logic
// it help dynamic data to server side
// server side rendering(SSR)
// need to create folder:(views)for frontend 

// create folder views 
// folder extension should be .ejs
// 

const POST=3000;
const HOST='127.0.0.1';
app.listen(POST,HOST,()=>{
    console.log("Welcome to Express js")
})