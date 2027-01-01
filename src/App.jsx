import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/navbar.jsx'
import Footer from './components/footer.jsx'

import Home from './pages/home.jsx'
import Login from './pages/login.jsx'
import Register from './pages/register.jsx'
import Catalogue from './pages/catalogue.jsx'
import ArtworkDetails from './pages/artworkDetails.jsx'
import Contact from './pages/contact.jsx'

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/catalogue" element={<Catalogue />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/artwork/:id" element={<ArtworkDetails />} />
                <Route path="*" element={
                    <main className="p-16 text-center">
                        <h1 className="text-3xl text-gold">
                            Page Coming Soon
                        </h1>
                    </main>
                } />
            </Routes>

            <Footer />

        </BrowserRouter>
    )
}

export default App