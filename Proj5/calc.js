import readline from 'readline'
import sum from './sum.js'
import sub from './sub.js'
import prod from './prod.js'
import div from './div.js'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Enter First Number: ", (num1)=>{
    rl.question("Enter Operator: ", (op)=>{
        rl.question("Enter Second Number: ", (num2)=>{
            num1 = Number(num1)
            num2 = Number(num2)
            let result;

            if(op === "+"){
                result = sum(num1, num2)
            } else if( op === "-"){
                result = sub(num1, num2)
            } else if( op === "*"){
                result = prod(num1, num2)
            } else if( op === "/"){
                result = div(num1, num2)
            } else {
                console.log("Enter operator (+,-,*,/) only")
            }
            console.log(result)
            rl.close()
        })
    })
})
