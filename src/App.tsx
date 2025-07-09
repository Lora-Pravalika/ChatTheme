import React, { useState,useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams, useNavigate } from 'react-router-dom';
import Sidebar from './layouts/Chat-side';
import ChatWindow from './Pages/ChatPage';
import './App.css';

type UserType = {
  id: string;
  name: string;
};

const mockUsers: UserType[] = [
  { id: '1', name: 'praba' },
  { id: '2', name: 'yagna' },
   { id: '3', name: 'Rakesh' },
    { id: '4', name: 'Akhil' },
  { id: '5', name: 'saveri' },
  {id:'6',name:'pravalika'}
 

];

// A wrapper component to get the :id param and pass the correct user to ChatWindow
const ChatPageWrapper = ({
  users,
  theme,
  chatMessages,
  onSendMessage,
}: {
  users: UserType[];
  theme: 'light' | 'dark';
  chatMessages: Record<string, { sender: string; text: string }[]>;
  onSendMessage: (message: { sender: string; text: string }, userId: string) => void;
}) => {
  const { id } = useParams<{ id: string }>();

  const user = users.find((u) => u.id === id);

  if (!user) {
    return <div>User not found</div>;
  }


  // Pass messages for this user and a handler that knows the user id
  return (
    
    <ChatWindow
      user={user}
      theme={theme}
      messages={chatMessages[user.id] || []}
      onSendMessage={(message) => onSendMessage(message, user.id)}
    />
  );
};

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [chatMessages, setChatMessages] = useState<Record<string, { sender: string; text: string }[]>>({});


  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
const toggleTheme = () => {
  setTheme((prev) => {
    const newTheme = prev === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme); // <== update here
    return newTheme;
  });
};


 
  const handleSendMessage = (message: { sender: string; text: string }, userId: string) => {
    setChatMessages((prev) => {
      const currentUserMessages = prev[userId] || [];
      return {
        ...prev,
        [userId]: [...currentUserMessages, message],
      };
    });
  };

  return (
    <Router>
      
      <div style={{ display: 'flex', height: '100vh' }}>
        
        <Sidebar
          users={mockUsers}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <Routes>
          {/* Redirect from root to first user's chat */}
          <Route path="/" element={<Navigate to={`/user/${mockUsers[0].id}`} replace />} />
          <Route
            path="/user/:id"
            element={
              <ChatPageWrapper
                users={mockUsers}
                theme={theme}
                chatMessages={chatMessages}
                onSendMessage={handleSendMessage}
              />
            }
          />
          {/* fallback route */}
          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
