import { WebSocketServer, WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 8080 }); //zombie server listening on port 8080

// 4 states of a WebSocket connection
// 0: CONNECTION 
// 1: OPEN (The only state where you can safely send data .send() )
// 2: CLOSING
// 3: CLOSED

// socket contains the individual connection to the client
// request contains the http request information like headers[cookie, ip address and so on], url, etc.
wss.on('connection', (socket, request) => {
    const ip = request.socket.remoteAddress;
    
    console.log(`New connection from ${ip}`);

    socket.on('message', (rawData) => {

        const message = rawData.toString();

        console.log({rawData});

        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) client.send(`Server Broadcast: ${message}`)
        });
    });

    socket.on('error', (err) => {
        console.error(`Error: ${err.message}: ${ip}`);
    });

    socket.on('close', () => {
        console.log(`Connection closed: ${ip}`);
    });

});

console.log('WebSocket server is running on ws://localhost:8080');