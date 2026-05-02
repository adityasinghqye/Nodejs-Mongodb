import http from 'http'
import connect from 'connect'
import cors from 'cors'
import fetch from 'node-fetch'

const PORT = 3000

const server = connect();

server.use(cors())

server.use(http.createServer((req, res)=>{
    const {url, method} = req
    if(url === "/movies" && method === "GET"){
        fetch("http://www.omdbapi.com/?i=tt3896198&apikey=39f81f23")
        .then(res => res.json())
        .then(data => res.end(JSON.stringify(data)))
        .catch(err => console.log(err))
    } else {
        res.end(JSON.stringify({msg: "Route not found"}))
    }
    // res.end()
}))

server.listen(PORT, ()=> console.log(`Server started http://localhost:${PORT}`))