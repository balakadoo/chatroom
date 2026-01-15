import React, { useState } from 'react';

const RoomList = ({ rooms, currentRoom, onRoomSelect, onCreateRoom }) => {
  const [newRoomName, setNewRoomName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    if (newRoomName.trim().length >= 3) {
      setIsCreating(true);
      try {
        await onCreateRoom(newRoomName.trim());
        setNewRoomName('');
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to create room');
      } finally {
        setIsCreating(false);
      }
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Chat Rooms</h2>
      
      <form onSubmit={handleCreateRoom} style={styles.form}>
        <input
          type="text"
          placeholder="New room name..."
          value={newRoomName}
          onChange={(e) => setNewRoomName(e.target.value)}
          style={styles.input}
          minLength={3}
          maxLength={50}
        />
        <button 
          type="submit" 
          style={styles.createButton}
          disabled={isCreating || newRoomName.trim().length < 3}
        >
          {isCreating ? 'Creating...' : '+ Create'}
        </button>
      </form>

      <div style={styles.roomList}>
        {rooms.length === 0 ? (
          <p style={styles.emptyMessage}>No rooms yet. Create one!</p>
        ) : (
          rooms.map((room) => (
            <div
              key={room.id}
              onClick={() => onRoomSelect(room)}
              style={{
                ...styles.roomItem,
                ...(currentRoom?.id === room.id ? styles.roomItemActive : {}),
              }}
            >
              <span style={styles.roomName}># {room.name}</span>
              <span style={styles.roomDate}>
                {new Date(room.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '280px',
    backgroundColor: '#233D4D',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    boxSizing: 'border-box',
  },
  header: {
    color: '#F5FBE6',
    marginTop: 0,
    marginBottom: '20px',
    fontSize: '24px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px',
  },
  input: {
    padding: '10px',
    borderRadius: '5px',
    border: 'none',
    fontSize: '14px',
    backgroundColor: '#F5FBE6',
    color: '#233D4D',
  },
  createButton: {
    padding: '10px',
    borderRadius: '5px',
    border: 'none',
    backgroundColor: '#FE7F2D',
    color: '#F5FBE6',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
  },
  roomList: {
    flex: 1,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  roomItem: {
    padding: '12px',
    borderRadius: '5px',
    backgroundColor: '#215E61',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  roomItemActive: {
    backgroundColor: '#FE7F2D',
  },
  roomName: {
    color: '#F5FBE6',
    fontSize: '16px',
    fontWeight: '500',
  },
  roomDate: {
    color: '#F5FBE6',
    fontSize: '12px',
    opacity: 0.7,
  },
  emptyMessage: {
    color: '#F5FBE6',
    textAlign: 'center',
    opacity: 0.6,
  },
};

export default RoomList;