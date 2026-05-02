import fs from 'fs';

export default function uf(fname){
    fs.unlink(fname, (err)=>{
        if (err) console.log("Error to delete file")
        else console.log("File deletion successfully")
    })
}