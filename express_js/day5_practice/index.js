// const express=require("express");
// const app=express();

// app.get("/navbar",(req,res)=>{
//     res.send ("Navbar")
// })
// app.get("/",(req,res)=>{
//     res.send(`<h1>Welcome to Express JS...!</h1>`);

// });
// app.get("/about",(req,res)=>{
//     res.send("About US")
// });
// app.get("/contact",(req,res)=>{
//     res.send("Contact Us")
// });



// const PORT=3000;
// const HOST='127.0.0.1';
// app.listen(PORT,HOST,()=>{
//     console.log(`Server Running http:/${PORT}:${HOST}`)
// })




const express = require("express");

const app = express();

// Common Navbar
function navbar() {
    return `
        <nav>
            <h2>LearnSynaptic</h2>

            <div class="nav-links">
                <a href="/">Home</a>
                <a href="/about">About Us</a>
                <a href="/services">Courses</a>
                <a href="/contact">Contact</a>
            </div>
        </nav>
    `;
}

// Common CSS
function style() {
    return `
        <style>
            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background: #f5f7ff;
                color: #20264a;
            }

            nav {
                background: hsl(239, 52%, 52%);
                color: white;
                padding: 18px 7%;
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
            }

            nav h2 {
                margin: 0;
                font-size: 25px;
            }

            nav h2 span {
                color: #ffd166;
            }

            .nav-links a {
                color: white;
                text-decoration: none;
                margin-left: 25px;
                font-weight: bold;
            }

            .nav-links a:hover {
                color: #25216b;
            }

            .container {
                width: 86%;
                max-width: 1150px;
                margin: auto;
            }

            .hero {
                min-height: 480px;
                display: flex;
                align-items: center;
                background: linear-gradient(120deg, #eef0ff, #ffffff);
                padding: 65px 0;
            }

            .hero h1 {
                font-size: 48px;
                max-width: 650px;
                margin-bottom: 15px;
                color: #3035a3;
            }

            .hero p {
                font-size: 18px;
                line-height: 1.7;
                max-width: 650px;
                color: #626783;
            }

            .btn {
                display: inline-block;
                background: #4549c8;
                color: white;
                padding: 13px 25px;
                border-radius: 6px;
                text-decoration: none;
                margin-top: 15px;
                font-weight: bold;
            }

            .btn:hover {
                background: #252984;
            }

            .section {
                padding: 65px 0;
                text-align: center;
            }

            .section h2 {
                font-size: 32px;
                color: #3035a3;
            }

            .section-intro {
                color: #626783;
                line-height: 1.7;
            }

            .cards {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 22px;
                margin-top: 35px;
            }

            .card {
                background: white;
                padding: 28px;
                border-radius: 12px;
                text-align: left;
                border: 1px solid #e5e7f5;
            }

            .card h3 {
                color: #4549c8;
            }

            .card p {
                color: #626783;
                line-height: 1.7;
            }

            .about-hero {
                background: #e9ebff;
                text-align: center;
                padding: 75px 20px;
            }

            .about-hero h1 {
                color: #3035a3;
                font-size: 42px;
            }

            .about-text {
                max-width: 850px;
                margin: auto;
                text-align: left;
                line-height: 1.9;
                color: #626783;
            }

            .contact-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 35px;
                text-align: left;
                margin-top: 35px;
            }

            .contact-box, .contact-form {
                background: white;
                padding: 30px;
                border-radius: 12px;
                border: 1px solid #e5e7f5;
            }

            input, textarea {
                width: 100%;
                padding: 13px;
                margin: 10px 0 18px;
                border: 1px solid #d6d8e8;
                border-radius: 6px;
                font-size: 15px;
            }

            textarea {
                min-height: 120px;
                resize: vertical;
            }

            button {
                border: none;
                cursor: pointer;
                font-size: 15px;
            }

            footer {
                background: #20245e;
                color: white;
                text-align: center;
                padding: 25px;
                margin-top: 40px;
            }

            @media(max-width: 768px) {
                nav {
                    gap: 15px;
                }

                .nav-links a {
                    margin: 0 10px 0 0;
                }

                .hero h1 {
                    font-size: 34px;
                }

                .cards, .contact-grid {
                    grid-template-columns: 1fr;
                }
            }
        </style>
    `;
}

// Common Footer
function footer() {
    return `
        <footer>
            <h3>LearnSynaptic</h3>
            <p>Learn Today. Build Tomorrow.</p>
            <p>&copy; 2026 LearnSynaptic. All Rights Reserved.</p>
        </footer>
    `;
}

// Common Page Layout
function page(content) {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>LearnSynaptic | Learning Platform</title>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            ${style()}
        </head>

        <body>
            ${navbar()}

            ${content}

            ${footer()}
        </body>
        </html>
    `;
}

// HOME PAGE
app.get("/", (req, res) => {
    res.send(page(`
        <section class="hero">
            <div class="container">
                <h1>Build Your Future With Technology</h1>

                <p>
                    Welcome to LearnSynaptic, where learning meets innovation.
                    Develop practical skills, explore modern technologies and
                    prepare yourself for the future of the digital world.
                </p>

                <a href="/services" class="btn">Explore Our Courses</a>
                <a href="/about" class="btn">Know More</a>
            </div>
        </section>

        <section class="section container">
            <h2>Why Choose LearnSynaptic?</h2>

            <p class="section-intro">
                Learn practical skills and turn your ideas into reality.
            </p>

            <div class="cards">
                <div class="card">
                    <h3>Practical Learning</h3>
                    <p>
                        Learn through hands-on coding, real-world projects
                        and practical assignments.
                    </p>
                </div>

                <div class="card">
                    <h3>Industry Skills</h3>
                    <p>
                        Explore modern technologies and develop skills
                        relevant to the technology industry.
                    </p>
                </div>

                <div class="card">
                    <h3>Expert Guidance</h3>
                    <p>
                        Improve your knowledge with guidance, mentorship
                        and a supportive learning environment.
                    </p>
                </div>
            </div>
        </section>
    `));
});

// ABOUT US PAGE
app.get("/about", (req, res) => {
    res.send(page(`
        <section class="about-hero">
            <h1>About LearnSynaptic</h1>
            <p>Empowering learners through technology and innovation.</p>
        </section>

        <section class="section container">
            <div class="about-text">
                <h2>Who We Are</h2>

                <p>
                    LearnSynaptic is focused on helping students and aspiring
                    developers build practical technology skills.
                    We believe that learning becomes more effective when
                    theoretical knowledge is combined with hands-on experience.
                </p>

                <h2>Our Mission</h2>

                <p>
                    Our mission is to create a learning environment where
                    students can explore technology, develop problem-solving
                    abilities and build confidence through practical projects.
                </p>

                <h2>Our Vision</h2>

                <p>
                    We aim to encourage continuous learning, innovation
                    and the development of future-ready technology professionals.
                </p>
            </div>
        </section>
    `));
});

// SERVICES / COURSES PAGE
app.get("/services", (req, res) => {
    res.send(page(`
        <section class="section container">
            <h2>Explore Our Courses</h2>

            <p class="section-intro">
                Build your technical knowledge with practical learning.
            </p>

            <div class="cards">
                <div class="card">
                    <h3>Python Development</h3>
                    <p>Learn Python programming, logic building and backend development.</p>
                </div>

                <div class="card">
                    <h3>Full Stack Development</h3>
                    <p>Learn frontend, backend, databases and application development.</p>
                </div>

                <div class="card">
                    <h3>Generative AI</h3>
                    <p>Explore LLMs, prompt engineering, AI applications and automation.</p>
                </div>
            </div>
        </section>
    `));
});

// CONTACT US PAGE
app.get("/contact", (req, res) => {
    res.send(page(`
        <section class="section container">
            <h2>Get In Touch</h2>

            <p class="section-intro">
                Have a question? We would love to hear from you.
            </p>

            <div class="contact-grid">

                <div class="contact-box">
                    <h2>Contact Information</h2>

                    <p><b>Institute:</b> LearnSynaptic</p>
                    <p><b>Email:</b> Add your official email</p>
                    <p><b>Phone:</b> Add your contact number</p>
                    <p><b>Location:</b> Add your institute address</p>

                    <p>
                        Connect with our team to learn more about
                        courses and learning opportunities.
                    </p>
                </div>

                <div class="contact-form">
                    <h2>Send Us a Message</h2>

                    <form action="/contact" method="POST">

                        <label>Your Name</label>
                        <input type="text" name="name" placeholder="Enter your name" required>

                        <label>Email Address</label>
                        <input type="email" name="email" placeholder="Enter your email" required>

                        <label>Subject</label>
                        <input type="text" name="subject" placeholder="Enter subject" required>

                        <label>Message</label>
                        <textarea name="message" placeholder="Write your message" required></textarea>

                        <button class="btn" type="submit">
                            Send Message
                        </button>

                    </form>
                </div>

            </div>
        </section>
    `));
});

// Handle Contact Form
app.use(express.urlencoded({ extended: true }));

app.post("/contact", (req, res) => {

    const { name, email, subject, message } = req.body;

    console.log("New Contact Message");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Subject:", subject);
    console.log("Message:", message);

    res.send(page(`
        <section class="section container">
            <h1>Thank You, ${name}!</h1>
            <p>Your message has been received successfully.</p>
            <a href="/" class="btn">Back to Home</a>
        </section>
    `));
});

// Start Server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
