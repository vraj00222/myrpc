import { createServer } from 'node:net';

const server = createServer((socket) => {
    console.log('TCP socket connection open');

    socket.on('data', (data) => {
        console.log('Received:\n', data.toString());
    });

    socket.on('end', () => {
        console.log('Client disconnected');
    });
});

server.listen(9001, () => {
    console.log('Server listening on port 9001');
});
