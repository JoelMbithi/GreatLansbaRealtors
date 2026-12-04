import Link from 'next/link';

export default function ClientsSection() {
  return (
    <section className="clients-section">
      <div className="container">

        <div className="section-heading clients-heading">
          <p className="section-label">OUR CLIENTS</p>
          <h2>Clients Served</h2>
          <p>
            We support property owners, businesses, investors and organisations
            with professional real estate and property management solutions.
          </p>
        </div>

        <div className="clients-grid">

          {/* CLIENT TYPE 1 */}
          <div className="client-card">
            <div className="client-number">01</div>
            <h3>Property Owners</h3>
            <p>
              Professional property management, tenant coordination,
              maintenance oversight and regular reporting.
            </p>
          </div>

          {/* CLIENT TYPE 2 */}
          <div className="client-card">
            <div className="client-number">02</div>
            <h3>Businesses</h3>
            <p>
              Real estate solutions that support businesses with their
              property, space and investment requirements.
            </p>
          </div>

          {/* CLIENT TYPE 3 */}
          <div className="client-card">
            <div className="client-number">03</div>
            <h3>Investors</h3>
            <p>
              Property insights and professional support for informed
              real estate investment decisions.
            </p>
          </div>

          {/* CLIENT TYPE 4 */}
          <div className="client-card">
            <div className="client-number">04</div>
            <h3>Organisations</h3>
            <p>
              Reliable property services tailored to the needs of
              organisations and institutional clients.
            </p>
          </div>

        </div>

        <div className="clients-cta">
          <p>Looking for professional support with your property?</p>
          <Link href="/contact" className="btn btn-primary">
            Talk to Us
          </Link>
        </div>

      </div>
    </section>
  );
}