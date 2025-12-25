import { useState, useEffect } from 'react'

const Hero = ({ onTicketClick }) => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY })
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-black via-primary-900/20 to-black">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full blur-[120px] animate-float"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-pink rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }}></div>
                    <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent-cyan rounded-full blur-[120px] animate-float" style={{ animationDelay: '4s' }}></div>
                </div>
            </div>

            {/* Spotlight effect following cursor */}
            <div
                className="absolute w-[600px] h-[600px] rounded-full bg-gradient-radial from-primary-500/20 to-transparent pointer-events-none transition-all duration-200 ease-out"
                style={{
                    left: `${mousePosition.x - 300}px`,
                    top: `${mousePosition.y - 300}px`,
                }}
            ></div>

            {/* Content */}
            <div className="relative z-10 text-center px-6">
                <div className="inline-block px-4 py-2 glass rounded-full text-sm font-display mb-6 animate-pulse">
                    🎤 LIVE & UNFILTERED
                </div>

                <h1 className="text-6xl md:text-8xl font-display font-bold mb-4">
                    <span className="block glow-text">COMEDY</span>
                    <span className="text-gradient">REIMAGINED</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-300 mb-12 font-light">
                    Where punchlines meet production value
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <button
                        onClick={onTicketClick}
                        className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-pink rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-primary-500/50 transition-all hover:scale-110 animate-glow"
                    >
                        Experience the Show
                    </button>
                    <button className="px-8 py-4 glass rounded-full text-lg font-semibold hover:bg-white/10 transition-all hover:scale-105">
                        Watch Highlights
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
                    <div className="w-1 h-3 bg-white/50 rounded-full"></div>
                </div>
                <span className="text-sm text-gray-400">Scroll to explore</span>
            </div>
        </section>
    )
}

export default Hero
