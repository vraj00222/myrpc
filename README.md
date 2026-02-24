# myrpc — Raw TCP Server-to-Server Communication

A minimal experiment in writing raw TCP communication between two Node.js processes using the built-in `node:net` module.

---

## Why?

gRPC, WebSockets, and HTTP/2 are all solved problems — mature libraries that handle framing, serialization, multiplexing, and retries out of the box. But I wanted to understand what happens *underneath* all of that.

This project is about getting hands-on experience with:

- How a TCP server actually accepts connections
- How a client initiates and maintains a socket connection
- How raw bytes flow between two processes with no framework in the middle
- What "framing" a message even means at this level

If you've ever wondered what gRPC or HTTP is doing under the hood — this is the layer below it.

---

## What It Does

A simple server-to-server (S2S) TCP connection:

- **Server** listens on port `9001` and logs any data it receives
- **Client** connects to the server and sends a message wrapped in a custom frame

The custom frame uses `[SOF]` (Start of Frame) and `[EOF]` (End of Frame) markers to delimit messages — the same basic idea that real protocols use to know where one message ends and the next begins.

```
Client                          Server
  │                               │
  │──── TCP connect → :9001 ─────→│
  │                               │ "TCP socket connection open"
  │──── [SOF]\nHello World\n[EOF]→│
  │                               │ "Received: [SOF]\nHello World\n[EOF]"
```

---

## How to Run

**Start the server first:**

```bash
node server.js
```

**Then in a separate terminal, run the client:**

```bash
node client.js
```

You should see:

```
# server terminal
Server listening on port 9001
TCP socket connection open
Received:
 [SOF]
Hello World
[EOF]

# client terminal
Connection established
```

---

## Stack

- **Runtime**: Node.js (ESM)
- **Networking**: `node:net` — Node's built-in TCP module, no dependencies
- **Protocol**: Custom framing with `[SOF]`/`[EOF]` delimiters

---

## What's Next

This is just the foundation. Things to explore from here:

- Parse frames on the server side and dispatch based on message type
- Add length-prefixed framing (more robust than delimiter-based)
- Handle partial reads (TCP doesn't guarantee one `data` event = one message)
- Add reconnect logic on the client side
- Compare the overhead with a gRPC implementation doing the same thing
