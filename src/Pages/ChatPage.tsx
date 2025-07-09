import React, { useState } from 'react';
import { FaPhone, FaVideo, FaEllipsisV } from 'react-icons/fa';
import './ChatPage.css';

type UserType = {
  id: string;
  name: string;
};

interface Props {
  user: UserType;
  theme: 'light' | 'dark';
  messages: { sender: string; text: string }[];
  onSendMessage: (message: { sender: string; text: string }) => void;
}

const ChatWindow: React.FC<Props> = ({ user, theme, messages, onSendMessage }) => {
  const [input, setInput] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSend = () => {
    if (input.trim() === '') return;
    onSendMessage({ sender: 'You', text: input });
    setInput('');
  };

  return (
    <div className={`chat-window ${theme}`}>
      <div className="chat-header">
        
       
        <div className="chat-header-left">
          <div className="user-icon">{user.name.charAt(0).toUpperCase()}</div>
          <span className="user-name">{user.name}</span>
        </div>

     
        <div className="chat-header-right">
          <FaPhone className="chat-icon" title="Call" />
          <FaVideo className="chat-icon" title="Video Call" />
          <div className="menu-container">
            <FaEllipsisV className="chat-icon" onClick={() => setMenuOpen(!menuOpen)} />
            {menuOpen && (
              <div className="dropdown-menu">
                <div className="dropdown-item">Edit</div>
                <div className="dropdown-item">Delete</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="chat-body">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`chat-message ${msg.sender === 'You' ? 'sent' : 'received'}`}
          >
            <div className="chat-sender">{msg.sender}</div>
            <div>{msg.text}</div>
          </div>
        ))}
      </div>

      <div className="chat-footer">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default ChatWindow;
