'use client';

import Link from 'next/link';
import { useState } from 'react';

type Property = {
  id: string;
  title: string;
  location: string;
  image: string;
  alt: string;
  status: 'To Let' | 'For Sale';
  purpose: 'rent' | 'sale';
  type: 'residential' | 'commercial' | 'land' | 'industrial';
  locationKey: 'nairobi' | 'kiambu' | 'mombasa' | 'other';
  description: string[];
};

const PROPERTIES: Property[] = [
  // ============ MIRITINI (Mombasa) ============
  {
    id: 'miritini-1',
    title: 'Miritini Rental Property 1',
    location: 'Miritini, Mombasa',
    image: '/images/miritini-mombasa-1.webp',
    alt: 'Miritini rental property 1',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'mombasa',
    description: ['Well-ventilated spaces, plenty of water and ample parking.'],
  },
  {
    id: 'miritini-2',
    title: 'Miritini Rental Property 2',
    location: 'Miritini, Mombasa',
    image: '/images/miritini-mombasa-2.webp',
    alt: 'Miritini rental property 2',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'mombasa',
    description: ['Well-ventilated spaces, plenty of water and ample parking.'],
  },
  {
    id: 'miritini-3',
    title: 'Miritini Rental Property 3',
    location: 'Miritini, Mombasa',
    image: '/images/miritini-mombasa-3.webp',
    alt: 'Miritini rental property 3',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'mombasa',
    description: ['Well-ventilated spaces, plenty of water and ample parking.'],
  },

  // ============ NAIROBI ============
  {
    id: 'cyrene',
    title: 'Cyrene Apartment',
    location: 'Nairobi',
    image: '/images/cyrene-apartment.webp',
    alt: 'Cyrene Apartment',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'nairobi',
    description: ['Residential rental property available for enquiries.'],
  },
  {
    id: 'lengai',
    title: 'Lengai Heights',
    location: 'Kasarani, Nairobi',
    image: '/images/lengai-height-kasarani.webp',
    alt: 'Lengai Heights, Kasarani',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'nairobi',
    description: ['Residential rental property in Kasarani.'],
  },
  {
    id: 'kahawa-west',
    title: 'Kahawa West Apartment',
    location: 'Kahawa West, Nairobi',
    image: '/images/kahawa-west-apartment.webp',
    alt: 'Kahawa West Apartment',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'nairobi',
    description: ['Residential rental property in Kahawa West.'],
  },
  {
    id: 'exceed',
    title: 'Exceed Apartments',
    location: 'Kasarani, Nairobi',
    image: '/images/exceed-1-kasarani.webp',
    alt: 'Exceed Apartments, Kasarani',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'nairobi',
    description: ['Residential rental property in Kasarani.'],
  },
  {
    id: 'shujaa-court',
    title: 'Shujaa Court',
    location: 'Donholm, Nairobi',
    image: '/images/shujaa-court-dohnholm.webp',
    alt: 'Shujaa Court, Donholm',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'nairobi',
    description: ['Residential rental property in Donholm.'],
  },
  {
    id: 'utawala',
    title: 'Utawala Rental Property',
    location: 'Utawala, Nairobi',
    image: '/images/utawala-nairobi.webp',
    alt: 'Utawala Rental Property',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'nairobi',
    description: ['Residential rental property available for enquiries.'],
  },
  {
    id: 'kasarani-santoni',
    title: 'Kasarani Santoni Rental Property',
    location: 'Kasarani Santoni, Nairobi',
    image: '/images/kasarani-santoni.webp',
    alt: 'Kasarani Santoni Rental Property',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'nairobi',
    description: ['Residential rental property available for enquiries.'],
  },
  {
    id: 'haaki',
    title: 'Haaki Business Centre',
    location: 'Nairobi CBD, Nairobi County',
    image: '/images/haaki-business-centre-commercial-cbd-nairobi-county.webp',
    alt: 'Haaki Business Centre commercial property in Nairobi CBD',
    status: 'To Let',
    purpose: 'rent',
    type: 'commercial',
    locationKey: 'nairobi',
    description: ['Commercial space available for rent at Haaki Business Centre in Nairobi CBD.'],
  },
  {
    id: 'kasarani-3rd',
    title: 'Kasarani 3rd Street Property',
    location: 'Kasarani, Nairobi County',
    image: '/images/kasarani-3rd-street-nairobi-county.webp',
    alt: 'Kasarani 3rd Street rental property in Nairobi County',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'nairobi',
    description: ['Residential property available for rent along 3rd Street, Kasarani, Nairobi County.'],
  },
  {
    id: 'blessed-angel',
    title: 'Blessed Angel Apartments',
    location: 'Ruaraka, Nairobi County',
    image: '/images/blessed-angel-ruaraka-bedsitter-one-bedroom.webp',
    alt: 'Blessed Angel bedsitter and one bedroom apartments in Ruaraka, Nairobi County',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'nairobi',
    description: ['Residential bedsitter and one-bedroom apartments available for rent in Ruaraka, Nairobi County.'],
  },
  {
    id: 'donholm-block',
    title: 'Apartment Block for Sale – Donholm',
    location: 'Donholm, Nairobi County',
    image: '/images/apartement-block-for-sale-at-dohnholm.webp',
    alt: 'Apartment Block for Sale in Donholm, Nairobi',
    status: 'For Sale',
    purpose: 'sale',
    type: 'residential',
    locationKey: 'nairobi',
    description: [
      'An 8-floor investment property comprising 49 residential units and 6 commercial shops.',
      'Features a strong rental market and generates Ksh 2,144,000 in monthly rental income.',
      'All ownership documents available.',
      'Asking Price: Ksh 230,000,000 (Negotiable).',
    ],
  },
  {
    id: 'kasarani-flats',
    title: 'Prime Block of Flats for Sale – Kasarani',
    location: 'Kasarani, Nairobi County',
    image: '/images/prime-block-of-flats-for-sale-kasarani.webp',
    alt: 'Prime block of flats for sale in Kasarani, Nairobi County',
    status: 'For Sale',
    purpose: 'sale',
    type: 'residential',
    locationKey: 'nairobi',
    description: [
      'An excellent investment opportunity offering strong and stable rental income in a prime residential area.',
      'Property Features:',
      '• 48 residential units.',
      '• 6 commercial shops.',
      '• Monthly rental income – Ksh 950,000.',
      '• Fully occupied.',
      '• All vital documents available.',
      'One Bedroom Units Breakdown:',
      '• 5 units @ Ksh 17,000.',
      '• 3 units @ Ksh 18,000.',
      '• 2 units @ Ksh 18,500.',
      '• 1 unit @ Ksh 16,500.',
      '• 1 unit @ Ksh 19,000.',
      'Studio Apartments Breakdown:',
      '• 7 units @ Ksh 8,000.',
      '• 11 units @ Ksh 10,000.',
      '• 10 units @ Ksh 12,000.',
      '• 3 units @ Ksh 11,000.',
      '• 1 unit @ Ksh 9,000.',
      '• 5 units @ Ksh 13,000.',
      '• 1 unit @ Ksh 14,000.',
      'Commercial Shops Breakdown:',
      '• Supermarket – Ksh 100,000.',
      '• Butchery – Ksh 35,000.',
      '• Wine & Spirits – Ksh 35,000.',
      '• Water Shop – Ksh 19,000.',
      '• Beauty Shop – Ksh 18,000.',
      '• Kinyozi – Ksh 19,500.',
      'Asking Price: Ksh 110 Million.',
      'Viewing strictly by appointment.',
    ],
  },

  // ============ KIAMBU ============
  {
    id: 'ruiru',
    title: 'Ruiru Rental Property',
    location: 'Ruiru, Kiambu County',
    image: '/images/ruiru.webp',
    alt: 'Ruiru Rental Property',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'kiambu',
    description: ['Residential rental property available for enquiries.'],
  },
  {
    id: 'kailu-square',
    title: 'Kailu Square',
    location: 'Kiambu County',
    image: '/images/kailu-square.webp',
    alt: 'Kailu Square',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'kiambu',
    description: ['Property available for enquiries. Contact Great Lansba Realtors for further details.'],
  },
  {
    id: 'kamenu-thika',
    title: 'Kamenu Thika Apartments',
    location: 'Kamenu, Thika, Kiambu County',
    image: '/images/kamenu-thika-1-2-bedroom-kiambu-county.webp',
    alt: 'Kamenu Thika 1 and 2 Bedroom Rental Property',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'kiambu',
    description: ['1 and 2 bedroom apartments available for enquiries.'],
  },
  {
    id: 'jomoko-1',
    title: 'Studio & One-Bedroom Apartments in Jomoko',
    location: 'Jomoko, Kiambu County',
    image: '/images/jomoko-studio-one-bedroom-kiambu-county.webp',
    alt: 'Jomoko studio and one-bedroom rental property in Kiambu County',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'kiambu',
    description: ['Studio and one-bedroom apartments available for rent in Jomoko, Kiambu County.'],
  },
  {
    id: 'witethie',
    title: 'witethie Bedsitters',
    location: 'witethie, Thika',
    image: '/images/witethie-thika-bedsitters-kiambu-county.webp',
    alt: 'witethie bedsitters in Thika, Kiambu County',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'kiambu',
    description: ['Bedsitter units available for rent in witethie, Thika, Kiambu County.'],
  },
  {
    id: 'shalom',
    title: 'Shalom One-Bedroom Apartment',
    location: 'witethie, Kiambu County',
    image: '/images/Shalom-apartment-witethie-one-bedroom-kiambu-county.webp',
    alt: 'Shalom one-bedroom apartment in witethie, Kiambu County',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'kiambu',
    description: ['One-bedroom apartment available for rent in witethie, Kiambu County.'],
  },
  {
    id: 'jomoko-2',
    title: 'Jomoko Bedsitter & One-Bedroom Units',
    location: 'Jomoko, Thika',
    image: '/images/jomoko-thika-kiambu-county-bedsitter-one-bedroom.webp',
    alt: 'Jomoko bedsitter and one-bedroom rental units in Thika, Kiambu County',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'kiambu',
    description: ['Bedsitter and one-bedroom units available for rent in Jomoko, Thika, Kiambu County.'],
  },
  {
    id: 'royal-heights',
    title: 'Royal Heights',
    location: 'Ruiru, Kiambu County',
    image: '/images/royal-heights-ruiru-kiambu-county.webp',
    alt: 'Royal Heights property in Ruiru, Kiambu County',
    status: 'To Let',
    purpose: 'rent',
    type: 'residential',
    locationKey: 'kiambu',
    description: ['Residential property available for rent in Ruiru, Kiambu County.'],
  },

  // ============ OTHER LOCATIONS ============
  {
    id: 'south-kinangop',
    title: 'One Acre of Land for Sale – South Kinangop',
    location: 'South Kinangop, Koinange – Kwa White',
    image: '/images/south-kinagop-koinange.webp',
    alt: 'One acre land for sale in South Kinangop Koinange',
    status: 'For Sale',
    purpose: 'sale',
    type: 'land',
    locationKey: 'other',
    description: [
      'Prime one-acre parcel of land located in South Kinangop, Koinange Kwa White, approximately 2.5 km from the Githioro–Naivasha tarmac road.',
      'Land Size: 1 Acre',
      'Asking Price: KSh 1,150,000 (Slightly Negotiable)',
    ],
  },
  {
    id: 'kamkunji',
    title: 'Prime Plots for Sale – Kamkunji, Eldoret',
    location: 'Kamkunji, Eldoret',
    image: '/images/kamkunji-eldoret.webp',
    alt: 'Land for sale in Kamkunji, Eldoret opposite MTRH Multi-Specialty Hospital',
    status: 'For Sale',
    purpose: 'sale',
    type: 'land',
    locationKey: 'other',
    description: [
      'Strategically located plots opposite the new MTRH Multi-Specialty Hospital, offering an excellent investment opportunity.',
      'Land Size: 1/8 Acre',
      'Location Advantage: Just 200 metres from tarmac.',
      'Documentation: Ready Title Deed',
      'Availability: Only 3 Plots Available!',
      'Asking Price: KSh 1,600,000',
    ],
  },
];

/** Maximum number of description lines shown before "View More" */
const MAX_DESCRIPTION_LINES = 4;

/** Card with a collapsible description */
function PropertyCard({ property }: { property: Property }) {
  const [expanded, setExpanded] = useState(false);
  const lines = property.description;
  const isLong = lines.length > MAX_DESCRIPTION_LINES;
  const visibleLines = expanded || !isLong ? lines : lines.slice(0, MAX_DESCRIPTION_LINES);

  return (
    <article className="property-card">
      <div className="property-card-image">
        <img src={property.image} alt={property.alt} loading="lazy" />
        <span className="property-status">{property.status}</span>
      </div>

      <div className="property-card-content">
  <div className="property-location">{property.location}</div>
  <h3>{property.title}</h3>

  <div className="property-description">
    {visibleLines.map((line, i) => (
      <p key={i}>{line}</p>
    ))}
  </div>

  <div className="property-card-actions">
    {isLong && (
      <button
        type="button"
        className="property-view-more"
        onClick={() => setExpanded((prev) => !prev)}
      >
        {expanded ? 'View Less ↑' : 'View More ↓'}
      </button>
    )}

    <Link href="/contact" className="property-details-btn">
      Enquire Now &rarr;
    </Link>
  </div>
</div>
    </article>
  );
}

export default function PropertyListingsPage() {
  const [purpose, setPurpose] = useState('all');
  const [type, setType] = useState('all');
  const [location, setLocation] = useState('all');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    document.getElementById('available-properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filtered = PROPERTIES.filter((p) => {
    const matchesPurpose = purpose === 'all' || p.purpose === purpose;
    const matchesType = type === 'all' || p.type === type;
    const matchesLocation = location === 'all' || p.locationKey === location;
    return matchesPurpose && matchesType && matchesLocation;
  });

  const noResults = hasSearched && filtered.length === 0;

  return (
    <main>

      {/* ============ LISTINGS HERO ============ */}
      <section className="listings-hero">
        <div className="listings-hero-overlay"></div>
        <div className="listings-hero-content">
          <span className="listings-hero-label">GREAT LANSBA REALTORS</span>
          <h1>Find Your Perfect Property</h1>
          <p>
            Discover properties that match your needs, lifestyle
            and investment goals. Whether you are looking for a
            home, commercial space or land, we are here to help.
          </p>
          <a href="#available-properties" className="listings-hero-btn">
            Explore Properties &rarr;
          </a>
        </div>
      </section>

      {/* ============ PROPERTY SEARCH ============ */}
      <section className="property-search-section">
        <div className="property-search-heading">
          <span>YOUR NEXT PROPERTY STARTS HERE</span>
          <h2>Find a Property That Fits Your Needs</h2>
          <p>Narrow your search by purpose, property type and location.</p>
        </div>

        <form className="property-search-form" onSubmit={handleSearch}>
          <div className="search-field">
            <label htmlFor="propertyPurpose">Looking For</label>
            <select
              id="propertyPurpose"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
            >
              <option value="all">Buy or Rent</option>
              <option value="sale">Property for Sale</option>
              <option value="rent">Property for Rent</option>
            </select>
          </div>

          <div className="search-field">
            <label htmlFor="propertyType">Property Type</label>
            <select
              id="propertyType"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="all">All Property Types</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="land">Land</option>
              <option value="industrial">Industrial</option>
            </select>
          </div>

          <div className="search-field">
            <label htmlFor="propertyLocation">Location</label>
            <select
              id="propertyLocation"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option value="all">All Locations</option>
              <option value="nairobi">Nairobi</option>
              <option value="kiambu">Kiambu</option>
              <option value="mombasa">Mombasa</option>
              <option value="other">Other Locations</option>
            </select>
          </div>

          <button type="submit" className="property-search-btn">
            Search Properties
          </button>
        </form>
      </section>

      {/* ============ AVAILABLE PROPERTIES ============ */}
      <section className="available-properties-section" id="available-properties">
        <div className="listings-section-heading">
          <span>EXPLORE OUR PROPERTY PORTFOLIO</span>
          <h2>Properties Available for Sale and Rent</h2>
        </div>

        <div className="property-listings-grid">
          {filtered.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>

        {noResults && (
          <div className="no-properties-message" style={{ display: 'block' }}>
            <h3>No Matching Properties Found</h3>
            <p>Try changing your search filters or contact our team for assistance.</p>
          </div>
        )}
      </section>

      {/* ============ CALL TO ACTION ============ */}
      <section className="listings-cta">
        <div className="listings-cta-container">
          <div className="listings-cta-content">
            <span>LET US HELP YOU FIND THE RIGHT PROPERTY</span>
            <h2>Your Next Property Journey Starts Here</h2>
            <p>
              Speak to Great Lansba Realtors for assistance
              with property sales, rentals and real estate enquiries.
            </p>
          </div>

          <Link href="/contact" className="listings-cta-btn">
            Contact Our Team &rarr;
          </Link>
        </div>
      </section>

    </main>
  );
}