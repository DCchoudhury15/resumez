import React, { useState, useContext, useEffect, useRef } from 'react';
import { ArrowRight, X, Menu, FileDown, PenLine, LayoutTemplate } from 'lucide-react';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { ProfileInfoCard } from '../components/Cards';
import Login from "../components/Login.jsx";
import Modal from "../components/Modal.jsx";
import SignUp from "../components/SignUp.jsx";
import Resume1 from '../assets/Resume1.png';
import Resume2 from '../assets/Resume2.png';
import Resume3 from '../assets/Resume3.png';

const TEMPLATES = [
    { img: Resume1, name: 'Classic', note: 'Two columns, skills on the side' },
    { img: Resume2, name: 'Centered', note: 'One column, easy to scan' },
    { img: Resume3, name: 'Sidebar', note: 'Contact and skills in a rail' },
];

// Three real template sheets, fanned out. They tilt with the pointer and cycle on click.
const TemplateStack = () => {
    const [front, setFront] = useState(0);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const ref = useRef(null);

    useEffect(() => {
        const t = setInterval(() => setFront(f => (f + 1) % TEMPLATES.length), 4200);
        return () => clearInterval(t);
    }, [front]);

    const onMove = e => {
        const r = ref.current.getBoundingClientRect();
        setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -10, y: ((e.clientX - r.left) / r.width - 0.5) * 14 });
    };

    return (
        <div
            ref={ref}
            onMouseMove={onMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            onClick={() => setFront(f => (f + 1) % TEMPLATES.length)}
            className="relative mx-auto h-[420px] w-[300px] sm:h-[500px] sm:w-[360px] cursor-pointer select-none [perspective:1400px]"
            title="Click to flip through the templates"
        >
            <div
                className="relative h-full w-full transition-transform duration-300 ease-out [transform-style:preserve-3d]"
                style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
            >
                {TEMPLATES.map((t, i) => {
                    const pos = (i - front + TEMPLATES.length) % TEMPLATES.length;
                    const styles = [
                        { transform: 'translate3d(0,0,60px) rotate(0deg)', zIndex: 3, opacity: 1 },
                        { transform: 'translate3d(46px,18px,0) rotate(6deg)', zIndex: 2, opacity: 0.85 },
                        { transform: 'translate3d(-46px,30px,-40px) rotate(-7deg)', zIndex: 1, opacity: 0.6 },
                    ][pos];
                    return (
                        <img
                            key={t.name}
                            src={t.img}
                            alt={`${t.name} template`}
                            draggable={false}
                            className="absolute inset-0 h-full w-full rounded-md bg-[#f7f4ee] object-cover object-top shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-black/10 transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
                            style={styles}
                        />
                    );
                })}
            </div>
            <div className="absolute -bottom-10 left-0 right-0 flex justify-center gap-2">
                {TEMPLATES.map((t, i) => (
                    <button
                        key={t.name}
                        type="button"
                        onClick={e => { e.stopPropagation(); setFront(i); }}
                        className={`h-1.5 rounded-full transition-all ${i === front ? 'w-8 bg-violet-400' : 'w-3 bg-white/20 hover:bg-white/40'}`}
                        aria-label={`Show ${t.name}`}
                    />
                ))}
            </div>
        </div>
    );
};

// A tiny editor: type on the left, the paper on the right updates as you go.
const LivePreview = () => {
    const [data, setData] = useState({
        name: 'Priya Sharma',
        role: 'Backend Engineer',
        summary: 'I build APIs that stay up. Four years of Go and PostgreSQL, from first commit to on-call.',
        skills: 'Go, PostgreSQL, Kubernetes, gRPC',
    });
    const set = k => e => setData(d => ({ ...d, [k]: e.target.value }));
    const field = 'w-full rounded-lg border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/70';
    const skills = data.skills.split(',').map(s => s.trim()).filter(Boolean);

    return (
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] items-stretch">
            <div className="rounded-2xl border border-white/10 bg-[#15121f]/80 p-6 backdrop-blur">
                <div className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Try it, type anything
                </div>
                <div className="space-y-4">
                    <label className="block"><span className="mb-1.5 block text-xs text-zinc-400">Full name</span><input className={field} value={data.name} onChange={set('name')} /></label>
                    <label className="block"><span className="mb-1.5 block text-xs text-zinc-400">Role</span><input className={field} value={data.role} onChange={set('role')} /></label>
                    <label className="block"><span className="mb-1.5 block text-xs text-zinc-400">Summary</span><textarea rows={3} className={`${field} resize-none`} value={data.summary} onChange={set('summary')} /></label>
                    <label className="block"><span className="mb-1.5 block text-xs text-zinc-400">Skills, comma separated</span><input className={field} value={data.skills} onChange={set('skills')} /></label>
                </div>
            </div>

            <div className="relative rounded-2xl bg-[#f7f4ee] p-7 sm:p-9 text-zinc-800 shadow-[0_40px_100px_-30px_rgba(139,92,246,0.45)]">
                <div className="absolute right-5 top-5 rounded-full bg-zinc-900/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Live preview</div>
                <h3 className="font-serif text-3xl sm:text-4xl leading-tight text-zinc-900 break-words">{data.name || 'Your name'}</h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-violet-700 break-words">{data.role || 'Your role'}</p>
                <div className="my-5 h-px bg-zinc-300" />
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500">Summary</p>
                <p className="mt-2 text-sm leading-relaxed break-words">{data.summary || 'A sentence or two about what you do best.'}</p>
                <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500">Skills</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                    {(skills.length ? skills : ['Add', 'some', 'skills']).map((s, i) => (
                        <span key={`${s}-${i}`} className="rounded border border-zinc-300 bg-white px-2 py-0.5 text-xs text-zinc-700">{s}</span>
                    ))}
                </div>
                <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500">Experience</p>
                <div className="mt-3 space-y-2">
                    <div className="h-2 w-3/4 rounded bg-zinc-200" />
                    <div className="h-2 w-full rounded bg-zinc-200" />
                    <div className="h-2 w-5/6 rounded bg-zinc-200" />
                </div>
            </div>
        </div>
    );
};

const LandingPage = () => {
    const { user } = useContext(UserContext);
    const navigate = useNavigate();
    const [openAuthModal, setOpenAuthModal] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState("login");

    const handleCTA = () => {
        if (!user) setOpenAuthModal(true);
        else navigate('/dashboard');
    };

    const primary = 'group inline-flex items-center gap-2 rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-400';
    const ghost = 'inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/40 hover:text-white';

    return (
        <div className="min-h-screen text-zinc-100">
            <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#0c0a12]/75 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                    <a href="#" className="flex items-baseline gap-1 font-serif text-2xl italic text-white">
                        resumez<span className="not-italic text-violet-400">.</span>
                    </a>
                    <nav className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
                        <a href="#try" className="hover:text-white">Try it</a>
                        <a href="#templates" className="hover:text-white">Templates</a>
                        <a href="#how" className="hover:text-white">How it works</a>
                    </nav>
                    <div className="hidden md:block">
                        {user ? <ProfileInfoCard /> : (
                            <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-zinc-900 transition-colors hover:bg-violet-200" onClick={() => setOpenAuthModal(true)}>
                                Get started
                            </button>
                        )}
                    </div>
                    <button className="rounded-lg p-2 text-zinc-300 md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
                        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
                {mobileMenuOpen && (
                    <div className="border-t border-white/5 bg-[#0c0a12]/95 px-4 py-4 md:hidden">
                        <div className="flex flex-col gap-3 text-sm text-zinc-300">
                            <a href="#try" onClick={() => setMobileMenuOpen(false)}>Try it</a>
                            <a href="#templates" onClick={() => setMobileMenuOpen(false)}>Templates</a>
                            <a href="#how" onClick={() => setMobileMenuOpen(false)}>How it works</a>
                            <button className={`${primary} mt-2 justify-center`} onClick={() => { setMobileMenuOpen(false); handleCTA(); }}>
                                {user ? 'Go to dashboard' : 'Get started'}
                            </button>
                        </div>
                    </div>
                )}
            </header>

            <main>
                {/* Hero */}
                <section className="mx-auto grid max-w-6xl items-center gap-16 px-4 pb-24 pt-32 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-40">
                    <div>
                        <p className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-violet-300/80">Free resume builder</p>
                        <h1 className="font-serif text-[44px] leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
                            Your whole story, <em className="text-violet-300">on one clean page.</em>
                        </h1>
                        <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
                            Pick a clean template, fill in your story section by section, and watch the page lay itself out. Download a print-ready PDF when it looks right.
                        </p>
                        <div className="mt-9 flex flex-wrap gap-3">
                            <button className={primary} onClick={handleCTA}>
                                Start your resume <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                            </button>
                            <a href="#try" className={ghost}>Try the editor</a>
                        </div>
                        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-zinc-500">
                            <span><b className="font-semibold text-zinc-200">3</b> templates</span>
                            <span><b className="font-semibold text-zinc-200">Live</b> preview</span>
                            <span><b className="font-semibold text-zinc-200">One-click</b> PDF</span>
                        </div>
                    </div>
                    <div className="pb-10">
                        <TemplateStack />
                    </div>
                </section>

                {/* Try it */}
                <section id="try" className="scroll-mt-20 border-t border-white/5 py-24">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6">
                        <div className="mb-12 max-w-2xl">
                            <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-violet-300/80">See it before you sign up</p>
                            <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl">Type on the left. <em className="text-violet-300">The page keeps up.</em></h2>
                        </div>
                        <LivePreview />
                    </div>
                </section>

                {/* Templates */}
                <section id="templates" className="scroll-mt-20 border-t border-white/5 py-24">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6">
                        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                            <div className="max-w-xl">
                                <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-violet-300/80">Templates</p>
                                <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl">Three layouts. <em className="text-violet-300">No clutter.</em></h2>
                            </div>
                            <p className="max-w-sm text-sm text-zinc-400">Each one is plain enough for applicant tracking systems to read, and you can switch at any point without retyping.</p>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {TEMPLATES.map(t => (
                                <button key={t.name} type="button" onClick={handleCTA} className="group text-left">
                                    <div className="relative overflow-hidden rounded-xl bg-[#f7f4ee] ring-1 ring-white/10 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:ring-violet-400/60">
                                        <img src={t.img} alt={`${t.name} template`} className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                                        <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-[#0c0a12]/90 px-4 py-3 text-sm font-semibold text-white backdrop-blur transition-transform duration-300 group-hover:translate-y-0">
                                            Use this template <ArrowRight size={16} />
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-baseline justify-between gap-3">
                                        <span className="font-serif text-2xl text-white">{t.name}</span>
                                        <span className="text-xs text-zinc-500">{t.note}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* How it works */}
                <section id="how" className="scroll-mt-20 border-t border-white/5 py-24">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6">
                        <h2 className="mb-14 max-w-xl font-serif text-4xl leading-tight text-white sm:text-5xl">Three steps, <em className="text-violet-300">about five minutes.</em></h2>
                        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
                            {[
                                { icon: LayoutTemplate, title: 'Pick a layout', text: 'Start from one of the templates. Change your mind later, your content moves with you.' },
                                { icon: PenLine, title: 'Fill your story', text: 'Profile, experience, projects, skills, education. A progress bar shows what is still empty.' },
                                { icon: FileDown, title: 'Download the PDF', text: 'Choose a colour theme and export an A4 PDF that prints exactly like the preview.' },
                            ].map(({ icon: Icon, title, text }, i) => (
                                <div key={title} className="bg-[#0f0c17] p-8 transition-colors hover:bg-[#15121f]">
                                    <div className="mb-8 flex items-center justify-between">
                                        <Icon size={22} className="text-violet-300" />
                                        <span className="font-serif text-5xl text-white/10">0{i + 1}</span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-white">{title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="border-t border-white/5 py-24">
                    <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                        <h2 className="font-serif text-5xl leading-tight text-white sm:text-6xl">Ready when <em className="text-violet-300">you are.</em></h2>
                        <button className={`${primary} mt-10`} onClick={handleCTA}>
                            Build my resume <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                        </button>
                    </div>
                </section>
            </main>

            <footer className="border-t border-white/5 py-8">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-sm text-zinc-500 sm:px-6">
                    <span className="font-serif text-lg italic text-zinc-300">resumez<span className="not-italic text-violet-400">.</span></span>
                    <span>Built by Divyanshu Choudhury</span>
                </div>
            </footer>

            <Modal isOpen={openAuthModal} onClose={() => { setOpenAuthModal(false); setCurrentPage("login"); }} hideHeader>
                <div>
                    {currentPage === "login" && <Login setCurrentPage={setCurrentPage} />}
                    {currentPage === "signup" && <SignUp setCurrentPage={setCurrentPage} />}
                </div>
            </Modal>
        </div>
    );
};

export default LandingPage;
