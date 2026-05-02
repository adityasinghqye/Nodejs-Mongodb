import readline from 'readline'
import rf from './module/rf.js'
import wf from './module/wf.js';
import af from './module/af.js';
import uf from './module/uf.js';

const fname = "sample.txt"
const fcontent = "Hello bindaas bolo"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Enter file operation that you want (r,w,u,d)", (op)=>{
    switch(op){
        case 'r': rf(fname) ; break;
        case 'w': wf(fname, fcontent) ; break;
        case 'u': af(fname, fcontent) ; break;
        case 'd': uf(fname) ; break;
        default : console.log("Invalid Operator!")
    }
    rl.close()
})