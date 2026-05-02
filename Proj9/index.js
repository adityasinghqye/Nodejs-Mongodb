import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/universityDB")
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.error("Could not connect to MongoDB", err));


const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age:{ type:Number, min:18 },
    grade:{ type:Number, uppercase:true}

})

 const Student = mongoose.model("Student", studentSchema)

  async function fetchStudents(){
    try {
        const newStudent = new Student({
        name:"Karan mishra",
        age:26,
        grade:"80"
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
//fetchStudents()

async function getHighAchievers(minGrade) {
  try {
    const students = await Student.find({ grade: { $gte: minGrade } });

    console.log(`Found ${students.length} students with grades above ${minGrade}`);
    console.log(students);
  } catch (error) {
    console.log("Error fetching data:", error);
  }
}

getHighAchievers(70);


async function fetchTopGrades() {
  try {
    const topStudents = await Student.find({
      grade: { $in: ['75', '80'] }
    }).sort({ name: 1 }); // Sort by name alphabetically

    console.log("Top Students:", topStudents);
  } catch (error) {
    console.log("Error:", error);
  }
}
//fetchTopGrades()