export default function ContactPage() {
  return (
    <main>

      {/* ============ CONTACT HERO ============ */}
      <section className="contact-hero">
        <div className="contact-hero-overlay">
          <div className="contact-hero-content">
            <span className="contact-eyebrow">GREAT LANSBA REALTORS</span>

            <h1>Let&apos;s Talk Property</h1>

            <p>
              Have a property question or need professional
              real estate assistance? We are ready to help.
            </p>

            <div className="contact-hero-buttons">
              <a href="#contact-form" className="contact-btn contact-btn-gold">
                Send an Enquiry
              </a>
              <a href="#book-appointment" className="contact-btn contact-btn-outline">
                Book an Appointment
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONTACT INTRODUCTION ============ */}
      <section className="contact-intro section-padding">
        <span className="section-eyebrow">GET IN TOUCH</span>
        <h2>We Would Love to Hear From You</h2>
        <p>
          Whether you are looking to rent, buy, sell, or manage
          property, contact our team for assistance.
        </p>
      </section>

      {/* ============ CONTACT DETAILS ============ */}
      <section className="contact-details section-padding">

        <div className="contact-detail-card">
          <div className="contact-icon">☎</div>
          <h3>Call Us</h3>
          <p>Speak to our team about your property needs.</p>
          <a href="tel:+254708326799">0708 326 799</a>
          <a href="tel:+254757462419">0757 462 419</a>
           <a href="tel:+254795650167">0707 799 744</a>
        </div>

        <div className="contact-detail-card">
          <div className="contact-icon">✉</div>
          <h3>Email Us</h3>
          <p>Send us your questions and enquiries.</p>
          <a href="mailto:info@greatlansba.ke">info@greatlansba.ke</a>
          <a href="mailto:sales@greatlansba.ke">sales@greatlansba.ke</a>
           <a href="mailto:greatlansbarealtors@gmail.com">greatlansbarealtors@gmail.com</a>
        </div>

        <div className="contact-detail-card">
          <div className="contact-icon">⌖</div>
          <h3>Visit Our Office</h3>
          <p>Muthaiga Business Centre, Nairobi, Kenya.</p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Muthaiga+Business+Centre+Nairobi"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions
          </a>
        </div>

      </section>

      {/* ============ CONTACT FORM + APPOINTMENT ============ */}
      <section className="contact-main section-padding">

        {/* FORM */}
        <div className="contact-form-container" id="contact-form">
          <span className="section-eyebrow">SEND AN ENQUIRY</span>
          <h2>How Can We Help You?</h2>
          <p>Fill in the form below and tell us what you need.</p>

          <form
            action="mailto:info@greatlansba.ke"
            method="post"
            encType="text/plain"
          >
            <div className="form-row">

              <div className="form-group">
                <label htmlFor="full-name">Full Name</label>
                <input
                  type="text"
                  id="full-name"
                  name="Full Name"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="Phone Number"
                  placeholder="Enter your phone number"
                  required
                />
              </div>

            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="Email"
                placeholder="Enter your email address"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="service">Service Required</label>
              <select id="service" name="Service Required" required>
                <option value="">Select a service</option>
                <option>Property Sales</option>
                <option>Property Rental</option>
                <option>Property Management</option>
                <option>Property Valuation</option>
                <option>Real Estate Consultancy</option>
                <option>Land Transactions</option>
                <option>Other Enquiry</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="Message"
                rows={5}
                placeholder="Tell us how we can assist you"
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-btn contact-btn-green">
              Send Enquiry →
            </button>
          </form>

          <p className="form-note">
            This temporary form uses your device&apos;s email
            application. An online submission service can
            be connected later.
          </p>
        </div>

        {/* APPOINTMENT */}
        <aside className="appointment-card" id="book-appointment">
          <span className="section-eyebrow">LET&apos;S MEET</span>
          <h2>Book an Appointment</h2>
          <p>
            Arrange a consultation with Great Lansba Realtors
            to discuss your property goals and the services
            that best meet your needs.
          </p>

          <ul>
            <li>Property buying and selling consultations</li>
            <li>Rental and property management discussions</li>
            <li>Real estate investment enquiries</li>
          </ul>

          <a href="tel:+254708326799" className="contact-btn contact-btn-gold">
            Call to Arrange a Meeting
          </a>

          <p className="appointment-note">
            Online date and time booking will be connected
            when the appointment system is ready.
          </p>
        </aside>

      </section>

      {/* ============ WHATSAPP ============ */}
      <section className="contact-whatsapp">
        <div>
          <span className="section-eyebrow">NEED A QUICK RESPONSE?</span>
          <h2>Chat With Our Team</h2>
          <p>Contact us on WhatsApp for your property enquiries.</p>
        </div>

        <a
          href="https://wa.me/254708326799"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn contact-btn-whatsapp"
        >
          Chat on WhatsApp
        </a>
      </section>

    </main>
  );
}