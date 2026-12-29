import { Link } from 'react-router-dom'

function Login() {
    return (
        <main className="flex justify-center items-center min-h-[75vh] px-6 py-12">

            <div className="bg-navy p-8 rounded-xl w-full max-w-md border border-gold/30">

                <h1 className="text-3xl font-serif text-gold text-center">
                    Welcome Back
                </h1>

                <p className="text-muted text-center mt-3">
                    Sign in to your Fotheby's account.
                </p>

                <form className="mt-8 space-y-5"
                    onSubmit={(event) => event.preventDefault()}>

                    <div>
                        <label htmlFor="email" className="block text-silver mb-2">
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
                        <label htmlFor="password" className="block text-silver mb-2">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            placeholder="Enter your password"
                            required
                            className="w-full bg-midnight border border-muted/40 rounded-lg p-3 focus:outline-none focus:border-gold"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gold text-midnight font-bold py-3 rounded-lg hover:opacity-90 cursor-pointer">
                        Sign In
                    </button>

                </form>

                <p className="text-muted text-center mt-6">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-gold hover:underline">
                        Register
                    </Link>
                </p>

            </div>

        </main>
    )
}

export default Login