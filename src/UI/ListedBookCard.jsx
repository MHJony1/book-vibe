import { Link } from "react-router-dom";
import { HiOutlineUsers, HiOutlineDocumentText } from "react-icons/hi";
import { MdOutlineLocationOn } from "react-icons/md";

const ListedBookCard = ({ book }) => {
  return (
    <div className="group border border-gray-100 rounded-3xl p-6 mb-6 bg-white shadow-sm hover:shadow-xl hover:border-green-200 transition-all duration-500 ease-in-out transform hover:-translate-y-1">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Book Image Section with Hover Zoom */}
        <div className="bg-gray-50 rounded-2xl flex items-center justify-center p-8 md:w-64 overflow-hidden relative">
          <img
            src={book.image}
            alt={book.bookName}
            className="h-48 w-auto object-contain rounded-lg shadow-sm group-hover:scale-110 transition-transform duration-500"
          />
          {/* Subtle overlay effect on hover */}
          <div className="absolute inset-0 bg-green-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
        </div>

        {/* Content Section */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
              {book.bookName}
            </h2>
            <p className="font-semibold text-gray-500 mb-5 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-green-400"></span> By: {book.author}
            </p>

            {/* Tags & Year */}
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <span className="font-bold text-gray-900 text-sm uppercase tracking-wider">Tag</span>
              <div className="flex flex-wrap gap-2">
                {book.tags.map((tag, index) => (
                  <span key={index} className="text-green-600 bg-green-50 border border-green-100 px-4 py-1.5 rounded-full font-bold text-xs hover:bg-green-500 hover:text-white transition-all duration-300 cursor-default">
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-gray-500 font-medium text-sm ml-auto md:ml-2">
                <MdOutlineLocationOn className="text-xl text-green-500" />
                <span>Published: {book.yearOfPublishing || '1924'}</span>
              </div>
            </div>

            {/* Publisher & Page Info */}
            <div className="flex flex-wrap items-center gap-8 mb-6 text-gray-400 text-sm">
              <div className="flex items-center gap-2 group/info">
                <HiOutlineUsers className="text-xl group-hover/info:text-green-500 transition-colors" />
                <span className="font-medium">Publisher: <span className="text-gray-700">{book.publisher}</span></span>
              </div>
              <div className="flex items-center gap-2 group/info">
                <HiOutlineDocumentText className="text-xl group-hover/info:text-green-500 transition-colors" />
                <span className="font-medium">Page: <span className="text-gray-700">{book.totalPages}</span></span>
              </div>
            </div>
          </div>

          <hr className="border-gray-200 mb-6" />

          {/* Action Buttons & Badges */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              <span className="px-5 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-bold border border-blue-100">
                Category: {book.category}
              </span>
              <span className="px-5 py-2 rounded-full bg-orange-50 text-orange-600 text-xs font-bold border border-orange-100">
                Rating: {book.rating}
              </span>
            </div>
            
            <Link to={`/bookDetails/${book.bookId}`} className="w-full md:w-auto">
              <button className="relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-bold text-white transition-all duration-300 bg-green-500 rounded-full group/btn hover:bg-green-600 shadow-md hover:shadow-green-200 active:scale-95 w-full md:w-auto">
                <span className="relative">View Details</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListedBookCard;