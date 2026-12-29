import { Link } from 'react-router-dom'

function Register() {
    return (
        <main className="flex justify-center items-center min-h-[75vh] px-6 py-12">

            <div className="bg-navy p-8 rounded-xl w-full max-w-md border border-gold/30">

                <h1 className="text-3xl font-serif text-gold text-center">
                    Create Account
                </h1>

                <p className="text-muted text-center mt-3">
                    Join the Fotheby's community.
                </p>

                <form className="mt-8 space-y-5"
                    onSubmit={(event) => event.preventDefault()}>

                    <div>
                        <label htmlFor="name" className="block mb-2">
                            Full Name
                        </label>
                        <input
                            id="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Enter your full name"
                            required
                            className="w-full bg-midnight border border-muted/40 rounded-lg p-3 focus:outline-none focus:border-gold"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block mb-2">
                            Email Address
                        </label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="Enter your email"
                            required
                            className="w-full bg-midnight border border-muted/40 rounded-lg p-3 focus:outline-none focus:border-gold"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block mb-2">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            autoComplete="new-password"
                            placeholder="Create a password"
                            required
                            minLength={8}
                            className="w-full bg-midnight border border-muted/40 rounded-lg p-3 focus:outline-none focus:border-gold"
                        />
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="block mb-2">
                            Confirm Password
                        </label>
                        <input
                            id="confirmPassword"
                            type="password"
                            autoComplete="new-password"
                            placeholder="Confirm your password"
                            required
                            className="w-full bg-midnight border border-muted/40 rounded-lg p-3 focus:outline-none focus:border-gold"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gold text-midnight font-bold py-3 rounded-lg hover:opacity-90 cursor-pointer">
                        Create Account
                    </button>

                </form>

                <p className="text-muted text-center mt-6">
                    Already have an account?{' '}
                    <Link to="/login" className="text-gold hover:underline">
                        Sign In
                    </Link>
                </p>

            </div>

        </main>
    )
}

export default Register