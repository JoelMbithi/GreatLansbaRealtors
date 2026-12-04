import Link from 'next/link';

export default function ListingsPreviewSection() {
  return (
    <section className="property-listings-preview">
      <div className="container">

        <div className="section-heading">
          <p className="section-label">PROPERTY LISTINGS</p>
          <h2>Explore Properties Across Kenya</h2>
          <p>
            Discover property opportunities in some of Kenya&apos;s key real estate locations.
          </p>
        </div>

        <div className="property-location-layout">

          {/* ================= NAIROBI ================= */}
          <Link
            href="/property-listings"
            className="location-card location-card-large"
          >
            <img src="/images/nairobi.webp" alt="Real estate properties in Nairobi" />
            <div className="location-overlay"></div>
            <div className="location-content">
              <span>PROPERTY MARKET</span>
              <h3>Nairobi</h3>
              <p>Explore Properties <strong>→</strong></p>
            </div>
          </Link>

          {/* ================= KIAMBU ================= */}
          <Link href="/property-listings" className="location-card">
            <img src="/images/kiambu.webp" alt="Real estate properties in Kiambu" />
            <div className="location-overlay"></div>
            <div className="location-content">
              <span>PROPERTY MARKET</span>
              <h3>Kiambu</h3>
              <p>Explore Properties <strong>→</strong></p>
            </div>
          </Link>

          {/* ================= MOMBASA ================= */}
          <Link href="/property-listings" className="location-card">
            <img src="/images/mombasa.webp" alt="Real estate properties in Mombasa" />
            <div className="location-overlay"></div>
            <div className="location-content">
              <span>PROPERTY MARKET</span>
              <h3>Mombasa</h3>
              <p>Explore Properties <strong>→</strong></p>
            </div>
          </Link>

        </div>

        <div className="property-listings-button">
          <Link href="/property-listings" className="btn btn-primary">
            View All Properties
          </Link>
        </div>

      </div>
    </section>
  );
}