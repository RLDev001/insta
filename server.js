import app from './src/app.js';
import config from './src/config/config.js';
import http from 'http';
import connectToDB from './src/db/db.js';
import initSocket from './src/socket/socket.io.js';

connectToDB();



const server = http.createServer(app);
const PORT = config.PORT;
initSocket(server);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});