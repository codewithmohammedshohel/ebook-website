
import React from 'react';

const BookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
  </svg>
);

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <BookIcon className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-neutral tracking-tight">Ebook Haven</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="font-medium text-gray-500 hover:text-primary transition-colors">Home</a>
            <a href="#" className="font-medium text-gray-500 hover:text-primary transition-colors">Browse</a>
            <a href="#" className="font-medium text-gray-500 hover:text-primary transition-colors">About</a>
            <a href="#" className="font-medium text-gray-500 hover:text-primary transition-colors">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
