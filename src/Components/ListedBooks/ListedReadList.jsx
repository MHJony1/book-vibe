import React, { useContext, useMemo} from 'react';
import { BookContext } from '../../context/BookContext';
import BooksCard from '../../UI/BooksCard';
import ListedBookCard from '../../UI/ListedBookCard';

const ListedReadList = ({sortingType}) => {
    const {storedBooks} = useContext(BookContext);
    console.log(storedBooks, "bookContext");


const filteredReadList = useMemo(() => {
    let sortedData = [...storedBooks];
    
    if (sortingType === 'pages') {
        sortedData.sort((a, b) => a.totalPages - b.totalPages);
    } else if (sortingType === 'rating') {
        sortedData.sort((a, b) => b.rating - a.rating); 
    }
    
    return sortedData;
}, [sortingType, storedBooks]);

      if (storedBooks.length === 0) {
  return (
    <div className="flex flex-col items-center justify-center h-[50vh] my-6 bg-linear-to-br from-gray-50 to-gray-100 rounded-3xl border border-gray-200 shadow-inner">
      
      {/* Icon */}
      <div className="bg-white rounded-full p-5 shadow-md mb-5">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>

      {/* Text */}
      <h2 className="text-2xl font-bold text-gray-700 mb-2">No Read List Found</h2>
      <p className="text-gray-400 text-sm">You haven't added any books to your read list yet.</p>

    </div>
  );
}
  
  
  return (
    <div>
     <div className='grid grid-cols-1 mt-6'>
      {
      filteredReadList.map(book => <ListedBookCard key={book.bookId} book={book} />)
     }
     </div>
    </div>
  );
};

export default ListedReadList;