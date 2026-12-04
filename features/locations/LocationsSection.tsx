import Link from 'next/link';

export default function LocationsSection() {
  return (
    <section className="locations-section">
      <div className="container">

        <div className="locations-heading">
          <p className="section-label">FIND US</p>
          <h2>Our Locations</h2>
          <p>
            Visit our offices in Nairobi and Mombasa.
            Our team is available to assist you with your real estate
            and property management needs.
          </p>
        </div>

        <div className="locations-grid">

          {/* ================= NAIROBI ================= */}
          <div className="location-box">
            <div className="location-info">
              <span className="location-number">01</span>
              <h3>Nairobi Head Office</h3>
              <p className="location-address">
                Muthaiga Business Centre, Nairobi
              </p>
              <p className="location-description">
                Our Nairobi head office serves as the main point
                for real estate, property management and client services.
              </p>
              <Link href="/contact" className="location-link">
                Contact Our Nairobi Office →
              </Link>
            </div>

            <div className="location-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8471058127925!2d36.8383822!3d-1.2642339999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f17782edf626f%3A0x6322916a5549ab59!2sMuthaiga%20Business%20Centre!5e0!3m2!1sen!2ske!4v1790704120874!5m2!1sen!2ske"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
            </div>
          </div>

          {/* ================= MOMBASA ================= */}
          <div className="location-box">
            <div className="location-info">
              <span className="location-number">02</span>
              <h3>Mombasa Office</h3>
              <p className="location-address">Mombasa, Kenya</p>
              <p className="location-description">
                Our Mombasa presence allows us to serve clients
                and property interests along the Kenyan Coast.
              </p>
              <Link href="/contact" className="location-link">
                Contact Our Mombasa Office →
              </Link>
            </div>

            <div className="location-map">
              <iframe
                src="https://www.google.com/maps?q=Mombasa,Kenya&output=embed"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}