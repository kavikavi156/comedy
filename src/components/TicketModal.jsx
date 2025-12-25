import { useEffect } from 'react'

const TicketModal = ({ isOpen, onClose }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    if (!isOpen) return null

    const shows = [
        { title: "Friday Night Frenzy", date: "Dec 28, 2025 • 8:00 PM" },
        { title: "New Year's Laughs", date: "Dec 31, 2025 • 9:30 PM" },
        { title: "Saturday Slam", date: "Jan 4, 2026 • 7:30 PM" }
    ]

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal */}
            <div className="relative glass max-w-2xl w-full rounded-3xl p-8 animate-float">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-2xl"
                >
                    ×
                </button>

                <h2 className="text-4xl font-display font-bold mb-4 text-gradient">Get Your Tickets</h2>
                <p className="text-gray-300 mb-8">
                    Choose your show and secure your spot for an unforgettable night of laughter!
                </p>

                <div className="space-y-4">
                    {shows.map((show, index) => (
                        <div
                            key={index}
                            className="glass p-6 rounded-2xl hover:bg-white/10 transition-all hover:scale-[1.02] cursor-pointer group"
                        >
                            <h3 className="text-xl font-display font-semibold mb-2 group-hover:text-gradient transition-all">
                                {show.title}
                            </h3>
                            <p className="text-gray-400 mb-4">{show.date}</p>
                            <button className="w-full px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-pink rounded-full font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all hover:scale-105">
                                Select Show →
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default TicketModal
