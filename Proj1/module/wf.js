import fs from 'fs';

export default function wf(fname, fcontent){
    fs.writeFile(fname, fcontent, (err)=>{
        if (err) console.log("Error to write file")
        else console.log("File written successfully")
    })
}