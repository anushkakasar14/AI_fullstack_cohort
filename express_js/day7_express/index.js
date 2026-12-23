const express=require("express");
const app=express();

// routes
app.get('/',(req,res)=>{



    // data traversing 
    const obj={
    id:122,
    name:"Anushka",
    role:"AI ",
    ctc:"20lpa"
}


// how to pass array object and any type of data to ejs file
// res.send("Welcome to Express JS Middleware")
    res.render('home.ejs',{data:obj})

    // ejs syntax to display or render data,file
    //1. display as text
    // <%= %>

    // 2.display as HTML
    // <%- %>

    // 3.logical code  if else ,for loop 
    // <% %>
    // <% if() %> <% } %>

    // 4.import one ejs inside into another ejs
    // <%-include('home.ejs')%>

})
app.get('/about',(req,res)=>{
    res.render('about.ejs')
})
app.get('/login',(req,res)=>{
    res.send("Login Page")
})

app.get('/admin',(req,res)=>{
    res.send("Admin PAge")
})


const POST=3000;
const HOST='127.0.0.1';
app.listen(POST,HOST,()=>{
    console.log("Server is up....")
})