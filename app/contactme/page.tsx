export default function contactme() {
    return (
        <div>
            <h1 className="text-5xl mb-10">
                <span className="text-white mr-3">Contact</span>
                <span className="text-orange-500">Me</span>
            </h1>
            <h2 className="text-2xl self-start mb-10">Let’s get in touch!
            </h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-4">
                    <div>

                        <input
                            type="email"
                            className="w-full bg-transparent border-b border-white text-white p-2 outline-none placeholder-orange-500 text-lg"
                            placeholder="Email"
                        />
                    </div>
                    <div>
                        <input
                            type="text"
                            className="w-full bg-transparent border-b border-white text-white p-2 outline-none placeholder-orange-500 text-lg"
                            placeholder="Name"
                        />
                    </div>
                    <div>
                        <input
                            type="text"
                            className="w-full bg-transparent border-b border-white text-white p-2 outline-none placeholder-orange-500 text-lg"
                            placeholder="Content"
                        />
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <div>
                        <input
                            type="tel"
                            className="w-full bg-transparent border-b border-white text-white p-2 outline-none placeholder-orange-500 text-lg"
                            placeholder="Phone"
                        />
                    </div>
                    <div>
                        <input
                            type="text"
                            className="w-full bg-transparent border-b border-white text-white p-2 outline-none placeholder-orange-500 text-lg"
                            placeholder="Address"
                        />
                    </div>
                </div>
            </form>

            <div className="mt-6 flex items-center gap-2">
                <input type="checkbox" id="newsletter" className="accent-orange-500" />
                <label htmlFor="newsletter" className="text-sm text-gray-300">
                    I would like to receive the newsletter.
                </label>
            </div>

            <button className="mt-6 bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition">
                Submit
            </button>
        </div>
    );
}