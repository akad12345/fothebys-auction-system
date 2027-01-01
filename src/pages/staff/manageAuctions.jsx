import StaffSidebar from '../../components/staffSidebar.jsx'
import { useState } from 'react'

function ManageAuctions() {

    const auctions = [
        {
            id: 1,
            title: "European Paintings",
            date: "2027-01-18",
            time: "09:00",
            location: "London",
            status: "Scheduled"
        },
        {
            id: 2,
            title: "Classical Sculptures",
            date: "2027-01-20",
            time: "14:00",
            location: "London",
            status: "Scheduled"
        },
        {
            id: 3,
            title: "Decorative Collections",
            date: "2027-01-23",
            time: "19:00",
            location: "London",
            status: "Scheduled"
        }
    ]

    const [search, setSearch] = useState("")

    const filteredAuctions = auctions.filter((auction) =>
        auction.title.toLowerCase().includes(
            search.toLowerCase().trim()
        )
    )

    return (
        <main className="bg-midnight min-h-screen flex flex-col md:flex-row">

            <StaffSidebar />

            <section className="flex-1 min-w-0 p-8">

                {/* Page heading */}

                <div className="flex flex-wrap justify-between items-center gap-4">

                    <div>
                        <h1 className="text-4xl font-serif">
                            Manage Auctions
                        </h1>

                        <p className="text-muted mt-3">
                            View and manage scheduled auctions.
                        </p>
                    </div>

                    <button
                        disabled
                        className="bg-gold text-midnight px-6 py-3 rounded-lg font-semibold opacity-50 cursor-not-allowed"
                    >
                        + Create Auction
                    </button>

                </div>

                {/* Search auctions */}

                <input
                    type="search"
                    placeholder="Search auctions..."
                    aria-label="Search auctions"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full md:w-1/2 bg-navy border border-muted/30 rounded-lg p-4 mt-8"
                />

                {/* Auction table */}

                <div className="bg-navy rounded-lg mt-8 overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="text-gold border-b border-muted/30">

                            <tr>
                                <th className="p-4">Auction</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Time</th>
                                <th className="p-4">Location</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {filteredAuctions.map((auction) => (

                                <tr
                                    key={auction.id}
                                    className="border-b border-muted/20 hover:bg-midnight"
                                >

                                    <td className="p-4">
                                        {auction.title}
                                    </td>

                                    <td className="p-4">
                                        {auction.date}
                                    </td>

                                    <td className="p-4">
                                        {auction.time}
                                    </td>

                                    <td className="p-4">
                                        {auction.location}
                                    </td>

                                    <td className="p-4">

                                        <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-sm">
                                            {auction.status}
                                        </span>

                                    </td>

                                    <td className="p-4">

                                        <div className="flex gap-4">

                                            <button
                                                disabled
                                                className="text-gold opacity-50"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                disabled
                                                className="text-red-400 opacity-50"
                                            >
                                                Cancel
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    {filteredAuctions.length === 0 && (
                        <p className="text-muted text-center p-8">
                            No auctions found.
                        </p>
                    )}

                </div>

            </section>

        </main>
    )
}

export default ManageAuctions