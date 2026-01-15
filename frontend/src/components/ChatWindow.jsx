import React, { useState, useEffect, useRef } from 'react';

const ChatWindow = ({ room, messages, username, onSendMessage }) => {
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (messageText.trim() && room) {
      onSendMessage(messageText.trim());
      setMessageText('');
    }
  };

  if (!room) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyState}>
          <h2 style={styles.emptyTitle}>Welcome to Chatroom!</h2>
          <p style={styles.emptyText}>Select a room to start chatting</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.roomTitle}># {room.name}</h2>
      </div>

      <div style={styles.messagesContainer}>
        {messages.length === 0 ? (
          <p style={styles.noMessages}>No messages yet. Start the conversation!</p>
        ) : (
          messages.map((msg) => {
            const isCurrentUser = msg.username === username;
            return (
              <div
                key={msg.id}
                style={{
                  ...styles.messageWrapper,
                  justifyContent: isCurrentUser ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    ...styles.messageBubble,
                    backgroundColor: isCurrentUser ? '#215E61' : '#FE7F2D',
                  }}
                >
                  <div style={styles.messageHeader}>
                    <span style={styles.messageUsername}>{msg.username}</span>
                    <span style={styles.messageTime}>
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <p style={styles.messageContent}>{msg.content}</p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} style={styles.inputForm}>
        <input
          type="text"
          placeholder="Type a message..."
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          style={styles.input}
          maxLength={1000}
        />
        <button
          type="submit"
          style={styles.sendButton}
          disabled={!messageText.trim()}
        >
          Send
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#F5FBE6',
    height: '100vh',
  },
  header: {
    padding: '20px',
    backgroundColor: '#215E61',
    borderBottom: '3px solid #233D4D',
  },
  roomTitle: {
    color: '#F5FBE6',
    margin: 0,
    fontSize: '24px',
  },
  messagesContainer: {
    flex: 1,
    overflowY: 'auto',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  messageWrapper: {
    display: 'flex',
    width: '100%',
  },
  messageBubble: {
    maxWidth: '60%',
    padding: '12px 16px',
    borderRadius: '12px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  messageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px',
    gap: '12px',
  },
  messageUsername: {
    color: '#F5FBE6',
    fontSize: '14px',
    fontWeight: 'bold',
  },
  messageTime: {
    color: '#F5FBE6',
    fontSize: '12px',
    opacity: 0.7,
  },
  messageContent: {
    color: '#F5FBE6',
    margin: 0,
    fontSize: '15px',
    lineHeight: '1.4',
    wordWrap: 'break-word',
  },
  inputForm: {
    padding: '20px',
    backgroundColor: '#233D4D',
    display: 'flex',
    gap: '10px',
    borderTop: '3px solid #215E61',
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '15px',
    backgroundColor: '#F5FBE6',
    color: '#233D4D',
  },
  sendButton: {
    padding: '12px 24px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#FE7F2D',
    color: '#F5FBE6',
    fontSize: '15px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
  },
  emptyState: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px',
  },
  emptyTitle: {
    color: '#215E61',
    fontSize: '32px',
    marginBottom: '10px',
  },
  emptyText: {
    color: '#233D4D',
    fontSize: '18px',
  },
  noMessages: {
    textAlign: 'center',
    color: '#233D4D',
    opacity: 0.6,
    marginTop: '40px',
  },
};

export default ChatWindow;