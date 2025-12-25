const CTA = ({ onTicketClick }) => {
    return (
        <section className="py-32 px-6 relative overflow-hidden">
            {/* Floating shapes */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-32 h-32 bg-primary-500/20 rounded-full animate-float blur-xl"></div>
                <div className="absolute bottom-20 right-20 w-40 h-40 bg-accent-pink/20 rounded-full animate-float blur-xl" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-accent-cyan/20 rotate-45 animate-float blur-xl" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <h2 className="text-6xl md:text-7xl font-display font-bold mb-6 glow-text">
                    Ready to Laugh?
                </h2>
                <p className="text-xl text-gray-300 mb-12">
                    Don't miss out on the best comedy experience in town
                </p>
                <button
                    onClick={onTicketClick}
                    className="px-12 py-6 text-2xl bg-gradient-to-r from-primary-600 via-accent-pink to-accent-cyan rounded-full font-bold hover:shadow-2xl hover:shadow-primary-500/50 transition-all hover:scale-110 animate-glow"
                >
                    Book Your Seats Now 🎟️
                </button>
            </div>
        </section>
    )
}

export default CTA
