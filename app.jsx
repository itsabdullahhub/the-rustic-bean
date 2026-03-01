const { useState, useEffect } = React;

// --- Components ---

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <a href="#" className="logo">
                    <i className='bx bxs-coffee-bean'></i>
                    The Rustic Bean
                </a>
                <ul className="nav-links">
                    <li><a href="#home" className="active">Home</a></li>
                    <li><a href="#about">Our Story</a></li>
                    <li><a href="#menu">Menu</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>
        </nav>
    );
};

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-bg"></div>
            <div className="hero-overlay"></div>
            <div className="container">
                <div className="hero-content">
                    <h1 className="hero-title">Experience the Art of Comfort</h1>
                    <p className="hero-subtitle">Artisan coffee, hearty meals, and a cozy atmosphere carefully crafted for your perfect moments.</p>
                    <div className="hero-buttons">
                        <a href="#menu" className="btn btn-primary">View Menu</a>
                        <a href="#about" className="btn btn-outline">Our Story</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-content">
                        <h2>Rooted in Tradition,<br />Brewed with Passion</h2>
                        <p>Welcome to The Rustic Bean, where every cup tells a story and every meal is a celebration of local, seasonal ingredients. Founded in 2018, we envisioned a space that feels like an extension of your own living room—warm, inviting, and full of life.</p>
                        <p>Our beans are ethically sourced and roasted in-house to ensure the freshest, most robust flavors. From our signature sourdough toasts to our hearty woodland stews, every item on our menu is designed to comfort your soul and delight your palate.</p>
                        <a href="#menu" className="btn btn-primary" style={{ marginTop: '1rem' }}>Discover Our Offerings</a>
                    </div>
                    <div className="about-img">
                        <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" alt="Rustic Cafe Interior" />
                    </div>
                </div>
            </div>
        </section>
    );
};

const Menu = () => {
    const menuItems = [
        {
            id: 1,
            title: "Truffle Mushroom Toast",
            price: "$14",
            desc: "Wild mushrooms, truffle oil, and ricotta on toasted house-made sourdough.",
            img: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=1910&auto=format&fit=crop",
            tags: ["V", "Signature"]
        },
        {
            id: 2,
            title: "Heritage Roast Beef Sandwich",
            price: "$18",
            desc: "Slow-roasted beef, caramelized onions, horseradish cream, arugula.",
            img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop",
            tags: ["Hearty"]
        },
        {
            id: 3,
            title: "Artisan Pour-Over Coffee",
            price: "$6",
            desc: "Single-origin beans curated weekly, masterfully brewed to order.",
            img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop",
            tags: ["Brew"]
        },
        {
            id: 4,
            title: "Rustic Berry Galette",
            price: "$9",
            desc: "Seasonal mixed berries wrapped in a flaky, buttery crust served warm.",
            img: "https://images.unsplash.com/photo-1543508282-5c1f427f023f?q=80&w=1915&auto=format&fit=crop",
            tags: ["Sweet", "V"]
        }
    ];

    return (
        <section id="menu" className="menu">
            <div className="container">
                <div className="section-header">
                    <h2>Featured Selections</h2>
                    <p>A taste of our seasonal specialties.</p>
                </div>
                <div className="menu-grid">
                    {menuItems.map(item => (
                        <div key={item.id} className="menu-item">
                            <div className="menu-item-img">
                                <img src={item.img} alt={item.title} />
                            </div>
                            <div className="menu-item-content">
                                <div className="menu-item-header">
                                    <h3 className="menu-item-title">{item.title}</h3>
                                    <span className="menu-item-price">{item.price}</span>
                                </div>
                                <p className="menu-item-desc">{item.desc}</p>
                                <div className="menu-item-tags">
                                    {item.tags.map(tag => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3><i className='bx bxs-coffee-bean' style={{ marginRight: '10px', color: 'var(--primary-color)' }}></i>The Rustic Bean</h3>
                        <p>Crafting comfort through quality coffee and hearty food in a welcoming atmosphere. Your second home away from home.</p>
                        <div className="social-links">
                            <a href="#"><i className='bx bxl-facebook'></i></a>
                            <a href="#"><i className='bx bxl-instagram'></i></a>
                            <a href="#"><i className='bx bxl-twitter'></i></a>
                        </div>
                    </div>

                    <div className="footer-contact">
                        <h4>Find Us Location</h4>
                        <ul>
                            <li>
                                <i className='bx bx-map'></i>
                                <span>123 Heritage Lane,<br />Old Town Square, NY 10012</span>
                            </li>
                            <li>
                                <i className='bx bx-phone'></i>
                                <span>(555) 123-4567</span>
                            </li>
                            <li>
                                <i className='bx bx-envelope'></i>
                                <span>hello@therusticbean.com</span>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-hours">
                        <h4>Opening Hours</h4>
                        <ul>
                            <li>
                                <i className='bx bx-time'></i>
                                <div>
                                    <strong style={{ display: 'block', color: 'var(--secondary-color)' }}>Mon - Fri:</strong>
                                    <span>7:00 AM - 6:00 PM</span>
                                </div>
                            </li>
                            <li>
                                <i className='bx bx-time'></i>
                                <div>
                                    <strong style={{ display: 'block', color: 'var(--secondary-color)' }}>Sat - Sun:</strong>
                                    <span>8:00 AM - 4:00 PM</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} The Rustic Bean Cafe & Bistro. All rights reserved. Designed with passion.</p>
                </div>
            </div>
        </footer>
    );
};

// --- Main App Component ---

const App = () => {
    return (
        <div className="app-container">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Menu />
            </main>
            <Footer />
        </div>
    );
};

// Render the application
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
