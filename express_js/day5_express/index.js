// const express=require('express')   //imported express
// const app=express()


// // configure express routing
// // app.get('urlname',callback function)
// app.get('/',(req,res)=>{
//     // res.writeHead(200,{'content-type':'text/html'})
//     // res.write("<h1>welcome to express JS server</h1>")
//     // res.end()  //use to end server

//     // u can call once only
//     res.send("<h1>welcome to express JS Server</h1>")



// })
// const PORT=3000;
// const HOST='127.0.0.1';

// app.listen(PORT,HOST,()=>{
//     console.log("welcome to express js server")
// })


const express = require("express");

const app = express();

// Home route
app.get("/", (req, res) => {

    res.send(`

    <!DOCTYPE html>
    <html>
    <head>
        <title>My Portfolio</title>

        <style>

            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                font-family: Arial, sans-serif;
                background: #111827;
                color: white;
            }

            nav {
                display: flex;
                justify-content: space-between;
                padding: 20px 8%;
                background: #1f2937;
                align-items: center;
            }

            nav h2 {
                color: #38bdf8;
            }

            nav a {
                color: white;
                text-decoration: none;
                margin-left: 25px;
            }

            nav a:hover {
                color: #38bdf8;
            }

            .hero {
                text-align: center;
                padding: 100px 20px;
            }

            .hero h1 {
                font-size: 45px;
                margin-bottom: 15px;
            }

            .hero span {
                color: #38bdf8;
            }

            .hero p {
                color: #cbd5e1;
                margin: 15px;
                font-size: 18px;
            }

            .btn {
                display: inline-block;
                background: #38bdf8;
                color: #111827;
                padding: 12px 25px;
                margin-top: 20px;
                text-decoration: none;
                border-radius: 5px;
                font-weight: bold;
            }

            section {
                padding: 60px 10%;
                text-align: center;
            }

            section h2 {
                color: #38bdf8;
                margin-bottom: 25px;
                font-size: 30px;
            }

            .skills {
                display: flex;
                justify-content: center;
                flex-wrap: wrap;
                gap: 15px;
            }

            .skills div {
                background: #1f2937;
                padding: 15px 25px;
                border-radius: 8px;
            }

            .projects {
                display: flex;
                justify-content: center;
                flex-wrap: wrap;
                gap: 20px;
            }

            .card {
                background: #1f2937;
                padding: 25px;
                width: 280px;
                border-radius: 10px;
            }

            .card h3 {
                color: #38bdf8;
                margin-bottom: 15px;
            }

            .card p {
                color: #cbd5e1;
                line-height: 1.6;
            }

            footer {
                background: #1f2937;
                text-align: center;
                padding: 25px;
                color: #cbd5e1;
            }

            @media(max-width: 600px) {
                nav {
                    flex-direction: column;
                    gap: 15px;
                }

                nav a {
                    margin: 5px;
                }

                .hero h1 {
                    font-size: 32px;
                }
            }

        </style>
    </head>

    <body>

        <!-- Navbar -->
        <nav>
            <h2>MyPortfolio</h2>

            <div>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>

        <!-- Home -->
        <div class="hero" id="home">

            <h1>Hello, I'm <span>Anushka Kasar</span></h1>

            <h2>Full Stack Developer</h2>

            <p>
                I build intelligent applications
                and modern web experiences.
            </p>

            <a href="projects" class="btn">
                View My Work
            </a>

        </div>

        <!-- About -->
        <section id="about">

            <h2>About Me</h2>

            <p>
                I am a Computer Science and Design
                Engineering graduate interested in
                AI Full Stack Development and AI Engineer role.
            </p>

        </section>

        <!-- Skills -->
        <section id="skills">

            <h2>My Skills</h2>

            <div class="skills">

                <div>HTML</div>
                <div>CSS</div>
                <div>JavaScript</div>
                <div>React.js</div>
                <div>Node.js</div>
                <div>Express.js</div>
                <div>Python</div>
                <div>Generative AI</div>

            </div>

        </section>

        <!-- Projects -->
        <section id="projects">

            <h2>My Projects</h2>

            <div class="projects">

                <div class="card">
                    <h3>Student Management</h3>

                    <p>
                        A web application to manage
                        student records and information.
                    </p>
                </div>

                <div class="card">
                    <h3>AI Prediction System</h3>

                    <p>
                        An AI-based diabetic retinopathy
                        prediction application.
                    </p>
                </div>

                <div class="card">
                    <h3>Portfolio Website</h3>

                    <p>
                        A personal website showcasing
                        my skills and projects.
                    </p>
                </div>

            </div>

        </section>

        <!-- Contact -->
        <section id="contact">

            <h2>Contact Me</h2>

            <p>Email:anushkakasar24@gmail.com</p>

            <p>Location:Pune, Maharashtra, India</p>

            <a href="mailto:anushkakasar24@gmail.com"
               class="btn">
                Send Email
            </a>

        </section>

        <!-- Footer -->
        <footer>

            <p>
                © 2026 My Portfolio.
                All Rights Reserved.
            </p>

        </footer>

    </body>
    </html>

    `);

});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

