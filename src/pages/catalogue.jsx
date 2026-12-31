import ArtworkCard from '../components/artworkCard.jsx'
import artworks from '../data/artworks.js'
import { useState } from 'react'

function Catalogue() {

    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("All")
    const [priceRange, setPriceRange] = useState("All")
    const [sortBy, setSortBy] = useState("default")

    const filteredArtworks = artworks.filter((artwork) => {


        const query = search.trim().toLowerCase()

        const matchesSearch = (
            artwork.title.toLowerCase().includes(query) ||
            artwork.artist.toLowerCase().includes(query) ||
            artwork.lotNumber.includes(query)
        )

        const matchesPrice =
            priceRange === "All" ||
            (priceRange === "under30" && artwork.lowerEstimate < 30000) ||
            (priceRange === "30to50" && artwork.lowerEstimate >= 30000 && artwork.lowerEstimate <= 50000) ||
            (priceRange === "over50" && artwork.lowerEstimate > 50000)
        const matchesCategory =
            category === "All" || artwork.category === category

        return matchesSearch && matchesCategory && matchesPrice

    })

    const sortedArtworks = [...filteredArtworks].sort((a, b) => {

        if (sortBy === "lowToHigh") {
            return a.lowerEstimate - b.lowerEstimate
        }

        if (sortBy === "highToLow") {
            return b.lowerEstimate - a.lowerEstimate
        }

        if (sortBy === "name") {
            return a.title.localeCompare(b.title)
        }

        return 0
    })


    return (
        <main className="bg-midnight min-h-screen px-8 py-12">

            <div className="max-w-7xl mx-auto">

                <p className="text-gold uppercase tracking-widest">
                    Discover Our Collections
                </p>

                <h1 className="text-3xl font-serif text-white mt-4">
                    Auction Catalogue
                </h1>

                <p className="text-muted mt-4">
                    Explore our collection of fine art,
                    sculptures and exceptional antiques.
                </p>

                <div className="mt-8">

                    <input className="w-1/2 bg-navy border border-muted/40 rounded-2xl p-4 border-gold   focus:outline-none focus:border-gold"

                        type="search"
                        placeholder="Search by artwork, artist or lot number..."
                        aria-label="Search auction catalogue"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />

                </div>

                <div className="flex flex-wrap gap-4 mt-4">
                    <select className="bg-navy border border-muted/40 rounded-2xl mt-4 p-4 border-gold   focus:outline-none focus:border-gold"
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Paintings">Paintings</option>
                        <option value="Sculptures">Sculptures</option>
                        <option value="Antiques">Antiques</option>
                    </select>

                    <select className="bg-navy border border-muted/40 rounded-2xl mt-4 p-4 border-gold   focus:outline-none focus:border-gold"
                        value={priceRange}
                        onChange={(event) => setPriceRange(event.target.value)}
                    >
                        <option value="All">All Price Ranges</option>
                        <option value="under30">Under £30,000</option>
                        <option value="30to50">£30,000 - £50,000</option>
                        <option value="over50">Over £50,000</option>
                    </select>

                    <select
                        className="bg-navy border border-muted/40 rounded-2xl mt-4 p-4 border-gold   focus:outline-none focus:border-gold"
                        value={sortBy}
                        onChange={(event) => setSortBy(event.target.value)}
                    >
                        <option value="default">Sort by: Default</option>
                        <option value="lowToHigh">Price: Low to High</option>
                        <option value="highToLow">Price: High to Low</option>
                        <option value="name">Name: A-Z</option>
                    </select>

                </div>

                <p className="text-muted mt-8">
                    {filteredArtworks.length} lots available
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">

                    {sortedArtworks.map((artwork) => (
                        <ArtworkCard
                            key={artwork.id}
                            artwork={artwork}
                        />
                    ))}

                </div>

                {filteredArtworks.length === 0 && (
                    <p className="text-muted text-center mt-12">
                        No artworks match your search.
                    </p>
                )}

            </div>

        </main>
    )
}

export default Catalogue