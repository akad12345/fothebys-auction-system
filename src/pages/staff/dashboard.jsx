import StaffSidebar from '../../components/staffSidebar.jsx'
import artworks from '../../data/artworks.js'
import { Link } from 'react-router-dom'


function Dashboard() {

    const statistics = [
        { title: "Total Artworks", value: artworks.length },
        { title: "Upcoming Auctions", value: 3 },
        { title: "Registered Customers", value: 0 },
        { title: "Pending Enquiries", value: 0 }
    ]

    const actions = [
        { title: "Add New Artwork", path: "/staff/artworks/add" },
        { title: "Manage Artworks", path: "/staff/artworks" },
        { title: "Manage Auctions", path: "/staff/auctions" }
    ]

    return (
        <main className="bg-midnight min-h-screen flex flex-col md:flex-row">

            {/* Staff Navigation */}
            <StaffSidebar />

            {/* Dashboard Content */}
            <section className="flex-1 min-w-0 p-8">

                <p className="text-gold tracking-widest text-sm">
                    MANAGEMENT PORTAL
                </p>

                <h1 className="text-4xl font-serif mt-4">
                    Staff Dashboard
                </h1>

                <p className="text-muted mt-3">
                    Welcome to the Fotheby's management system.
                </p>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">

                    {statistics.map((stat) => (
                        <div
                            key={stat.title}
                            className="bg-navy rounded-lg border border-muted/20 p-6"
                        >
                            <p className="text-muted text-sm">
                                {stat.title}
                            </p>

                            <h2 className="text-gold text-4xl font-semibold mt-4">
                                {stat.value}
                            </h2>
                        </div>
                    ))}

                </div>

                {/* Quick Actions */}
                <div className="bg-navy rounded-lg p-6 mt-10">

                    <h2 className="text-2xl font-serif text-gold">
                        Quick Actions
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">

                        {actions.map((action) => (
                            <Link
                                key={action.path}
                                to={action.path}
                                className="border border-gold/40 rounded-lg p-4 text-gold hover:bg-gold hover:text-midnight transition-colors"
                            >
                                {action.title}
                            </Link>
                        ))}

                    </div>

                </div>

            </section>

        </main>
    )
}

export default Dashboard