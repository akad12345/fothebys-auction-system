import StaffSidebar from '../../components/staffSidebar.jsx'
import artworks from '../../data/artworks.js'
import { Link } from 'react-router-dom'

function ManageArtworks() {

    return (
        <main className="bg-midnight min-h-screen flex flex-col md:flex-row">

            <StaffSidebar />

            <section className="flex-1 min-w-0 p-8">

                {/* Page heading */}
                <div className="flex flex-wrap justify-between items-center gap-4">

                    <div>
                        <h1 className="text-4xl font-serif">
                            Manage Artworks
                        </h1>

                        <p className="text-muted mt-3">
                            View and manage artwork records.
                        </p>
                    </div>

                    <Link
                        to="/staff/artworks/add"
                        className="bg-gold text-midnight px-6 py-3 rounded-lg font-semibold"
                    >
                        + Add Artwork
                    </Link>

                </div>

                {/* Artwork table */}
                <div className="bg-navy rounded-lg mt-10 overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="border-b border-muted/30 text-gold">

                            <tr>
                                <th className="p-4">Image</th>
                                <th className="p-4">Lot</th>
                                <th className="p-4">Title</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Estimated Value</th>
                                <th className="p-4">Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {artworks.map((artwork) => (

                                <tr
                                    key={artwork.id}
                                    className="border-b border-muted/20 hover:bg-midnight"
                                >

                                    <td className="p-4">
                                        <img
                                            src={artwork.image}
                                            alt={artwork.title}
                                            className="w-20 h-16 object-cover rounded"
                                        />
                                    </td>

                                    <td className="p-4">
                                        {artwork.lotNumber}
                                    </td>

                                    <td className="p-4">
                                        {artwork.title}
                                    </td>

                                    <td className="p-4 text-muted">
                                        {artwork.category}
                                    </td>

                                    <td className="p-4 text-gold">
                                        £{artwork.lowerEstimate.toLocaleString('en-GB')}
                                        {" - "}
                                        £{artwork.upperEstimate.toLocaleString('en-GB')}
                                    </td>

                                    <td className="p-4">

                                        <div className="flex gap-4">

                                            <Link
                                                to={`/staff/artworks/edit/${artwork.id}`}
                                                className="text-gold hover:underline"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                type="button"
                                                disabled
                                                className="text-red-400 opacity-50 cursor-not-allowed"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </section>

        </main>
    )
}

export default ManageArtworks