export default function Contact() {
 return <>

  {/* Navigation */}
  
  {/* Contact */}
  <div className="sellingProdct" data-reveal>
    <div className="sellingProdctText">
      <h1>Contact Us</h1>
      <p>Have a question, feedback, or need help finding your perfect scent? Get in touch with our fragrance experts â€”
        weâ€™re here to make your perfume experience truly unforgettable.</p>
    </div>
  </div>



  {/* Background Images */}
  <div className="bg-image"></div>

  <section className="contact-section" data-reveal>

    <div className="glass-container">

      <h1 className="title">Contact Us</h1>
      <p className="subtitle">Discover your signature scent with us.</p>

      <div className="contact-wrapper">

        {/* Contact Info */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Email: support@luxuryperfume.com</p>
          <p>Phone: +92 300 1234567</p>
          <p>Karachi, Pakistan</p>

          <div className="image-box">
            <img src="/img/FAQs-img.png" alt="Perfume" data-parallax />
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form" data-reveal>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>

      </div>

      {/* Google Map */}
      <div className="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d3619.116868560563!2d67.02770982537203!3d24.893994927907414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sD.V-151%2Cwaheedabad%2Cgulbahar%2Ckarachi!5e0!3m2!1sen!2s!4v1771028009644!5m2!1sen!2s"
          width="600" height="450" style={{border: "0"}} allowFullScreen="" loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"></iframe>
      </div>

    </div>

  </section>

  {/* WhatsApp Floating Button */}
  <a href="https://wa.me/923001234567" className="whatsapp-btn" target="_blank">
    ðŸ’¬
  </a>

  {/* Footer */}
  

 </>
}
