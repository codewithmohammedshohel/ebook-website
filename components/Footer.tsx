
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-base-200 border-t border-base-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} Ebook Haven. All rights reserved.</p>
        <p className="text-sm mt-1">
          Crafted with care for book lovers.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
