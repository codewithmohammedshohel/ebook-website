
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import BookCard from './components/BookCard';
import BookDetailModal from './components/BookDetailModal';
import SearchBar from './components/SearchBar';
import SortDropdown from './components/SortDropdown';
import GenreFilter from './components/GenreFilter';
import { mockBooks } from './data/mockBooks';
import type { Book } from './types';

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortCriteria, setSortCriteria] = useState('relevance');
  const [selectedGenre, setSelectedGenre] = useState('All Genres');
  
  useEffect(() => {
    // Simulate fetching data
    setBooks(mockBooks);
  }, []);

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  const handleGenreSelect = useCallback((genre: string) => {
    setSelectedGenre(genre);
  }, []);

  const allGenres = useMemo(() => {
    const genres = new Set(books.map(book => book.genre));
    return ['All Genres', ...Array.from(genres).sort()];
  }, [books]);

  const sortedAndFilteredBooks = useMemo(() => {
    let booksToShow = [...books];

    // 1. Filter by genre
    if (selectedGenre !== 'All Genres') {
        booksToShow = booksToShow.filter(book => book.genre === selectedGenre);
    }

    // 2. Filter by search term
    if (searchTerm) {
      const lowercasedTerm = searchTerm.toLowerCase();
      booksToShow = booksToShow.filter(
        (book) =>
          book.title.toLowerCase().includes(lowercasedTerm) ||
          book.author.toLowerCase().includes(lowercasedTerm)
      );
    }

    // 3. Sort the filtered results
    switch (sortCriteria) {
      case 'title':
        booksToShow.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'author':
        booksToShow.sort((a, b) => a.author.localeCompare(b.author));
        break;
      case 'rating':
        booksToShow.sort((a, b) => b.rating - a.rating);
        break;
      case 'relevance':
      default:
        // The initial order is preserved
        break;
    }

    return booksToShow;
  }, [books, searchTerm, sortCriteria, selectedGenre]);

  const openModal = (book: Book) => {
    setSelectedBook(book);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedBook(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="flex flex-col min-h-screen bg-base-100 text-neutral">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-neutral tracking-tight">
            Discover Your Next Favorite Book
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
            Browse our collection, buy your favorites, or support authors through donations.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-grow w-full">
                <SearchBar onSearch={handleSearch} />
            </div>
            <div className="flex-shrink-0 w-full sm:w-64">
                <SortDropdown value={sortCriteria} onChange={setSortCriteria} />
            </div>
        </div>

        <GenreFilter 
          genres={allGenres}
          selectedGenre={selectedGenre}
          onSelectGenre={handleGenreSelect}
        />

        {sortedAndFilteredBooks.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8 mt-8">
            {sortedAndFilteredBooks.map((book) => (
              <BookCard key={book.id} book={book} onSelect={openModal} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-500">No books found matching your criteria.</p>
          </div>
        )}
      </main>
      
      {selectedBook && (
        <BookDetailModal book={selectedBook} onClose={closeModal} />
      )}
      <Footer />
    </div>
  );
};

export default App;
