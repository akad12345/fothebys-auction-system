import { useParams, Link } from 'react-router-dom'
import artworks from '../data/artworks.js'
import { useState } from 'react'


function ArtworkDetails() {

    const { id } = useParams()
    const [activeTab, setActiveTab] = useState("description")

    const artwork = artworks.find((item) => item.id === Number(id))

    // Handle invalid artwork IDs
    if (!artwork) {
        return (
            <main className="min-h-screen p-12 text-center">

                <h1 className="text-3xl font-serif text-gold">
                    Artwork Not Found
                </h1>

                <Link
                    to="/catalogue"
                    className="inline-block text-muted hover:text-gold mt-6"
                >
                    Back to Catalogue
                </Link>

            </main>
        )
    }

    return (
        <main className="bg-midnight min-h-screen px-8 py-12">

            <div className="max-w-7xl mx-auto">

                {/* Breadcrumb navigation */}

                <nav
                    className="flex flex-wrap items-center gap-3 text-sm mb-8"
                    aria-label="Breadcrumb"
                >

                    <Link to="/" className="text-muted hover:text-gold">
                        Home
                    </Link>

                    <span className="text-muted">/</span>

                    <Link
                        to="/catalogue"
                        className="text-muted hover:text-gold"
                    >
                        Catalogue
                    </Link>

                    <span className="text-muted">/</span>

                    <span className="text-gold" aria-current="page">
                        Lot {artwork.lotNumber}
                    </span>

                </nav>

                {/* Two-column layout */}

                <div className="flex flex-col gap-8">

                    {/* Left column - Artwork image */}

                    <div>

                        <img
                            className="w-full h-auto rounded-lg"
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

                        {/* Estimated value */}

                        <div className="border-t border-muted/30 mt-6 pt-6">

                            <p className="text-muted text-sm">
                                Estimated Value
                            </p>

                            <p className="text-gold text-3xl font-semibold mt-2">
                                £{artwork.lowerEstimate.toLocaleString('en-GB')}
                                {' - '}
                                £{artwork.upperEstimate.toLocaleString('en-GB')}
                            </p>

                        </div>

                        {/* Artwork category */}

                        <div className="mt-6 border-t border-muted/30 pt-6">

                            <h2 className="text-gold text-xl font-semibold mb-2">
                                Category
                            </h2>

                            <p className="text-muted">
                                {artwork.category}
                            </p>

                        </div>

                        {/* Contact link */}
                        <Link
                            to="/contact"
                            className="block text-center bg-gold text-midnight font-semibold rounded-lg py-3 mt-8 hover:opacity-90"
                        >
                            Enquire About This Lot
                        </Link>
                    </div>
                    <div className="mt-10 bg-navy rounded-lg p-6">

                        <div className="flex flex-wrap gap-6 border-b border-muted/30">

                            {[
                                ["description", "Description"],
                                ["provenance", "Provenance"],
                                ["auction", "Auction Details"]
                            ].map(([value, label]) => (

                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => setActiveTab(value)}
                                    className={`pb-4 cursor-pointer transition-colors ${activeTab === value
                                        ? "text-gold border-b-2 border-gold"
                                        : "text-muted hover:text-gold"
                                        }`}
                                >
                                    {label}
                                </button>

                            ))}

                        </div>

                        <div className="mt-6 text-muted leading-relaxed">

                            {activeTab === "description" && (
                                <div>
                                    <h2 className="text-xl text-gold mb-3">
                                        Artwork Description
                                    </h2>

                                    <p>
                                        {artwork.description || "Description currently unavailable."}
                                    </p>
                                </div>
                            )}

                            {activeTab === "provenance" && (
                                <div>
                                    <h2 className="text-xl text-gold mb-3">
                                        Provenance
                                    </h2>

                                    <p>
                                        {artwork.provenance || "Provenance information currently unavailable."}
                                    </p>
                                </div>
                            )}

                            {activeTab === "auction" && (
                                <div>
                                    <h2 className="text-xl text-gold mb-3">
                                        Auction Details
                                    </h2>

                                    <p>Lot Number: {artwork.lotNumber}</p>
                                    <p>Category: {artwork.category}</p>
                                    <p>Date: {artwork.auctionDate || "To be confirmed"}</p>
                                    <p>Venue: {artwork.venue || "To be confirmed"}</p>
                                </div>
                            )}

                        </div>

                    </div>
                </div>

            </div>

        </main>
    )
}

export default ArtworkDetails