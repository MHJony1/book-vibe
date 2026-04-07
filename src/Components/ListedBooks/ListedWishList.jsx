import React, { useContext, useMemo } from 'react';
import { BookContext } from '../../context/BookContext';
import BooksCard from '../../UI/BooksCard';
import ListedBookCard from '../../UI/ListedBookCard';

const ListedWishList = ({sortingType}) => {
    const {wishList} = useContext(BookContext);
      console.log(wishList, "bookContext");

      const filteredWishList = useMemo(() => {
          let sortedData = [...wishList];
          
          if (sortingType === 'pages') {
              sortedData.sort((a, b) => a.totalPages - b.totalPages);
          } else if (sortingType === 'rating') {
              sortedData.sort((a, b) => b.rating - a.rating); 
          }
          
          return sortedData;
      }, [sortingType, wishList]);

      if (wishList.length === 0) {
  return (
    <div className="flex flex-col items-center justify-center h-[50vh] my-6 bg-linear-to-br from-gray-50 to-gray-100 rounded-3xl border border-gray-200 shadow-inner">
      
      {/* Icon */}
      <div className="bg-white rounded-full p-5 shadow-md mb-5">
       <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
       </svg>
      </div>

      {/* Text */}
     <h2 className="text-2xl font-bold text-gray-700 mb-2">No Wish List Found</h2>
      <p className="text-gray-400 text-sm">You haven't added any books to your wish list yet.</p>
    </div>
  );
}
  return (
    <div>
      <div className='grid grid-cols-1  mt-6'>
      {
        filteredWishList.map(book => <ListedBookCard key={book.bookId} book={book} />)
     }
     </div>
    </div>
  );
};

export default ListedWishList;