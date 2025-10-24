
import React from 'react';

interface GenreFilterProps {
  genres: string[];
  selectedGenre: string;
  onSelectGenre: (genre: string) => void;
}

const GenreFilter: React.FC<GenreFilterProps> = ({ genres, selectedGenre, onSelectGenre }) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 mt-8">
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onSelectGenre(genre)}
          aria-pressed={selectedGenre === genre}
          className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary
            ${
              selectedGenre === genre
                ? 'bg-primary text-white shadow'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};

export default GenreFilter;
