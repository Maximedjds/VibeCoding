import { motion } from 'framer-motion';

const navLinks = [
    { id: 'ecosysteme', label: 'Écosystème JO' },
    { id: 'performance', label: 'Performance' },
    { id: 'recit', label: 'Récit Immersif' },
    { id: 'innovation', label: 'Innovation' },
];

export default function Footer() {
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="relative bg-navy-dark border-t border-gold/10 py-12 px-6 overflow-hidden">
            {/* Art Deco ornament */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 flex items-center gap-3">
                <div className="h-px w-24 bg-gradient-to-r from-transparent to-gold/30" />
                <div className="w-1.5 h-1.5 rounded-full bg-gold/60 -translate-y-0.5" />
                <div className="h-px w-24 bg-gradient-to-l from-transparent to-gold/30" />
            </div>

            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Brand */}
                    <div className="text-center md:text-left">
                        <div className="font-display text-3xl text-gold font-bold tracking-wider">PARIS 2024</div>
                        <div className="font-heading text-xs text-white/40 tracking-[0.4em] uppercase mt-1">
                            Héritage & Innovation
                        </div>
                    </div>

                    {/* Nav links */}
                    <div className="flex flex-wrap justify-center gap-6">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => scrollTo(link.id)}
                                className="font-heading text-xs tracking-widest uppercase text-white/40 hover:text-gold transition-colors duration-200"
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    {/* Art Deco mark */}
                    <div className="text-center">
                        <div className="font-display text-4xl text-gold/20">⚜</div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-2">
                    <p className="font-body text-xs text-white/20 text-center">
                        © 2024 — Application interactive · Héritage et Innovation des Jeux Olympiques de Paris
                    </p>
                    <p className="font-heading text-xs tracking-widest text-gold/20 uppercase">
                        Built with Vibe Coding ✦
                    </p>
                </div>
            </div>
        </footer>
    );
}
