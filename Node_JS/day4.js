const http = require("http");

const app = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    // HTML and CSS inside res.write()
    res.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>My Instagram</title>

            <style>
                body {
                    font-family: Arial;
                    background-color: #fafafa;
                    text-align: center;
                }

                h1 {
                    color: #d62976;
                }

                .card {
                    background: white;
                    padding: 20px;
                    margin: 30px auto;
                    width: 300px;
                    border: 1px solid #ddd;
                    border-radius: 10px;
                }
            </style>
        </head>

        <body>

            <h1>Instagram</h1>

            <div class="card">
                <h2>Welcome Anushka!</h2>
                <p>This is my static Instagram page.</p>
                <button>Follow</button>
            </div>

        </body>
        </html>
    `);

    // Finish response
    res.end();

});

app.listen(3000, () => {
    console.log("Server running at http://127.0.0.1:3000");
});