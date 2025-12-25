const About = () => {
    return (
        <section id="about" className="py-32 px-6 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-primary-900/20 to-black"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Microphone Graphic */}
                    <div className="relative h-96 flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-radial from-primary-500/20 to-transparent animate-pulse"></div>

                        {/* Microphone */}
                        <div className="relative z-10">
                            {/* Mic head */}
                            <div className="w-32 h-40 bg-gradient-to-b from-gray-300 to-gray-500 rounded-t-full mx-auto relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-spotlight"></div>
                            </div>
                            {/* Mic middle */}
                            <div className="w-6 h-12 bg-gray-700 mx-auto"></div>
                            {/* Mic base */}
                            <div className="w-24 h-4 bg-gray-600 rounded-full mx-auto"></div>
                            <div className="w-32 h-2 bg-gray-800 rounded-full mx-auto mt-2"></div>

                            {/* Sound waves */}
                            <div className="absolute top-1/2 left-0 right-0 flex justify-center gap-4">
                                {[0, 1, 2].map((i) => (
                                    <div
                                        key={i}
                                        className="absolute w-40 h-40 border-2 border-accent-cyan/30 rounded-full animate-ping"
                                        style={{ animationDelay: `${i * 0.5}s`, animationDuration: '2s' }}
                                    ></div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div>
                        <span className="text-accent-yellow font-display text-sm tracking-widest uppercase">Our Story</span>
                        <h2 className="text-5xl md:text-6xl font-display font-bold mt-2 mb-6">
                            Not Your Average <span className="text-gradient">Comedy Club</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            We're breaking the mold. LAUGHTER LABS isn't just about jokes—it's about creating an immersive experience where comedy meets artistry. Our venue combines cutting-edge production, intimate atmosphere, and world-class talent to deliver shows you'll be talking about for years.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6">
                            {[
                                { number: "500+", label: "Shows Hosted" },
                                { number: "50K+", label: "Laughs Delivered" },
                                { number: "100+", label: "Comedy Artists" }
                            ].map((stat, index) => (
                                <div key={index} className="text-center glass p-4 rounded-2xl">
                                    <div className="text-3xl font-bold text-gradient mb-1">{stat.number}</div>
                                    <div className="text-sm text-gray-400">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
