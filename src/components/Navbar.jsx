import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { id: 'ecosysteme', label: 'Écosystème JO' },
    { id: 'performance', label: 'Performance' },
    { id: 'recit', label: 'Récit Immersif' },
    { id: 'innovation', label: 'Innovation' },
];

export default function Navbar({ activeSection }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setMenuOpen(false);
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-navy/95 backdrop-blur-md border-b border-gold/20 shadow-2xl'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <motion.button
                    onClick={() => scrollTo('hero')}
                    whileHover={{ scale: 1.02 }}
                    className="flex flex-col items-start cursor-pointer"
                >
                    <span className="font-display text-gold text-xl font-bold tracking-wider leading-none">
                        PARIS
                    </span>
                    <span className="font-heading text-white/80 text-xs tracking-[0.4em] uppercase">
                        2024 · Héritage
                    </span>
                </motion.button>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => scrollTo(link.id)}
                            className="relative font-heading text-xs tracking-[0.2em] uppercase text-white/70 hover:text-gold transition-colors duration-300 py-1 group"
                        >
                            {link.label}
                            <motion.span
                                className="absolute bottom-0 left-0 h-px bg-gold"
                                initial={{ width: 0 }}
                                animate={{ width: activeSection === link.id ? '100%' : 0 }}
                                transition={{ duration: 0.3 }}
                            />
                            <span className="absolute bottom-0 left-0 h-px bg-gold/40 w-0 group-hover:w-full transition-all duration-300" />
                        </button>
                    ))}

                    {/* Art Deco accent */}
                    <div className="w-px h-4 bg-gold/30" />
                    <span className="font-heading text-gold text-xs tracking-widest">🏅</span>
                </div>

                {/* Mobile hamburger */}
                <button
                    className="md:hidden text-gold p-2"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Menu"
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <motion.div
                initial={false}
                animate={menuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden bg-navy-dark/98 backdrop-blur-xl border-t border-gold/10"
            >
                <div className="px-6 py-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => scrollTo(link.id)}
                            className={`font-heading text-sm tracking-widest uppercase text-left py-2 border-b border-white/5 transition-colors duration-200 ${activeSection === link.id ? 'text-gold' : 'text-white/70'
                                }`}
                        >
                            {link.label}
                        </button>
                    ))}
                </div>
            </motion.div>
        </motion.nav>
    );
}
