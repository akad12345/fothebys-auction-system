import UpcomingAuctions from "../components/upcomingAuctions";

function Auctions() {
    return (
        <main className="bg-midnight min-h-screen">

            <section className="max-w-7xl mx-auto px-8 pt-12">

                <p className="text-gold tracking-widest text-sm">
                    Discover Our Upcoming Auctions
                </p>

                <h1 className="text-5xl font-serif mt-4">
                    Upcoming Auctions
                </h1>

                <p className="text-muted mt-4">
                    Explore our upcoming auctions and discover a curated selection of exceptional artworks available for bidding.
                    exceptional collections of art, antiques, and collectibles. Join us for an unforgettable experience as we present a diverse range of items for auction.
                </p>
                </section>
                {/* Upcoming Auctions Section */}
                <UpcomingAuctions />

              </main>  
                )

}
export default Auctions