export default function WhyChooseSection() {
  return (
    <section className="why-choose-section">
      <div className="container">

        <div className="section-heading why-heading">
          <p className="section-label">WHY GREAT LANSBA</p>

          <h2>Why Choose Great Lansba Realtors?</h2>

          <p>
            We combine professional expertise, client-focused service and
            practical market knowledge to deliver reliable real estate solutions.
          </p>
        </div>

        <div className="why-choose-grid">

          {/* ================= BENEFIT 1 ================= */}
          <div className="why-card">
            <div className="why-icon">
              <span>01</span>
            </div>
            <h3>Professional Expertise</h3>
            <p >
              We bring professional knowledge and practical experience
              to help clients navigate their property decisions with confidence.
            </p>
          </div>

          {/* ================= BENEFIT 2 ================= */}
          <div className="why-card">
            <div className="why-icon">
              <span>02</span>
            </div>
            <h3>Client-Focused Approach</h3>
            <p >
              We take time to understand each client&apos;s objectives and
              provide property solutions designed around their specific needs.
            </p>
          </div>

          {/* ================= BENEFIT 3 ================= */}
          <div className="why-card">
            <div className="why-icon">
              <span>03</span>
            </div>
            <h3>Data-Driven Decisions</h3>
            <p>
              We use market knowledge and property insights to support
              informed decisions for individuals, businesses and investors.
            </p>
          </div>

          {/* ================= BENEFIT 4 ================= */}
          <div className="why-card">
            <div className="why-icon">
              <span>04</span>
            </div>
            <h3>Comprehensive Solutions</h3>
            <p>
              From property sales and valuation to land transactions,
              consultancy and management, we offer a broad range of services.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}