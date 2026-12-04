import Link from 'next/link';

export default function PropertyCategoriesSection() {
  return (
    <section className="property-categories">
      <div className="container">

        <div className="section-heading">
          <p className="section-label">EXPLORE PROPERTIES</p>
          <h2>Property Categories</h2>
          <p>
            Explore our range of property opportunities across residential,
            commercial, land and industrial sectors.
          </p>
        </div>

        <div className="property-category-grid">

          <Link href="/property-category" className="property-category-card">
            <img src="/images/residential.webp" alt="Residential Properties" />
            <h3>Residential</h3>
          </Link>

          <Link href="/property-category" className="property-category-card">
            <img src="/images/commercial.webp" alt="Commercial Properties" />
            <h3>Commercial</h3>
          </Link>

          <Link href="/property-category" className="property-category-card">
            <img src="/images/land.webp" alt="Land and Plots" />
            <h3>Land &amp; Plots</h3>
          </Link>

          <Link href="/property-category" className="property-category-card">
            <img src="/images/industrial.webp" alt="Industrial Properties" />
            <h3>Industrial</h3>
          </Link>

        </div>

      </div>
    </section>
  );
}