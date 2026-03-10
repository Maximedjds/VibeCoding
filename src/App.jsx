import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EcosystemeJO from './sections/EcosystemeJO';
import PerformanceDashboard from './sections/PerformanceDashboard';
import RecitImmersif from './sections/RecitImmersif';
import InnovationReport from './sections/InnovationReport';
import Footer from './components/Footer';

function App() {
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const sections = ['hero', 'ecosysteme', 'performance', 'recit', 'innovation'];
        const observers = sections.map((id) => {
            const el = document.getElementById(id);
            if (!el) return null;
            const obs = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
                { threshold: 0.3 }
            );
            obs.observe(el);
            return obs;
        });
        return () => observers.forEach((obs) => obs?.disconnect());
    }, []);

    return (
        <div className="min-h-screen bg-navy text-cream overflow-x-hidden">
            <Navbar activeSection={activeSection} />
            <main>
                <section id="hero">
                    <Hero />
                </section>
                <section id="ecosysteme">
                    <EcosystemeJO />
                </section>
                <section id="performance">
                    <PerformanceDashboard />
                </section>
                <section id="recit">
                    <RecitImmersif />
                </section>
                <section id="innovation">
                    <InnovationReport />
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default App;
