import React from 'react';
import './About.css';
import theme_pattern from '../../assets/theme_pattern.svg'
import profile2 from '../../assets/profile2.jpg'

const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme_pattern} alt=''/>
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img className='profile2' src={profile2} alt=''/>
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>Texts about me or my skils texts about me or my skils texts about me or my skils texts  </p>
                    <p> Why i wan to work in it and front development texts about me or my skils </p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"> <p>HTLM & CSS </p> <hr style={{width:'50%'}}/> </div>
                    <div className="about-skill"> <p>React JS </p> <hr style={{width:'50%'}}/> </div>
                    <div className="about-skill"> <p>JavaScript </p> <hr style={{width:'50%'}}/> </div>
                    <div className="about-skill"> <p>Node.js </p> <hr style={{width:'50%'}}/> </div>
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>0+</h1>
                <p> YARS OF EXPERIENCE </p>
            </div>
            <hr/>
            <div className="about-achievement">
                <h1>10+</h1>
                <p> PROJECTS COMPLETED </p>
            </div>
            <hr/>
                        <div className="about-achievement">
                <h1>0+</h1>
                <p> HAPPY CLIENTS </p>
            </div>

        </div>
    </div>
  );
}

export default About;