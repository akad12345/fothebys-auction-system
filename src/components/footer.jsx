function Footer() {
    return (
        <footer className="bg-navy border-t border-gold px-8 py-10">

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

                <div>
                    <h2 className="text-2xl font-serif text-gold">
                        FOTHEBY'S
                    </h2>

                    <p className="text-muted mt-3">
                        Exceptional Art. Timeless Value.
                    </p>
                </div>

                <div>
                    <h3 className="text-gold font-bold mb-4">
                        Quick Links
                    </h3>

                    <div className="flex flex-col gap-2 text-silver">
                        <a href="/" className="hover:text-gold">Home</a>
                        <a href="/auctions" className="hover:text-gold">Auctions</a>
                        <a href="/catalogue" className="hover:text-gold">Catalogue</a>
                        <a href="/login" className="hover:text-gold">Login</a>
                    </div>
                </div>

                <div>
                    <h3 className="text-gold font-bold mb-4">
                        Contact Us
                    </h3>

                    <p className="text-muted">London, United Kingdom</p>
                    <a href="/contact" className="text-silver hover:text-gold">
                        Get in touch
                    </a>
                </div>

            </div>

            <div className="border-t border-muted/30 mt-8 pt-6 text-center text-muted text-sm">
                © {new Date().getFullYear()} Fotheby's. All rights reserved.
            </div>

        </footer>
    )
}

export default Footer