import './Contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'
import React, { useState } from 'react'; //Dont forget import all


const Contact = () => {

    const [result, setResult] = useState(""); //without this email wasint working

const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "72dbd846-79c2-4e43-9735-00d959cd5f01");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };


  return (
    <div id='contact' className='contact'>
        <div className="contact-title">
            <h1>Get in touch</h1>
            <img src={theme_pattern} alt="" />
        </div>
    <div className="contact-section">
        <div className="contact-left">
            <h1>Let's Talk</h1>
            <p> I'm currently activly seatching for work . I expect great work experience and posibility to learn and grow with the companny.</p>
            <div className="contact-details">
                <div className="contact-detail">
                        <img src={mail_icon} alt="" /> <p>dianajemeljanovaite@gmail.com</p>
                </div>
                <div className="contact-detail">
                        <img src={call_icon} alt="" /> <p>+37067829745</p>
                </div>
                <div className="contact-detail">
                        <img src={location_icon} alt="" /> <p>Lithuania, Vilnius</p>
                </div>
            </div>
        </div>
        <form onSubmit={onSubmit} className='contact-right'>
            <label htmlFor=''>Your Name</label>
            <input type='text' placeholder='Enter your name' name='name'/>
            <label htmlFor=''>Your Email</label>
            <input type="email" placeholder='Enter your email' name='email'/>
            <label htmlFor="">Write your message here</label>
            <textarea name="message" rows='8' placeholder='Enter your message'></textarea>

            <button type='submit' className="contact-submit">Submit now</button>
        </form>
        <span>{result}</span> 
        {/* //span was important to email sending */}

    </div>
    </div>
  )
}

export default Contact