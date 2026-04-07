import React, { useContext, useState } from 'react';
import { BookContext } from '../../context/BookContext';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListedReadList from '../../Components/ListedBooks/ListedReadList';
import ListedWishList from '../../Components/ListedBooks/ListedWishList';

const Books = () => {

  const {storedBooks, wishList} = useContext(BookContext);
  console.log(storedBooks, wishList, "bookContext");

  const [sortingType, setSortingType] = useState('');
  console.log(sortingType);


  return (
    <div className='max-w-7xl mx-auto my-6 px-4'>
    
      <div className="flex justify-center items-center gap-2 text-center my-8 py-10 px-8 bg-gray-50/50 rounded-full border border-gray-100">
       <h2 className="text-5xl font-extrabold text-gray-950 tracking-tighter">
          My
       </h2>
       <h2 className="text-5xl font-extrabold text-white bg-green-500 px-6 py-2 rounded-2xl transform -rotate-2 shadow-lg shadow-green-100">
          Listed
      </h2>
      <h2 className="text-5xl font-extrabold text-gray-950 tracking-tighter">
         Books
       </h2>
    </div>


     <div className="flex justify-center mb-10">
         <div className="dropdown dropdown-bottom dropdown-center group">
           <div 
             tabIndex={0} 
             role="button" 
             className="btn bg-green-500 hover:bg-green-600 text-white border-none px-8 rounded-xl flex gap-2 shadow-lg shadow-green-100"
           >
             <span className="capitalize font-bold">Sort By: {sortingType || 'Select'}</span>
             <svg className="w-4 h-4 transition-transform group-focus-within:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
             </svg>
           </div>
           <ul tabIndex={0} className="dropdown-content menu p-2 shadow-2xl bg-white border border-gray-100 rounded-2xl w-48 mt-2 z-10">
             {['pages', 'rating'].map((type) => (
               <li key={type} onClick={() => setSortingType(type)}>
                 <a className={`py-3 rounded-xl hover:bg-green-50 hover:text-green-600 font-semibold capitalize ${sortingType === type ? 'bg-green-50 text-green-600' : 'text-gray-600'}`}>
                   {type}
                 </a>
               </li>
             ))}
           </ul>
         </div>
      </div>


      <Tabs>
    <TabList>
      <Tab><span className='text-lg font-semibold text-slate-600 hover:text-black hover:font-bold'>Read List</span></Tab>
      <Tab><span className='text-lg font-semibold text-slate-600 hover:text-black hover:font-bold'>Wish List</span></Tab>
    </TabList>

    <TabPanel>
      <ListedReadList sortingType={sortingType} />
    </TabPanel>
    <TabPanel>
      <ListedWishList sortingType={sortingType} />
    </TabPanel>
  </Tabs>
     
    </div>
  );
};

export default Books;