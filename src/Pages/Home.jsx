
import React from 'react';
import Navbar from '../components/Navbar';
import './Home.css';
import About from './About';
 

const Home = () => {
  return (
    <div> 
    <div className="home-container" id='home'>
      <Navbar />
      <div className="hero-content">
        <h1>Learn. Build. Innovate. Lead.</h1><br />
        <div className="content-box">
          <h2>WELCOME TO THE ACM STUDENT CHAPTER</h2>
          <p>We're proud to launch the ACM Student Chapter at</p>
          <p>Tulas Institute — a vibrant student-led initiative to</p>
          <p>spark innovation, inspire collaboration, and bring</p>
          <p>together future tech leaders under one dynamic community.</p>
          <p>Whether you're a coder, designer, thinker, or explorer — there's a place for you here.</p>
        </div>
      </div>
      </div>
       
      <About/>
       
    </div>
  );
};

export default Home;
