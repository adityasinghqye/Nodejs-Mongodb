import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', grade: '' });

  const fetchStudents = async () => {
    const res = await fetch('http://localhost:3001/students');
    const data = await res.json();
    setStudents(data);
  };

  const addStudent = async () => {
    await fetch('http://localhost:3001/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setForm({ name: '', age: '', grade: '' });
    fetchStudents();
  };

  const updateGrade = async () => {
    await fetch('http://localhost:3001/students/update', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: form.name, grade: form.grade })
    });
    fetchStudents();
  };

  const deleteStudent = async (name) => {
    await fetch('http://localhost:3001/students/delete', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    fetchStudents();
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Student Management</h2>

      <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Age" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
      <input placeholder="Grade" value={form.grade} onChange={e => setForm({ ...form, grade: e.target.value })} />

      <button onClick={addStudent}>Add</button>
      <button onClick={updateGrade}>Update Grade</button>

      <ul>
        {students.map((s, idx) => (
          <li key={idx}>
            {s.name} (Age: {s.age}, Grade: {s.grade})
            <button onClick={() => deleteStudent(s.name)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
