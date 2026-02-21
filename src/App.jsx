import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    Shield,
    Lock,
    EyeOff,
    Menu,
    X,
    ArrowRight,
    CheckCircle2,
    Activity,
    ChevronRight,
    Globe,
    Fingerprint
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utils ---
function cn(...inputs) {
    return twMerge(clsx(inputs));
}

gsap.registerPlugin(ScrollTrigger);

// --- Components ---

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const navRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            ref={navRef}
            className={cn(
                "fixed top-6 left-1/2 -translate-x-1/2 z-[1000] w-[90%] max-w-5xl px-6 py-3 rounded-full transition-all duration-500 flex items-center justify-between",
                scrolled
                    ? "bg-background/60 backdrop-blur-xl border border-ghost/10 shadow-2xl py-2"
                    : "bg-transparent"
            )}
        >
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-background" />
                </div>
                <span className="font-extrabold tracking-tighter text-xl uppercase italic">
                    Brightside<span className="text-accent">.</span>
                </span>
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium opacity-80">
                <a href="#services" className="hover:text-accent transition-colors">Services</a>
                <a href="#philosophy" className="hover:text-accent transition-colors">Philosophy</a>
                <a href="#protocol" className="hover:text-accent transition-colors">Protocol</a>
                <a href="#gallery" className="hover:text-accent transition-colors">Gallery</a>
            </div>

            <button className="bg-accent text-background px-5 py-2 rounded-full font-bold text-sm btn-magnetic">
                Secure Signal
            </button>
        </nav>
    );
};

const Hero = () => {
    const containerRef = useRef(null);
    const text1Ref = useRef(null);
    const text2Ref = useRef(null);
    const ctaRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            tl.from(text1Ref.current, { y: 60, opacity: 0, duration: 1.2 })
                .from(text2Ref.current, { y: 100, opacity: 0, duration: 1.2 }, "-=0.8")
                .from(ctaRef.current, { scale: 0.8, opacity: 0, duration: 0.8 }, "-=0.6");
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative h-screen w-full flex items-end p-8 md:p-20 overflow-hidden"
        >
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
                    className="w-full h-full object-cover scale-110"
                    alt="Secure Background"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-0 bg-background/20" />
            </div>

            <div className="relative z-10 max-w-4xl w-full">
                <h1 ref={text1Ref} className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase mb-2">
                    Privacy beyond
                </h1>
                <h2 ref={text2Ref} className="text-7xl md:text-[12rem] font-drama italic text-accent leading-none mb-8">
                    The Signal.
                </h2>
                <div ref={ctaRef} className="flex gap-4">
                    <button className="bg-accent text-background px-8 py-4 rounded-full font-bold text-lg btn-magnetic flex items-center gap-2">
                        Initiate Protocol <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    );
};

// --- Feature Cards ---

const DiagnosticShuffler = () => {
    const [items, setItems] = useState([
        "Metadata Scrubbing",
        "E2E Signal Routing",
        "Identity Obfuscation"
    ]);

    useEffect(() => {
        const timer = setInterval(() => {
            setItems(prev => {
                const next = [...prev];
                const last = next.pop();
                next.unshift(last);
                return next;
            });
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="h-40 flex flex-col items-center justify-center gap-2 overflow-hidden">
            {items.map((item, i) => (
                <div
                    key={item}
                    className={cn(
                        "h-10 px-4 flex items-center justify-center rounded-lg border transition-all duration-1000 w-full",
                        i === 0 ? "bg-accent text-background border-accent" : "opacity-30 border-ghost/20 scale-90"
                    )}
                >
                    <span className="font-mono text-xs font-bold uppercase tracking-widest">{item}</span>
                </div>
            ))}
        </div>
    );
};

const TelemetryTypewriter = () => {
    const fullText = ">> ENCRYPTION_STRENGTH: 256-BIT_AES... [PASSED]\n>> IDENTITY_MASK: ACTIVE\n>> SIGNAL_LEAK: 0.00%\n>> BRIGHTSIDE_SECURE_NODE: CONNECTED";
    const [display, setDisplay] = useState("");

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setDisplay(fullText.slice(0, i));
            i++;
            if (i > fullText.length) i = 0;
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="p-4 bg-graphite/50 rounded-xl border border-ghost/5 h-48 font-mono text-[10px] text-accent/80 whitespace-pre">
            <div className="flex items-center gap-2 mb-2 text-accent">
                <Activity className="w-3 h-3 animate-pulse" />
                <span className="uppercase tracking-tighter">Live Telemetry Feed</span>
            </div>
            {display}<span className="inline-block w-1.5 h-3 bg-accent ml-1 animate-pulse" />
        </div>
    );
};

const ProtocolScheduler = () => {
    const [activeDay, setActiveDay] = useState(1);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveDay(prev => (prev + 1) % 7);
        }, 2000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="grid grid-cols-7 gap-1 h-32 content-center">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                <div
                    key={i}
                    className={cn(
                        "aspect-square flex items-center justify-center rounded-lg border transition-all duration-500",
                        i === activeDay ? "bg-accent border-accent text-background scale-110" : "bg-ghost/5 border-ghost/10 opacity-40 text-[8px]"
                    )}
                >
                    <span className="font-bold">{day}</span>
                </div>
            ))}
            <div className="col-span-7 mt-4 flex justify-between items-center px-2">
                <div className="text-[8px] font-mono opacity-50 uppercase tracking-widest">Protocol Syncing...</div>
                <div className="w-2 h-2 rounded-full bg-accent animate-ping" />
            </div>
        </div>
    );
};

const Features = () => {
    return (
        <section id="services" className="py-32 px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="group bg-graphite/30 border border-ghost/10 p-10 rounded-extra hover:border-accent/40 transition-all duration-500">
                    <DiagnosticShuffler />
                    <h3 className="text-2xl font-bold mt-8 mb-4">Uncompromising Fortification</h3>
                    <p className="text-sm opacity-60 leading-relaxed">
                        Advanced metadata scrubbing and E2E routing protocols to ensure your digital footprint remains invisible.
                    </p>
                </div>
                {/* Card 2 */}
                <div className="group bg-graphite/30 border border-ghost/10 p-10 rounded-extra hover:border-accent/40 transition-all duration-500">
                    <TelemetryTypewriter />
                    <h3 className="text-2xl font-bold mt-8 mb-4">Architecture of Invisibility</h3>
                    <p className="text-sm opacity-60 leading-relaxed">
                        Real-time telemetry and signal integrity monitoring for the most demanding privacy requirements.
                    </p>
                </div>
                {/* Card 3 */}
                <div className="group bg-graphite/30 border border-ghost/10 p-10 rounded-extra hover:border-accent/40 transition-all duration-500">
                    <ProtocolScheduler />
                    <h3 className="text-2xl font-bold mt-8 mb-4">Verified Signal Integrity</h3>
                    <p className="text-sm opacity-60 leading-relaxed">
                        Automated security audits and protocol synchronization across all connected nodes of your network.
                    </p>
                </div>
            </div>
        </section>
    );
};

const Philosophy = () => {
    const sectionRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(textRef.current.children, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                y: 40,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: "power3.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="philosophy" className="relative py-40 overflow-hidden bg-background">
            <div className="absolute inset-0 opacity-10">
                <img
                    src="https://images.unsplash.com/photo-1510511459019-5dee9954ffdc?q=80&w=2070&auto=format&fit=crop"
                    className="w-full h-full object-cover grayscale brightness-50"
                    alt="Texture"
                />
            </div>

            <div className="relative z-10 px-8 max-w-5xl mx-auto text-center">
                <p className="text-xs font-mono uppercase tracking-[0.4em] opacity-40 mb-12">The Manifesto</p>
                <div ref={textRef} className="space-y-12">
                    <p className="text-xl md:text-3xl font-light opacity-60 italic">
                        "Most digital solutions focus on masking the surface."
                    </p>
                    <h2 className="text-5xl md:text-8xl font-drama leading-none">
                        We focus on <span className="text-accent italic">Eradicating</span> the Signal.
                    </h2>
                    <div className="flex justify-center pt-8">
                        <Fingerprint className="w-12 h-12 text-accent opacity-20" />
                    </div>
                </div>
            </div>
        </section>
    );
};

const ProtocolSection = () => {
    const triggerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const cards = cardsRef.current;

            cards.forEach((card, i) => {
                ScrollTrigger.create({
                    trigger: card,
                    start: "top top",
                    pin: true,
                    pinSpacing: false,
                    scrub: true,
                    onUpdate: (self) => {
                        const progress = self.progress;
                        if (i < cards.length - 1) {
                            gsap.set(card, {
                                scale: 1 - progress * 0.05,
                                opacity: 1 - progress * 0.8,
                                filter: `blur(${progress * 10}px)`
                            });
                        }
                    }
                });
            });
        }, triggerRef);
        return () => ctx.revert();
    }, []);

    const steps = [
        {
            id: "01",
            title: "Atmospheric Deployment",
            desc: "Initialization of the encrypted mesh network across all global nodes.",
            icon: <Globe className="w-6 h-6" />
        },
        {
            id: "02",
            title: "Hardened Encapsulation",
            desc: "Every packet of data wrapped in multiple layers of polymorphic encryption.",
            icon: <Lock className="w-6 h-6" />
        },
        {
            id: "03",
            title: "Signal Dissolution",
            desc: "Automated purge of all metadata and routing historical traces.",
            icon: <EyeOff className="w-6 h-6" />
        }
    ];

    return (
        <section ref={triggerRef} id="protocol" className="px-8 bg-background">
            <div className="max-w-4xl mx-auto py-32">
                <h2 className="text-4xl font-extrabold mb-12 text-center tracking-tighter uppercase">The Protocol</h2>
                <div className="space-y-[100vh]">
                    {steps.map((step, i) => (
                        <div
                            key={i}
                            ref={el => cardsRef.current[i] = el}
                            className="w-full h-screen flex items-center justify-center relative border-b border-ghost/5"
                        >
                            <div className="bg-graphite p-12 md:p-20 rounded-[3rem] border border-ghost/10 shadow-3xl w-full flex flex-col md:flex-row gap-12 items-center">
                                <div className="flex-1">
                                    <span className="font-mono text-accent text-2xl mb-4 block">{step.id}</span>
                                    <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">{step.title}</h3>
                                    <p className="text-lg opacity-60 leading-relaxed font-light">{step.desc}</p>
                                </div>
                                <div className="w-40 h-40 bg-background rounded-full flex items-center justify-center border border-accent/20">
                                    {step.icon}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="bg-graphite text-ghost pt-32 pb-12 px-8 rounded-t-[4rem]">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <Shield className="w-6 h-6 text-accent" />
                            <span className="font-extrabold text-2xl uppercase italic">Brightside</span>
                        </div>
                        <p className="max-w-sm opacity-50 text-sm leading-relaxed">
                            Engineering the next generation of absolute digital privacy. Your signal starts here, and ends here.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 font-mono text-xs uppercase tracking-widest text-accent">Links</h4>
                        <ul className="space-y-4 text-sm opacity-60">
                            <li><a href="#" className="hover:text-accent transition-colors">Manifesto</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Technology</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Node Network</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 font-mono text-xs uppercase tracking-widest text-accent">Status</h4>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                            <span className="font-mono text-[10px] uppercase">Node Ops: Optimized</span>
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t border-ghost/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono opacity-40 uppercase tracking-widest">
                    <div>© 2026 Brightside Privacy Installation</div>
                    <div>Zero Signal Architecture v2.4</div>
                    <div className="flex gap-8">
                        <a href="#">Security</a>
                        <a href="#">Privacy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default function App() {
    return (
        <div className="min-h-screen bg-background text-ghost selection:bg-accent selection:text-background overflow-x-hidden">
            <Navbar />
            <main>
                <Hero />
                <Features />
                <Philosophy />
                <ProtocolSection />

                {/* Gallery / CTA Section */}
                <section id="gallery" className="py-20 px-8">
                    <div className="max-w-7xl mx-auto rounded-[3rem] bg-accent p-12 md:p-24 text-background flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-xl">
                            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-none mb-8">Ready to vanish?</h2>
                            <p className="text-xl font-medium opacity-80 mb-8">
                                Join the exclusive cohort of entities operating beyond the reach of pervasive digital tracking.
                            </p>
                            <button className="bg-background text-ghost px-10 py-5 rounded-full font-bold text-lg hover:bg-graphite transition-colors flex items-center gap-3">
                                Secure Membership <ArrowRight className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="relative group overflow-hidden rounded-2xl md:w-1/3">
                            <img
                                src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2070&auto=format&fit=crop"
                                className="grayscale contrast-125 group-hover:scale-110 transition-transform duration-1000"
                                alt="Security Gallery"
                            />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
