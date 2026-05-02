import Student from '../models/Student.js';

export const routes = async (req, res) => {
  const { method, url } = req;

  if (url === '/students' && method === 'GET') {
    const data = await Student.find({});
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(data));
  }

  if (url === '/students' && method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      const student = new Student(JSON.parse(body));
      await student.save();
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Student added' }));
    });
    return
  }

  if (url === '/students/update' && method === 'PUT') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      const { name, grade } = JSON.parse(body);
      await Student.updateOne({ name }, { $set: { grade } });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Student updated' }));
    });
    return
  }

  // DELETE
  if (url === '/students/delete' && method === 'DELETE') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      const { name } = JSON.parse(body);
      await Student.deleteOne({ name });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Student deleted' }));
    });
  }
  else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Route not found' }));
  }
};
