
import React, { useState, useEffect } from 'react';
import type { Book } from '../types';
import Button from './Button';

interface BookDetailModalProps {
  book: Book;
  onClose: () => void;
}

const XIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

const StarIcon: React.FC<{ className?: string, filled: boolean }> = ({ className, filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);

const BookDetailModal: React.FC<BookDetailModalProps> = ({ book, onClose }) => {
  const [donationAmount, setDonationAmount] = useState<number>(5);
  const [purchaseStatus, setPurchaseStatus] = useState<'idle' | 'success'>('idle');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleAction = () => {
    setPurchaseStatus('success');
    setTimeout(() => {
        setPurchaseStatus('idle');
        onClose();
    }, 3000);
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <StarIcon key={i} className="w-5 h-5 text-amber-400" filled={i < Math.round(rating)} />
    ));
  };
  
  if (!book) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10">
          <XIcon className="w-6 h-6" />
        </button>

        <div className="w-full md:w-1/3 flex-shrink-0">
          <img src={book.coverUrl} alt={`Cover of ${book.title}`} className="h-full w-full object-cover" />
        </div>
        
        <div className="w-full md:w-2/3 p-6 sm:p-8 flex flex-col overflow-y-auto">
        {purchaseStatus === 'success' ? (
             <div className="flex flex-col items-center justify-center h-full text-center">
                <svg className="w-24 h-24 text-green-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <h2 className="text-2xl font-bold text-gray-800">Thank You!</h2>
                <p className="text-gray-600 mt-2">Your download link would be sent to your email shortly.</p>
            </div>
        ) : (
          <>
          <h2 className="text-3xl font-bold text-neutral">{book.title}</h2>
          <p className="text-lg text-gray-500 mt-1">by {book.author}</p>
          
          <div className="flex items-center mt-2 space-x-2">
            <div className="flex">{renderStars(book.rating)}</div>
            <span className="text-gray-600">{book.rating.toFixed(1)}</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600">{book.genre}</span>
             <span className="text-gray-400">•</span>
            <span className="text-gray-600">{book.pages} pages</span>
          </div>

          <p className="mt-6 text-gray-700 leading-relaxed flex-grow">{book.description}</p>
          
          <div className="mt-8 pt-6 border-t">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              <div className="bg-base-100 p-4 rounded-lg">
                <h3 className="font-semibold text-neutral">Buy a Copy</h3>
                <p className="text-sm text-gray-500 mb-3">Get permanent access to this ebook.</p>
                <Button onClick={handleAction} className="w-full">
                  Buy for ${book.price.toFixed(2)}
                </Button>
              </div>

              <div className="bg-base-100 p-4 rounded-lg">
                <h3 className="font-semibold text-neutral">Donate & Download</h3>
                <p className="text-sm text-gray-500 mb-3">Support the author with a donation.</p>
                <div className="flex items-center space-x-2 mb-3">
                    <span className="text-lg font-semibold text-gray-500">$</span>
                    <input 
                        type="number"
                        min="0"
                        step="1"
                        value={donationAmount}
                        onChange={(e) => setDonationAmount(parseFloat(e.target.value) || 0)}
                        className="w-full p-2 border rounded-md text-center font-bold text-lg focus:ring-primary focus:border-primary"
                    />
                </div>
                <Button onClick={handleAction} variant="secondary" className="w-full">
                   {donationAmount > 0 ? `Donate $${donationAmount.toFixed(2)} & Download` : 'Download for Free'}
                </Button>
              </div>
            </div>
          </div>
          </>
        )}
        </div>
      </div>
    </div>
  );
};

export default BookDetailModal;
