
import React, { useEffect, useState } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation
} from 'react-router-dom';

import { motion } from 'motion/react';

import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  ArrowDownToLine,
  Phone,
  MapPin,
  MessageCircle,
  Factory,
  ShieldCheck,
  Truck,
  HardHat,
  Award,
  Package,
  Target,
  Mail,
  Layers
} from 'lucide-react';


// =====================================================
// 1. BUSINESS INFORMATION
// =====================================================

const WA = '919369782703';
const PHONE = '+918080613209';
const GSTIN = '27BAPPY7113N1ZS';

const address =
  'Plot No. 734, S/N 3/6, Waghiwali Village, Vishwabharati Phata, Bhiwandi–Wada Road, Bhiwandi, Maharashtra – 421302';

const ASSETS = '/assets';


// =====================================================
// 2. LOCAL ASSETS
// =====================================================

const images = {
  hero: `${ASSETS}/IMG-20261219-WA0011.jpg`,
  about: `${ASSETS}/IMG-20261219-WA0012.jpg`,
  products: `${ASSETS}/IMG-20261219-WA0017.jpg`,
  contact: `${ASSETS}/IMG-20261219-WA0018.jpg`,
  flyAshBricks: `${ASSETS}/IMG-20261219-WA0000.jpg`,
  buildingBricks: `${ASSETS}/IMG-20261219-WA0005.jpg`,
  cement: `${ASSETS}/IMG-20261219-WA0030.jpg`,
  csand: `${ASSETS}/IMG-20261219-WA0031.jpg`,
  aggregate: `${ASSETS}/IMG-20261219-WA0032.jpg`,
  other: `${ASSETS}/IMG-20261219-WA0033.jpg`,
};

const videos = {
  featured: `${ASSETS}/VID-20261219-WA0022.mp4`,
  manufacturing: `${ASSETS}/VID-20261219-WA0023.mp4`
};


// =====================================================
// 3. PRODUCT DATA
// =====================================================

const products = [
  {
    name: 'Fly Ash Bricks',
    category: 'Bricks & Blocks',
    desc: 'Durable fly ash bricks manufactured for dependable masonry and construction.',
    img: images.flyAshBricks,
    hasImage: true
  },
  {
    name: 'Cement',
    category: 'Cement',
    desc: 'Cement options for a wide range of construction and infrastructure needs.',
    img: images.cement,
    hasImage: true
  },
  {
    name: 'Construction Sand',
    category: 'Sand & Aggregate',
    desc: 'Construction sand for masonry, concrete and other site requirements.',
    img: images.csand,
    hasImage: true
  },
  {
    name: 'Stone Aggregate',
    category: 'Sand & Aggregate',
    desc: 'Aggregates for concrete work, foundations and construction projects.',
    img: images.aggregate,
    hasImage: true
  },
  {
    name: 'Building Bricks',
    category: 'Bricks & Blocks',
    desc: 'Building blocks for practical and efficient construction.',
    img: images.buildingBricks,
    hasImage: true
  },
  {
    name: 'Other Building Materials',
    category: 'Other Materials',
    desc: 'Tell us what your project needs and our team will assist with availability.',
    img: images.other,
    hasImage: true
  }
];


// =====================================================
// 4. WHATSAPP ENQUIRY FUNCTION
// =====================================================

function sendWhatsApp(data) {
  const message = `Hello PN Enterprises, I would like to make an enquiry.

Name: ${data.name}
Mobile: ${data.phone}
Product: ${data.product || 'General enquiry'}
Location: ${data.location || 'Not specified'}
Message: ${data.message || 'Please contact me.'}`;

  const url =
    `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;

  window.open(url, '_blank', 'noopener,noreferrer');
}


// =====================================================
// 5. HEADER
// =====================================================

function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    ['Home', '/'],
    ['About Us', '/about'],
    ['Products', '/products'],
    ['Why Choose Us', '/why-us'],
    ['Contact', '/contact']
  ];

  return (
    <header className="header">
      <div className="container nav-wrap">

        <Link
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <img
            src="/assets/logo.jpg"
            alt="PN Enterprises Logo"
            height={48}
            width={48}
            className="brand-logo"
          />

          <span>
            PN <b>ENTERPRISES</b>
            <small>BUILDING MATERIALS & SUPPLY</small>
          </span>
        </Link>


        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([name, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setOpen(false)}
            >
              {name}
            </NavLink>
          ))}
        </nav>


        <div className="nav-actions">
          <a className="nav-phone" href={`tel:${PHONE}`}>
            <Phone size={15} />
            +91 80806 13209
          </a>

          <Link
            to="/contact"
            className="btn btn-yellow nav-quote"
          >
            Send Inquiry <ArrowUpRight size={16} />
          </Link>
        </div>


        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}


// =====================================================
// 6. FOOTER
// =====================================================

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-main">

          <Link to="/" className="brand footer-brand">
            <img
              src="/assets/logo.jpg"
              alt="PN Enterprises Logo"
              height={48}
              width={48}
              className="brand-logo"
            />

            <span>
              PN <b>ENTERPRISES</b>
              <small>BUILDING MATERIALS & SUPPLY</small>
            </span>
          </Link>


          <p>
            Quality construction materials. Dependable supply.
            Stronger foundations.
          </p>


          <a
            href={`https://wa.me/${WA}`}
            target="_blank"
            rel="noreferrer"
            className="footer-wa"
          >
            <MessageCircle /> WhatsApp us
          </a>

        </div>


        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} PN Enterprises.
            All rights reserved.
          </span>

          <span>GSTIN: {GSTIN}</span>

          <Link to="/contact">Contact us</Link>
        </div>

      </div>
    </footer>
  );
}


// =====================================================
// 7. COMMON PAGE HERO
// =====================================================

function PageHero({
  eyebrow,
  title,
  sub,
  image,
  downloadUrl
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">

        <div>
          <div className="section-label">
            <span />
            {eyebrow}
          </div>

          <h1>{title}</h1>

          {downloadUrl && (
            <a
              href={downloadUrl}
              download="PN-Enterprises-Quotation.pdf"
              className="btn btn-yellow"
              style={{ marginTop: '24px' }}
            >
              Download Quotation
              <ArrowDownToLine size={18} />
            </a>
          )}

          <p>{sub}</p>
        </div>


        <img
          src={image}
          alt="PN Enterprises building materials"
        />

      </div>
    </section>
  );
}


// =====================================================
// 8. REUSABLE VIDEO CARD
// =====================================================

function VideoCard({
  src,
  title,
  description,
  featured = false
}) {
  return (
    <motion.article
      className="product-card video-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >

      <div
        className="video-card-media"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#171717'
        }}
      >

        {featured && (
          <span
            style={{
              position: 'absolute',
              top: '15px',
              left: '15px',
              zIndex: 2,
              padding: '7px 12px',
              background: '#eab308',
              color: '#111',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '1px'
            }}
          >
            FEATURED VIDEO
          </span>
        )}


        <video
          src={src}
          controls
          playsInline
          preload="metadata"
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            minHeight: '230px',
            maxHeight: '430px',
            objectFit: 'cover'
          }}
        />

      </div>


      <div className="product-info">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

    </motion.article>
  );
}


// =====================================================
// 9. REUSABLE PRODUCT CARD
// =====================================================

function ProductCard({ p }) {
  return (
    <article className="product-card">

      <div
        className="product-photo"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: p.hasImage ? '#eee' : '#f0eee8'
        }}
      >

        {p.hasImage ? (
          <img
            src={p.img}
            alt={p.name}
            loading="lazy"
          />
        ) : (

          <div
            style={{
              width: '100%',
              height: '100%',
              minHeight: '220px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              color: '#777'
            }}
          >
            <Layers size={48} strokeWidth={1.3} />

            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '1.5px'
              }}
            >
              PN ENTERPRISES
            </span>

            <span style={{ fontSize: '11px' }}>
              Product image coming soon
            </span>
          </div>
        )}

        <span className="product-tag">
          {p.category}
        </span>

      </div>


      <div className="product-info">
        <h3>{p.name}</h3>
        <p>{p.desc}</p>

        <Link
          to="/contact"
          state={{ product: p.name }}
          className="product-inquiry"
        >
          Send inquiry <ArrowRight size={16} />
        </Link>
      </div>

    </article>
  );
}


// =====================================================
// 10. INQUIRY FORM
// =====================================================

function InquiryForm({ initial = '' }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    product: initial,
    location: '',
    message: ''
  });


  const update = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  };


  return (
    <form
      className="quote-form"
      onSubmit={(e) => {
        e.preventDefault();
        sendWhatsApp(form);
      }}
    >

      <label>
        Your Name *

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={update}
          required
          placeholder="Enter your name"
        />
      </label>


      <label>
        Mobile number *

        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={update}
          required
          pattern="[0-9+() -]{10,}"
          placeholder="Enter mobile number"
        />
      </label>


      <label>
        Product required

        <select
          name="product"
          value={form.product}
          onChange={update}
        >
          <option value="">Select a product</option>

          {products.map((p) => (
            <option key={p.name} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>
      </label>


      <label className="full">
        Delivery location

        <input
          type="text"
          name="location"
          value={form.location}
          onChange={update}
          placeholder="City / area"
        />
      </label>


      <label className="full">
        Message

        <textarea
          name="message"
          value={form.message}
          onChange={update}
          rows="4"
          placeholder="Tell us about your requirement"
        />
      </label>


      <button
        className="btn btn-yellow full"
        type="submit"
      >
        <MessageCircle size={17} />
        Send inquiry via WhatsApp
      </button>


      <small className="form-note">
        Submitting opens WhatsApp with your enquiry.
        You can review and send it there.
      </small>

    </form>
  );
}


// =====================================================
// 11. AUTOMATIC VIDEO SLIDER
// =====================================================

const videoItems = [
  {
    src: videos.featured,
    title: 'Inside PN Enterprises',
    description:
      'Explore our business activities and construction material operations.'
  },
  {
    src: videos.manufacturing,
    title: 'Fly Ash Brick Manufacturing',
    description:
      'A closer look at our brick manufacturing process.'
  }
];


function VideoSlider() {
  const [active, setActive] = useState(0);


  // Automatically change video every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % videoItems.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);


  const next = () => {
    setActive((prev) => (prev + 1) % videoItems.length);
  };


  const previous = () => {
    setActive((prev) =>
      (prev - 1 + videoItems.length) % videoItems.length
    );
  };


  return (
    <div className="video-slider">

      <div className="video-slider-track">

        {videoItems.map((video, index) => (
          <div
            className={`video-slide ${
              active === index ? 'active' : ''
            }`}
            key={video.title}
          >

            {active === index && (
              <video
                src={video.src}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              />
            )}


            <div className="video-slide-overlay">
              <h3>{video.title}</h3>
              <p>{video.description}</p>
            </div>

          </div>
        ))}

      </div>


      <div className="video-slider-controls">

        <button
          type="button"
          onClick={previous}
          aria-label="Previous video"
        >
          ←
        </button>


        <span>
          0{active + 1} / 0{videoItems.length}
        </span>


        <button
          type="button"
          onClick={next}
          aria-label="Next video"
        >
          →
        </button>

      </div>

    </div>
  );
}


// =====================================================
// 12. HOME PAGE
// =====================================================

function Home() {
  return (
    <>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-grid" />

        <div className="container hero-inner">

          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >

            <div className="section-label text-yellow-400">
              <span />
              YOUR FOUNDATION. OUR COMMITMENT.
            </div>


            <h1>
              Building stronger
              <br />
              <em>together.</em>
            </h1>


            <p>
              PN Enterprises is a fly ash bricks manufacturer and
              building material supplier, supporting construction
              projects with quality materials and dependable service.
            </p>


            <div className="hero-buttons">

              <Link to="/products" className="btn btn-yellow">
                Explore products <ArrowUpRight />
              </Link>

              <Link to="/contact" className="btn btn-outline">
                Send an inquiry <ArrowRight />
              </Link>

              <a
                href="/quotation.pdf"
                download="PN-Enterprises-Quotation.pdf"
                className="btn btn-outline"
              >
                Download Quotation <ArrowDownToLine />
              </a>

            </div>


            <div className="hero-proof">

              <div className="proof-icon">
                <ShieldCheck />
              </div>

              <div>
                <b>Manufacturer & building material supplier</b>

                <span>
                  Serving project and bulk material requirements
                </span>
              </div>

            </div>

          </motion.div>


          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="hero-image">
              <img
                src={images.hero}
                alt="PN Enterprises construction site"
              />
            </div>


            <div className="image-stamp">
              <span>BUILT ON</span>
              <b>TRUST.</b>
              <i>DELIVERED WITH PURPOSE.</i>
            </div>


            <div className="floating-card">

              <span className="floating-icon">
                <Factory />
              </span>

              <div>
                <b>PN Enterprises</b>
                <small>Materials for stronger builds</small>
              </div>

            </div>

          </motion.div>

        </div>


        <div className="container hero-bottom">
          <span>
            FLY ASH BRICKS · CEMENT · SAND · AGGREGATE
          </span>

          <span>MAHARASHTRA, INDIA</span>
        </div>

      </section>


      {/* TRUST STRIP */}

      <section className="trust-strip">
        <div className="container trust-grid">

          {[
            [Factory, 'Manufacturer & dealer'],
            [ShieldCheck, 'Quality-focused supply'],
            [Truck, 'Bulk order support'],
            [HardHat, 'Project-ready service']
          ].map(([Icon, text]) => (

            <div className="trust-item" key={text}>
              <Icon />
              <span>{text}</span>
            </div>

          ))}

        </div>
      </section>


      {/* FEATURED VIDEO SLIDER */}

      <section className="section-pad">
        <div className="container">

          <div className="section-heading">

            <div>
              <div className="section-label">
                <span />
                INSIDE PN ENTERPRISES
              </div>

              <h2>
                See our work
                <br />
                <em>in action.</em>
              </h2>
            </div>


            <p>
              Explore our business activities, materials and
              manufacturing work through these featured videos.
            </p>

          </div>


          <VideoSlider />


          <div className="center-action">
            <Link to="/about" className="btn btn-dark">
              Know more about us <ArrowRight />
            </Link>
          </div>

        </div>
      </section>


      {/* PRODUCT PREVIEW */}

      <section className="section-pad">
        <div className="container">

          <div className="section-heading">

            <div>
              <div className="section-label">
                <span />
                OUR PRODUCT RANGE
              </div>

              <h2>
                Quality bricks for
                <br />
                <em>stronger foundations.</em>
              </h2>
            </div>


            <p>
              Explore our brick products. We also supply cement,
              sand, aggregates and other construction materials.
            </p>

          </div>


          <div className="product-grid">

            {products
              .filter((p) => p.hasImage)
              .map((p) => (
                <ProductCard key={p.name} p={p} />
              ))}

          </div>


          <div className="center-action">
            <Link to="/products" className="btn btn-dark">
              View complete catalogue <ArrowRight />
            </Link>
          </div>

        </div>
      </section>


      {/* OWNER INTRODUCTION */}

      <section className="owner-band">
        <div className="container owner-band-inner">

          <div>
            <div className="section-label text-yellow-400">
              <span />
              A PERSONAL COMMITMENT
            </div>

            <h2>
              Guided by <em>Pradeep Yadav.</em>
            </h2>

            <p>
              Our focus is on building lasting relationships through
              dependable materials, clear communication and
              customer-first service.
            </p>
          </div>


          <Link to="/about" className="btn btn-yellow">
            Meet the business <ArrowUpRight />
          </Link>

        </div>
      </section>


      {/* FINAL CTA */}

      <section className="section-pad">
        <div className="container mini-cta">

          <div>
            <div className="section-label">
              <span />
              HAVE A PROJECT IN MIND?
            </div>

            <h2>Tell us what you need.</h2>

            <p>
              Share your requirement and our team will connect
              with you on WhatsApp.
            </p>
          </div>


          <Link to="/contact" className="btn btn-yellow">
            Send inquiry <ArrowUpRight />
          </Link>

        </div>
      </section>

    </>
  );
}


// =====================================================
// 13. ABOUT US PAGE
// =====================================================

function About() {
  return (
    <>

      <PageHero
        eyebrow="ABOUT PN ENTERPRISES"
        title={
          <>
            Building trust
            <br />
            <em>through quality.</em>
          </>
        }
        sub="A manufacturer and supplier of construction materials, focused on dependable products and long-term customer relationships."
        image={images.about}
      />


      {/* ABOUT BUSINESS */}

      <section className="section-pad">
        <div className="container about-grid">

          <div>
            <div className="section-label">
              <span />
              OUR STORY
            </div>

            <h2>
              Strong foundations start with
              <em> the right partner.</em>
            </h2>
          </div>


          <div className="about-copy">

            <p>
              PN Enterprises is a fly ash bricks manufacturer and
              building material supplier based in Bhiwandi,
              Maharashtra. The business supplies essential
              construction materials including fly ash bricks,
              cement, sand, aggregates and other building materials.
            </p>


            <p>
              Under the guidance of proprietor
              <strong> Mr. Pradeep Yadav</strong>, PN Enterprises aims
              to support contractors, builders, developers and
              individual customers with responsive service and
              material supply coordination.
            </p>


            <p>
              Our approach is straightforward: understand the
              requirement, communicate clearly and work towards
              reliable supply for every project.
            </p>


            <div className="gst-card">
              <span>GST IDENTIFICATION NUMBER</span>
              <b>{GSTIN}</b>
            </div>

          </div>

        </div>
      </section>


      {/* MANUFACTURING VIDEO */}

      <section className="section-pad">
        <div className="container">

          <div className="section-heading">

            <div>
              <div className="section-label">
                <span />
                OUR MANUFACTURING
              </div>

              <h2>
                From our facility
                <br />
                <em>to your project.</em>
              </h2>
            </div>


            <p>
              Get a closer look at our brick manufacturing
              activities and the work behind our products.
            </p>

          </div>


          <div
            style={{
              maxWidth: '950px',
              margin: '0 auto'
            }}
          >
            <VideoCard
              src={videos.manufacturing}
              title="Fly Ash Brick Manufacturing"
              description="Watch our manufacturing activities at PN Enterprises."
              featured={true}
            />
          </div>

        </div>
      </section>


      {/* PROPRIETOR */}

      <section className="owner-highlight">
        <div className="container owner-highlight-inner">

          <img
            src="/assets/logo.jpg"
            alt="PN Enterprises Logo"
            className="brand-logo"
            height={75}
            width={75}
          />


          <div>
            <div className="section-label text-yellow-400">
              <span />
              PROPRIETOR
            </div>

            <h2>Pradeep Yadav</h2>

            <p>
              Leading PN Enterprises with a commitment to quality
              materials, dependable service and lasting business
              relationships.
            </p>
          </div>

        </div>
      </section>


      {/* MISSION AND VISION */}

      <section className="section-pad">
        <div className="container vision-grid">

          <div>
            <Target />
            <h3>Our Mission</h3>

            <p>
              To supply construction materials with a focus on
              quality, responsive service and customer satisfaction.
            </p>
          </div>


          <div>
            <Award />
            <h3>Our Vision</h3>

            <p>
              To build trusted relationships and contribute to
              stronger, more dependable construction projects.
            </p>
          </div>

        </div>
      </section>

    </>
  );
}


// =====================================================
// 14. PRODUCTS PAGE
// =====================================================

function Products() {
  const [filter, setFilter] = useState('All');

  const categories = [
    'All',
    'Bricks & Blocks',
    'Cement',
    'Sand & Aggregate',
    'Other Materials'
  ];


  const shown = filter === 'All'
    ? products
    : products.filter((p) => p.category === filter);


  return (
    <>

      <PageHero
        eyebrow="OUR PRODUCTS"
        title={
          <>
            Construction materials
            <br />
            <em>for your needs.</em>
          </>
        }
        sub="Explore the range of materials supplied by PN Enterprises. Send an enquiry for availability and delivery details."
        image={images.products}
      />


      <section className="section-pad products-section">
        <div className="container">

          <div className="filter-tabs">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={
                  filter === category
                    ? 'filter active'
                    : 'filter'
                }
              >
                {category}
              </button>
            ))}
          </div>


          <div className="product-grid">
            {shown.map((p) => (
              <ProductCard key={p.name} p={p} />
            ))}
          </div>


          <p className="catalog-note">
            Product specifications and availability can be discussed
            directly with our team. No online prices or checkout.
          </p>

        </div>
      </section>

    </>
  );
}


// =====================================================
// 15. WHY CHOOSE US PAGE
// =====================================================

function WhyUs() {
  const items = [
    [
      Award,
      'Quality-focused approach',
      'We aim to provide dependable construction materials suited to project requirements.'
    ],
    [
      Factory,
      'Manufacturing & supply',
      'A combination of fly ash brick manufacturing and building material supply.'
    ],
    [
      Truck,
      'Bulk & project support',
      'Discuss quantities, delivery locations and timelines with our team.'
    ],
    [
      MessageCircle,
      'Direct communication',
      'Speak directly with PN Enterprises about your material requirements.'
    ],
    [
      Package,
      'Product range',
      'Source key construction essentials through one business contact.'
    ],
    [
      ShieldCheck,
      'Customer relationships',
      'We value clear commitments and long-term customer trust.'
    ]
  ];


  return (
    <>

      <PageHero
        eyebrow="WHY CHOOSE US"
        title={
          <>
            Your reliable
            <br />
            <em>construction partner.</em>
          </>
        }
        sub="A practical, service-first approach to construction material manufacturing and supply."
        image={images.contact}
        downloadUrl="/quotation.pdf"
      />


      {/* VIDEO SECTION */}

      <section className="section-pad">
        <div className="container">

          <div className="section-heading">

            <div>
              <div className="section-label">
                <span />
                INSIDE PN ENTERPRISES
              </div>

              <h2>
                See our work
                <br />
                <em>in action.</em>
              </h2>
            </div>


            <p>
              Explore our business activities, materials and
              manufacturing work through these featured videos.
            </p>

          </div>


          <VideoSlider />


          <div className="center-action">
            <Link to="/about" className="btn btn-dark">
              Know more about us <ArrowRight />
            </Link>
          </div>

        </div>
      </section>


      {/* WHY CHOOSE US */}

      <section className="section-pad">
        <div className="container">

          <div className="section-heading">

            <div>
              <div className="section-label">
                <span />
                THE PN APPROACH
              </div>

              <h2>
                What matters on
                <br />
                <em>every project.</em>
              </h2>
            </div>


            <p>
              We focus on the fundamentals that help construction
              work move forward: materials, communication and
              coordinated supply.
            </p>

          </div>


          <div className="reasons-grid">

            {items.map(([Icon, title, description], index) => (
              <motion.article
                className="reason-card"
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >

                <span className="reason-icon">
                  <Icon />
                </span>

                <small>0{index + 1}</small>

                <h3>{title}</h3>

                <p>{description}</p>

              </motion.article>
            ))}

          </div>

        </div>
      </section>


      {/* CTA */}

      <section className="owner-band">
        <div className="container owner-band-inner">

          <div>
            <div className="section-label text-yellow-400">
              <span />
              LET'S BUILD TOGETHER
            </div>

            <h2>
              Need materials for your next project?
            </h2>

            <p>
              Send us your requirement and our team will follow up.
            </p>
          </div>


          <Link to="/contact" className="btn btn-yellow">
            Send inquiry <ArrowUpRight />
          </Link>

        </div>
      </section>

    </>
  );
}


// =====================================================
// 16. CONTACT PAGE
// =====================================================

function Contact() {
  const location = useLocation();

  const product = location.state?.product || '';


  return (
    <>

      <PageHero
        eyebrow="CONTACT PN ENTERPRISES"
        title={
          <>
            Let's discuss
            <br />
            <em>your requirement.</em>
          </>
        }
        sub="Get in touch for product enquiries, bulk requirements and construction material supply."
        image={images.contact}
      />


      <section className="section-pad contact-page">
        <div className="container contact-grid">


          {/* CONTACT DETAILS */}

          <div>

            <div className="section-label">
              <span />
              GET IN TOUCH
            </div>


            <h2>
              We're here
              <br />
              <em>to help.</em>
            </h2>


            <p className="muted">
              Reach PN Enterprises directly or send your requirement
              through the enquiry form. Your form opens WhatsApp
              with the details pre-filled.
            </p>


            <div className="contact-details">

              <a href={`tel:${PHONE}`}>
                <span>
                  <Phone />
                </span>

                <div>
                  <small>CALL / MOBILE</small>
                  <b>+91 80806 13209</b>
                </div>
              </a>


              <a
                href={`https://wa.me/${WA}`}
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  <MessageCircle />
                </span>

                <div>
                  <small>WHATSAPP</small>
                  <b>Chat with PN Enterprises</b>
                </div>
              </a>


              <div>
                <span>
                  <MapPin />
                </span>

                <div>
                  <small>BUSINESS / FACTORY ADDRESS</small>
                  <b>{address}</b>
                </div>
              </div>


              <div>
                <span>
                  <Mail />
                </span>

                <div>
                  <small>GSTIN</small>
                  <b>{GSTIN}</b>
                </div>
              </div>

            </div>

          </div>


          {/* CONTACT FORM */}

          <div className="contact-form-panel">

            <div className="panel-top">
              <span>PN / ENQUIRIES</span>

              <span className="live-dot">
                ● WHATSAPP ENQUIRY
              </span>
            </div>


            <h3>Send an enquiry</h3>


            <p>
              Fill in your details. WhatsApp will open so you can
              review and send your message.
            </p>


            <InquiryForm initial={product} />

          </div>

        </div>
      </section>

    </>
  );
}


// =====================================================
// 17. MAIN APPLICATION SHELL
// =====================================================

function AppShell() {
  return (
    <>

      <Header />


      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/why-us"
          element={<WhyUs />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

      </Routes>


      <Footer />


      {/* FLOATING WHATSAPP BUTTON */}

      <a
        className="whatsapp-float"
        href={`https://wa.me/${WA}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        <MessageCircle />
      </a>

    </>
  );
}


// =====================================================
// 18. APPLICATION ENTRY POINT
// =====================================================

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
