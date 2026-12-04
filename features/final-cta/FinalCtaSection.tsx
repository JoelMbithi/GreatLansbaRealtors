import Link from 'next/link';

export default function FinalCtaSection() {
  return (
    <section className="final-cta">

      <div className="final-cta-overlay"></div>

      <div className="container">
        <div className="final-cta-content">

          <p className="final-cta-label">
            YOUR PROPERTY JOURNEY STARTS HERE
          </p>

          <h2>
            Ready to Make Your Next
            <span>Property Move?</span>
          </h2>

          <p className="final-cta-text">
            Whether you are looking to buy, sell, manage,
            value or invest in property, Great Lansba Realtors
            is ready to help you move forward with confidence.
          </p>

          <div className="final-cta-buttons">
            <Link href="/property-listings" className="final-cta-primary">
              Explore Properties <span>→</span>
            </Link>
            <Link href="/contact" className="final-cta-secondary">
              Book an Appointment <span>→</span>
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
}