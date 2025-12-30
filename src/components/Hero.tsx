import React from 'react';
import { Mail, Github, Linkedin, User as UserIcon, BookOpen, FileText, Newspaper, Building2, IdCard, Phone, Fingerprint, GraduationCap, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeroProps {
    data: Record<string, string>;
    publicationStats?: {
        journals: number;
        conferences: number;
        books: number;
    };
    socialLinks?: {
        mail?: string;
        github?: string;
        linkedin?: string;
    };
}

export const Hero: React.FC<HeroProps> = ({ data, publicationStats, socialLinks }) => {
    const name = data['Full Name'] || 'Faculty Member';
    const designation = data['Designation'] || 'Designation';
    const dept = data['Department'] || '';
    const institution = data['Institution Name'];
    const employeeId = data['Employee ID'];
    const officialEmail = data['Official Email'];
    const phone = data['Phone Number'];
    const ensureProtocol = (link: string) => {
        if (!link || link === '#') return '#';
        if (link.startsWith('http://') || link.startsWith('https://')) return link;
        return `https://${link}`;
    };


    // For hrefs
    const githubLink = ensureProtocol(socialLinks?.github || '#');
    const linkedinLink = ensureProtocol(socialLinks?.linkedin || '#');
    const findKey = (search: string) => {
        const key = Object.keys(data).find(k => k.toLowerCase().trim() === search.toLowerCase());
        return key ? data[key] : undefined;
    };

    const orcid = findKey('orc id') || findKey('orcid') || findKey('orcid id');
    const scholar = findKey('google scholar') || findKey('scholar') || findKey('scholar link');
    const scopus = findKey('scopus') || findKey('scopus id');

    const orcidLink = orcid ? (orcid.startsWith('http') ? orcid : `https://orcid.org/${orcid}`) : '';
    const scholarLink = ensureProtocol(scholar || '');
    const scopusLink = scopus ? (scopus.startsWith('http') ? scopus : `https://www.scopus.com/authid/detail.uri?authorId=${scopus}`) : '';

    const getPhotoUrl = (url: string) => {
        if (!url) return '';

        // Handle various Google Drive URL formats
        if (url.includes('drive.google.com')) {
            let id = '';
            // Match /d/ID or /file/d/ID
            const dMatch = url.match(/\/d\/([a-zA-Z0-9_-]{25,})/);
            // Match id=ID
            const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]{25,})/);

            if (dMatch && dMatch[1]) id = dMatch[1];
            else if (idMatch && idMatch[1]) id = idMatch[1];

            if (id) {
                // This is the most reliable "hotlink" format for Google Drive photos
                return `https://drive.google.com/thumbnail?id=${id}&sz=w1000`;
            }
        }
        return url;
    };

    const photo = getPhotoUrl(data['Profile Photo Link']);

    return (
        <section id="basicInfo" className="min-h-screen relative flex flex-col md:flex-row items-center overflow-hidden bg-surface-200">
            {/* Theme Background Shape - The 'Curve' */}
            <div className="absolute top-0 left-0 w-full md:w-[45%] h-full bg-primary-200 rounded-br-[100px] md:rounded-br-[200px] z-0"></div>

            {/* Decorative Outline Circles */}
            <div className="absolute bottom-10 right-10 w-96 h-96 border border-primary-200 rounded-full z-0 pointer-events-none opacity-50"></div>

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                {/* Left Content Column */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col space-y-8 md:pr-10"
                >
                    {/* Greeting */}
                    <motion.h3
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg md:text-xl font-medium text-slate-600 tracking-wide"
                    >
                        Hello, I'm
                    </motion.h3>

                    {/* Name - Single Line */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold leading-tight text-primary-500 whitespace-nowrap tracking-tighter"
                    >
                        {name}
                    </motion.h1>

                    {/* Designation */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-2"
                    >
                        <p className="text-xl md:text-2xl font-bold text-slate-700">
                            {designation}
                        </p>
                        <p className="text-lg text-slate-500 font-medium italic">
                            {dept}
                        </p>
                    </motion.div>

                    {/* Additional Info (Contact Details) */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.52 }}
                        className="space-y-3 text-slate-600 font-medium text-15 md:text-base mt-4"
                    >
                        {institution && (
                            <div className="flex items-center gap-3">
                                <Building2 size={18} className="text-primary-500 shrink-0" />
                                <span>{institution}</span>
                            </div>
                        )}
                        {employeeId && (
                            <div className="flex items-center gap-3">
                                <IdCard size={18} className="text-primary-500 shrink-0" />
                                <span>ID: {employeeId}</span>
                            </div>
                        )}
                        {officialEmail && (
                            <div className="flex items-center gap-3">
                                <Mail size={18} className="text-primary-500 shrink-0" />
                                <span>{officialEmail}</span>
                            </div>
                        )}
                        {phone && (
                            <div className="flex items-center gap-3">
                                <Phone size={18} className="text-primary-500 shrink-0" />
                                <span>{phone}</span>
                            </div>
                        )}
                        {orcid && (
                            <div className="flex items-center gap-3">
                                <Fingerprint size={18} className="text-primary-500 shrink-0" />
                                <span className="font-bold">ORCID:</span>
                                <a href={orcidLink} target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:underline">{orcid}</a>
                            </div>
                        )}
                        {scholar && (
                            <div className="flex items-center gap-3">
                                <GraduationCap size={18} className="text-primary-500 shrink-0" />
                                <span className="font-bold">Scholar:</span>
                                {scholar.startsWith('http') ? (
                                    <a href={scholarLink} target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:underline truncate max-w-[200px]">Link</a>
                                ) : (
                                    <span>{scholar}</span>
                                )}
                            </div>
                        )}
                        {scopus && (
                            <div className="flex items-center gap-3">
                                <Search size={18} className="text-primary-500 shrink-0" />
                                <span className="font-bold">Scopus:</span>
                                <a href={scopusLink} target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:underline">{scopus}</a>
                            </div>
                        )}
                    </motion.div>


                    {/* Publication Analysis - Interactive Single Book (Refined Design) */}
                    {publicationStats && (publicationStats.journals > 0 || publicationStats.conferences > 0 || publicationStats.books > 0) && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.55 }}
                            className="flex pt-6 items-start justify-start pl-4"
                            style={{ perspective: "1500px" }}
                        >
                            {(() => {
                                const stats = [
                                    { label: 'journals', count: publicationStats.journals, icon: <FileText />, color: 'text-primary-700' },
                                    { label: 'conferences', count: publicationStats.conferences, icon: <Newspaper />, color: 'text-primary-700' },
                                    { label: 'books', count: publicationStats.books, icon: <BookOpen />, color: 'text-primary-700' }
                                ].filter(stat => stat.count > 0);

                                const [page, setPage] = React.useState(0);
                                const stat = stats[page];

                                return (
                                    <motion.div
                                        onClick={() => setPage((prev) => (prev + 1) % stats.length)}
                                        initial={{ rotateY: -10, rotateX: 5 }}
                                        whileHover={{
                                            rotateY: 0,
                                            rotateX: 0,
                                            scale: 1.05,
                                            z: 10
                                        }}
                                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                        className="relative group w-36 h-48 cursor-pointer"
                                        style={{ transformStyle: "preserve-3d" }}
                                    >
                                        {/* Background Stack Layers (Softer, White) */}
                                        <div className="absolute top-0 left-0 w-full h-full bg-white rounded-r-2xl rounded-l-md shadow-sm border border-slate-100 -translate-x-2 translate-y-2 -z-10 bg-gradient-to-br from-slate-50 to-white opacity-80"></div>
                                        <div className="absolute top-0 left-0 w-full h-full bg-white rounded-r-2xl rounded-l-md shadow-sm border border-slate-100 -translate-x-1 translate-y-1 -z-10 bg-gradient-to-br from-slate-50 to-white opacity-90"></div>

                                        {/* Main Note Sheet */}
                                        <div className="relative w-full h-full bg-white rounded-r-2xl rounded-l-md shadow-[2px_3px_12px_rgba(0,0,0,0.06)] border-[0.5px] border-slate-200/60 overflow-hidden flex flex-col z-10">

                                            {/* Spine Shadow Gradient (Subtle) */}
                                            <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-slate-100/40 via-slate-50/10 to-transparent z-20 pointer-events-none"></div>

                                            {/* Ruled Lines Background (Very faint blue/grey) */}
                                            <div className="absolute inset-0 flex flex-col pt-6 px-0 pointer-events-none">
                                                {[...Array(8)].map((_, idx) => (
                                                    <div key={idx} className="flex-1 border-b border-blue-50/40 w-full bg-transparent"></div>
                                                ))}
                                            </div>

                                            {/* Content Container (Animated Switch) */}
                                            <div className="relative z-30 flex-1 flex flex-col items-center justify-center p-3 pb-5">
                                                <AnimatePresence mode='wait'>
                                                    <motion.div
                                                        key={page}
                                                        initial={{ opacity: 0, y: 5, scale: 0.95 }}
                                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                                        exit={{ opacity: 0, y: -5, scale: 0.95 }}
                                                        transition={{ duration: 0.25, ease: "easeOut" }}
                                                        className="flex flex-col items-center w-full"
                                                    >
                                                        {/* Count Number - Dark Green */}
                                                        <div className={`text-5xl font-black tracking-tight ${stat.color} drop-shadow-sm`}>
                                                            {stat.count}
                                                        </div>

                                                        {/* Divider - Cyan/Mint Pill */}
                                                        <div className="w-6 h-1 bg-primary-200 rounded-full my-3"></div>

                                                        {/* Label - Small, Spaced, Grey-Blue */}
                                                        <div className="text-[9px] font-bold tracking-[0.25em] text-slate-500 uppercase">
                                                            {stat.label}
                                                        </div>
                                                    </motion.div>
                                                </AnimatePresence>

                                                {/* Light Watermark Icon (Bottom Right) */}
                                                <div className="absolute bottom-3 right-3 text-slate-200/60 -rotate-12 group-hover:scale-110 transition-transform duration-500">
                                                    {React.cloneElement(stat.icon as any, { size: 28, strokeWidth: 1.5 })}
                                                </div>

                                                {/* Navigation Hint (Clean Arrow) */}
                                                <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-20 group-hover:opacity-100 transition-all duration-300 text-slate-400 hover:text-primary-500 hover:translate-x-1">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M9 18l6-6-6-6" />
                                                    </svg>
                                                </div>

                                                {/* Page Indicator (Dots) */}
                                                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                                                    {stats.map((_, idx) => (
                                                        <div key={idx} className={`w-1 h-1 rounded-full transition-all duration-300 ${idx === page ? 'bg-slate-600 scale-110' : 'bg-slate-200'}`}></div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Soft Ambient Shadow */}
                                        <div className="absolute inset-0 bg-slate-900/5 rounded-r-2xl blur-xl -z-20 translate-y-4 translate-x-1 opacity-100 transition-opacity duration-300"></div>
                                    </motion.div>
                                );
                            })()}
                        </motion.div>
                    )}


                    {/* Social Icons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-wrap gap-4"
                    >
                        {[
                            { icon: <Mail size={20} />, href: '#contact', color: 'bg-primary-500', label: 'Email' },
                            { icon: <Github size={20} />, href: githubLink, color: 'bg-slate-700', label: 'Github' },
                            { icon: <Linkedin size={20} />, href: linkedinLink, color: 'bg-primary-600', label: 'LinkedIn' },
                            { icon: <Fingerprint size={20} />, href: orcidLink, color: 'bg-orange-600', label: 'ORCID' },
                            { icon: <GraduationCap size={20} />, href: scholarLink, color: 'bg-blue-600', label: 'Scholar' },
                            { icon: <Search size={20} />, href: scopusLink, color: 'bg-sky-700', label: 'Scopus' }
                        ].filter(social => social.href && social.href !== '#' && social.href !== 'https://').map((social, i) => (
                            <a
                                key={i}
                                href={social.href}
                                target={social.href.startsWith('http') ? "_blank" : undefined}
                                rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined}
                                className="group relative w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:text-white transition-all duration-300 hover:border-transparent hover:-translate-y-1 overflow-hidden"
                                title={social.label}
                            >
                                <div className={`absolute inset-0 ${social.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                                <span className="relative z-10">{social.icon}</span>
                            </a>
                        ))}
                    </motion.div>


                    {/* CTA Button */}
                    <motion.a
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        href="#contact"
                        className="btn-premium px-8 py-4 rounded-full text-white font-bold text-lg w-fit shadow-md hover:shadow-lg bg-primary-500"
                    >
                        Get Started
                    </motion.a>
                </motion.div>

                {/* Right Photo Column */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="flex justify-center relative md:pt-16"
                    style={{ perspective: "1000px" }}
                >
                    <motion.div
                        className="relative"
                        animate={{
                            rotateY: [0, 5, 0, -5, 0],
                            y: [0, -10, 0, -10, 0]
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        style={{ transformStyle: "preserve-3d" }}
                    >
                        {/* Decorative Circle Behind Photo */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full border border-[#d6d3d1] opacity-60"></div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] rounded-full border border-[#e7e5e4] opacity-80"></div>

                        <motion.div
                            className="relative w-48 h-48 sm:w-60 sm:h-60 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl"
                            whileHover={{ scale: 1.05, translateZ: 50 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            {photo ? (
                                <img
                                    src={photo}
                                    alt={name}
                                    className="w-full h-full object-cover object-top transform hover:scale-110 transition-transform duration-700"
                                    referrerPolicy="no-referrer"
                                />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-200 text-slate-500">
                                    <UserIcon size={96} className="opacity-50" />
                                    <span className="mt-4 opacity-50 font-semibold">No Photo</span>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
};
