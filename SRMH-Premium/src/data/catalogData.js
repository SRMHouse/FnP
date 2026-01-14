export const pages = [
    // PAGE 1: COVER
    {
        type: 'cover',
        title: 'SR MERCHANT HOUSE',
        subtitle: 'Sustainable Jute Planters & Green Gifting',
        tagline: 'Handcrafted · Eco-friendly · Retail-ready',
        year: 'Trade Catalogue — 2026',
        image: '/cover-image.jpg',
        bg: 'bg-stone-100'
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
    // PAGE 3: WHY JUTE
    {
        type: 'content',
        header: 'WHY JUTE',
        title: 'Why Jute Works for Ferns & Petals',
        content: 'Jute is the "Golden Fiber" of India—versatile, durable, and deeply sustainable.',
        grid: [
            { title: 'Sustainable Appeal', text: 'Fast-renewable, biodegradable fiber — a high-impact alternative to plastic gifting.' },
            { title: 'Commercial Advantage', text: 'Lightweight, low-breakage merchandise that reduces logistics cost and returns.' },
            { title: 'Visual & Merchandising Fit', text: 'Neutral tones and textured weave complement bouquets and seasonal hampers.' }
        ],
        bg: 'bg-stone-50'
    },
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
            'Strong hanger, neat finishing — ready for retail shelving.',
            'Optional woven jute tag or dye-border for co-branding.',
            'Ideal for trailing plants and small ferns.'
        ],
        packaging: 'Individual kraft box + tissue (gift-ready option available).',
        image: '/bell-hanging-planter.jpg'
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
        image: '/printed-jute-flower-wrap.png'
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
        image: '/planter-basket.png'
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
        image: '/wedding-flower-jute-basket.jpg'
    },
    // PAGE 9: SKU 6
    {
        type: 'sku',
        skuId: 'SKU 6',
        name: 'Custom Jute Hangings',
        dims: 'Custom lengths',
        material: 'Jute rope / Macrame',
        finish: 'Hand-knotted artisan finish.',
        copy: 'Jute rope hangings designed to hold different pots and flower plants, suitable for custom décor installations.',
        sellingPoints: [
            'Artisan handcrafted quality.',
            'Customizable designs for specific pot sizes.',
            'Strong and durable for hanging displays.'
        ],
        packaging: 'Carded or bagged.',
        image: '/custom-hangings.png'
    },
    // PAGE 10: CONTACT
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
            title: 'Next steps for Ferns & Petals',
            text: 'We suggest a small launch PO to test market response: recommended sample pack — 6 units (1 each of the five SKUs + 1 hero SKU) with co-branded sleeves.'
        },
        contact: {
            name: 'Dev Fuletra',
            role: 'Chief Marketing Officer',
            company: 'SetuRam Merchant House',
            email: 'admin@srmhouse.com',
            phone: '+91-7259600532'
        },
        bg: 'bg-stone-900'
    }
];
