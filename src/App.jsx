
import React, { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useNavigate
} from 'react-router-dom';

import { motion } from 'motion/react';

import {
  BrickWall,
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
  Users,
  Target,
  Mail
} from 'lucide-react';


const WA = '919369782703';

const address = 'Plot No. 734, S/N 3/6, Waghiwali Village, Vishwabharati Phata, Bhiwandi–Wada Road, Bhiwandi, Maharashtra – 421302';


const products = [
  {
    name: 'Fly Ash Bricks',
    category: 'Bricks & Blocks',
    desc: 'Durable fly ash bricks manufactured for dependable masonry and construction.',
    img: 'https://res.cloudinary.com/mkgo69bh/image/upload/v1797439860/1797439763620.jpg'
  },
  {
    name: 'Cement',
    category: 'Cement',
    desc: 'Cement options for a wide range of construction and infrastructure needs.',
    img: 'https://res.cloudinary.com/mkgo69bh/image/upload/v1797440147/Blog-18.jpg'
  },
  {
    name: 'Construction Sand',
    category: 'Sand & Aggregate',
    desc: 'Construction sand for masonry, concrete and other site requirements.',
    img: 'https://res.cloudinary.com/mkgo69bh/image/upload/v1797438830/1797412117534.jpg'
  },
  {
    name: 'Stone Aggregate',
    category: 'Sand & Aggregate',
    desc: 'Aggregates for concrete work, foundations and construction projects.',
    img: 'https://res.cloudinary.com/mkgo69bh/image/upload/v1797438830/1797412104559_2.jpg'
  },
  {
    name: 'BRICKs',
    category: 'Bricks & Blocks',
    desc: 'Building blocks for practical and efficient construction.',
    img: 'https://res.cloudinary.com/mkgo69bh/image/upload/v1797440149/IMG_cf556bac-c5df-47ad-bba4-0f5241d01ef5.jpg'
  },
  {
    name: 'Other Building Materials',
    category: 'Other Materials',
    desc: 'Tell us what your project needs and our team will assist with availability.',
    img: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=1000&q=85'
  }
];


function sendWhatsApp(data) {
  const msg = `Hello PN Enterprises, I would like to make an enquiry.
Name: ${data.name}
Mobile: ${data.phone}
Product: ${data.product || 'General enquiry'}
Location: ${data.location || 'Not specified'}
Message: ${data.message || 'Please contact me.'}`;

  window.open(
    `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,
    '_blank',
    'noopener,noreferrer'
  );
}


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
              src="https://res.cloudinary.com/mkgo69bh/image/upload/v1797363258/Gold_and_Black_Minimalist_Construction_Company_Logo.png"
              height="100" width="100"
              alt="Building construction site"
            />
          <span>
            PN <b>ENTERPRISES</b>
            <small>BUILDING MATERIALS & SUPPLY</small>
          </span>
        </Link>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([n, p]) => (
            <NavLink
              end={p === '/'}
              to={p}
              key={p}
              onClick={() => setOpen(false)}
            >
              {n}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-phone" href="tel:+918080613209">
            <Phone size={15} />
            +91 80806 13209
          </a>

          <Link className="btn btn-yellow nav-quote" to="/contact">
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


function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-main">
          <Link to="/" className="brand footer-brand">
            <img
              src="https://res.cloudinary.com/mkgo69bh/image/upload/v1797363258/Gold_and_Black_Minimalist_Construction_Company_Logo.png"
              height="100" width="100"
              alt="Building construction site"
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
            © {new Date().getFullYear()} PN Enterprises. All rights reserved.
          </span>

          <span>GSTIN: 27BAPPY7113N1ZS</span>

          <Link to="/contact">Contact us</Link>
        </div>

      </div>
    </footer>
  );
}



function PageHero({ eyebrow, title, sub, image, downloadUrl }) {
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
              <ArrowUpRight size={18} />
            </a>
          )}

          <p>{sub}</p>
        </div>

        <img
          src={image}
          alt="Construction and building materials"
        />
      </div>
    </section>
  );
}



function InquiryForm({ initial = '' }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    product: initial,
    location: '',
    message: ''
  });

  const update = e => setForm({
    ...form,
    [e.target.name]: e.target.value
  });

  return (
    <form
      className="quote-form"
      onSubmit={e => {
        e.preventDefault();
        sendWhatsApp(form);
      }}
    >

      <label>
         """'Your Name *
        <input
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

          {products.map(p => (
            <option key={p.name}>{p.name}</option>
          ))}
        </select>
      </label>

      

      <label className="full">
        Delivery location
        <input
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

      <button className="btn btn-yellow full" type="submit">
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


function Home() {
  return (
    <>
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
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=90"
                alt="Building construction site"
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


      <section className="trust-strip">
        <div className="container trust-grid">

          {[
            [Factory, 'Manufacturer & dealer'],
            [ShieldCheck, 'Quality-focused supply'],
            [Truck, 'Bulk order support'],
            [HardHat, 'Project-ready service']
          ].map(([I, t]) => (
            <div className="trust-item" key={t}>
              <I />
              <span>{t}</span>
            </div>
          ))}

        </div>
      </section>


      <section className="section-pad">
        <div className="container">

          <div className="section-heading">
            <div>
              <div className="section-label">
                <span />
                OUR PRODUCT RANGE
              </div>

              <h2>
                Materials for every
                <br />
                <em>stage of the build.</em>
              </h2>
            </div>

            <p>
              Explore our core range of construction materials.
              Contact our team for product availability and project
              requirements.
            </p>
          </div>

          <div className="product-grid">
            {products.slice(0, 3).map(p => (
              <ProductCard key={p.name} p={p} />
            ))}
          </div>

          <div className="center-action">
            <Link to="/products" className="btn btn-dark">
              View all products <ArrowRight />
            </Link>
          </div>

        </div>
      </section>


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


function ProductCard({ p }) {
  return (
    <article className="product-card">

      <div className="product-photo">
        <img src={p.img} alt={p.name} />
        <span className="product-tag">{p.category}</span>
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
        image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85"
      />


      <section className="section-pad">
        <div className="container about-grid">

          <div>
            <div className="section-label">
              <span />
              OUR STORY
            </div>

            <h2>
              Strong foundations start with <em>the right partner.</em>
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
              <b>27BAPPY7113N1ZS</b>
            </div>
          </div>

        </div>
      </section>


      <section className="owner-highlight">
        <div className="container owner-highlight-inner">

          <div className="owner-avatar">
            <Users size={62} />
          </div>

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


function Products() {
  const [filter, setFilter] = useState('All');

  const cats = [
    'All',
    'Bricks & Blocks',
    'Cement',
    'Sand & Aggregate',
    'Other Materials'
  ];

  const shown = filter === 'All'
    ? products
    : products.filter(p => p.category === filter);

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
        image="https://res.cloudinary.com/mkgo69bh/image/upload/v1797438793/1797412471666_2.jpg"
  />


      <section className="section-pad products-section">
        <div className="container">

          <div className="filter-tabs">
            {cats.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={filter === c ? 'filter active' : 'filter'}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {shown.map(p => (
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
        image="https://res.cloudinary.com/mkgo69bh/image/upload/v1797438836/1797413536076.png"
        downloadUrl="/quotation.pdf"
      />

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
            {items.map(([I, t, d], i) => (
              <motion.article
                className="reason-card"
                key={t}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <span className="reason-icon">
                  <I />
                </span>

                <small>0{i + 1}</small>

                <h3>{t}</h3>

                <p>{d}</p>
              </motion.article>
            ))}
          </div>

        </div>
      </section>

      <section className="owner-band">
        <div className="container owner-band-inner">

          <div>
            <div className="section-label text-yellow-400">
              <span />
              LET'S BUILD TOGETHER
            </div>

            <h2>Need materials for your next project?</h2>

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



function Contact() {
  const navigate = useNavigate();

  const product = window.history.state?.usr?.product || '';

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
        image="https://res.cloudinary.com/mkgo69bh/image/upload/v1797438783/1797412198336.jpg"
      />


      <section className="section-pad contact-page">
        <div className="container contact-grid">

          <div>
            <div className="section-label">
              <span />
              GET IN TOUCH
            </div>

            <h2>
              We’re here
              <br />
              <em>to help.</em>
            </h2>

            <p className="muted">
              Reach PN Enterprises directly or send your requirement
              through the enquiry form. Your form opens WhatsApp
              with the details pre-filled.
            </p>


            <div className="contact-details">

              <a href="tel:+918080613209">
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
                  <b>27BAPPY7113N1ZS</b>
                </div>
              </div>

            </div>
          </div>


          <div className="contact-form-panel">

            <div className="panel-top">
              <span>PN / ENQUIRIES</span>
              <span className="live-dot">● WHATSAPP ENQUIRY</span>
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


function AppShell() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/why-us" element={<WhyUs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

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


export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
