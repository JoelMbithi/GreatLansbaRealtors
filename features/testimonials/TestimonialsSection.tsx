export default function TestimonialsSection() {
  return (
    <section className="testimonials-section">

      <div className="container">
        <div className="testimonials-heading">
          <p className="section-label">CLIENT EXPERIENCE</p>
          <h2>What Our Clients Say</h2>
          <p>
            Our approach is built around professional service, clear communication
            and dependable property solutions.
          </p>
        </div>
      </div>

      {/* ================= ROW 1 ================= */}
      <div className="testimonial-marquee testimonial-marquee-left">
        <div className="testimonial-track">

          <div className="testimonial-card">
            <div className="testimonial-mark">&ldquo;</div>
            <p className="testimonial-text">
              Great Lansba provided professional support throughout our
              property management process. Their communication and attention
              to detail made the experience straightforward.
            </p>
            <div className="testimonial-client">
              <span></span>
              <div>
                <h3>Michael Kariuki</h3>
                <p>Property Owner</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-mark">&ldquo;</div>
            <p className="testimonial-text">
              We appreciated the professional approach and practical guidance
              provided by the Great Lansba team throughout our property needs.
            </p>
            <div className="testimonial-client">
              <span></span>
              <div>
                <h3>Brian Odundo</h3>
                <p>Property Investor</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-mark">&ldquo;</div>
            <p className="testimonial-text">
              The team was responsive, organised and focused on finding
              practical solutions for our property requirements.
            </p>
            <div className="testimonial-client">
              <span></span>
              <div>
                <h3>Mercy Matei</h3>
                <p>Business Client</p>
              </div>
            </div>
          </div>

          {/* DUPLICATES FOR SMOOTH LOOP */}
          <div className="testimonial-card">
            <div className="testimonial-mark">&ldquo;</div>
            <p className="testimonial-text">
              Great Lansba provided professional support throughout our
              property management process. Their communication and attention
              to detail made the experience straightforward.
            </p>
            <div className="testimonial-client">
              <span></span>
              <div>
                <h3>Isaac Nyareru</h3>
                <p>Property Owner</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-mark">&ldquo;</div>
            <p className="testimonial-text">
              We appreciated the professional approach and practical guidance
              provided by the Great Lansba team throughout our property needs.
            </p>
            <div className="testimonial-client">
              <span></span>
              <div>
                <h3>Boniface Mutua</h3>
                <p>Property Investor</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-mark">&ldquo;</div>
            <p className="testimonial-text">
              The team was responsive, organised and focused on finding
              practical solutions for our property requirements.
            </p>
            <div className="testimonial-client">
              <span></span>
              <div>
                <h3>Caroline Karani</h3>
                <p>Business Client</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ================= ROW 2 ================= */}
      <div className="testimonial-marquee testimonial-marquee-right">
        <div className="testimonial-track">

          <div className="testimonial-card">
            <div className="testimonial-mark">&ldquo;</div>
            <p className="testimonial-text">
              Their professional property management approach gave us
              better visibility and support in managing our property.
            </p>
            <div className="testimonial-client">
              <span></span>
              <div>
                <h3>Emmanuel Wekesa</h3>
                <p>Property Owner</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-mark">&ldquo;</div>
            <p className="testimonial-text">
              Great Lansba demonstrated a strong understanding of our
              property objectives and provided helpful real estate guidance.
            </p>
            <div className="testimonial-client">
              <span></span>
              <div>
                <h3>Arnold Mwakio</h3>
                <p>Real Estate Client</p>
              </div>
            </div>
          </div>

          {/* DUPLICATES FOR SMOOTH LOOP */}
          <div className="testimonial-card">
            <div className="testimonial-mark">&ldquo;</div>
            <p className="testimonial-text">
              Their professional property management approach gave us
              better visibility and support in managing our property.
            </p>
            <div className="testimonial-client">
              <span></span>
              <div>
                <h3>Sharon Chepkoech</h3>
                <p>Property Owner</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-mark">&ldquo;</div>
            <p className="testimonial-text">
              Great Lansba demonstrated a strong understanding of our
              property objectives and provided helpful real estate guidance.
            </p>
            <div className="testimonial-client">
              <span></span>
              <div>
                <h3>Brenda Wairimu</h3>
                <p>Real Estate Client</p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}