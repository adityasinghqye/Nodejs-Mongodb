import mongoose, { Schema } from "mongoose";

mongoose.connect("mongodb://localhost:27017/universityDB")
.then(()=>console.log("MongoDB database connected successfully"))
.catch(err=>console.log(`Error to connect: ${err}`))

const studentSchema = new Schema({
    name: {type: String, required: true},
    age: {type: Number, min: 18},
    grade: {type: String, uppercase: true}
})

const Student = new mongoose.model('Student', studentSchema)

async function manageStudents(){
    try {
        const newStudent = new Student({
            name:"Adiya",
            age: 32, 
            grade: "A"
        })

        await newStudent.save()
        console.log("Student saved successfully")

        const allStudents = await Student.find()
        console.log(`Current Students Collection: ${allStudents}`)

    } catch (error) {
        console.log(`Error to handle`)
    } finally{
        mongoose.connection.close()
    }
}

manageStudents()