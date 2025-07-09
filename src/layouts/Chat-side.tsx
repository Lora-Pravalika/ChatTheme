import React from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';

import { useNavigate, useParams } from 'react-router-dom';

import './Sidebar.css';

type UserType = {
  id: string;
  name: string;
};

interface SidebarProps {
  users: UserType[];
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ users, theme, toggleTheme }) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

 return (
  <div className="sidebar">
<div className="sidebar-header">
  <div className="sidebar-title">Chats</div>
  <div className="theme-toggle">
    <button
      onClick={toggleTheme}
      className="theme-icon-btn"
      style={{ color: theme === 'light' ? '#333' : '#fff' }}
    >
      {theme === 'light' ? <FaMoon size={20} /> : <FaSun size={20} />}
    </button>
  </div>
</div>

    <ul className="user-list">
      {users.map((user) => {
        const isSelected = user.id === id;
        return (
          <li
            key={user.id}
            className={`sidebar-user ${isSelected ? 'selected' : ''}`}
            onClick={() => navigate(`/user/${user.id}`)}
          >
            <div className="user-icon">{user.name.charAt(0).toUpperCase()}</div>
            <div className="user-name">{user.name}</div>
          </li>
        );
      })}
    </ul>
  </div>
);

};

export default Sidebar;
