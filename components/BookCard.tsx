
import React from 'react';
import type { Book } from '../types';

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onSelect }) => {
  return (
    <div
      className="group cursor-pointer"
      onClick={() => onSelect(book)}
    >
      <div className="aspect-[2/3] w-full overflow-hidden rounded-lg bg-gray-200 shadow-md">
        <img
          src={book.coverUrl}
          alt={`Cover of ${book.title}`}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300 ease-in-out"
        />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-neutral truncate">{book.title}</h3>
      <p className="mt-1 text-xs text-gray-500">{book.author}</p>
    </div>
  );
};

export default React.memo(BookCard);
