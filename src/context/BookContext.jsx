import { createContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { getAllReadListFormLocalDB } from '../Utils/LocalDB';

export const BookContext = createContext();

export const BookProvider = ({ children }) => {

  const [storedBooks, setStoredBooks] = useState([]);
  const [wishList, setWishList] = useState([]);

  useEffect(() => {
      getAllReadListFormLocalDB();
  }, []);

  const handleMarkAsRead = (currentBook) => {
    // step 1: store book id or store book object
    // step 2: where to store
    // step 3: array or collection
    // step 4: if the book is already exist then show a alert or toast message
    // step 5: if not then ad the book in the array or collection
    const isExistBook = storedBooks.find(book => book.bookId === currentBook.bookId);
    if(isExistBook){
      toast.error(`${currentBook.bookName} is already in the list!`);
    } else {
      setStoredBooks([...storedBooks, currentBook]);
      toast.success(`${currentBook.bookName} is added to read list!`);
    }
    console.log(currentBook, storedBooks, 'book');
  }

    const handleAddToWishList = (currentBook) => {
    // step 1: store book id or store book object
    // step 2: where to store
    // step 3: array or collection
    // step 4: if the book is already exist then show a alert or toast message
    // step 5: if not then ad the book in the array or collection

      const isExistInReadList = storedBooks.find(book => book.bookId === currentBook.bookId);
      if(isExistInReadList){
        toast.error(`${currentBook.bookName} is already in the read list!`);
        return;
      }

    const isExistBook = wishList.find(book => book.bookId === currentBook.bookId);
    if(isExistBook){
      toast.error(`${currentBook.bookName} is already in the list!`);
    } else {
      setWishList([...wishList, currentBook]);
      toast.success(`${currentBook.bookName} is added to wishlist!`);
    }
    console.log(currentBook, wishList, 'book');
  }

    const data = {
      storedBooks,
      setStoredBooks,
      wishList,
      setWishList,
      handleMarkAsRead,
      handleAddToWishList
     };
    return (
        <BookContext.Provider value={data}>
            {children}
        </BookContext.Provider>
    );
};

