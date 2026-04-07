import React from 'react';
import { Link } from 'react-router';

const BooksCard = ({ book }) => {
  return (
    <div>
      <Link to={`/bookDetails/${book.bookId}`} className="card bg-base-100 w-96 shadow-sm mb-5 rounded-2xl hover:shadow-lg transition-shadow duration-300 hover:scale-102 transform hover:border-2 hover:border-gray-200">
  <figure className='p-6 bg-gray-100 '>
    <img className='rounded-xl h-60 w-auto   '
      src={book.image}
      alt={book.bookName} />
  </figure>
  <div className="card-body">
     <div className='flex items-center gap-3  mb-4'>
      { book.tags.map(tag => <div className="badge text-green-500 text-md font-semibold bg-green-100 px-4 py-4 rounded-full">#{tag}</div>) }
     </div>
    <h2 className="card-title text-2xl font-bold">
      {book.bookName}
    </h2>
    <p className='font-semibold text-slate-500 text-md mb-2'>By: {book.author}</p>
    <div className="card-actions justify-between items-center border-t border-dashed border-gray-200 pt-4">
      <div className="text-md text-gray-500 font-semibold">{book.category}</div>
      <div className="text-md text-gray-500 font-semibold" > <span className='flex justify-around items-center'>{book.rating} ☆</span></div>
    </div>
  </div>
</Link>
    </div>
  );
};

export default BooksCard;