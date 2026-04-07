import React from 'react';
import Banner from '../../Components/homepage/Banner';
import AllBooks from '../../Components/homepage/AllBooks';
import Books from '../Books/Books';
import Footer from '../../Components/homepage/Footer';

const Homepage = () => {
  return (
    <div>
      <Banner />
      <AllBooks />
    </div>
  );
};

export default Homepage;