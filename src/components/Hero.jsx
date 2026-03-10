import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 4,
}));

export default function Hero() {
    const scrollToEcosysteme = () => {
        document.getElementById('ecosysteme')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-hero-gradient" />

            {/* Animated diagonal gold sweep */}
            <motion.div
                className="absolute inset-0 opacity-5"
                style={{
                    background: 'repeating-linear-gradient(45deg, #D7C378 0px, #D7C378 1px, transparent 1px, transparent 80px)',
                }}
                animate={{ backgroundPosition: ['0px 0px', '80px 80px'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />

            {/* Radial glow */}
            <div className="absolute inset-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold/5 blur-3xl" />
                <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-900/20 blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-gold/8 blur-3xl" />
            </div>

            {/* Floating particles */}
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-gold pointer-events-none"
                    style={{
                        width: p.size,
                        height: p.size,
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        opacity: 0.3,
                    }}
                    animate={{ y: [-20, 20, -20], opacity: [0.1, 0.4, 0.1] }}
                    transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
                />
            ))}

            {/* Art Deco corner ornaments */}
            <div className="absolute top-20 left-8 w-24 h-24 border-l-2 border-t-2 border-gold/20" />
            <div className="absolute top-20 right-8 w-24 h-24 border-r-2 border-t-2 border-gold/20" />
            <div className="absolute bottom-20 left-8 w-24 h-24 border-l-2 border-b-2 border-gold/20" />
            <div className="absolute bottom-20 right-8 w-24 h-24 border-r-2 border-b-2 border-gold/20" />

            {/* Main content */}
            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                {/* Eyebrow label */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex items-center justify-center gap-4 mb-6"
                >
                    <div className="h-px w-16 bg-gold/40" />
                    <span className="font-heading text-xs tracking-[0.5em] uppercase text-gold/70">
                        Jeux Olympiques · Paris 2024
                    </span>
                    <div className="h-px w-16 bg-gold/40" />
                </motion.div>

                {/* Main title */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="font-display font-bold leading-none mb-4"
                >
                    <span className="block text-7xl md:text-9xl text-shimmer">Héritage</span>
                    <span className="block font-heading font-light text-2xl md:text-4xl tracking-[0.3em] text-white/60 my-3">
                        &amp;
                    </span>
                    <span className="block text-7xl md:text-9xl text-cream">Innovation</span>
                </motion.h1>

                {/* Art Deco line */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.2, delay: 0.8 }}
                    className="flex items-center justify-center gap-3 my-8"
                >
                    <div className="h-px w-32 bg-gradient-to-r from-transparent to-gold/60" />
                    <div className="w-2 h-2 rounded-full bg-gold" />
                    <div className="w-4 h-px bg-gold" />
                    <div className="w-2 h-2 rounded-full bg-gold" />
                    <div className="h-px w-32 bg-gradient-to-l from-transparent to-gold/60" />
                </motion.div>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="font-body text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-12"
                >
                    Une exploration interactive de l'écosystème olympique, des performances légendaires,
                    et de l'héritage durable laissé à Paris et à la Seine-Saint-Denis.
                </motion.p>

                {/* Stats bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 max-w-3xl mx-auto"
                >
                    {[
                        { value: '329', label: 'Épreuves' },
                        { value: '10 714', label: 'Athlètes' },
                        { value: '35', label: 'Sites' },
                        { value: '4', label: 'Records WR' },
                    ].map((stat) => (
                        <div key={stat.label} className="glass-card p-4">
                            <div className="font-display text-3xl text-gold font-bold">{stat.value}</div>
                            <div className="font-heading text-xs text-white/50 tracking-widest uppercase mt-1">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>

                {/* CTA */}
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.4 }}
                    onClick={scrollToEcosysteme}
                    className="btn-gold inline-flex items-center gap-3 hover:gap-4 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                >
                    Explorer l'héritage
                    <ChevronDown size={16} />
                </motion.button>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
                <div className="w-px h-12 bg-gradient-to-b from-transparent to-gold/40" />
                <div className="w-1 h-1 rounded-full bg-gold/60" />
            </motion.div>
        </div>
    );
}
