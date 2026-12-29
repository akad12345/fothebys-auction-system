import heroArt from '../assets/hero-art.jpg'

function Hero() {
    return (
        <section className="bg-midnight px-8 py-8">

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                <div>
                    <p className="text-gold tracking-widest uppercase">
                        The Art of Collecting
                    </p>

                    <h1 className="text-5xl font-serif text-silver mt-6">
                        Exceptional Art.
                        <span className="block text-gold">
                            Timeless Value.
                        </span>
                    </h1>

                    <p className="text-muted text-lg mt-6 max-w-xl">
                        Discover extraordinary collections and
                        explore our upcoming auctions.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-8">

                        <a href="/catalogue"
                            className="bg-gold text-midnight px-6 py-3 rounded">
                            Explore Catalogue
                        </a>

                        <a href="/auctions"
                            className="border border-gold text-gold px-6 py-3 rounded">
                            View Auctions
                        </a>

                    </div>
                </div>

                <div>
                   <img
    src={heroArt}
    alt="Washington Crossing the Delaware by Emanuel Leutze"
    className="w-full h-auto rounded-lg"
/>
                </div>

            </div>

        </section>
    )
}

export default Hero