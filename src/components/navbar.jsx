import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false)

    const links = [
        { name: "Home", path: "/" },
        { name: "Auctions", path: "/auctions" },
        { name: "Catalogue", path: "/catalogue" },
        { name: "Contact", path: "/contact" },
        { name: "Login", path: "/login" }
    ]

    return (
        <header className="bg-navy border-b border-gold/30">

            <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

                {/* Website logo */}

                <Link to="/" onClick={() => setMenuOpen(false)}>

                    <h1 className="text-gold text-2xl font-serif">
                        FOTHEBY'S
                    </h1>

                    <p className="text-muted text-xs tracking-widest">
                        FINE ART & AUCTIONS
                    </p>

                </Link>

                {/* Desktop navigation */}

                <nav className="hidden md:flex items-center gap-8">

                    {links.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="text-silver hover:text-gold transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}

                </nav>

                {/* Mobile menu button */}

                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-gold text-3xl"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

            </div>

            {/* Mobile navigation */}

            {menuOpen && (
                <nav
                    id="mobile-navigation"
                    className="md:hidden flex flex-col gap-5 px-8 pb-6"
                >

                    {links.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setMenuOpen(false)}
                            className="text-silver hover:text-gold"
                        >
                            {link.name}
                        </Link>
                    ))}

                </nav>
            )}

        </header>
    )
}

export default Navbar