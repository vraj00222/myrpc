import { createConnection } from 'node:net';

class MyProtocol {
    constructor() {
        this.client = createConnection({ host: 'localhost', port: 9001 });
        this.ready = false;

        this.client.on('connect', () => {
            this.ready = true;
            console.log('Connection established');
        });

        this.client.on('end', () => {
            this.ready = false;
            console.log('Connection closed — retry 3-4 times');
        });
    }

    send(data) {
        const payload = `[SOF]\n${data}\n[EOF]`;
        this.client.write(Buffer.from(payload));
    }
}

const c = new MyProtocol();
c.send('Hello World');
