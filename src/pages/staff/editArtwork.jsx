import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import StaffSidebar from '../../components/staffSidebar.jsx'
import artworks from '../../data/artworks.js'

function EditArtwork() {

    const { id } = useParams()

    const [message, setMessage] = useState("")

    const artwork = artworks.find(
        (item) => item.id === Number(id)
    )

    const inputStyle = "w-full bg-midnight border border-muted/30 rounded-lg p-3 mt-2 focus:outline-none focus:border-gold"

    function handleSubmit(e) {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)

        const lower = Number(formData.get("lowerEstimate"))
        const upper = Number(formData.get("upperEstimate"))

        if (upper < lower) {
            setMessage("Upper estimate cannot be below the lower estimate.")
            return
        }

        setMessage("Validation successful. Database connection pending.")
    }

    if (!artwork) {
        return (
            <main className="min-h-screen p-12 text-center">
                <h1 className="text-3xl text-gold">
                    Artwork Not Found
                </h1>

                <Link
                    to="/staff/artworks"
                    className="inline-block text-muted mt-6 hover:text-gold"
                >
                    Back to Manage Artworks
                </Link>
            </main>
        )
    }

    return (
        <main className="bg-midnight min-h-screen flex flex-col md:flex-row">

            <StaffSidebar />

            <section className="flex-1 min-w-0 p-8">

                <Link
                    to="/staff/artworks"
                    className="text-gold hover:underline"
                >
                    Back to Manage Artworks
                </Link>

                <h1 className="text-4xl font-serif mt-6">
                    Edit Artwork
                </h1>

                <p className="text-muted mt-3">
                    Update the information for {artwork.title}.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="bg-navy rounded-lg p-8 mt-8 space-y-6"
                >

                    {/* Current artwork image */}

                    <div>
                        <p className="text-gold mb-3">Current Image</p>

                        <img
                            src={artwork.image}
                            alt={artwork.title}
                            className="w-64 h-48 object-contain rounded-lg"
                        />
                    </div>

                    {/* Artwork information */}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div>
                            <label htmlFor="lotNumber">Lot Number</label>
                            <input
                                id="lotNumber"
                                name="lotNumber"
                                type="text"
                                defaultValue={artwork.lotNumber}
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="title">Artwork Title</label>
                            <input
                                id="title"
                                name="title"
                                type="text"
                                defaultValue={artwork.title}
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="artist">Artist</label>
                            <input
                                id="artist"
                                name="artist"
                                type="text"
                                defaultValue={artwork.artist}
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="category">Category</label>
                            <select
                                id="category"
                                name="category"
                                defaultValue={artwork.category}
                                className={inputStyle}
                                required
                            >
                                <option>Paintings</option>
                                <option>Sculptures</option>
                                <option>Decorative Art</option>
                                <option>Antiques</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="lowerEstimate">
                                Lower Estimate (£)
                            </label>
                            <input
                                id="lowerEstimate"
                                name="lowerEstimate"
                                type="number"
                                min="0"
                                defaultValue={artwork.lowerEstimate}
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="upperEstimate">
                                Upper Estimate (£)
                            </label>
                            <input
                                id="upperEstimate"
                                name="upperEstimate"
                                type="number"
                                min="0"
                                defaultValue={artwork.upperEstimate}
                                className={inputStyle}
                                required
                            />
                        </div>

                    </div>

                    {/* Additional information */}

                    <div>
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            rows="4"
                            defaultValue={artwork.description || ""}
                            className={inputStyle}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="provenance">Provenance</label>
                        <textarea
                            id="provenance"
                            name="provenance"
                            rows="4"
                            defaultValue={artwork.provenance || ""}
                            className={inputStyle}
                        />
                    </div>

                    <div>
                        <label htmlFor="image">Replace Artwork Image</label>
                        <input
                            id="image"
                            name="image"
                            type="file"
                            accept="image/*"
                            className={inputStyle}
                        />
                    </div>

                    {/* Form buttons */}

                    <div className="flex flex-wrap gap-4">

                        <button
                            type="submit"
                            className="bg-gold text-midnight px-8 py-3 rounded-lg font-semibold cursor-pointer"
                        >
                            Save Changes
                        </button>

                        <Link
                            to="/staff/artworks"
                            className="border border-muted/40 px-8 py-3 rounded-lg"
                        >
                            Cancel
                        </Link>

                    </div>

                    {message && (
                        <p role="status" className="text-gold">
                            {message}
                        </p>
                    )}

                </form>

            </section>

        </main>
    )
}

export default EditArtwork