// module exported here is default module
const http = require("http");

// module.js is imported here(user define module)
const addition = require("./module.js");

const app = http.createServer((req, res) => {

// to write html we need to set header function
    res.writeHead(200, { "content-type": "text/html" });
    // before writing this input tag in this file need to det header 
    res.write("<input type='text' placeholder='enter your name '>")

// res.write()-u should pass string
    res.write("<h1>Hello Node JS Server</h1>");

    res.write(`<h2>Addition: ${addition.addition(133, 20)}</h2>`);

    res.end("Hello response end");

});

app.listen(3000, () => {
    console.log("Server is up...........");
});


// nodemon is package to run node globally 
// it by default refresh the changes 
// npm install -g nodemon    install
// nodemon -v                   version cehck
// nodemon server3.js           run file 


// -------------------------------------------
//modules:reusability of code ,each js file is module and need to export it .

// 1.built in module
// 2.User define module (created by us)
// 3.Third-party module (installed )