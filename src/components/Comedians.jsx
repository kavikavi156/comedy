const Comedians = () => {
    const comedians = [
        { name: "Alex Thunder", type: "Observational Comedy Master", size: "large" },
        { name: "Maya Spark", type: "Improv Genius", size: "small" },
        { name: "Jordan Blaze", type: "Dark Comedy Specialist", size: "medium" },
        { name: "Sam Riot", type: "Stand-up Veteran", size: "small" }
    ]

    const getSizeClasses = (size) => {
        switch (size) {
            case 'large': return 'col-span-2 row-span-2 h-96'
            case 'medium': return 'col-span-2 h-64'
            case 'small': return 'h-64'
            default: return 'h-64'
        }
    }

    const getGradient = (index) => {
        const gradients = [
            'from-purple-600 to-pink-600',
            'from-cyan-500 to-blue-600',
            'from-orange-500 to-red-600',
            'from-green-500 to-teal-600'
        ]
        return gradients[index % gradients.length]
    }

    return (
        <section id="comedians" className="py-32 px-6 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-20 right-0 w-96 h-96 bg-accent-pink/10 rounded-full blur-[150px]"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
                    <div>
                        <span className="text-accent-cyan font-display text-sm tracking-widest uppercase">The Talent</span>
                        <h2 className="text-5xl md:text-6xl font-display font-bold mt-2 mb-6">
                            Meet Our<br />
                            <span className="text-gradient">Comedians</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-8">
                            From rising stars to comedy legends, our stage has seen them all. Each bringing their unique flavor of funny to deliver unforgettable performances.
                        </p>
                        <button className="px-8 py-3 glass rounded-full hover:bg-white/10 transition-all hover:scale-105">
                            View All Performers →
                        </button>
                    </div>
                </div>

                <div className="grid md:grid-cols-4 gap-6 auto-rows-auto">
                    {comedians.map((comedian, index) => (
                        <div
                            key={index}
                            className={`${getSizeClasses(comedian.size)} group relative rounded-3xl overflow-hidden cursor-pointer`}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${getGradient(index)} opacity-80 group-hover:opacity-100 transition-opacity`}></div>
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>

                            {/* Placeholder for comedian image */}
                            <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20 group-hover:opacity-30 transition-opacity">
                                😄
                            </div>

                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                                <h3 className="text-2xl font-display font-bold mb-1">{comedian.name}</h3>
                                <p className="text-gray-300 text-sm">{comedian.type}</p>
                            </div>

                            {/* Hover effect */}
                            <div className="absolute inset-0 border-4 border-white/0 group-hover:border-white/20 rounded-3xl transition-all"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Comedians
