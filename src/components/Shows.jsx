const Shows = () => {
    const shows = [
        {
            day: "28",
            month: "DEC",
            title: "Friday Night Frenzy",
            desc: "The wildest lineup of the month",
            time: "8:00 PM",
            seats: "23 seats left",
            rotation: "-rotate-2"
        },
        {
            day: "31",
            month: "DEC",
            title: "New Year's Laughs",
            desc: "Ring in 2026 with belly laughs",
            time: "9:30 PM",
            seats: "Selling Fast",
            rotation: "rotate-2"
        },
        {
            day: "04",
            month: "JAN",
            title: "Saturday Slam",
            desc: "Raw. Uncut. Hilarious.",
            time: "7:30 PM",
            seats: "Available",
            rotation: "-rotate-1"
        }
    ]

    return (
        <section id="shows" className="py-32 px-6 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-primary-950/10 to-black"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <span className="text-accent-pink font-display text-sm tracking-widest uppercase">What's Next</span>
                    <h2 className="text-5xl md:text-6xl font-display font-bold mt-2 glow-text">Upcoming Shows</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {shows.map((show, index) => (
                        <div
                            key={index}
                            className={`glass p-8 rounded-3xl hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/20 ${show.rotation} hover:rotate-0 group relative overflow-hidden`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-accent-pink/0 group-hover:from-primary-500/10 group-hover:to-accent-pink/10 transition-all duration-300"></div>

                            <div className="relative z-10">
                                <div className="flex items-start justify-between mb-6">
                                    <div className="text-center">
                                        <div className="text-4xl font-bold text-gradient">{show.day}</div>
                                        <div className="text-sm text-gray-400">{show.month}</div>
                                    </div>
                                    <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center group-hover:animate-pulse">
                                        🎭
                                    </div>
                                </div>

                                <h3 className="text-2xl font-display font-semibold mb-2">{show.title}</h3>
                                <p className="text-gray-400 mb-6">{show.desc}</p>

                                <div className="flex items-center justify-between text-sm">
                                    <span>🕒 {show.time}</span>
                                    <span className="text-accent-pink">🎫 {show.seats}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Shows
