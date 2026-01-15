Activity 8: Chatroom REST API + UI
This is a chatroom application where users can create chat rooms, join conversations, and communicate in real-time. The backend uses NestJS with SQLite for room management and message persistence, plus WebSocket for real-time updates. The frontend, built with ReactJS, lets users view rooms, send messages, and see live updates instantly.
API Endpoints
ENDPOINT
METHOD
DESCRIPTION
http://localhost:3001/rooms
POST
Create a new chat room.
http://localhost:3001/rooms
GET
Get all available chat rooms.
http://localhost:3001/rooms/:id
GET
Get a specific room by its ID.
http://localhost:3001/rooms/messages
POST
Save a new message to a room.
http://localhost:3001/rooms/:id/messages
GET
Get all messages from a specific room.

WebSocket Events
EVENT
DIRECTION
DESCRIPTION
joinRoom
Client → Server
Join a specific chat room.
leaveRoom
Client → Server
Leave a specific chat room.
sendMessage
Client → Server
Send a message to the current room.
newMessage
Server → Client
Receive a new message in real-time.


Main Features
Users can create new chat rooms with custom names.
Real-time messaging using WebSocket technology.
Messages persist in SQLite database and reload when rejoining rooms.
Clean ReactJS interface designed for seamless communication.
Smooth room switching without losing message history.
Color-coded UI with custom theme (#F5FBE6, #215E61, #233D4D, #FE7F2D).

Instructions
1. Prerequisites
Node.js (v14 or higher)
npm (v6 or higher)
PowerShell (for Windows users)

2. Clone or Download the Project
Download the project folder or clone it using:
git clone https://github.com/yourusername/chatroom-app.git

Open the project in VS Code or your preferred IDE.

3. Install Dependencies
Backend Dependencies
In the project directory, open terminal and run:
cd backend
npm install

This will install all necessary packages including:
@nestjs/core
@nestjs/typeorm
@nestjs/websockets
@nestjs/platform-socket.io
typeorm
sqlite3
socket.io
Frontend Dependencies
cd ../frontend
npm install

This will install:
react
socket.io-client
axios

4. Set Up the Database
The project uses SQLite (no extra setup required).
A database file (chatroom.db) will be created automatically when the server starts.
Tables for rooms and messages will be created automatically.

5. Run the Backend Server
Start the backend with:
cd backend
npm run start:dev

The server will run at: http://localhost:3001
You should see:
[Nest] LOG [NestFactory] Starting Nest application...
Backend running on http://localhost:3001


6. Test the API (Optional)
You can test the REST API using PowerShell:
Create a room:
Invoke-RestMethod -Uri "http://localhost:3001/rooms" -Method POST -ContentType "application/json" -Body '{"name":"General"}'

Get all rooms:
Invoke-RestMethod -Uri "http://localhost:3001/rooms" -Method GET

Get room messages:
Invoke-RestMethod -Uri "http://localhost:3001/rooms/1/messages" -Method GET


7. Run the Frontend
In a new terminal window, start the frontend with:
cd frontend
npm start

The app should open automatically in your browser at: http://localhost:3000
If it doesn't open automatically, navigate to http://localhost:3000 manually.

How to Use the Application
Step 1: Enter Username
When you first open the app, you'll see a username entry screen.
Type your desired username (minimum 1 character).
Click "Enter Chatroom" button.
Step 2: Create a Chat Room
In the left sidebar, you'll see the room list.
Type a room name in the input field (3-50 characters).
Click "+ Create" button.
The new room will appear in the list.
Step 3: Join a Room
Click on any room in the left sidebar.
The chat window will open on the right.
Previous messages (if any) will load automatically.
Step 4: Send Messages
Type your message in the input field at the bottom.
Press "Send" button or hit Enter.
Your message appears instantly for all users in that room.
Step 5: Switch Rooms
Click on a different room in the sidebar.
You'll leave the current room and join the new one.
Previous messages from the new room will load.

Testing Real-Time Features
Test with Multiple Users
Open the app in two different browser windows (or use incognito mode).
Enter different usernames in each window.
Join the same room in both windows.
Send a message from one window.
The message should appear instantly in the other window!

Project Structure
chatroom-app/
├── backend/
│   ├── src/
│   │   ├── entities/
│   │   │   ├── room.entity.ts
│   │   │   └── message.entity.ts
│   │   ├── dto/
│   │   │   ├── create-room.dto.ts
│   │   │   └── create-message.dto.ts
│   │   ├── rooms/
│   │   │   ├── rooms.module.ts
│   │   │   ├── rooms.controller.ts
│   │   │   └── rooms.service.ts
│   │   ├── chat/
│   │   │   ├── chat.module.ts
│   │   │   └── chat.gateway.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── chatroom.db (auto-generated)
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── RoomList.jsx
    │   │   └── ChatWindow.jsx
    │   ├── services/
    │   │   ├── api.js
    │   │   └── socket.js
    │   ├── App.js
    │   ├── index.css
    │   └── index.js
    └── package.json


Troubleshooting
Backend won't start
Solution: Delete node_modules and reinstall:
cd backend
Remove-Item -Recurse -Force node_modules
npm install
npm run start:dev

Frontend shows CORS errors
Solution: Make sure backend is running on port 3001
Check backend/src/main.ts has correct CORS configuration:
app.enableCors({
  origin: 'http://localhost:3000',
  credentials: true,
});

Messages not appearing in real-time
Solution: Check WebSocket connection
Open browser DevTools (F12) → Console tab
Look for "Connected to WebSocket server" message
Make sure both frontend and backend are running
Database errors
Solution: Delete the database file and restart:
cd backend
Remove-Item chatroom.db
npm run start:dev

Port already in use
Backend (3001):
# Find process using port 3001
netstat -ano | findstr :3001
# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

Frontend (3000):
# Find process using port 3000
netstat -ano | findstr :3000
# Kill the process
taskkill /PID <PID> /F


Color Scheme
The application uses the following exact color palette:
Background: #F5FBE6 (Light cream)
Primary: #215E61 (Dark teal)
Secondary: #233D4D (Dark blue-gray)
Accent: #FE7F2D (Bright orange)
These colors are consistently applied to:
Headers and titles
Room list and buttons
Chat message bubbles
Input fields and forms

Technologies Used
Backend
NestJS - Progressive Node.js framework
TypeScript - Type-safe JavaScript
SQLite - Lightweight database
TypeORM - Object-relational mapping
Socket.IO - Real-time WebSocket communication
class-validator - Request validation
Frontend
React - UI library
Socket.IO Client - WebSocket client
Axios - HTTP client for REST API calls
CSS3 - Custom styling

Features Summary
Create Chat Rooms - Users can create unlimited rooms with custom names
Real-Time Messaging - Messages appear instantly using WebSocket
Message Persistence - All messages saved to SQLite database
Message History - Previous messages load when rejoining rooms
Clean UI - Modern interface with custom color scheme
Multiple Rooms - Switch between different rooms seamlessly
User Identification - Each message tagged with username
Error Handling - Proper validation and error messages

Support
If you encounter any issues:
Check the troubleshooting section above
Make sure all dependencies are installed correctly
Verify both backend and frontend servers are running
Check browser console for error messages
Ensure you're using compatible Node.js version (v14+)


