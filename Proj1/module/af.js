import fs from 'fs';

export default function af(fname, fcontent){
    fs.appendFile(fname, fcontent+'\n', (err)=>{
        if (err) console.log("Error to update file")
        else console.log("File updation successfully")
    })
}