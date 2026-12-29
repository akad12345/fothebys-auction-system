function AuctionCard({ title, category, date, location, image }) {
    return (
        <div className="bg-navy rounded-lg overflow-hidden">

            <img
                src={image}
                alt={title}
                className="w-full h-56 object-cover"
            />

            <div className="p-6">

                <p className="text-gold text-sm uppercase">
                    {category}
                </p>

                <h2 className="text-2xl font-serif text-silver mt-2">
                    {title}
                </h2>

                <p className="text-muted mt-3">
                    {date}
                </p>

                <p className="text-muted">
                    {location}
                </p>

                <a href="/auctions"
                    className="inline-block text-gold mt-5 hover:underline">
                    View Auction →
                </a>

            </div>

        </div>
    )
}

export default AuctionCard