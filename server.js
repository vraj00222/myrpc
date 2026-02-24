import { createServer } from 'node:net';

const server = createServer((socket) => {
    console.log('Tcp Socket Connection open....');
    socket.on('data', (data) => {
        console.log('Recv',data.toString());
    });
});

server.listen(9000)
