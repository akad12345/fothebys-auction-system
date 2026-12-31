import { Link } from 'react-router-dom'

function ArtworkCard({ artwork }) {
    return (
        <div className="bg-navy rounded-lg overflow-hidden border border-muted/20 hover:border-gold transition-colors">

            <img
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-64 object-cover"
            />

            <div className="p-6">

                <p className="text-gold text-sm tracking-widest">
                    LOT {artwork.lotNumber}
                </p>

                <h2 className="text-2xl font-serif text-silver mt-2">
                    {artwork.title}
                </h2>

                <p className="text-muted mt-2">
                    {artwork.artist}
                </p>

                <p className="text-muted text-sm mt-2">
                    {artwork.category}
                </p>

                <div className="border-t border-muted/20 mt-4 pt-4">

                    <p className="text-muted text-sm">
                        Estimated Value
                    </p>

                    <p className="text-gold font-semibold mt-1">
                        £{artwork.lowerEstimate.toLocaleString('en-GB')}
                        {' – '}
                        £{artwork.upperEstimate.toLocaleString('en-GB')}
                    </p>

                </div>

                <Link
                    to={`/artwork/${artwork.id}`}
                    className="inline-block text-gold mt-5 hover:underline"
                >
                    View Details →
                </Link>

            </div>
        </div>
    )
}

export default ArtworkCard