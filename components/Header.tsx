
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  currentUser: User;
}

const Header: React.FC<HeaderProps> = ({ currentUser }) => {
  return (
    <header className="bg-secondary shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl md:text-2xl font-bold text-accent">
          <span className="text-light">Science Academy</span> Finance Tracker
        </h1>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-gray-300">{currentUser.name}</span>
          <img
            src={currentUser.avatarUrl}
            alt={currentUser.name}
            className="w-10 h-10 rounded-full border-2 border-accent"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
