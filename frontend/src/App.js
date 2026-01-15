import React, { useState, useEffect } from 'react';
import RoomList from './components/RoomList';
import ChatWindow from './components/ChatWindow';
import { api } from './services/api';
import socketService from './services/socket';

function App() {
  const [rooms, setRooms] = useState([]);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState('');
  const [isUsernameSet, setIsUsernameSet] = useState(false);

  // Initialize username and connect to socket
  useEffect(() => {
    if (isUsernameSet) {
      socketService.connect();
      loadRooms();

      // Listen for new messages
      socketService.onNewMessage((message) => {
        setMessages((prev) => [...prev, message]);
      });

      return () => {
        socketService.offNewMessage();
        socketService.disconnect();
      };
    }
  }, [isUsernameSet]);

  // Load all rooms
  const loadRooms = async () => {
    try {
      const fetchedRooms = await api.getAllRooms();
      setRooms(fetchedRooms);
    } catch (error) {
      console.error('Failed to load rooms:', error);
    }
  };

  // Create new room
  const handleCreateRoom = async (roomName) => {
    const newRoom = await api.createRoom(roomName);
setRooms((prev) => [newRoom, ...prev]);
return newRoom;
};
// Select a room
const handleRoomSelect = async (room) => {
// Leave previous room
if (currentRoom) {
socketService.leaveRoom(currentRoom.id);
}
// Join new room
setCurrentRoom(room);
socketService.joinRoom(room.id);

// Load message history
try {
  const roomMessages = await api.getRoomMessages(room.id);
  setMessages(roomMessages);
} catch (error) {
  console.error('Failed to load messages:', error);
  setMessages([]);
}
};
// Send a message
const handleSendMessage = (content) => {
if (currentRoom && username) {
socketService.sendMessage({
username,
content,
roomId: currentRoom.id,
});
}
};
// Username setup screen
if (!isUsernameSet) {
return (
<div style={styles.usernameContainer}>
<div style={styles.usernameCard}>
<h1 style={styles.usernameTitle}>Welcome to Chatroom</h1>
<p style={styles.usernameSubtitle}>Enter your username to continue</p>
<form
onSubmit={(e) => {
e.preventDefault();
if (username.trim().length >= 1) {
setIsUsernameSet(true);
}
}}
style={styles.usernameForm}
>
<input
type="text"
placeholder="Your username..."
value={username}
onChange={(e) => setUsername(e.target.value)}
style={styles.usernameInput}
minLength={1}
maxLength={100}
autoFocus
/>
<button
type="submit"
style={styles.usernameButton}
disabled={username.trim().length < 1}
>
Enter Chatroom
</button>
</form>
</div>
</div>
);
}
// Main chat interface
return (
<div style={styles.appContainer}>
<RoomList
     rooms={rooms}
     currentRoom={currentRoom}
     onRoomSelect={handleRoomSelect}
     onCreateRoom={handleCreateRoom}
   />
<ChatWindow
     room={currentRoom}
     messages={messages}
     username={username}
     onSendMessage={handleSendMessage}
   />
</div>
);
}
const styles = {
appContainer: {
display: 'flex',
height: '100vh',
fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
},
usernameContainer: {
display: 'flex',
justifyContent: 'center',
alignItems: 'center',
height: '100vh',
backgroundColor: '#F5FBE6',
},
usernameCard: {
backgroundColor: '#233D4D',
padding: '40px',
borderRadius: '12px',
boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
textAlign: 'center',
minWidth: '400px',
},
usernameTitle: {
color: '#F5FBE6',
fontSize: '32px',
marginBottom: '10px',
},
usernameSubtitle: {
color: '#F5FBE6',
fontSize: '16px',
opacity: 0.8,
marginBottom: '30px',
},
usernameForm: {
display: 'flex',
flexDirection: 'column',
gap: '15px',
},
usernameInput: {
padding: '15px',
borderRadius: '8px',
border: 'none',
fontSize: '16px',
backgroundColor: '#F5FBE6',
color: '#233D4D',
},
usernameButton: {
padding: '15px',
borderRadius: '8px',
border: 'none',
backgroundColor: '#FE7F2D',
color: '#F5FBE6',
fontSize: '16px',
fontWeight: 'bold',
cursor: 'pointer',
transition: 'opacity 0.2s',
},
};
export default App;