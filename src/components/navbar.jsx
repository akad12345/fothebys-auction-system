import { Link } from 'react-router-dom'



function Navbar() {
    return (
        <nav className="bg-navy border-b border-gold">

            <div className="flex items-center justify-between px-8 py-5">

                <div>
                    <h1 className="text-2xl font-serif font-bold text-gold">
                        FOTHEBY'S
                    </h1>

                    <p className="text-xs tracking-widest text-muted">
                        FINE ART & AUCTIONS
                    </p>
                </div>

                <div className="hidden md:flex items-center gap-8 text-silver">

                    <a href="/" className="hover:text-gold">
                        Home
                    </a>

                    <a href="/auctions" className="hover:text-gold">
                        Auctions
                    </a>

                    <a href="/catalogue" className="hover:text-gold ">
                        Catalogue
                    </a>

                    <a href="/contact" className="hover:text-gold ">
                        Contact
                    </a>

                    <a href="/login" className="border border-gold text-gold px-5 py-2 rounded hover:bg-gold hover:text-midnight">
                        Login
                    </a>

                </div>

            </div>

        </nav>
    )
}

export default Navbar