import React, { use } from 'react';
import BooksCard from '../../UI/BooksCard';

const booksPromise = fetch('/booksData.json').then(res => res.json());

const AllBooks = () => {
  const books = use(booksPromise);
  console.log(books);
  return (
    <div className='my-12'>
      <h2 className='font-bold text-5xl text-center'>Books</h2>

       <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-4 mt-8'>
      {
        books.map(book => { 
          return <BooksCard key={book.id} book={book} />
        })
      }
       </div>
      
    </div>
  );
};

export default AllBooks;