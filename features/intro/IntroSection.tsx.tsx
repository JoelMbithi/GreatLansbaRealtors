import Link from 'next/link';

export default function IntroSection() {
  return (
    <section className="intro-section">
      <div className="container intro-container">

        <div className="intro-content">
          <p className="section-label">GREAT LANSBA REALTORS</p>

          <h2>Real Estate Solutions Built Around You</h2>

          <p>
            At Great Lansba Realtors, we provide professional real estate
            solutions designed to help individuals, businesses and investors
            make confident property decisions.
          </p>

          <p>
            From property sales and land transactions to valuation,
            consultancy and property management, we bring together
            knowledge, professionalism and a client-focused approach.
          </p>

          <Link href="/about" className="intro-button">
            Discover More
          </Link>
        </div>

        <div className="intro-image">
          <img
            src="/images/intro.webp"
            alt="Nairobi city skyline and real estate development"
          />
        </div>

      </div>
    </section>
  );
}