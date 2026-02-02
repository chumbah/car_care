import { createServer } from 'node:http';
import dotenv from 'dotenv';


dotenv.config();

const hostname = process.env.HOSTNAME;
const port =process.env.PORT;

const server = createServer((req, res) => {
 
  if (req.url === '/') {
 res.setHeader('content-type', 'text/html')
 res.statusCode = 200;
 res.end('<h1>Home Page</h1>')
}else if (req.url === '/about'){
  res.setHeader('content-type', 'text/html')
  res.statusCode = 200;
  res.end('<h1>About Page</h1>')
 }else{
  res.setHeader('content-type', 'text/html')
  res.statusCode = 404;
  res.end('<h1>Page Not Found</h1>')
}
 
});
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});