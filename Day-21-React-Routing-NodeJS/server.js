import http from 'node:http';

const PORT = Number(process.env.PORT) || 4000;

export const students = [
  { id: 101, name: 'Aarav Sharma', department: 'CSE', marks: 92, email: 'aarav.sharma@wiprotn.edu' },
  { id: 102, name: 'Priya Nair', department: 'ECE', marks: 88, email: 'priya.nair@wiprotn.edu' },
  { id: 103, name: 'Rohan Verma', department: 'IT', marks: 81, email: 'rohan.verma@wiprotn.edu' },
  { id: 104, name: 'Sneha Kulkarni', department: 'MECH', marks: 76, email: 'sneha.kulkarni@wiprotn.edu' },
  { id: 105, name: 'Vikram Patel', department: 'EEE', marks: 95, email: 'vikram.patel@wiprotn.edu' },
];

export function createStudentServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url || '/', `http://localhost:${PORT}`);
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');

    if (req.method === 'GET' && url.pathname === '/') {
      res.writeHead(200);
      res.end(
        JSON.stringify({
          service: 'Day 21 Node.js Student HTTP Server',
          endpoints: ['/api/students', '/api/students/:id', '/health'],
        })
      );
      return;
    }

    if (req.method === 'GET' && url.pathname === '/health') {
      res.writeHead(200);
      res.end(JSON.stringify({ status: 'UP', count: students.length }));
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/students') {
      res.writeHead(200);
      res.end(JSON.stringify(students));
      return;
    }

    const match = url.pathname.match(/^\/api\/students\/(\d+)$/);
    if (req.method === 'GET' && match) {
      const id = Number(match[1]);
      const student = students.find((s) => s.id === id);
      if (!student) {
        res.writeHead(404);
        res.end(JSON.stringify({ error: `Student #${id} not found` }));
        return;
      }
      res.writeHead(200);
      res.end(JSON.stringify(student));
      return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Route not found' }));
  });
}

const isDirectRun = process.argv[1]?.endsWith('server.js');
if (isDirectRun) {
  const server = createStudentServer();
  server.listen(PORT, () => {
    console.log(`Node HTTP Student Server listening on http://localhost:${PORT}`);
  });
}
