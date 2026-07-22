module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/Desktop/glamify/lib/products.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "brands",
    ()=>brands,
    "categories",
    ()=>categories,
    "categoryTree",
    ()=>categoryTree,
    "products",
    ()=>products
]);
const categoryTree = {
    Skincare: [
        "Serums",
        "Moisturizers",
        "Cleansers",
        "Sunscreen",
        "Toners"
    ],
    Makeup: [
        "Foundation",
        "Concealer",
        "Lipstick",
        "Mascara",
        "Blush"
    ],
    Haircare: [
        "Shampoo",
        "Conditioner",
        "Hair Oil",
        "Styling"
    ],
    Fragrance: [
        "Perfume",
        "Body Mist",
        "Deodorant"
    ],
    "Tools & Brushes": [
        "Makeup Brushes",
        "Sponges",
        "Tools"
    ],
    "Bath & Body": [
        "Body Wash",
        "Body Lotion",
        "Soap"
    ]
};
const categories = Object.keys(categoryTree);
const brands = [
    "The Ordinary",
    "Maybelline",
    "LOreal Paris",
    "Nykaa",
    "Dot & Key",
    "Swiss Beauty",
    "Minimalist",
    "Plum"
];
const products = [
    {
        id: "the-ordinary-niacinamide",
        name: "Niacinamide 10% + Zinc 1%",
        brand: "The Ordinary",
        price: 12.9,
        rating: 4.8,
        reviews: 214,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
        category: "Skincare",
        subcategory: "Serums",
        description: "A high-strength vitamin and mineral blend that visibly targets the look of blemish-prone skin. Reduces the appearance of skin blemishes and congestion for a smoother, more balanced complexion."
    },
    {
        id: "maybelline-fit-me",
        name: "Fit Me Matte + Poreless",
        brand: "Maybelline",
        price: 8.49,
        rating: 4.6,
        reviews: 532,
        image: "https://images.unsplash.com/photo-1631730359585-38a4935cbec4?q=80&w=600&auto=format&fit=crop",
        category: "Makeup",
        subcategory: "Foundation",
        description: "A lightweight, buildable foundation that matches skin's texture for a natural matte finish. Formulated with clay to absorb oil and minimize the look of pores all day long."
    },
    {
        id: "dot-key-watermelon",
        name: "Watermelon Moisturizer",
        brand: "Dot & Key",
        price: 18.0,
        rating: 4.7,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=600&auto=format&fit=crop",
        category: "Skincare",
        subcategory: "Moisturizers",
        description: "A juicy, gel-cream moisturizer infused with watermelon extract and hyaluronic acid that delivers a splash of hydration, leaving skin plump, dewy, and refreshed."
    },
    {
        id: "swiss-beauty-concealer",
        name: "Liquid Concealer",
        brand: "Swiss Beauty",
        price: 6.99,
        rating: 4.5,
        reviews: 98,
        image: "https://images.unsplash.com/photo-1631214524115-75c2d3c26e0b?q=80&w=600&auto=format&fit=crop",
        category: "Makeup",
        subcategory: "Concealer",
        description: "A full-coverage, crease-resistant liquid concealer that brightens under-eyes and blurs imperfections for an airbrushed, natural-looking finish that lasts all day."
    },
    {
        id: "minimalist-salicylic",
        name: "2% Salicylic Acid Serum",
        brand: "Minimalist",
        price: 13.5,
        rating: 4.6,
        reviews: 143,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
        category: "Skincare",
        subcategory: "Serums",
        description: "A gentle exfoliating serum that unclogs pores, controls excess oil, and helps fade the look of acne marks for clearer, smoother-looking skin over time."
    },
    {
        id: "loreal-revitalift",
        name: "Revitalift Crystal Serum",
        brand: "LOreal Paris",
        price: 19.99,
        rating: 4.7,
        reviews: 276,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop",
        category: "Skincare",
        subcategory: "Serums",
        description: "A lightweight, fast-absorbing serum with 1.5% hyaluronic acid that instantly hydrates and smooths, revealing visibly brighter, more radiant-looking skin."
    },
    {
        id: "nykaa-matte-lipstick",
        name: "Matte Lipstick",
        brand: "Nykaa",
        price: 9.0,
        rating: 4.5,
        reviews: 167,
        image: "https://images.unsplash.com/photo-1591360236480-9c6552d64b1e?q=80&w=600&auto=format&fit=crop",
        category: "Makeup",
        subcategory: "Lipstick",
        description: "A richly pigmented, transfer-resistant matte lipstick that glides on smoothly and stays put for hours without drying out your lips."
    },
    {
        id: "plum-green-tea",
        name: "Green Tea Face Wash",
        brand: "Plum",
        price: 8.5,
        rating: 4.4,
        reviews: 112,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=600&auto=format&fit=crop",
        category: "Skincare",
        subcategory: "Cleansers",
        description: "A soap-free, antioxidant-rich face wash with green tea that gently cleanses away oil and impurities without stripping the skin's natural moisture."
    },
    {
        id: "loreal-shampoo",
        name: "Total Repair Shampoo",
        brand: "LOreal Paris",
        price: 11.25,
        rating: 4.5,
        reviews: 88,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop",
        category: "Haircare",
        subcategory: "Shampoo",
        description: "A nourishing shampoo formulated with ceramide and protein that repairs the look of damaged hair, leaving it soft, smooth, and full of shine."
    },
    {
        id: "the-ordinary-hair-oil",
        name: "Multi-Peptide Hair Oil",
        brand: "The Ordinary",
        price: 15.0,
        rating: 4.6,
        reviews: 61,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
        category: "Haircare",
        subcategory: "Hair Oil",
        description: "A lightweight scalp and hair oil with peptides and caffeine that supports the appearance of fuller, healthier-looking hair over consistent use."
    },
    {
        id: "nykaa-perfume",
        name: "Bloom Eau de Parfum",
        brand: "Nykaa",
        price: 24.0,
        rating: 4.4,
        reviews: 47,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600&auto=format&fit=crop",
        category: "Fragrance",
        subcategory: "Perfume",
        description: "A soft floral fragrance with notes of peony, jasmine, and warm musk that lingers gently through the day for an understated, feminine signature scent."
    },
    {
        id: "plum-body-mist",
        name: "Citrus Splash Body Mist",
        brand: "Plum",
        price: 10.0,
        rating: 4.3,
        reviews: 39,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600&auto=format&fit=crop",
        category: "Fragrance",
        subcategory: "Body Mist",
        description: "A refreshing, alcohol-light body mist bursting with zesty citrus and a hint of vanilla, perfect for a quick pick-me-up throughout the day."
    },
    {
        id: "swiss-beauty-brush-set",
        name: "Professional Brush Set (7pc)",
        brand: "Swiss Beauty",
        price: 21.0,
        rating: 4.6,
        reviews: 73,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
        category: "Tools & Brushes",
        subcategory: "Makeup Brushes",
        description: "A 7-piece set of soft, synthetic-bristle brushes covering face and eyes, designed for flawless, streak-free application and easy blending."
    },
    {
        id: "minimalist-sponge",
        name: "Blending Sponge Duo",
        brand: "Minimalist",
        price: 5.5,
        rating: 4.2,
        reviews: 34,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
        category: "Tools & Brushes",
        subcategory: "Sponges",
        description: "A latex-free, high-bounce blending duo that applies foundation and concealer seamlessly for a smooth, airbrushed finish with minimal product waste."
    },
    {
        id: "dot-key-body-lotion",
        name: "Shea & Cocoa Body Lotion",
        brand: "Dot & Key",
        price: 14.0,
        rating: 4.5,
        reviews: 58,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=600&auto=format&fit=crop",
        category: "Bath & Body",
        subcategory: "Body Lotion",
        description: "A rich, fast-absorbing body lotion with shea butter and cocoa that deeply moisturizes dry skin, leaving it soft and smooth for up to 24 hours."
    },
    {
        id: "plum-body-wash",
        name: "Green Tea Body Wash",
        brand: "Plum",
        price: 9.5,
        rating: 4.4,
        reviews: 42,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=600&auto=format&fit=crop",
        category: "Bath & Body",
        subcategory: "Body Wash",
        description: "A sulfate-light, antioxidant-rich body wash that cleanses without over-drying, leaving skin feeling fresh, soft, and lightly scented."
    }
];
}),
"[project]/Desktop/glamify/components/CartContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartProvider",
    ()=>CartProvider,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/glamify/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/glamify/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/glamify/lib/products.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const defaultItems = [
    {
        product: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"][0],
        qty: 1
    },
    {
        product: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"][2],
        qty: 1
    },
    {
        product: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"][1],
        qty: 1
    }
];
function CartProvider({ children }) {
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(defaultItems);
    const addToCart = (product)=>{
        setItems((prev)=>{
            const existing = prev.find((i)=>i.product.id === product.id);
            if (existing) {
                return prev.map((i)=>i.product.id === product.id ? {
                        ...i,
                        qty: i.qty + 1
                    } : i);
            }
            return [
                ...prev,
                {
                    product,
                    qty: 1
                }
            ];
        });
    };
    const removeFromCart = (id)=>{
        setItems((prev)=>prev.filter((i)=>i.product.id !== id));
    };
    const updateQty = (id, qty)=>{
        if (qty < 1) return;
        setItems((prev)=>prev.map((i)=>i.product.id === id ? {
                    ...i,
                    qty
                } : i));
    };
    const subtotal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>items.reduce((sum, i)=>sum + i.product.price * i.qty, 0), [
        items
    ]);
    const shipping = subtotal >= 49 || subtotal === 0 ? 0 : 4.99;
    const tax = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>Number((subtotal * 0.08).toFixed(2)), [
        subtotal
    ]);
    const total = Number((subtotal + shipping + tax).toFixed(2));
    const itemCount = items.reduce((sum, i)=>sum + i.qty, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
        value: {
            items,
            addToCart,
            removeFromCart,
            updateQty,
            subtotal,
            shipping,
            tax,
            total,
            itemCount
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/Desktop/glamify/components/CartContext.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
function useCart() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$glamify$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(CartContext);
    if (!ctx) throw new Error("useCart must be used within CartProvider");
    return ctx;
}
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0vo0j-q._.js.map