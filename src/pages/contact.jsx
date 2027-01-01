
import { useState } from 'react'

function Contact() {

    const [submitted, setSubmitted] = useState(false)

    function handleSubmit(e) {
        e.preventDefault()
        setSubmitted(true)
    }

    const inputStyle = "w-full bg-midnight border border-muted/30 rounded-lg p-3 mt-2 focus:outline-none focus:border-gold"

    return (
        <main className="bg-midnight min-h-screen px-8 py-12">

            <div className="max-w-7xl mx-auto">

                <p className="text-gold tracking-widest text-sm">
                    GET IN TOUCH
                </p>

                <h1 className="text-5xl font-serif mt-4">
                    Contact Us
                </h1>

                <p className="text-muted mt-4">
                    Our team is available to assist with auction
                    enquiries, valuations and general information.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">

                    {/* Contact Information */}

                    <div className="bg-navy rounded-lg p-8">

                        <h2 className="text-2xl font-serif text-gold">
                            Contact Information
                        </h2>

                        <div className="mt-8">
                            <h3 className="text-gold font-semibold">
                                Location
                            </h3>
                            <p className="text-muted mt-2">
                                London, United Kingdom
                            </p>
                        </div>

                        <div className="mt-8">
                            <h3 className="text-gold font-semibold">
                                Auction Enquiries
                            </h3>
                            <p className="text-muted mt-2">
                                Contact our team for information
                                about upcoming auctions and available lots.
                            </p>
                        </div>

                        <div className="mt-8">
                            <h3 className="text-gold font-semibold">
                                Valuation Enquiries
                            </h3>
                            <p className="text-muted mt-2">
                                Get in touch to discuss artwork
                                valuations and selling at auction.
                            </p>
                        </div>

                    </div>

                    {/* Contact Form */}

                    <form
                        onSubmit={handleSubmit}
                        className="bg-navy rounded-lg p-8 space-y-5"
                    >

                        <h2 className="text-2xl font-serif text-gold">
                            Send an Enquiry
                        </h2>

                        <div>
                            <label htmlFor="name">Full Name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Enter your name"
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="subject">Subject</label>
                            <select
                                id="subject"
                                name="subject"
                                className={inputStyle}
                                defaultValue=""
                                required
                            >
                                <option value="" disabled>
                                    Select an enquiry type
                                </option>
                                <option>General Enquiry</option>
                                <option>Auction Enquiry</option>
                                <option>Artwork Enquiry</option>
                                <option>Valuation Enquiry</option>
                                <option>Account Support</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                placeholder="Enter your message"
                                className={inputStyle}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-gold text-midnight font-semibold py-3 rounded-lg cursor-pointer hover:opacity-90"
                        >
                            Send Message
                        </button>

                        {submitted && (
                            <p role="status" className="text-gold">
                                Form validated successfully.
                                Message delivery is not yet connected.
                            </p>
                        )}

                    </form>

                </div>

            </div>

        </main>
    )
}

export default Contact
