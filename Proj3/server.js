import http from 'http';

const server = http.createServer((req, res)=>{
    res.writeHead(200, {'Content-Type': 'text/html'})
    const dateTime = new Date().toLocaleString()
    res.end(`
        <html>
            <head>
                <meta http-equiv="refresh" content="1">
                <title>Date & Time</title>
            </head>
            <body style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
                <h1>Current Date and Time</h1>
                <p style="font-size: 24px; font-weight: bold;">${dateTime}</p>
            </body>
        </html>
    `)
})

server.listen(3000, ()=>console.log(`Server Started http://localhost:3000`))