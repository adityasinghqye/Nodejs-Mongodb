import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const username = "admin"
const password = "12345"
let attempts = 3

function askCredentials(){
    if( attempts === 0){
        console.log("Too many failed attempts. Exiting...")
        rl.close()
        return
    }
    rl.question("Enter Username: ", (user)=>{
        rl.question("Enter Password: ",(passw)=>{
            if( user === username && passw === password){
                console.log("Login successful!")
            } else {
                attempts--
                console.log(`Incorrect login. Attempts left: ${attempts}`)
                askCredentials()
            }
        })
    })
}

askCredentials()