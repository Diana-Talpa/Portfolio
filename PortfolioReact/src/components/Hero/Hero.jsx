import React from 'react';
import './Hero.css';
import profile from '../../assets/profile.jpg';
import AnchorLink from 'react-anchor-link-smooth-scroll';



const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img  src={profile} alt='Women Picture' className='profile-pic'/>
        <h1> <span>I'm Diana Talpa,</span> frontend developer <br/>based in Lithuania </h1>
        <p>I thrive in both team collaboration and independent projects. 
        Passionate about coding and building responsive, engaging 
         web applications, I continuously expand my skills beyond
         my CodeAcademy training by independently 
        studying JavaScript, React.js, and Node.js.
        </p>
        <div className="hero-action">
            <div  className="hero-connect"> <AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
            <div className='hero-resume'>My resume</div>
        </div>
    </div>
  );
}

export default Hero;