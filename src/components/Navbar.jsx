const Navbar = ({ onTicketClick }) => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="text-2xl font-display font-bold glow-text">
                    LAUGHTER LABS
                </div>
                <div className="hidden md:flex items-center gap-8">
                    <a href="#shows" className="hover:text-primary-400 transition-colors">Shows</a>
                    <a href="#comedians" className="hover:text-primary-400 transition-colors">Comedians</a>
                    <a href="#about" className="hover:text-primary-400 transition-colors">About</a>
                    <button
                        onClick={onTicketClick}
                        className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-pink rounded-full hover:shadow-lg hover:shadow-primary-500/50 transition-all hover:scale-105"
                    >
                        Get Tickets
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
