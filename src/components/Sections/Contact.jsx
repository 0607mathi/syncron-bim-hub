import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Contact Us</h2>
        <div className="contact-wrapper">
          <div className="contact-box">
            <h3>Manager Details</h3>
            <p><strong>Name:</strong> Mr. Vijay Antony</p>
            <p><strong>Designation:</strong> Manager</p>
            <p><strong>Phone:</strong> +91 1234567891</p>
            <p><strong>Email:</strong> connect@syncronbim.com</p>
          </div>
          
          <div className="contact-box">
            <h3>Company Address</h3>
            <p>
              Syncron BIM Hub Pvt. Ltd.<br/><br/>
              2nd Floor, Tech Park Building,<br/>
              Anna Nagar West Extension,<br/>
              Perambalur – 600204,<br/>
              Tamil Nadu, India
            </p>
          </div>
          
          <div className="contact-box">
            <h3>Company Contact</h3>
            <p><strong>Email:</strong> info@syncronbimhub.com</p>
            <p><strong>Phone:</strong> +91 44 4567 8900</p>
            <p><strong>Working Hours:</strong><br/>
              Monday – Saturday<br/>
              9:30 AM – 6:30 PM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;