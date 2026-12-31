import { useParams } from 'react-router-dom'
import artworks from '../data/artworks.js'

function ArtworkDetails() {

    const { id } = useParams()

    const artwork = artworks.find((item) => item.id === Number(id))

    if (!artwork) {
        return (
            <main className=" min-h-screen p-12  text-center">
                <h1 className="text-3xl font-serif text-gold">
                    Artwork Not Found
                </h1>
            </main>
        )
    }
    <img className="w-full max-w-lg rounded-lg mt-6"
        src={artwork.image} alt={artwork.title} />

    return (
        <main className="bg-midnight min-h-screen px-8 py-12">

            <div className="max-w-7xl mx-auto">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                    {/* Left column - Artwork image */}

                    <div>
                        <img className="w-full rounded-lg"
                            src={artwork.image}
                            alt={artwork.title}

                        />
                    </div>

                    {/* Right column - Artwork information */}

                    <div className="bg-navy rounded-lg p-8">

                        <p className="text-gold tracking-widest">
                            LOT {artwork.lotNumber}
                        </p>

                        <h1 className="text-4xl font-serif mt-4">
                            {artwork.title}
                        </h1>

                        <p className="text-muted mt-3">
                            {artwork.artist}
                        </p>
                        <div className="border-t border-muted/30 mt-6 pt-6">
                            <p className="text-muted text-sm">
                                Estimated Value

                            </p>
                            
                            <p className="text-gold text -3xl font-semibold mt-2">
                                £{artwork.lowerEstimate.toLocaleString('en-GB')} - £{artwork.upperEstimate.toLocaleString('en-GB')}
                            </p>
                        </div>
                        <div className="mt-6 border-t border-muted/30 pt-6">
                            <h1 className="text-gold text-xl font-semibold mb-2">
                                Category
                            </h1>
                            <p className="text-muted">
                                {artwork.category}
                            </p>
                        </div>
                    </div>
                </div>

            </div>S

        </main>
    )
}

export default ArtworkDetails