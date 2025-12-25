const Footer = () => {
    return (
        <footer className="relative py-16 px-6 border-t border-white/10">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-3 gap-12 mb-12">
                    <div>
                        <h3 className="text-2xl font-display font-bold mb-4 glow-text">LAUGHTER LABS</h3>
                        <p className="text-gray-400 mb-6">Comedy that hits different.</p>
                        <div className="flex gap-4">
                            {['Instagram', 'Twitter', 'YouTube', 'TikTok'].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="text-sm hover:text-accent-pink transition-colors glass px-4 py-2 rounded-full"
                                >
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-display font-semibold mb-4 text-lg">Quick Links</h4>
                        <div className="flex flex-col gap-2">
                            {['Upcoming Shows', 'Our Comedians', 'About Us', 'Contact'].map((link) => (
                                <a key={link} href="#" className="text-gray-400 hover:text-white transition-colors">
                                    {link}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-display font-semibold mb-4 text-lg">Visit Us</h4>
                        <p className="text-gray-400 leading-relaxed">
                            123 Comedy Street<br />
                            Downtown District<br />
                            City, State 12345<br /><br />
                            info@laughterlabs.com
                        </p>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 text-center text-sm text-gray-500">
                    <p>&copy; 2025 LAUGHTER LABS. All rights reserved. | Privacy Policy | Terms of Service</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
