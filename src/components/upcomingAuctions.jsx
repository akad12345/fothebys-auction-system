import AuctionCard from './AuctionCard.jsx'

import paintings from '../assets/paintings.jpg'
import sculptures from '../assets/sculptures.jpg'
import decorative from '../assets/decorative.jpg'

function UpcomingAuctions() {

    const auctions = [
        {
            id: 1,
            title: "European Paintings",
            category: "Paintings",
            date: "18 January 2027",
            location: "London",
            image: paintings
        },
        {
            id: 2,
            title: "Classical Sculptures",
            category: "Sculptures",
            date: "20 January 2027",
            location: "London",
            image: sculptures
        },
        {
            id: 3,
            title: "Decorative Collections",
            category: "Decorative Art",
            date: "23 January 2027",
            location: "London",
            image: decorative
        }
    ]

    return (
        <section className="bg-midnight px-8 py-12">

            <div className="max-w-7xl mx-auto">

                <p className="text-gold uppercase tracking-widest">
                    Explore Our Collections
                </p>

                <h2 className="text-4xl font-serif text-silver mt-3">
                    Upcoming Auctions
                </h2>

                <p className="text-muted mt-3">
                    Discover our forthcoming auction events.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">

                    {auctions.map((auction) => (
                        <AuctionCard
                            key={auction.id}
                            title={auction.title}
                            category={auction.category}
                            date={auction.date}
                            location={auction.location}
                            image={auction.image}
                        />
                    ))}

                </div>

            </div>

        </section>
    )
}

export default UpcomingAuctions