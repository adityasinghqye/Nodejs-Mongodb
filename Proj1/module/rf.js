import fs from 'fs';

export default function rf(fname){
    fs.readFile(fname, 'utf-8', (err, data)=>{
        if (err) console.log("Error to read file")
        else console.log(`File read successfully: ${data}`)
    })
}