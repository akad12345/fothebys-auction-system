import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './components/navbar.jsx'
import Footer from './components/footer.jsx'

import Home from './pages/home.jsx'
import Login from './pages/login.jsx'
import Register from './pages/register.jsx'
import Catalogue from './pages/catalogue.jsx'
import ArtworkDetails from './pages/artworkDetails.jsx'
import Contact from './pages/contact.jsx'
import Auctions from './pages/auctions.jsx'

import Dashboard from './pages/staff/dashboard.jsx'
import ManageArtworks from './pages/staff/manageArtworks.jsx'
import AddArtwork from './pages/staff/addArtwork.jsx'
import EditArtwork from './pages/staff/editArtwork.jsx'
import ManageAuctions from './pages/staff/manageAuctions.jsx'

function AppLayout() {

    const location = useLocation()

    // Checks whether the current page is a staff page
    const isStaffPage =
        location.pathname === "/staff" ||
        location.pathname.startsWith("/staff/")

    return (
        <>
            {/* Public navigation */}
            {!isStaffPage && <Navbar />}

            {/* Website routes */}
            <Routes>

                {/* Public pages */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/catalogue" element={<Catalogue />} />
                <Route path="/artwork/:id" element={<ArtworkDetails />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/auctions" element={<Auctions />} />

                {/* Staff pages */}
                <Route path="/staff" element={<Dashboard />} />
                <Route path="/staff/artworks/add" element={<AddArtwork />} />
                <Route path="/staff/artworks/edit/:id" element={<EditArtwork />} />
                <Route path="/staff/artworks" element={<ManageArtworks />} />
                <Route path="/staff/auctions" element={<ManageAuctions />} />
                {/* Fallback page */}
                <Route
                    path="*"
                    element={
                        <main className="min-h-screen p-12 text-center">
                            <h1 className="text-3xl text-gold">
                                Page Coming Soon
                            </h1>
                        </main>
                    }
                />

            </Routes>

            {/* Public footer */}
            {!isStaffPage && <Footer />}
        </>
    )
}

function App() {
    return (
        <BrowserRouter>
            <AppLayout />
        </BrowserRouter>
    )
}

export default App