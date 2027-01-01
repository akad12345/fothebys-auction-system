import { useState } from 'react'
import { Link } from 'react-router-dom'
import StaffSidebar from '../../components/staffSidebar.jsx'

function AddArtwork() {

    const [message, setMessage] = useState("")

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
                    Add New Artwork
                </h1>

                <p className="text-muted mt-3">
                    Enter the details of a new artwork.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="bg-navy rounded-lg p-8 mt-8 space-y-6"
                >

                    {/* Basic artwork information */}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div>
                            <label htmlFor="lotNumber">Lot Number</label>
                            <input
                                id="lotNumber"
                                name="lotNumber"
                                type="text"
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
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="category">Category</label>
                            <select
                                id="category"
                                name="category"
                                className={inputStyle}
                                required
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    Select Category
                                </option>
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
                                className={inputStyle}
                                required
                            />
                        </div>

                    </div>

                    {/* Additional artwork information */}

                    <div>
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            rows="4"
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
                            className={inputStyle}
                        />
                    </div>

                    <div>
                        <label htmlFor="image">Artwork Image</label>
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
                            Save Artwork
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

export default AddArtwork