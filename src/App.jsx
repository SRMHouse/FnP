import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    Leaf,
    ShoppingBag,
    Mail,
    Phone,
    Globe,
    CheckCircle2,
    Package,
    Menu,
    X,
    ArrowRight,
    Hand,
    ShieldCheck,
    Truck
} from 'lucide-react';

const App = () => {
    const [currentPage, setCurrentPage] = useState(0);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);
    const autoSwipeTimerRef = useRef(null);
    const [showSwipeHint, setShowSwipeHint] = useState(true);

    // Minimum swipe distance (in px) 
    const minSwipeDistance = 50;

    // Reset auto-swipe timer on interaction
    const resetAutoSwipe = useCallback(() => {
        if (autoSwipeTimerRef.current) {
            clearInterval(autoSwipeTimerRef.current);
        }
        autoSwipeTimerRef.current = setInterval(() => {
            next();
        }, 10000); // 10 seconds
    }, []); // Re-create when currentPage changes to capture correct state if needed, though functional update handles logic.

    const onTouchStart = (e) => {
        setTouchEnd(null); // Reset
        setTouchStart(e.targetTouches[0].clientX);
        resetAutoSwipe();
        setShowSwipeHint(false); // Hide hint on first interaction
    };

    const onTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe) {
            next();
        } else if (isRightSwipe) {
            prev();
        }
        resetAutoSwipe();
    };

    // Auto-swipe setup
    useEffect(() => {
        resetAutoSwipe();
        return () => clearInterval(autoSwipeTimerRef.current);
    }, [resetAutoSwipe]);

    // Hide swipe hint after 4 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSwipeHint(false);
        }, 4000);
        return () => clearTimeout(timer);
    }, []);

    const pages = [
        // PAGE 1: COVER
        {
            type: 'cover',
            title: 'SR MERCHANT HOUSE',
            subtitle: 'Sustainable Jute Planters & Green Gifting',
            tagline: 'Handcrafted · Eco-friendly · Retail-ready',
            year: 'Trade Catalogue — 2026',
            image: '/cover-image.jpg',
            bg: 'bg-[#FDFCF8]' // Warm off-white
        },
        // PAGE 2: BRAND STORY
        {
            type: 'content',
            header: 'BRAND STORY',
            title: 'Rooted in Sustainability. Designed for Gifting.',
            content: 'SR Merchant House is a merchant trading house specialising in premium jute and jute-based lifestyle products. We collaborate with skilled artisan clusters to design and produce planters and gifting solutions that meet modern retail standards, sustainability goals and premium presentation requirements.',
            sections: [
                { label: 'Our range is crafted for:', items: ['Indoor and outdoor plant décor', 'Gifting and special occasions', 'Corporate and seasonal merchandising'] },
                { label: 'Key benefits:', items: ['100% natural jute exterior', 'Handcrafted finishes', 'Custom branding available'] }
            ],
            bg: 'bg-white'
        },
        // REMOVED "WHY JUTE" PAGE AS REQUESTED
        // PAGE 4: SKU 1
        {
            type: 'sku',
            skuId: 'SKU 1',
            name: 'Classic Bell Jute Hanging Planter',
            dims: '16 cm × 14 cm',
            material: 'Natural jute outer + reinforced inner bag',
            finish: 'Raw jute with braided jute hanger. Colour options: Natural, Dark hemp.',
            copy: 'Bell-shaped woven jute planter with a reinforced base, designed for indoor plants and natural home décor settings.',
            sellingPoints: [
                'Strong hanger, neat finishing.',
                'Optional woven jute tag or dye-border for co-branding.',
                'Ideal for trailing plants and small ferns.'
            ],
            packaging: 'Individual kraft box + tissue (gift-ready option available).',
            image: '/bell-hanging-planter-new.jpg'
        },
        // PAGE 5: SKU 2
        {
            type: 'sku',
            skuId: 'SKU 2',
            name: 'Flower Bouquet Jute Covering',
            dims: 'Standard Bouquet Size',
            material: '100% Natural Jute',
            finish: 'Rustic weave, soft texture.',
            copy: 'Reusable natural jute wrap for flower bouquets, developed as an eco-friendly alternative to plastic sleeves.',
            sellingPoints: [
                'Eco-friendly alternative to plastic sleeves.',
                'Reusable and biodegradable.',
                'Adds a rustic, premium charm to bouquets.'
            ],
            packaging: 'Bulk packed.',
            image: '/bouquet-covering.jpg'
        },
        // PAGE 6: SKU 3
        {
            type: 'sku',
            skuId: 'SKU 3',
            name: 'Printed Jute Flower Wrap',
            dims: 'Customizable',
            material: 'Jute with eco-friendly print',
            finish: 'Clean jute weave with festive/floral prints.',
            copy: 'Natural jute flower wrapping with eco-friendly floral or festive prints, suitable for retail florists and gifting.',
            sellingPoints: [
                'Fully customisable prints for branding or themes.',
                'Perfect for festive promotions and gifting.',
                'Sustainable and stylish presentation.'
            ],
            packaging: 'Flat packed.',
            image: '/sku3-flower-wrap.jpg'
        },
        // PAGE 7: SKU 4
        {
            type: 'sku',
            skuId: 'SKU 4',
            name: 'Jute Planter Basket',
            dims: 'Various sizes available',
            material: 'Soft jute weave',
            finish: 'Natural / Two-tone options.',
            copy: 'Soft-structure jute planter basket that can be rolled or folded, suitable for indoor plants, storage, and décor use.',
            sellingPoints: [
                'Versatile usage: planter, storage, or décor.',
                'Foldable design reduces shipping volume.',
                'Soft texture safe for all floor types.'
            ],
            packaging: 'Folded in polybag.',
            image: '/sku4-planter-basket.jpg'
        },
        // PAGE 8: SKU 5
        {
            type: 'sku',
            skuId: 'SKU 5',
            name: 'Wedding Flower Jute Basket',
            dims: 'Medium / Large',
            material: 'Structured jute',
            finish: 'Handcrafted with ribbon accents.',
            copy: 'Rustic jute basket designed for wedding ceremonies, flower arrangements, and traditional event décor.',
            sellingPoints: [
                'Elegant rustic design for special occasions.',
                'Sturdy construction for heavy arrangements.',
                'Can be customized with ribbons or tags.'
            ],
            packaging: 'Boxed.',
            image: '/sku5-wedding-basket-new.jpg'
        },
        // PAGE 9: SKU 6
        {
            type: 'sku',
            skuId: 'SKU 6',
            name: 'Jute rope pot hanger (single)',
            dims: 'Custom lengths',
            material: 'Jute',
            finish: 'Hand-knotted artisan finish.',
            copy: 'Jute rope hangings designed to hold different pots and flower plants, suitable for custom décor installations.',
            sellingPoints: [
                'Artisan handcrafted quality.',
                'Customizable designs for specific pot sizes.',
                'Strong and durable for hanging displays.'
            ],
            packaging: 'Carded or bagged.',
            image: '/sku6-pot-hanger.png'
        },
        // PAGE 10: SKU 7
        {
            type: 'sku',
            skuId: 'SKU 7',
            name: 'Jute rope pot hanger (double)',
            dims: 'Custom lengths',
            material: 'Jute',
            finish: 'Hand-knotted artisan finish.',
            copy: 'Double-tier jute rope hanging designed to display multiple plants, maximizing vertical space with natural elegance.',
            sellingPoints: [
                'Double-tier design for extra capacity.',
                'Artisan handcrafted quality.',
                'Strong and durable construction.'
            ],
            packaging: 'Carded or bagged.',
            image: '/sku7-pot-hanger-double.jpg'
        },
        // PAGE 11: CONTACT
        {
            type: 'contact',
            header: 'ORDERING & CONTACT',
            title: 'Commercial Terms',
            commercials: [
                { label: 'Lead time', text: '7-14 working days from sample approval.' },
                { label: 'Sample policy', text: 'Production samples available on request (charges apply).' },
                { label: 'Payment terms', text: '50% advance, balance before dispatch.' },
                { label: 'Packaging', text: 'Kraft boxes, gift-ready, or bulk carton options.' }
            ],
            cta: {
                title: 'Next Steps',
                text: 'We suggest a small launch PO to test market response: recommended sample pack including our key SKUs with co-branded sleeves.'
            },
            contact: {
                name: 'Dev Fuletra',
                role: 'Chief Marketing Officer',
                company: 'SetuRam Merchant House',
                email: 'admin@srmhouse.com',
                phone: '+91-7259600532'
            },
            bg: 'bg-[#1C1917]' // Very dark stone/black
        }
    ];

    // Using ref for length to be safe in callbacks if needed, though mostly static here
    const pagesLengthRef = useRef(pages.length);
    useEffect(() => { pagesLengthRef.current = pages.length; }, [pages.length]);

    const next = useCallback(() => {
        setCurrentPage((prev) => (prev + 1) % pagesLengthRef.current);
        resetAutoSwipe();
    }, [resetAutoSwipe]);

    const prev = useCallback(() => {
        setCurrentPage((prev) => (prev - 1 + pagesLengthRef.current) % pagesLengthRef.current);
        resetAutoSwipe();
    }, [resetAutoSwipe]);


    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [next, prev]);

    // Scroll to top on page change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentPage]);


    const renderPage = (page, idx) => {
        const isActive = currentPage === idx;
        if (!isActive) return null;

        return (
            <div
                key={idx}
                // Updated Container: No rounded/shadow on mobile (full screen). Rounded/Shadow on MD+.
                className={`w-full h-full md:h-auto md:bg-white md:shadow-2xl md:rounded-[2rem] overflow-hidden relative md:min-h-[800px] flex flex-col md:flex-row animate-in fade-in duration-700 md:slide-in-from-bottom-8 ${page.bg}`}
            >
                {page.type === 'cover' && (
                    <>
                        {/* Cover Content */}
                        <div className="flex-1 md:flex-1 p-6 md:p-16 lg:p-24 flex flex-col justify-center relative order-2 md:order-1 pt-4 md:pt-16 pb-24 md:pb-16 bg-[#FDFCF8]">
                            <div className="hidden md:block w-12 h-1 bg-emerald-700 mb-8 md:mb-12"></div>
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-stone-900 leading-[1.1] mb-6 font-serif">
                                {page.title}
                            </h1>
                            <p className="text-xl md:text-2xl text-stone-600 font-light tracking-wide mb-12">
                                {page.subtitle}
                            </p>
                            <div className="space-y-4">
                                <p className="flex items-center gap-3 text-emerald-800 text-xs font-bold tracking-[0.2em] uppercase">
                                    <Leaf size={16} /> {page.tagline}
                                </p>
                                <p className="text-stone-400 font-serif italic text-lg">{page.year}</p>
                            </div>
                        </div>
                        {/* Cover Image - Bigger on Mobile */}
                        <div className="h-[60vh] md:h-auto md:flex-1 bg-stone-200 overflow-hidden relative order-1 md:order-2">
                            <div className="absolute inset-0 bg-black/10 z-10"></div>
                            <img
                                src={page.image}
                                alt="Hero Cover"
                                className="w-full h-full object-cover transform scale-105"
                                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544650039-22886fbb4323?q=80&w=1000"; }}
                            />
                            {/* Swipe Hint Overlay */}
                            {showSwipeHint && (
                                <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/20 backdrop-blur-[2px] animate-in fade-in duration-1000">
                                    <div className="flex flex-col items-center text-white/90 animate-pulse">
                                        <Hand size={48} className="mb-2 animate-bounce-horizontal" />
                                        <p className="text-xs uppercase tracking-widest font-bold">Swipe to Explore</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </>
                )}

                {page.type === 'content' && (
                    <div className="w-full p-6 md:p-20 flex flex-col justify-center h-full pt-20 md:pt-20">
                        <span className="text-emerald-700 font-bold tracking-[0.2em] text-xs uppercase mb-6">{page.header}</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-8 max-w-3xl font-serif leading-tight">{page.title}</h2>
                        <p className="text-lg md:text-xl text-stone-600 leading-relaxed max-w-4xl mb-12 md:mb-16 font-light">{page.content}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                            {page.sections?.map((s, i) => (
                                <div key={i} className="space-y-4">
                                    <h3 className="font-serif font-bold text-stone-900 text-xl">{s.label}</h3>
                                    <ul className="space-y-3">
                                        {s.items.map((item, j) => (
                                            <li key={j} className="flex items-start gap-3 text-stone-600 text-sm md:text-base">
                                                <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                                                <span className="leading-snug">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                            {page.grid?.map((g, i) => (
                                <div key={i} className="group p-6 md:p-8 bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-xl hover:border-emerald-100 transition-all duration-300">
                                    <h3 className="font-serif font-bold text-stone-900 text-lg mb-3 group-hover:text-emerald-700 transition-colors">{g.title}</h3>
                                    <p className="text-stone-500 text-sm leading-relaxed">{g.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {page.type === 'sku' && (
                    <div className="flex flex-col md:flex-row h-full w-full pt-28 md:pt-0 overflow-y-auto md:overflow-hidden">
                        {/* Mobile Structure: Column > Container > Stack(Image, Badges) > Details */}

                        {/* Image Container with Stacked Badges */}
                        <div className="w-full px-6 pt-0 pb-6 md:p-6 md:flex-[1.3] md:h-full md:bg-stone-50 flex flex-col items-center justify-center relative md:order-1 shrink-0">

                            {/* Stack Context for Image and Badges */}
                            <div className="relative w-full aspect-square md:aspect-auto md:h-full flex items-center justify-center rounded-2xl bg-stone-50 md:bg-transparent overflow-hidden md:overflow-visible">

                                {/* Background Blob (Desktop only effect mostly) */}
                                <div className="absolute inset-0 bg-stone-200 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-1000 hidden md:block"></div>

                                {/* Image */}
                                <img
                                    src={page.image}
                                    alt={page.name}
                                    className="relative z-10 w-full h-full object-cover md:object-contain transform hover:scale-[1.02] transition-transform duration-700"
                                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=1000"; }}
                                />

                                {/* DATA OVERLAY: Top Left SKU */}
                                <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-md text-stone-900 px-4 py-2 text-xs font-bold tracking-wider rounded-lg shadow-sm">
                                    {page.skuId}
                                </div>

                                {/* DATA OVERLAY: Top Right Export Quality */}
                                <div className="absolute top-4 right-4 z-20 flex gap-2">
                                    <div className="bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase text-emerald-800 flex items-center gap-1 shadow-sm">
                                        <ShieldCheck size={12} /> Export Quality
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Details Section - Below Image on Mobile */}
                        <div className="w-full px-6 pb-24 md:p-16 md:flex-1 md:h-full md:flex md:flex-col md:justify-center md:order-2 bg-[#FDFCF8]">
                            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-3 font-serif">{page.name}</h2>
                            <p className="text-emerald-700 font-medium mb-8 italic text-lg">{page.copy}</p>

                            <div className="space-y-8">
                                <div className="grid grid-cols-2 gap-6 p-6 bg-white rounded-2xl border border-stone-100 shadow-sm">
                                    <div>
                                        <span className="block text-stone-400 font-bold uppercase tracking-wider text-[10px] mb-1">Dimensions</span>
                                        <span className="text-stone-800 font-semibold">{page.dims}</span>
                                    </div>
                                    <div>
                                        <span className="block text-stone-400 font-bold uppercase tracking-wider text-[10px] mb-1">Material</span>
                                        <span className="text-stone-800 font-semibold">{page.material}</span>
                                    </div>
                                    <div className="col-span-2 pt-4 border-t border-stone-100">
                                        <span className="block text-stone-400 font-bold uppercase tracking-wider text-[10px] mb-1">Finish</span>
                                        <span className="text-stone-800 text-sm">{page.finish}</span>
                                    </div>
                                </div>

                                <div>
                                    <span className="block text-stone-400 font-bold uppercase tracking-wider text-[10px] mb-3">Key Highlights</span>
                                    <ul className="space-y-3">
                                        {page.sellingPoints.map((p, i) => (
                                            <li key={i} className="flex gap-3 text-stone-600">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                                                <span className="text-sm md:text-base">{p}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Trust Footer */}
                                <div className="flex items-center gap-6 pt-6 border-t border-stone-200">
                                    <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-stone-400">
                                        <ShieldCheck size={14} className="text-emerald-600" /> 100% Quality Checked
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-stone-400">
                                        <Leaf size={14} className="text-emerald-600" /> Sustainable Material
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {page.type === 'contact' && (
                    <div className="w-full h-full flex flex-col md:flex-row pt-32 md:pt-0 overflow-y-auto md:overflow-hidden bg-[#1C1917] relative">
                        {/* Background Effects */}
                        <div className="absolute inset-0 bg-stone-900 z-0"></div>
                        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-900/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                        {/* Content Container - Column Layout */}
                        <div className="relative z-10 w-full flex flex-col md:grid md:grid-cols-2 gap-12 md:gap-24 items-center px-2 pb-2 md:p-24 max-w-7xl mx-auto h-full justify-start md:justify-center">

                            {/* Left Col: Terms & Commercials */}
                            <div className="w-full space-y-8">
                                <div>
                                    <span className="text-emerald-500 font-bold tracking-[0.2em] text-xs uppercase mb-4 block">Terms & Next Steps</span>
                                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-2 font-serif text-balance">{page.title}</h2>
                                    <div className="w-20 h-1 bg-emerald-600 mt-6 mb-8"></div>
                                </div>

                                {/* Commercials Grid */}
                                <div className="grid grid-cols-1 gap-6">
                                    {page.commercials.map((c, i) => (
                                        <div key={i} className="group border-l-2 border-emerald-900/50 pl-4 hover:border-emerald-500 transition-colors">
                                            <p className="text-[10px] font-bold uppercase text-emerald-500/80 mb-1 tracking-wider">{c.label}</p>
                                            <p className="text-stone-200 text-lg font-light leading-snug group-hover:text-white transition-colors">{c.text}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Next Steps Box */}
                                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md shadow-xl mt-8">
                                    <h3 className="text-white font-bold mb-3 flex items-center gap-3 text-lg">
                                        <ShoppingBag size={20} className="text-emerald-400" /> {page.cta.title}
                                    </h3>
                                    <p className="text-stone-400 text-sm leading-relaxed font-light">{page.cta.text}</p>
                                </div>
                            </div>

                            {/* Right Col: Contact Details */}
                            <div className="w-full flex flex-col justify-center space-y-12 pb-24 md:pb-0">
                                <div className="flex items-center gap-6">
                                    <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-800 to-emerald-950 border border-emerald-700/50 flex items-center justify-center text-emerald-400 shadow-2xl shadow-emerald-900/30 shrink-0">
                                        <span className="font-serif font-bold text-3xl">SR</span>
                                    </div>
                                    <div>
                                        <h4 className="text-3xl font-bold text-white leading-tight font-serif mb-1">{page.contact.name}</h4>
                                        <p className="text-emerald-500 font-medium text-xs uppercase tracking-[0.15em]">{page.contact.role}</p>
                                        <p className="text-stone-500 text-sm mt-1 font-serif italic">{page.contact.company}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <a href={`mailto:${page.contact.email}`} className="flex items-center gap-5 text-stone-400 hover:text-white transition-all group p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-900/20">
                                        <div className="p-2 bg-stone-800 rounded-lg group-hover:bg-emerald-900/50 transition-colors">
                                            <Mail size={20} className="text-stone-400 group-hover:text-emerald-400 transition-colors" />
                                        </div>
                                        <span className="text-lg font-light tracking-wide">{page.contact.email}</span>
                                    </a>
                                    <a href={`tel:${page.contact.phone.replace(/[^0-9+]/g, '')}`} className="flex items-center gap-5 text-stone-400 hover:text-white transition-all group p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-900/20">
                                        <div className="p-2 bg-stone-800 rounded-lg group-hover:bg-emerald-900/50 transition-colors">
                                            <Phone size={20} className="text-stone-400 group-hover:text-emerald-400 transition-colors" />
                                        </div>
                                        <span className="text-lg font-light tracking-wide">{page.contact.phone}</span>
                                    </a>
                                    <a href="https://www.srmhouse.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 text-stone-400 hover:text-white transition-all group p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-900/20">
                                        <div className="p-2 bg-stone-800 rounded-lg group-hover:bg-emerald-900/50 transition-colors">
                                            <Globe size={20} className="text-stone-400 group-hover:text-emerald-400 transition-colors" />
                                        </div>
                                        <span className="text-lg font-light tracking-wide">www.srmhouse.com</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div
            className="h-[100dvh] bg-stone-100 text-stone-800 font-sans selection:bg-emerald-200 selection:text-emerald-900 overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
        >
            {/* Sidebar / Navigation Overlay */}
            <div className={`fixed inset-0 z-50 transition-all duration-500 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                <div className={`absolute inset-0 bg-stone-900/60 backdrop-blur-md transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsMenuOpen(false)}></div>
                <div className={`relative w-80 max-w-[80vw] h-full bg-white shadow-2xl p-8 flex flex-col transform transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="flex justify-between items-center mb-8">
                        <span className="font-serif font-bold text-xl text-stone-900">Catalogue Index</span>
                        <button onClick={() => setIsMenuOpen(false)} className="p-2 rounded-full hover:bg-stone-100 transition-colors"><X size={20} /></button>
                    </div>

                    <div className="space-y-1 overflow-y-auto flex-1 pr-2 custom-scrollbar">
                        {pages.map((p, idx) => (
                            <button
                                key={idx}
                                onClick={() => { setCurrentPage(idx); setIsMenuOpen(false); }}
                                className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-4 ${currentPage === idx ? 'bg-emerald-50 text-emerald-900 font-bold shadow-sm' : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'}`}
                            >
                                <span className={`text-xs font-mono ${currentPage === idx ? 'opacity-100' : 'opacity-40'}`}>{(idx + 1).toString().padStart(2, '0')}</span>
                                <span className="truncate text-sm">{p.name || p.header || 'Cover'}</span>
                            </button>
                        ))}
                    </div>
                    <div className="mt-6 pt-6 border-t border-stone-100">
                        <p className="text-[10px] text-stone-400 uppercase tracking-widest text-center">SR Merchant House © 2026</p>
                    </div>
                </div>
            </div>

            {/* Header Bar */}
            <nav className="fixed top-0 w-full z-40 px-4 py-4 flex justify-between items-center pointer-events-none">
                <div className="pointer-events-auto bg-white/90 backdrop-blur-md shadow-lg border border-white/50 px-4 py-2 rounded-full flex items-center gap-3 transition-transform hover:scale-105">
                    <button onClick={() => setIsMenuOpen(true)} className="p-1 hover:bg-emerald-50 rounded-full transition-colors"><Menu size={20} className="text-stone-700" /></button>
                    {/* CONDITIONAL BRANDING for COVER PAGE: Hide if currentPage === 0 */}
                    {currentPage !== 0 && (
                        <span className="font-serif font-bold text-stone-900 text-sm hidden md:inline animate-in fade-in slide-in-from-bottom-4 duration-500">SR MERCHANT HOUSE</span>
                    )}
                    {currentPage !== 0 && (
                        <span className="font-serif font-bold text-stone-900 text-sm md:hidden animate-in fade-in slide-in-from-bottom-4 duration-500">SRMH</span>
                    )}
                </div>

                <div className="pointer-events-auto bg-white/90 backdrop-blur-md shadow-lg border border-white/50 px-4 py-2 rounded-full flex items-center gap-3">
                    <span className="text-xs font-mono font-medium text-stone-500">
                        {(currentPage + 1).toString().padStart(2, '0')} <span className="text-stone-300">/</span> {pages.length.toString().padStart(2, '0')}
                    </span>
                </div>
            </nav>

            {/* Main Page Content */}
            {/* Added pt-20 on mobile to ensure content isn't hidden behind nav */}
            <main className="w-full h-full md:p-8 flex items-center justify-center overscroll-none pt-0">
                <div className="w-full max-w-[1400px] h-full relative flex items-center">
                    {/* Navigation Buttons (Desktop) */}
                    <button
                        onClick={prev}
                        disabled={currentPage === 0}
                        className="hidden md:flex absolute left-0 -ml-6 lg:-ml-12 z-20 p-4 rounded-full bg-white text-stone-800 shadow-lg hover:bg-emerald-50 disabled:opacity-0 disabled:pointer-events-none transition-all duration-300 hover:scale-110 group"
                    >
                        <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <button
                        onClick={next}
                        disabled={currentPage === pages.length - 1}
                        className="hidden md:flex absolute right-0 -mr-6 lg:-mr-12 z-20 p-4 rounded-full bg-stone-900 text-white shadow-lg hover:bg-emerald-900 disabled:opacity-0 disabled:pointer-events-none transition-all duration-300 hover:scale-110 group"
                    >
                        <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                    </button>

                    <div className="w-full h-full md:h-auto">
                        {renderPage(pages[currentPage], currentPage)}
                    </div>
                </div>
            </main>

            {/* Auto-Swipe Progress Bar - Bottom of screen */}
            <div className="fixed bottom-0 left-0 w-full h-1 bg-stone-200 z-50">
                <div
                    key={currentPage} /* Key change forces animation reset */
                    className="h-full bg-emerald-500 origin-left animate-progress-bar"
                ></div>
            </div>
        </div>
    );
};

export default App;
