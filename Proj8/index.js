import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/universityDB")
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.error("Could not connect to MongoDB", err));


const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age:{ type:Number, min:18 },
    grade:{ type:String, uppercase:true}

})

 const Student = mongoose.model("Student", studentSchema)

  async function fetchStudents(){
    try {
        const newStudent = new Student({
        name:"akku",
        age:19,
        grade:"A"
    })
  await  newStudent.save()
    console.log("Student data saved successfully")

    const allStudents = await Student.find()
    console.log(`All Students: ${allStudents}`)


}catch (err) {
    console.log("Error to fetch and send data")
}finally{
    mongoose.connection.close()
}
 }
// fetchStudents(069e9c2aede06c13dd3167504)


    async function updateStudentsData(studentsId) {
        const updated = await Student.findByIdAndUpdate(
            studentsId,
            { age: 19, grade: "A" },
            { new: true }
        );
        console.log("Updated Student:", updated);
    }

    //  updateStudentsData('069e9c2aede06c13dd3167504')






async function removeStudent(studentId) {
    const deleted = await Student.findByIdAndDelete(studentId);

    if (deleted) {
        console.log("Successfully deleted student:", deleted.name);
    } else {
        console.log("No student found with that ID.");
    }
}

removeStudent('69e9c2aede06c13dd3167504');