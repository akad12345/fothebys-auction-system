import { NavLink } from 'react-router-dom'

function StaffSidebar() {

   const links = [
    { name: "Dashboard", path: "/staff" },
    { name: "Manage Artworks", path: "/staff/artworks" },
    { name: "Add Artwork", path: "/staff/artworks/add" },
    { name: "Manage Auctions", path: "/staff/auctions" }
]

    return (
        <aside className="bg-navy w-full md:w-64 p-6">

            <h2 className="text-gold text-2xl font-serif">
                FOTHEBY'S
            </h2>

            <p className="text-muted text-sm mt-2">
                Staff Management Portal
            </p>

            <nav className="flex flex-col gap-3 mt-10">

                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end
                        className={({ isActive }) =>
                            `p-3 rounded-lg transition-colors ${
                                isActive
                                    ? "bg-gold text-midnight"
                                    : "text-muted hover:bg-midnight hover:text-gold"
                            }`
                        }
                    >
                        {link.name}
                    </NavLink>
                ))}

            </nav>

            <div className="border-t border-muted/30 mt-10 pt-6">

                <NavLink to="/" className="text-gold hover:underline">
                    Return to Website
                </NavLink>

            </div>

        </aside>
    )
}

export default StaffSidebar