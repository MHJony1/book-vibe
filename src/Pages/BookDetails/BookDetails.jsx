import React, { useContext } from 'react';
import { useLoaderData, useParams, useNavigate  } from 'react-router';
import { BookContext } from "../../context/BookContext";
import { HiArrowLeft } from "react-icons/hi";

const BookDetails = () => {
  const { bookId: bookParamsId } = useParams();
  const books = useLoaderData();
  const navigate = useNavigate();
  const expectedBook = books.find((book) => book.bookId == bookParamsId);

  const {
    bookName, author, image, review,
    totalPages, rating, category, tags,
    publisher, yearOfPublishing
  } = expectedBook;

  const {handleMarkAsRead, handleAddToWishList} = useContext(BookContext);



  return (
    <div className="max-w-7xl mx-auto mt-2 mb-6 px-4">
      <div className="flex flex-col md:flex-row gap-10 rounded-2xl  p-8">

        {/* Left - Book Image */}
        <div className="flex items-center justify-center bg-gray-100 rounded-xl p-6 md:w-2/5">
          <img src={image} alt={bookName} className="max-h-110 object-contain" />
        </div>

        {/* Right - Book Info */}
        <div className="flex flex-col gap-3 md:w-3/5">

          {/* Title & Author */}
          <h2 className="text-2xl font-bold text-gray-900">{bookName}</h2>
          <p className="text-gray-600 font-medium">By : {author}</p>

          {/* Category */}
          <hr />
          <p className="text-gray-700 font-medium">{category}</p>
          <hr />

          {/* Review */}
          <p className="text-gray-600 text-sm leading-relaxed">
            <span className="font-bold text-gray-800">Review : </span>
            {review}
          </p>

          {/* Tags */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-gray-700">Tag:</span>
            {tags.map((tag, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-600 text-sm font-semibold px-4 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Details Table */}
          <hr />
          <div className="grid text-sm text-gray-600" style={{gridTemplateColumns: '180px 1fr'}}>
              <span className="py-1">Number of Pages:</span>
              <span className="py-1 font-bold text-gray-900">{totalPages}</span>

              <span className="py-1">Publisher:</span>
              <span className="py-1 font-bold text-gray-900">{publisher}</span>

              <span className="py-1">Year of Publishing:</span>
              <span className="py-1 font-bold text-gray-900">{yearOfPublishing}</span>

              <span className="py-1">Rating:</span>
              <span className="py-1 font-bold text-gray-900">{rating}</span>
          </div>
        {/* Buttons */}
        <div className="flex gap-3 mt-4">
          <button onClick={()=> handleMarkAsRead(expectedBook)} className="px-6 py-3 border-2 border-gray-300 rounded-2xl text-gray-800 font-bold hover:bg-gray-800 hover:text-white hover:border-gray-800 transition-all duration-300 active:scale-95">
            Mark as Read
          </button>
          <button onClick={()=> handleAddToWishList(expectedBook)} className="px-6 py-3 bg-teal-400 hover:bg-teal-500 text-white font-bold rounded-2xl shadow-lg shadow-teal-50/50 transition-all duration-300 active:scale-95">
          Add to Wishlist
          </button>
        </div>

        {/* Modern Go Back Button */}
         <button 
             onClick={() => navigate(-1)}
             className="group relative flex items-center justify-center gap-2 w-full md:w-62.5 py-3 rounded-2xl border border-gray-200 text-gray-500 font-bold transition-all duration-300 hover:border-green-500 hover:text-green-600 overflow-hidden"
         >
             <span className="absolute inset-0 w-0 bg-green-50 transition-all duration-300 ease-out group-hover:w-full -z-10"></span>
             <HiArrowLeft className="text-xl group-hover:-translate-x-1 transition-transform duration-300" />
             <span>Go Back to List</span>
         </button>
            
        </div>
      </div>
    </div>
  );
};

export default BookDetails;




