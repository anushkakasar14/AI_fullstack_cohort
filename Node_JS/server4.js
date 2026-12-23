// // URL Package:unified resource  locator
// // generation tool is currently unavailable.

// const http = require("http");

// // url package to fetch data from url 
// const url=require("url");
// let url_link="http://127.0.0.1:3000";
// const result=url.parse(url_link,true)



// const app = http.createServer((req, res) => {

// // to write html we need to set header function
//     res.writeHead(200, { "content-type": "text/html" });

//     // res.write()-u should pass string
//     res.write("<h1>Hello Node JS Server</h1>");


//     const result=url.parse(req.url,true)   //req.url:fetch realtime url data
//     console.log(result)


//     res.end("Hello response end");

// });
// const Port=3000;
// const host='127.0.0.1';
// app.listen(Port ,host ,() => {
//     console.log("Server is up...........");
// });






const http = require("http");
const url = require("url");

const app = http.createServer((req, res) => {

    const result = url.parse(req.url, true);
    const pathname = result.pathname;

    // Common CSS
    const style = `
    <style>
        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: #fafafa;
            color: #262626;
        }

        nav {
            background: white;
            padding: 18px;
            border-bottom: 1px solid #ddd;
            display: flex;
            justify-content: space-around;
        }

        nav a {
            text-decoration: none;
            color: #262626;
            font-weight: bold;
        }

        h1 {
            text-align: center;
        }

        .container {
            width: 90%;
            max-width: 500px;
            margin: 30px auto;
        }

        .post {
            background: white;
            border: 1px solid #ddd;
            border-radius: 8px;
            margin-bottom: 25px;
            overflow: hidden;
        }

        .post-header {
            padding: 15px;
            font-weight: bold;
        }

        .post img {
            width: 100%;
            height: 300px;
            object-fit: cover;
        }

        .post-content {
            padding: 15px;
        }

        .card {
            background: white;
            padding: 30px;
            border: 1px solid #ddd;
            border-radius: 10px;
            text-align: center;
            margin-top: 40px;
        }

        footer {
            text-align: center;
            padding: 20px;
            color: gray;
        }
    </style>
    `;

    // Common Navbar
    const navbar = `
        <nav>
            <a href="/">Instagram</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/profile?id=101">Profile</a>
        </nav>
    `;

    // ROUTE 1: HOME
    if (pathname === "/") {

        res.writeHead(200, {
            "content-type": "text/html"
        });

        res.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Instagram Home</title>
                ${style}
            </head>
            <body>

                ${navbar}

                <h1>Instagram Feed</h1>

                <div class="container">

                    <div class="post">
                        <div class="post-header">
                            👤 Anushka
                        </div>

                        <img src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700">

                        <div class="post-content">
                            ❤️ Like &nbsp; 💬 Comment
                            <p><b>Anushka</b> Enjoying the beautiful nature!</p>
                        </div>
                    </div>

                    <div class="post">
                        <div class="post-header">
                            👤 Travel_Diary
                        </div>

                        <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700">

                        <div class="post-content">
                            ❤️ Like &nbsp; 💬 Comment
                            <p><b>Travel_Diary</b> Explore the world 🌍</p>
                        </div>
                    </div>

                </div>

                <footer>Instagram Static Website</footer>

            </body>
            </html>
        `);
        res.end()
    }

    // ROUTE 2: ABOUT
    else if (pathname === "/about") {

        res.writeHead(200, {
            "content-type": "text/html"
        });

        res.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>About</title>
                ${style}
            </head>
            <body>

                ${navbar}

                <div class="container">
                    <div class="card">
                        <h1>About Instagram</h1>
                        <p>Instagram is a social media platform.</p>
                        <p>Share your photos, videos and stories.</p>
                        <p>Connect with friends and family.</p>
                    </div>
                </div>

            </body>
            </html>
        `);
    }

    // ROUTE 3: CONTACT
    else if (pathname === "/contact") {

        res.writeHead(200, {
            "content-type": "text/html"
        });

        res.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Contact</title>
                ${style}
            </head>
            <body>

                ${navbar}

                <div class="container">
                    <div class="card">
                        <h1>Contact Us</h1>
                        <p>Email: support@example.com</p>
                        <p>Phone: 1234567890</p>
                        <p>Location: India</p>
                    </div>
                </div>

            </body>
            </html>
        `);
    }

    // ROUTE 4: PROFILE
    else if (pathname === "/profile") {

        const userId = result.query.id;

        res.writeHead(200, {
            "content-type": "text/html"
        });

        res.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Profile</title>
                ${style}
            </head>
            <body>

                ${navbar}

                <div class="container">
                    <div class="card">
                        <h1>👤 User Profile</h1>
                        <h2>Anushka Kasar</h2>
                        <p>User ID: ${userId || "Not provided"}</p>
                        <p>Software Developer | Tech Enthusiast</p>
                        <p>Posts: 12 | Followers: 500 | Following: 300</p>
                    </div>
                </div>

            </body>
            </html>
        `);
    }

    // ROUTE 5: PAGE NOT FOUND
    else {

        res.writeHead(404, {
            "content-type": "text/html"
        });

        res.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>404</title>
                ${style}
            </head>
            <body>

                ${navbar}

                <div class="container">
                    <div class="card">
                        <h1>404 - Page Not Found</h1>
                        <p>Sorry! This page does not exist.</p>
                        <a href="/">Go to Home</a>
                    </div>
                </div>

            </body>
            </html>
        `);
    }

});

const Port = 3000;
const host = "127.0.0.1";

app.listen(Port, host, () => {
    console.log(`Server running at http://${host}:${Port}`);
});
