import React from 'react';
import hero from '../images/hero.jpg';
function Home() {
  return (
    <div className="page home">
      <img src={hero} alt="Hero" className="hero-image" />
      <h1>Welcome to Our Fashion Store</h1>
      <p>Discover the latest trends in fashion.</p>
    </div>
  );
}


export default Home;
