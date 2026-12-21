module.exports=[(()=>{"use strict";return["[project]/components/layout/DesktopNavigation.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DesktopNavigation",
    ()=>DesktopNavigation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$ServicesMegaMenu$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/ServicesMegaMenu.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$FinanceInsightsMegaMenu$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/FinanceInsightsMegaMenu.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function DesktopNavigation({ navRef, pathname, activeDropdown, onToggleDropdown, onHoverEnter, onHoverLeave, onCloseDropdown }) {
    const isHomeActive = pathname === '/';
    const isServicesActive = pathname === '/services' || pathname.startsWith('/services/');
    const isInsightsActive = pathname === '/insights' || pathname.startsWith('/insights/');
    const isAboutActive = pathname === '/about';
    const isContactActive = pathname === '/contact';
    const linkClass = (active)=>`inline-flex items-center h-[76px] text-[15px] font-semibold whitespace-nowrap shrink-0 no-underline transition-colors duration-150 ${active ? 'text-[var(--green)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'}`;
    const handleMouseEnter = (menu)=>(e)=>{
            if (e.pointerType === 'mouse') {
                onHoverEnter(menu);
            }
        };
    const handleMouseLeave = (e)=>{
        if (e.pointerType === 'mouse') {
            onHoverLeave();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: navRef,
        className: "hidden lg:flex items-center h-full",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            "aria-label": "Main Navigation",
            className: "h-full",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "flex items-center h-full gap-6 xl:gap-8 list-none m-0 p-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "h-full flex items-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            onClick: onCloseDropdown,
                            className: linkClass(isHomeActive),
                            children: "Home"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/DesktopNavigation.tsx",
                            lineNumber: 58,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/layout/DesktopNavigation.tsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "static h-full flex items-center",
                        onPointerEnter: handleMouseEnter('services'),
                        onPointerLeave: handleMouseLeave,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>onToggleDropdown('services'),
                                "aria-expanded": activeDropdown === 'services',
                                "aria-controls": "services-mega-menu",
                                "aria-haspopup": "true",
                                className: `inline-flex items-center gap-1.5 h-[76px] bg-transparent border-0 p-0 text-[15px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${activeDropdown === 'services' || isServicesActive ? 'text-[var(--green)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Services"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/DesktopNavigation.tsx",
                                        lineNumber: 80,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                        size: 15,
                                        "aria-hidden": "true",
                                        className: `transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180' : ''}`
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/DesktopNavigation.tsx",
                                        lineNumber: 81,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/DesktopNavigation.tsx",
                                lineNumber: 68,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$ServicesMegaMenu$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ServicesMegaMenu"], {
                                isOpen: activeDropdown === 'services',
                                pathname: pathname,
                                onClose: onCloseDropdown
                            }, void 0, false, {
                                fileName: "[project]/components/layout/DesktopNavigation.tsx",
                                lineNumber: 90,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/DesktopNavigation.tsx",
                        lineNumber: 63,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "static h-full flex items-center",
                        onPointerEnter: handleMouseEnter('insights'),
                        onPointerLeave: handleMouseLeave,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>onToggleDropdown('insights'),
                                "aria-expanded": activeDropdown === 'insights',
                                "aria-controls": "insights-mega-menu",
                                "aria-haspopup": "true",
                                className: `inline-flex items-center gap-1.5 h-[76px] bg-transparent border-0 p-0 text-[15px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${activeDropdown === 'insights' || isInsightsActive ? 'text-[var(--green)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Finance Insights"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/DesktopNavigation.tsx",
                                        lineNumber: 114,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                        size: 15,
                                        "aria-hidden": "true",
                                        className: `transition-transform duration-200 ${activeDropdown === 'insights' ? 'rotate-180' : ''}`
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/DesktopNavigation.tsx",
                                        lineNumber: 115,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/DesktopNavigation.tsx",
                                lineNumber: 102,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$FinanceInsightsMegaMenu$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FinanceInsightsMegaMenu"], {
                                isOpen: activeDropdown === 'insights',
                                pathname: pathname,
                                onClose: onCloseDropdown
                            }, void 0, false, {
                                fileName: "[project]/components/layout/DesktopNavigation.tsx",
                                lineNumber: 124,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/DesktopNavigation.tsx",
                        lineNumber: 97,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "h-full flex items-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/about",
                            onClick: onCloseDropdown,
                            className: linkClass(isAboutActive),
                            children: "About Us"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/DesktopNavigation.tsx",
                            lineNumber: 132,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/layout/DesktopNavigation.tsx",
                        lineNumber: 131,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "h-full flex items-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/contact",
                            onClick: onCloseDropdown,
                            className: linkClass(isContactActive),
                            children: "Contact Us"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/DesktopNavigation.tsx",
                            lineNumber: 138,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/layout/DesktopNavigation.tsx",
                        lineNumber: 137,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/layout/DesktopNavigation.tsx",
                lineNumber: 56,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/layout/DesktopNavigation.tsx",
            lineNumber: 55,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/layout/DesktopNavigation.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
}),"[project]/components/layout/FinanceInsightsMegaMenu.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FinanceInsightsMegaMenu",
    ()=>FinanceInsightsMegaMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$marked$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookMarked$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-marked.js [app-ssr] (ecmascript) <export default as BookMarked>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$navigation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config/navigation.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function FinanceInsightsMegaMenu({ isOpen, pathname, onClose }) {
    const groupedInsights = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$navigation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getGroupedInsights"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        id: "insights-mega-menu",
        role: "region",
        "aria-label": "Finance Insights Menu",
        "aria-hidden": !isOpen,
        inert: isOpen ? undefined : true,
        className: `absolute inset-x-0 top-full z-[150] pointer-events-none transition-all duration-200 ease-out ${isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-1.5 invisible'}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `mx-auto w-[min(1080px,calc(100vw-32px))] pt-2 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-h-[calc(100dvh-96px)] overflow-y-auto overscroll-contain bg-[var(--paper)] border border-[var(--line)] rounded-3xl shadow-[0_30px_70px_-20px_rgba(12,30,60,0.24)] p-5 xl:p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[var(--line)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--green)]",
                                        children: "Finance Insights & UAE Guides"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                        lineNumber: 40,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[14px] text-[var(--muted)] mt-0.5",
                                        children: "Practical frameworks for UAE VAT, Corporate Tax, E-Invoicing, cash forecasting, and CFO strategy."
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                        lineNumber: 43,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                lineNumber: 39,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/insights",
                                onClick: onClose,
                                className: "inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--ink)] hover:text-[var(--green)] no-underline whitespace-nowrap shrink-0 transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "View All Guides"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                        lineNumber: 52,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        size: 15,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                        lineNumber: 53,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                lineNumber: 47,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                        lineNumber: 38,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-12 gap-5 xl:gap-6 items-start",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-span-9 grid grid-cols-3 gap-4 xl:gap-5",
                                children: groupedInsights.map((group)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "px-2 pb-1.5 border-b border-[var(--line)]",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-[var(--ink)]",
                                                    children: group.title
                                                }, void 0, false, {
                                                    fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                    lineNumber: 63,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                lineNumber: 62,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-col gap-1.5",
                                                children: group.items.map((art)=>{
                                                    const isActive = pathname === `/insights/${art.slug}`;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: `/insights/${art.slug}`,
                                                        onClick: onClose,
                                                        className: `group flex items-start gap-2.5 p-2.5 rounded-2xl no-underline transition-colors duration-150 ${isActive ? 'bg-[var(--mint)]/70' : 'hover:bg-[var(--soft)]'}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${isActive ? 'bg-[var(--ink)] text-[var(--green-hi)]' : 'bg-[var(--soft)] text-[var(--green)] group-hover:bg-[var(--ink)] group-hover:text-[var(--green-hi)]'}`,
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                    size: 15,
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                                    lineNumber: 86,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                                lineNumber: 79,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "min-w-0",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-[13.5px] font-bold text-[var(--ink)] group-hover:text-[var(--green)] leading-snug transition-colors",
                                                                        children: art.title
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                                        lineNumber: 89,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--faint)] mt-1",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: art.category
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                                                lineNumber: 93,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                "aria-hidden": "true",
                                                                                children: "·"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                                                lineNumber: 94,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: art.readTime
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                                                lineNumber: 95,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                                        lineNumber: 92,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                                lineNumber: 88,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, art.slug, true, {
                                                        fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                        lineNumber: 71,
                                                        columnNumber: 25
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                lineNumber: 67,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, group.title, true, {
                                        fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                        lineNumber: 61,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-span-3 rounded-2xl bg-[var(--soft)] border border-[var(--line)] p-4 flex flex-col justify-between self-stretch",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[var(--green)] mb-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$marked$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookMarked$3e$__["BookMarked"], {
                                                    size: 14,
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                    lineNumber: 110,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Guides & Resources"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                    lineNumber: 111,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                            lineNumber: 109,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col gap-1.5",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$navigation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INSIGHTS_RESOURCES"].map((res)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: res.href,
                                                    onClick: onClose,
                                                    className: "group block p-2.5 rounded-xl bg-[var(--paper)] border border-[var(--line)] hover:border-[var(--green)] no-underline transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between text-[13px] font-bold text-[var(--ink)] group-hover:text-[var(--green)]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: res.label
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                                    lineNumber: 122,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                    size: 13,
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                                    lineNumber: 123,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                            lineNumber: 121,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-[11.5px] text-[var(--muted)] mt-0.5 leading-snug",
                                                            children: res.desc
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                            lineNumber: 125,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, res.href, true, {
                                                    fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                                    lineNumber: 115,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                            lineNumber: 113,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                    lineNumber: 108,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                                lineNumber: 107,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
                lineNumber: 37,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
            lineNumber: 32,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/layout/FinanceInsightsMegaMenu.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
}),"[project]/components/layout/MobileAccordion.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MobileAccordion",
    ()=>MobileAccordion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
'use client';
;
;
;
function MobileAccordion({ id, label, isOpen, isActiveSection = false, viewAllHref, viewAllLabel, groups, onToggle, onNavigate }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "border-b border-[var(--line)] pb-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: onToggle,
                "aria-expanded": isOpen,
                "aria-controls": id,
                className: `flex items-center justify-between w-full bg-transparent border-0 py-2.5 text-left text-[17px] font-bold cursor-pointer transition-colors ${isOpen || isActiveSection ? 'text-[var(--green)]' : 'text-[var(--ink)]'}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/components/layout/MobileAccordion.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                        size: 19,
                        "aria-hidden": "true",
                        className: `shrink-0 transition-transform duration-250 ease-out ${isOpen ? 'rotate-180' : ''}`
                    }, void 0, false, {
                        fileName: "[project]/components/layout/MobileAccordion.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/layout/MobileAccordion.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: id,
                "aria-hidden": !isOpen,
                inert: isOpen ? undefined : true,
                className: `grid transition-[grid-template-rows,opacity] duration-250 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "overflow-hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-1 pt-2 pb-3 pl-3 border-l-2 border-[var(--green)] flex flex-col gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: viewAllHref,
                                onClick: onNavigate,
                                className: "text-[14px] font-bold text-[var(--green)] no-underline",
                                children: [
                                    viewAllLabel,
                                    " →"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/MobileAccordion.tsx",
                                lineNumber: 70,
                                columnNumber: 13
                            }, this),
                            groups.map((grp)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[11px] font-extrabold uppercase tracking-[0.1em] text-[var(--faint)]",
                                            children: grp.groupTitle
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/MobileAccordion.tsx",
                                            lineNumber: 80,
                                            columnNumber: 17
                                        }, this),
                                        grp.entries.map((entry)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: entry.href,
                                                onClick: onNavigate,
                                                className: `block p-2.5 rounded-xl no-underline transition-colors ${entry.active ? 'bg-[var(--mint)] text-[var(--mint-fg)]' : 'bg-[var(--soft)]/60 hover:bg-[var(--soft)] text-[var(--ink)]'}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[14.5px] font-bold leading-snug",
                                                        children: entry.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/layout/MobileAccordion.tsx",
                                                        lineNumber: 94,
                                                        columnNumber: 21
                                                    }, this),
                                                    entry.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[12px] text-[var(--muted)] mt-0.5 leading-snug",
                                                        children: entry.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/layout/MobileAccordion.tsx",
                                                        lineNumber: 96,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, entry.href, true, {
                                                fileName: "[project]/components/layout/MobileAccordion.tsx",
                                                lineNumber: 84,
                                                columnNumber: 19
                                            }, this))
                                    ]
                                }, grp.groupTitle, true, {
                                    fileName: "[project]/components/layout/MobileAccordion.tsx",
                                    lineNumber: 79,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/MobileAccordion.tsx",
                        lineNumber: 69,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/layout/MobileAccordion.tsx",
                    lineNumber: 68,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/layout/MobileAccordion.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout/MobileAccordion.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
}),"[project]/components/layout/MobileNavigation.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MobileNavigation",
    ()=>MobileNavigation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$navigation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config/navigation.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$MobileAccordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/MobileAccordion.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationCTA$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/NavigationCTA.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function MobileNavigation({ isOpen, pathname, openSection, onToggleSection, onClose }) {
    const isServicesActive = pathname === '/services' || pathname.startsWith('/services/');
    const isInsightsActive = pathname === '/insights' || pathname.startsWith('/insights/');
    const serviceGroups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$navigation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getGroupedServices"])().map((g)=>({
            groupTitle: g.category,
            entries: g.items.map((svc)=>({
                    href: `/services/${svc.slug}`,
                    title: svc.title,
                    description: svc.shortDesc,
                    active: pathname === `/services/${svc.slug}`
                }))
        }));
    const insightGroups = [
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$navigation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getGroupedInsights"])().map((g)=>({
                groupTitle: g.title,
                entries: g.items.map((art)=>({
                        href: `/insights/${art.slug}`,
                        title: art.title,
                        description: `${art.category} · ${art.readTime}`,
                        active: pathname === `/insights/${art.slug}`
                    }))
            })),
        {
            groupTitle: 'Resources',
            entries: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$navigation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INSIGHTS_RESOURCES"].map((res)=>({
                    href: res.href,
                    title: res.label,
                    description: res.desc,
                    active: pathname === res.href
                }))
        }
    ];
    const singleLinkClass = (active)=>`block py-2.5 text-[17px] font-bold no-underline transition-colors ${active ? 'text-[var(--green)]' : 'text-[var(--ink)] hover:text-[var(--green)]'}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        id: "mobile-navigation-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Mobile Navigation",
        "aria-hidden": !isOpen,
        inert: isOpen ? undefined : true,
        className: `lg:hidden fixed inset-x-0 bottom-0 top-[calc(77px+env(safe-area-inset-top,0px))] z-[200] ${isOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                onClick: onClose,
                "aria-hidden": "true",
                className: `absolute inset-0 bg-[#0C1E3C]/45 backdrop-blur-[2px] touch-none transition-opacity duration-250 ease-out ${isOpen ? 'opacity-100' : 'opacity-0'}`
            }, void 0, false, {
                fileName: "[project]/components/layout/MobileNavigation.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `relative ml-auto h-full w-full sm:max-w-[440px] bg-[var(--paper)] shadow-[-20px_0_50px_-20px_rgba(12,30,60,0.28)] overflow-y-auto overscroll-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Mobile Menu",
                    className: "px-5 sm:px-6 flex flex-col gap-2 py-5 pb-28",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "border-b border-[var(--line)] pb-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                onClick: onClose,
                                className: singleLinkClass(pathname === '/'),
                                children: "Home"
                            }, void 0, false, {
                                fileName: "[project]/components/layout/MobileNavigation.tsx",
                                lineNumber: 91,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/layout/MobileNavigation.tsx",
                            lineNumber: 90,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$MobileAccordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MobileAccordion"], {
                            id: "mobile-services-accordion",
                            label: "Services",
                            isOpen: openSection === 'services',
                            isActiveSection: isServicesActive,
                            viewAllHref: "/services",
                            viewAllLabel: "Explore All Services",
                            groups: serviceGroups,
                            onToggle: ()=>onToggleSection('services'),
                            onNavigate: onClose
                        }, void 0, false, {
                            fileName: "[project]/components/layout/MobileNavigation.tsx",
                            lineNumber: 96,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$MobileAccordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MobileAccordion"], {
                            id: "mobile-insights-accordion",
                            label: "Finance Insights",
                            isOpen: openSection === 'insights',
                            isActiveSection: isInsightsActive,
                            viewAllHref: "/insights",
                            viewAllLabel: "View All Finance Insights",
                            groups: insightGroups,
                            onToggle: ()=>onToggleSection('insights'),
                            onNavigate: onClose
                        }, void 0, false, {
                            fileName: "[project]/components/layout/MobileNavigation.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "border-b border-[var(--line)] pb-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/about",
                                onClick: onClose,
                                className: singleLinkClass(pathname === '/about'),
                                children: "About Us"
                            }, void 0, false, {
                                fileName: "[project]/components/layout/MobileNavigation.tsx",
                                lineNumber: 121,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/layout/MobileNavigation.tsx",
                            lineNumber: 120,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "border-b border-[var(--line)] pb-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/contact",
                                onClick: onClose,
                                className: singleLinkClass(pathname === '/contact'),
                                children: "Contact Us"
                            }, void 0, false, {
                                fileName: "[project]/components/layout/MobileNavigation.tsx",
                                lineNumber: 127,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/layout/MobileNavigation.tsx",
                            lineNumber: 126,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationCTA$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NavigationCTA"], {
                            variant: "mobile",
                            onAction: onClose
                        }, void 0, false, {
                            fileName: "[project]/components/layout/MobileNavigation.tsx",
                            lineNumber: 132,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout/MobileNavigation.tsx",
                    lineNumber: 89,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/layout/MobileNavigation.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout/MobileNavigation.tsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
}),"[project]/components/layout/Navbar.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config/site.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$DesktopNavigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/DesktopNavigation.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$MobileNavigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/MobileNavigation.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationCTA$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/NavigationCTA.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
function Navbar() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])() || '/';
    const [pinnedDropdown, setPinnedDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hoveredDropdown, setHoveredDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileAccordion, setMobileAccordion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const navContainerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const hoverCloseTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const hoverOpenedAtRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const activeDropdown = pinnedDropdown ?? hoveredDropdown;
    const clearHoverCloseTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        if (hoverCloseTimerRef.current) {
            clearTimeout(hoverCloseTimerRef.current);
            hoverCloseTimerRef.current = null;
        }
    }, []);
    const closeAllDropdowns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        clearHoverCloseTimer();
        setPinnedDropdown(null);
        setHoveredDropdown(null);
    }, [
        clearHoverCloseTimer
    ]);
    const closeMobileMenu = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        setMobileMenuOpen(false);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        return ()=>{
            clearHoverCloseTimer();
        };
    }, [
        clearHoverCloseTimer
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onScroll = ()=>setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, {
            passive: true
        });
        return ()=>window.removeEventListener('scroll', onScroll);
    }, []);
    // Keep desktop and mobile states clean across viewport resizes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const mq = window.matchMedia('(min-width: 1024px)');
        const handleBreakpointChange = (e)=>{
            if (e.matches) {
                setMobileMenuOpen(false);
                setMobileAccordion(null);
            } else {
                closeAllDropdowns();
            }
        };
        handleBreakpointChange(mq);
        mq.addEventListener('change', handleBreakpointChange);
        return ()=>mq.removeEventListener('change', handleBreakpointChange);
    }, [
        closeAllDropdowns
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                closeAllDropdowns();
                setMobileMenuOpen(false);
            }
        }
        function handlePointerDown(e) {
            if (navContainerRef.current && !navContainerRef.current.contains(e.target)) {
                closeAllDropdowns();
            }
        }
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('pointerdown', handlePointerDown);
        return ()=>{
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('pointerdown', handlePointerDown);
        };
    }, [
        closeAllDropdowns
    ]);
    // Prevent background scrolling when mobile menu is open
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!mobileMenuOpen) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return ()=>{
            document.body.style.overflow = prevOverflow;
        };
    }, [
        mobileMenuOpen
    ]);
    // Close menus on route change
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        closeAllDropdowns();
        setMobileMenuOpen(false);
        setMobileAccordion(null);
    }, [
        pathname,
        closeAllDropdowns
    ]);
    const handleHoverEnter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((menu)=>{
        clearHoverCloseTimer();
        // If another dropdown was pinned via click, switch smoothly to the newly hovered one
        setPinnedDropdown((prev)=>prev && prev !== menu ? null : prev);
        setHoveredDropdown((prev)=>{
            if (prev !== menu) {
                hoverOpenedAtRef.current = Date.now();
            }
            return menu;
        });
    }, [
        clearHoverCloseTimer
    ]);
    const handleHoverLeave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        clearHoverCloseTimer();
        hoverCloseTimerRef.current = setTimeout(()=>{
            setHoveredDropdown(null);
        }, 180);
    }, [
        clearHoverCloseTimer
    ]);
    const handleToggleDropdown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((menu)=>{
        clearHoverCloseTimer();
        if (pinnedDropdown === menu) {
            // Clicked while pinned open -> close
            setPinnedDropdown(null);
            setHoveredDropdown(null);
            return;
        }
        if (hoveredDropdown === menu) {
            // Distinguish quick mouseenter-before-click (pin open) from intentional click to close
            const elapsedSinceHover = Date.now() - hoverOpenedAtRef.current;
            if (elapsedSinceHover < 350) {
                setPinnedDropdown(menu);
            } else {
                setPinnedDropdown(null);
                setHoveredDropdown(null);
            }
            return;
        }
        setPinnedDropdown(menu);
        setHoveredDropdown(null);
    }, [
        clearHoverCloseTimer,
        pinnedDropdown,
        hoveredDropdown
    ]);
    const handleToggleMobileAccordion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((section)=>{
        setMobileAccordion((prev)=>prev === section ? null : section);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: `nav transition-shadow duration-200 ${mobileMenuOpen ? 'nav-menu-open' : ''} ${scrolled && !mobileMenuOpen ? 'shadow-[0_12px_30px_-16px_rgba(12,30,60,0.18)]' : ''}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap flex items-center justify-between gap-4 h-[76px]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            className: "brand whitespace-nowrap shrink-0",
                            href: "/",
                            "aria-label": "Finackle home",
                            onClick: ()=>{
                                closeAllDropdowns();
                                closeMobileMenu();
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "logo-tile",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                        src: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SITE_CONFIG"].logoPath,
                                        alt: "Finackle",
                                        width: 25,
                                        height: 35,
                                        priority: true
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 182,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/layout/Navbar.tsx",
                                    lineNumber: 181,
                                    columnNumber: 13
                                }, this),
                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SITE_CONFIG"].name
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout/Navbar.tsx",
                            lineNumber: 172,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$DesktopNavigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DesktopNavigation"], {
                            navRef: navContainerRef,
                            pathname: pathname,
                            activeDropdown: activeDropdown,
                            onToggleDropdown: handleToggleDropdown,
                            onHoverEnter: handleHoverEnter,
                            onHoverLeave: handleHoverLeave,
                            onCloseDropdown: closeAllDropdowns
                        }, void 0, false, {
                            fileName: "[project]/components/layout/Navbar.tsx",
                            lineNumber: 187,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2.5 shrink-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationCTA$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NavigationCTA"], {
                                    variant: "desktop",
                                    onAction: closeAllDropdowns
                                }, void 0, false, {
                                    fileName: "[project]/components/layout/Navbar.tsx",
                                    lineNumber: 198,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>{
                                        closeAllDropdowns();
                                        setMobileMenuOpen((prev)=>!prev);
                                    },
                                    "aria-label": mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu',
                                    "aria-expanded": mobileMenuOpen,
                                    "aria-controls": "mobile-navigation-drawer",
                                    className: "lg:hidden relative inline-flex items-center justify-center w-[44px] h-[44px] rounded-xl border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] cursor-pointer transition-colors hover:border-[var(--green)]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                            size: 22,
                                            "aria-hidden": "true",
                                            className: `absolute transition-all duration-200 ${mobileMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'}`
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/Navbar.tsx",
                                            lineNumber: 211,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            size: 22,
                                            "aria-hidden": "true",
                                            className: `absolute transition-all duration-200 ${mobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'}`
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/Navbar.tsx",
                                            lineNumber: 218,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/layout/Navbar.tsx",
                                    lineNumber: 200,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout/Navbar.tsx",
                            lineNumber: 197,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout/Navbar.tsx",
                    lineNumber: 171,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/layout/Navbar.tsx",
                lineNumber: 166,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$MobileNavigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MobileNavigation"], {
                isOpen: mobileMenuOpen,
                pathname: pathname,
                openSection: mobileAccordion,
                onToggleSection: handleToggleMobileAccordion,
                onClose: closeMobileMenu
            }, void 0, false, {
                fileName: "[project]/components/layout/Navbar.tsx",
                lineNumber: 230,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout/Navbar.tsx",
        lineNumber: 165,
        columnNumber: 5
    }, this);
}
}),"[project]/components/layout/NavigationCTA.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "NavigationCTA",
    ()=>NavigationCTA
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config/site.ts [app-ssr] (ecmascript)");
;
;
;
function NavigationCTA({ variant = 'desktop', onAction }) {
    if (variant === 'mobile') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3 pt-5 mt-3 border-t border-[var(--line)]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    className: "icon-btn shrink-0",
                    style: {
                        width: '50px',
                        height: '50px'
                    },
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SITE_CONFIG"].whatsappBaseUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": "WhatsApp Finackle",
                    onClick: onAction,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        width: "22",
                        height: "22",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("use", {
                            href: "#wa"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/NavigationCTA.tsx",
                            lineNumber: 23,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/layout/NavigationCTA.tsx",
                        lineNumber: 22,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/layout/NavigationCTA.tsx",
                    lineNumber: 13,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: "/contact",
                    onClick: onAction,
                    className: "btn btn-ink flex-1 justify-center whitespace-nowrap",
                    style: {
                        minHeight: '50px'
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Get in Touch"
                    }, void 0, false, {
                        fileName: "[project]/components/layout/NavigationCTA.tsx",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/layout/NavigationCTA.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/layout/NavigationCTA.tsx",
            lineNumber: 12,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "hidden lg:flex items-center gap-2.5 shrink-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                className: "icon-btn shrink-0",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SITE_CONFIG"].whatsappBaseUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "WhatsApp Finackle",
                onClick: onAction,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    width: "20",
                    height: "20",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("use", {
                        href: "#wa"
                    }, void 0, false, {
                        fileName: "[project]/components/layout/NavigationCTA.tsx",
                        lineNumber: 49,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/layout/NavigationCTA.tsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/layout/NavigationCTA.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                className: "btn btn-ink whitespace-nowrap shrink-0",
                href: "/contact",
                onClick: onAction,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Get in Touch"
                }, void 0, false, {
                    fileName: "[project]/components/layout/NavigationCTA.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/layout/NavigationCTA.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout/NavigationCTA.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
}),"[project]/components/layout/ServiceIcon.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ServiceIcon",
    ()=>ServiceIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.js [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-ssr] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/briefcase.js [app-ssr] (ecmascript) <export default as Briefcase>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$percent$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Percent$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/percent.js [app-ssr] (ecmascript) <export default as Percent>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/credit-card.js [app-ssr] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-ssr] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-ssr] (ecmascript) <export default as Layers>");
;
;
function ServiceIcon({ name, size = 18, className = '' }) {
    switch(name){
        case 'book-open':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                size: size,
                className: className,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/ServiceIcon.tsx",
                lineNumber: 24,
                columnNumber: 14
            }, this);
        case 'bar-chart':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
                size: size,
                className: className,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/ServiceIcon.tsx",
                lineNumber: 26,
                columnNumber: 14
            }, this);
        case 'briefcase':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__["Briefcase"], {
                size: size,
                className: className,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/ServiceIcon.tsx",
                lineNumber: 28,
                columnNumber: 14
            }, this);
        case 'percent':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$percent$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Percent$3e$__["Percent"], {
                size: size,
                className: className,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/ServiceIcon.tsx",
                lineNumber: 30,
                columnNumber: 14
            }, this);
        case 'shield-check':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                size: size,
                className: className,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/ServiceIcon.tsx",
                lineNumber: 32,
                columnNumber: 14
            }, this);
        case 'credit-card':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"], {
                size: size,
                className: className,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/ServiceIcon.tsx",
                lineNumber: 34,
                columnNumber: 14
            }, this);
        case 'trending-up':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                size: size,
                className: className,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/ServiceIcon.tsx",
                lineNumber: 36,
                columnNumber: 14
            }, this);
        case 'layers':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                size: size,
                className: className,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/ServiceIcon.tsx",
                lineNumber: 38,
                columnNumber: 14
            }, this);
    }
}
}),"[project]/components/layout/ServicesMegaMenu.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ServicesMegaMenu",
    ()=>ServicesMegaMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$navigation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config/navigation.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$ServiceIcon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/ServiceIcon.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function ServicesMegaMenu({ isOpen, pathname, onClose }) {
    const grouped = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2f$navigation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getGroupedServices"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        id: "services-mega-menu",
        role: "region",
        "aria-label": "Services Menu",
        "aria-hidden": !isOpen,
        inert: isOpen ? undefined : true,
        className: `absolute inset-x-0 top-full z-[150] pointer-events-none transition-all duration-200 ease-out ${isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-1.5 invisible'}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `mx-auto w-[min(1080px,calc(100vw-32px))] pt-2 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-h-[calc(100dvh-96px)] overflow-y-auto overscroll-contain bg-[var(--paper)] border border-[var(--line)] rounded-3xl shadow-[0_30px_70px_-20px_rgba(12,30,60,0.24)] p-5 xl:p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[var(--line)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--green)]",
                                        children: "Finackle Services"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                        lineNumber: 37,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[14px] text-[var(--muted)] mt-0.5",
                                        children: "Complete finance operations, reporting, tax compliance, and CFO advisory for UAE businesses."
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                        lineNumber: 40,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                lineNumber: 36,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/services",
                                onClick: onClose,
                                className: "inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--ink)] hover:text-[var(--green)] no-underline whitespace-nowrap shrink-0 transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Explore All Services"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                        lineNumber: 49,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        size: 15,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                        lineNumber: 50,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                lineNumber: 44,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-12 gap-5 xl:gap-6 items-start",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-span-9 grid grid-cols-3 gap-4 xl:gap-5",
                                children: grouped.map((group)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "px-2 pb-1.5 border-b border-[var(--line)]",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-[var(--ink)]",
                                                    children: group.category
                                                }, void 0, false, {
                                                    fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                    lineNumber: 60,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                lineNumber: 59,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-col gap-1",
                                                children: group.items.map((svc)=>{
                                                    const isActive = pathname === `/services/${svc.slug}`;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: `/services/${svc.slug}`,
                                                        onClick: onClose,
                                                        className: `group flex items-start gap-3 p-2.5 rounded-2xl no-underline transition-colors duration-150 ${isActive ? 'bg-[var(--mint)]/70' : 'hover:bg-[var(--soft)]'}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${isActive ? 'bg-[var(--ink)] text-[var(--green-hi)]' : 'bg-[var(--mint)] text-[var(--mint-fg)] group-hover:bg-[var(--ink)] group-hover:text-[var(--green-hi)]'}`,
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$ServiceIcon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ServiceIcon"], {
                                                                    name: svc.iconName,
                                                                    size: 17
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                                    lineNumber: 83,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                                lineNumber: 76,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "min-w-0",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-[14px] font-bold text-[var(--ink)] group-hover:text-[var(--green)] leading-snug transition-colors",
                                                                        children: svc.title
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                                        lineNumber: 86,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-[12px] text-[var(--muted)] leading-snug mt-0.5 line-clamp-2",
                                                                        children: svc.shortDesc
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                                        lineNumber: 89,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                                lineNumber: 85,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, svc.slug, true, {
                                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                        lineNumber: 68,
                                                        columnNumber: 25
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                lineNumber: 64,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, group.category, true, {
                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                        lineNumber: 58,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                lineNumber: 56,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-span-3 rounded-2xl bg-[var(--ink)] text-[var(--on-ink)] p-5 flex flex-col justify-between self-stretch",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[11px] font-extrabold uppercase tracking-[0.12em] text-[var(--green-hi)]",
                                                children: "Free Diagnostic"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                lineNumber: 104,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-[17px] font-bold text-white leading-snug mt-2",
                                                children: "Free Finance Health Check"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                lineNumber: 107,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[13px] text-[var(--on-ink-muted)] leading-relaxed mt-2",
                                                children: "Answer 10 quick questions to identify key financial risks, gaps, and a tailored 90-day priority plan."
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                lineNumber: 110,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "list-none p-0 mt-4 flex flex-col gap-2 text-[12.5px] text-[var(--on-ink-muted)]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                size: 14,
                                                                className: "text-[var(--green-hi)] shrink-0",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                                lineNumber: 115,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Instant personalised score"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                                lineNumber: 116,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                        lineNumber: 114,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                size: 14,
                                                                className: "text-[var(--green-hi)] shrink-0",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                                lineNumber: 119,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "30-min advisor review option"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                                lineNumber: 120,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                        lineNumber: 118,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                lineNumber: 113,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                        lineNumber: 103,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-5 pt-4 border-t border-[var(--ink-line)] flex flex-col gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/#quiz",
                                                onClick: onClose,
                                                className: "inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-full bg-[var(--green-hi)] text-[#0C1E3C] text-[13px] font-bold no-underline hover:opacity-95 transition-opacity",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Start Health Check"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                        lineNumber: 131,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        size: 14,
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                        lineNumber: 132,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                lineNumber: 126,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/how-it-works",
                                                onClick: onClose,
                                                className: "inline-flex items-center justify-center text-[12.5px] font-semibold text-[var(--on-ink-muted)] hover:text-white no-underline py-1",
                                                children: "See how onboarding works →"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                                lineNumber: 134,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                        lineNumber: 125,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                                lineNumber: 102,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
                lineNumber: 34,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
            lineNumber: 29,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/layout/ServicesMegaMenu.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),"[project]/components/sections/HowWeHelpSection.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HowWeHelpSection",
    ()=>HowWeHelpSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const STEPS_DATA = [
    {
        title: 'Bookkeeping',
        short: 'Clean, reconciled books every month',
        badge: 'Step 1 of 4 · Bookkeeping',
        heading: 'We bring every source into one place.',
        desc: 'Bank feeds, sales channels, supplier bills, payroll and receipts are connected and recorded consistently, so nothing lives in a side spreadsheet.',
        bullets: [
            'Bank and card feeds reconciled',
            'Sales and marketplace data matched',
            'One chart of accounts for the business'
        ],
        docTitle: 'Sources connected',
        docContent: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "src",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        "Bank accounts ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "st",
                            children: "Linked"
                        }, void 0, false, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 21,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        "Sales / POS ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "st",
                            children: "Linked"
                        }, void 0, false, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 24,
                            columnNumber: 23
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 23,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        "Marketplace payouts ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "st",
                            children: "Linked"
                        }, void 0, false, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 27,
                            columnNumber: 31
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        "Supplier bills ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "st",
                            children: "Linked"
                        }, void 0, false, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 30,
                            columnNumber: 26
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        "Payroll / WPS ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "st",
                            children: "Linked"
                        }, void 0, false, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 33,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        "Receipts ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                            children: "2 missing"
                        }, void 0, false, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 36,
                            columnNumber: 20
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 35,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
            lineNumber: 19,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        title: 'Reporting',
        short: 'Monthly reports and cash visibility',
        badge: 'Step 2 of 4 · Reporting',
        heading: 'Accurate reports that tell a clear story.',
        desc: 'A monthly management pack built on reconciled numbers, with profitability, cash flow and KPIs explained in plain language.',
        bullets: [
            'Monthly P&L, balance sheet and cash flow',
            'Profit by product, branch or channel',
            '13-week cash forecast'
        ],
        docTitle: 'Management P&L · September',
        docContent: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
            className: "tbl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                children: "Line"
                            }, void 0, false, {
                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                lineNumber: 57,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "r",
                                children: "Actual"
                            }, void 0, false, {
                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                lineNumber: 58,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "r",
                                children: "vs Aug"
                            }, void 0, false, {
                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 55,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "Revenue"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 64,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: "312,450"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 65,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r up",
                                    children: "+9.0%"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 66,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 63,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "Gross profit"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 69,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: "131,229"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 70,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r up",
                                    children: "+6.2%"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "Operating costs"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 74,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: "−86,850"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r dn",
                                    children: "+11.4%"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 76,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 73,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            className: "tot",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "Net profit"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: "44,379"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 80,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r dn",
                                    children: "−1.1 pts"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 81,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
            lineNumber: 54,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        title: 'Compliance',
        short: 'VAT, Corporate Tax and controls',
        badge: 'Step 3 of 4 · Compliance',
        heading: 'Controls and compliance that protect the business.',
        desc: 'Approval limits, regular reconciliations, a documented close and a compliance calendar, so errors, leakage and penalties are caught before they cost you.',
        bullets: [
            'Approval matrix and segregation of duties',
            'VAT and Corporate Tax prepared ahead of time',
            'Audit-ready records every month'
        ],
        docTitle: 'Control & compliance status',
        docContent: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
            className: "tbl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                children: "Item"
                            }, void 0, false, {
                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                lineNumber: 103,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                children: "When"
                            }, void 0, false, {
                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                lineNumber: 104,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "r",
                                children: "Status"
                            }, void 0, false, {
                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                lineNumber: 105,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                        lineNumber: 102,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 101,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "Bank reconciliation"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 110,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "Weekly"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 111,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "st",
                                        children: "On track"
                                    }, void 0, false, {
                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                        lineNumber: 113,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 112,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 109,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "Spend approvals"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 117,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "Ongoing"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 118,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "st",
                                        children: "Active"
                                    }, void 0, false, {
                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                        lineNumber: 120,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 119,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 116,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "VAT return"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 124,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "28 days after period end"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 125,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "st",
                                        children: "Prepared"
                                    }, void 0, false, {
                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                        lineNumber: 127,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 126,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 123,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "Corporate Tax return"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 131,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "Within 9 months of year-end"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 132,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "st",
                                        children: "Scheduled"
                                    }, void 0, false, {
                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                        lineNumber: 134,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 133,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 130,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
            lineNumber: 100,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        title: 'CFO advice',
        short: 'Planning and decisions with a senior view',
        badge: 'Step 4 of 4 · CFO advice',
        heading: 'Better decisions, made with confidence.',
        desc: 'With reliable numbers in place, we help you plan: pricing, hiring, expansion, stock and cost changes, tested against your real cash position.',
        bullets: [
            'Budgets, forecasts and scenarios',
            'Pricing and margin reviews',
            'A clear “can we afford it?” answer'
        ],
        docTitle: 'Scenario: hire two people',
        docContent: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
            className: "tbl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                children: "Scenario"
                            }, void 0, false, {
                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                lineNumber: 157,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "r",
                                children: "Runway"
                            }, void 0, false, {
                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                lineNumber: 158,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "r",
                                children: "View"
                            }, void 0, false, {
                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                lineNumber: 159,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                        lineNumber: 156,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 155,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "Current plan"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 164,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: "4.2 mo"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 165,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "st",
                                        children: "Comfortable"
                                    }, void 0, false, {
                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                        lineNumber: 167,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 166,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 163,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "+1 hire"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 171,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: "3.5 mo"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 172,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "st",
                                        children: "Fine"
                                    }, void 0, false, {
                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                        lineNumber: 174,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 173,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 170,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: "+2 hires"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 178,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: "2.7 mo"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 179,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "r",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "st w",
                                        children: "Fix collections first"
                                    }, void 0, false, {
                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                        lineNumber: 181,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 180,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 177,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 162,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
            lineNumber: 154,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }
];
function HowWeHelpSection() {
    const [activeStep, setActiveStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const autoPlayRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const timer = setInterval(()=>{
            if (autoPlayRef.current) {
                setActiveStep((prev)=>(prev + 1) % 4);
            }
        }, 4500);
        return ()=>clearInterval(timer);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "s flow-wrap",
        id: "how",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sh",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "lbl",
                                    children: "How we help"
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 208,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: "From clean books to confident decisions."
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 209,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 207,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Four services that build on each other: bookkeeping, reporting, compliance and CFO advice. Select each step to see what you get."
                        }, void 0, false, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 211,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 206,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flow",
                    role: "tablist",
                    "aria-label": "Our four services",
                    id: "flow",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "fillbar",
                            style: {
                                width: `${activeStep / 3 * 76}%`
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 218,
                            columnNumber: 11
                        }, this),
                        STEPS_DATA.map((st, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `node ${i < activeStep ? 'done' : ''}`,
                                role: "tab",
                                "aria-selected": activeStep === i,
                                tabIndex: activeStep === i ? 0 : -1,
                                onClick: ()=>{
                                    autoPlayRef.current = false;
                                    setActiveStep(i);
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ring",
                                        children: [
                                            i === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                width: "28",
                                                height: "28",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.8",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                "aria-hidden": "true",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                                        cx: "12",
                                                        cy: "5",
                                                        rx: "8",
                                                        ry: "3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                        lineNumber: 245,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                        lineNumber: 246,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                        lineNumber: 247,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                lineNumber: 234,
                                                columnNumber: 19
                                            }, this),
                                            i === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                width: "28",
                                                height: "28",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.8",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                "aria-hidden": "true",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        cx: "11",
                                                        cy: "11",
                                                        r: "7"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                        lineNumber: 262,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "m21 21-4.3-4.3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                        lineNumber: 263,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                lineNumber: 251,
                                                columnNumber: 19
                                            }, this),
                                            i === 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                width: "28",
                                                height: "28",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.8",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                "aria-hidden": "true",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                        lineNumber: 278,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "m9 12 2 2 4-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                        lineNumber: 279,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                lineNumber: 267,
                                                columnNumber: 19
                                            }, this),
                                            i === 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                width: "28",
                                                height: "28",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.8",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                "aria-hidden": "true",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M3 17 9 11l4 4 8-8"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                        lineNumber: 294,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M15 7h6v6"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                        lineNumber: 295,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                lineNumber: 283,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                        lineNumber: 232,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: st.title
                                    }, void 0, false, {
                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                        lineNumber: 299,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: st.short
                                    }, void 0, false, {
                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                        lineNumber: 300,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, st.title, true, {
                                fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                lineNumber: 220,
                                columnNumber: 13
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 217,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "fpane",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "tiny",
                                    style: {
                                        color: 'var(--green-hi)'
                                    },
                                    children: STEPS_DATA[activeStep].badge
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 307,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    style: {
                                        marginTop: '10px'
                                    },
                                    children: STEPS_DATA[activeStep].heading
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 310,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "fp",
                                    children: STEPS_DATA[activeStep].desc
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 311,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    children: STEPS_DATA[activeStep].bullets.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    width: "14",
                                                    height: "14",
                                                    "aria-hidden": "true",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("use", {
                                                        href: "#ok"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                        lineNumber: 316,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                                    lineNumber: 315,
                                                    columnNumber: 19
                                                }, this),
                                                b
                                            ]
                                        }, b, true, {
                                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                            lineNumber: 314,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 312,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 306,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "doc",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "doc-h",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: STEPS_DATA[activeStep].docTitle
                                        }, void 0, false, {
                                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                            lineNumber: 325,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "st",
                                            children: "Sample"
                                        }, void 0, false, {
                                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                            lineNumber: 326,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                                    lineNumber: 324,
                                    columnNumber: 13
                                }, this),
                                STEPS_DATA[activeStep].docContent
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                            lineNumber: 323,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/sections/HowWeHelpSection.tsx",
                    lineNumber: 305,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/sections/HowWeHelpSection.tsx",
            lineNumber: 205,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/sections/HowWeHelpSection.tsx",
        lineNumber: 204,
        columnNumber: 5
    }, this);
}
}),"[project]/components/ui/SubpageHero.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SubpageHero",
    ()=>SubpageHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
'use client';
;
;
;
;
function SubpageHero({ kicker, backLink, metaItems = [], title, highlightedWord, description, imageSrc, imageAlt, imageCaption, primaryCta, secondaryCta }) {
    const [imgError, setImgError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const renderTitle = ()=>{
        if (!highlightedWord || !title.includes(highlightedWord)) {
            return title;
        }
        const parts = title.split(highlightedWord);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                parts[0],
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[var(--green)]",
                    children: highlightedWord
                }, void 0, false, {
                    fileName: "[project]/components/ui/SubpageHero.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this),
                parts.slice(1).join(highlightedWord)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ui/SubpageHero.tsx",
            lineNumber: 51,
            columnNumber: 7
        }, this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "subpage-hero border-b border-[var(--line)] bg-[var(--bg)]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap py-12 lg:py-16",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lg:col-span-7 flex flex-col justify-center",
                        children: [
                            backLink && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: backLink.href,
                                    className: "inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--green)] hover:text-[var(--ink)] no-underline transition-colors",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                            size: 15,
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ui/SubpageHero.tsx",
                                            lineNumber: 71,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: backLink.label
                                        }, void 0, false, {
                                            fileName: "[project]/components/ui/SubpageHero.tsx",
                                            lineNumber: 72,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ui/SubpageHero.tsx",
                                    lineNumber: 67,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/ui/SubpageHero.tsx",
                                lineNumber: 66,
                                columnNumber: 15
                            }, this),
                            (kicker || metaItems.length > 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--green)] mb-3",
                                children: [
                                    kicker && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: kicker
                                    }, void 0, false, {
                                        fileName: "[project]/components/ui/SubpageHero.tsx",
                                        lineNumber: 79,
                                        columnNumber: 28
                                    }, this),
                                    kicker && metaItems.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[var(--line)]",
                                        "aria-hidden": "true",
                                        children: "·"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ui/SubpageHero.tsx",
                                        lineNumber: 81,
                                        columnNumber: 19
                                    }, this),
                                    metaItems.map((meta, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-2.5 text-[var(--faint)] normal-case tracking-normal font-semibold",
                                            children: [
                                                idx > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[var(--line)]",
                                                    "aria-hidden": "true",
                                                    children: "·"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ui/SubpageHero.tsx",
                                                    lineNumber: 88,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: meta
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ui/SubpageHero.tsx",
                                                    lineNumber: 92,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, idx, true, {
                                            fileName: "[project]/components/ui/SubpageHero.tsx",
                                            lineNumber: 86,
                                            columnNumber: 19
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ui/SubpageHero.tsx",
                                lineNumber: 78,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "font-bold tracking-[-0.035em] text-[var(--ink)] leading-[1.08]",
                                style: {
                                    fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                                    textWrap: 'balance'
                                },
                                children: renderTitle()
                            }, void 0, false, {
                                fileName: "[project]/components/ui/SubpageHero.tsx",
                                lineNumber: 98,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[17px] lg:text-[18px] text-[var(--muted)] leading-[1.65] mt-5 max-w-[38em]",
                                children: description
                            }, void 0, false, {
                                fileName: "[project]/components/ui/SubpageHero.tsx",
                                lineNumber: 105,
                                columnNumber: 13
                            }, this),
                            (primaryCta || secondaryCta) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-3 mt-7",
                                children: [
                                    primaryCta && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: primaryCta.href,
                                        className: "btn btn-ink whitespace-nowrap",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: primaryCta.label
                                            }, void 0, false, {
                                                fileName: "[project]/components/ui/SubpageHero.tsx",
                                                lineNumber: 113,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                size: 17,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ui/SubpageHero.tsx",
                                                lineNumber: 114,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ui/SubpageHero.tsx",
                                        lineNumber: 112,
                                        columnNumber: 19
                                    }, this),
                                    secondaryCta && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: secondaryCta.href,
                                        className: "btn btn-line whitespace-nowrap",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: secondaryCta.label
                                        }, void 0, false, {
                                            fileName: "[project]/components/ui/SubpageHero.tsx",
                                            lineNumber: 119,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/ui/SubpageHero.tsx",
                                        lineNumber: 118,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ui/SubpageHero.tsx",
                                lineNumber: 110,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ui/SubpageHero.tsx",
                        lineNumber: 64,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lg:col-span-5 flex flex-col",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative flex-1 min-h-[260px] lg:min-h-[340px] rounded-[24px] overflow-hidden border border-[var(--line)] bg-[var(--paper)] shadow-[0_24px_50px_-24px_rgba(12,30,60,0.28)]",
                            children: [
                                !imgError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: imageSrc,
                                    alt: imageAlt,
                                    referrerPolicy: "no-referrer",
                                    onError: ()=>setImgError(true),
                                    className: "w-full h-full object-cover block"
                                }, void 0, false, {
                                    fileName: "[project]/components/ui/SubpageHero.tsx",
                                    lineNumber: 130,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[var(--soft)] to-[var(--mint)]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-14 h-14 rounded-2xl bg-[var(--ink)] text-[var(--green-hi)] flex items-center justify-center mb-3",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                size: 26,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ui/SubpageHero.tsx",
                                                lineNumber: 140,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/ui/SubpageHero.tsx",
                                            lineNumber: 139,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[16px] font-bold text-[var(--ink)] max-w-[22ch]",
                                            children: title
                                        }, void 0, false, {
                                            fileName: "[project]/components/ui/SubpageHero.tsx",
                                            lineNumber: 142,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ui/SubpageHero.tsx",
                                    lineNumber: 138,
                                    columnNumber: 17
                                }, this),
                                imageCaption && !imgError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C1E3C]/85 via-[#0C1E3C]/45 to-transparent px-5 py-4 pt-10",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[13px] font-semibold text-white/95 leading-snug",
                                        children: imageCaption
                                    }, void 0, false, {
                                        fileName: "[project]/components/ui/SubpageHero.tsx",
                                        lineNumber: 148,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/ui/SubpageHero.tsx",
                                    lineNumber: 147,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ui/SubpageHero.tsx",
                            lineNumber: 128,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ui/SubpageHero.tsx",
                        lineNumber: 127,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui/SubpageHero.tsx",
                lineNumber: 62,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/ui/SubpageHero.tsx",
            lineNumber: 61,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/SubpageHero.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
}),"[project]/lib/config/navigation.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "INSIGHTS_RESOURCES",
    ()=>INSIGHTS_RESOURCES,
    "MAIN_NAV_LINKS",
    ()=>MAIN_NAV_LINKS,
    "SERVICE_CATEGORY_ORDER",
    ()=>SERVICE_CATEGORY_ORDER,
    "getGroupedInsights",
    ()=>getGroupedInsights,
    "getGroupedServices",
    ()=>getGroupedServices
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$insights$2d$articles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/data/insights-articles.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$services$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/data/services-data.ts [app-ssr] (ecmascript)");
;
;
const MAIN_NAV_LINKS = [
    {
        label: 'Home',
        href: '/'
    },
    {
        label: 'About Us',
        href: '/about'
    },
    {
        label: 'Contact Us',
        href: '/contact'
    }
];
const SERVICE_CATEGORY_ORDER = [
    'Core Finance & Operations',
    'Reporting & Strategic Advisory',
    'Tax & Compliance'
];
function getGroupedServices() {
    const categoryMeta = {
        'Core Finance & Operations': 'Day-to-day ledgers, payroll compliance, and cloud controls.',
        'Reporting & Strategic Advisory': 'Executive packs, cash runway planning, and CFO guidance.',
        'Tax & Compliance': 'Proactive UAE VAT and Corporate Tax preparation.'
    };
    return SERVICE_CATEGORY_ORDER.map((category)=>({
            category,
            description: categoryMeta[category],
            items: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$services$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERVICES_DATA"].filter((s)=>s.categoryGroup === category)
        }));
}
function getGroupedInsights() {
    return [
        {
            title: 'Advisory & Cash Flow',
            items: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$insights$2d$articles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INSIGHTS_ARTICLES"].filter((a)=>[
                    'fractional-cfo-services-uae',
                    'cash-flow-management-uae'
                ].includes(a.slug))
        },
        {
            title: 'Tax & Compliance',
            items: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$insights$2d$articles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INSIGHTS_ARTICLES"].filter((a)=>[
                    'uae-vat-guide',
                    'uae-corporate-tax-guide'
                ].includes(a.slug))
        },
        {
            title: 'Reporting & Systems',
            items: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$insights$2d$articles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INSIGHTS_ARTICLES"].filter((a)=>[
                    'monthly-management-reporting',
                    'uae-e-invoicing-guide'
                ].includes(a.slug))
        }
    ];
}
const INSIGHTS_RESOURCES = [
    {
        label: 'All Finance Insights',
        href: '/insights',
        desc: 'Browse all UAE SME guides'
    },
    {
        label: 'Industries We Serve',
        href: '/industries',
        desc: 'E-commerce, F&B, Trading & Services'
    },
    {
        label: 'How It Works',
        href: '/how-it-works',
        desc: 'Our 4-step finance delivery rhythm'
    },
    {
        label: 'Frequently Asked Questions',
        href: '/faq',
        desc: 'Answers before we talk'
    }
];
}),"[project]/lib/config/site.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SECTION_NAV_ITEMS",
    ()=>SECTION_NAV_ITEMS,
    "SITE_CONFIG",
    ()=>SITE_CONFIG
]);
const rawWhatsApp = (("TURBOPACK compile-time value", "+971545022747") || '971545022747').replace(/\D/g, '');
const SITE_CONFIG = {
    name: 'Finackle',
    legalName: 'Finackle F.Z.E.',
    title: 'Finackle — Outsourced Accounting, Tax & CFO Advisory in UAE',
    description: 'Finackle F.Z.E. provides outsourced accounting, financial reporting, VAT and Corporate Tax support, payroll, and CFO advisory for growing UAE businesses.',
    url: (("TURBOPACK compile-time value", "https://finackle.com/") || 'https://finackle.com').replace(/\/+$/, ''),
    email: 'info@finackle.com',
    whatsappNumber: rawWhatsApp,
    whatsappDisplay: '+971 54 502 2747',
    whatsappBaseUrl: `https://wa.me/${rawWhatsApp}`,
    licenseNumber: 'B.C. 1308408',
    address: {
        street: 'B.C. 1308408, Ajman Free Zone C1 Building',
        locality: 'Ajman',
        region: 'Ajman',
        country: 'United Arab Emirates',
        countryCode: 'AE'
    },
    location: 'B.C. 1308408, Ajman Free Zone C1 Building, Ajman, United Arab Emirates',
    logoPath: '/finackle-logo.png',
    ogImagePath: '/opengraph-image',
    socials: {
        linkedin: 'https://www.linkedin.com/company/finackle/',
        facebook: 'https://www.facebook.com/share/17p3WHcYwm/',
        instagram: 'https://www.instagram.com/finackle_fze/'
    }
};
const SECTION_NAV_ITEMS = [
    [
        'top',
        'Home'
    ],
    [
        'services',
        'Services'
    ],
    [
        'challenge',
        'The challenge'
    ],
    [
        'how',
        'How we help'
    ],
    [
        'who',
        'Industries'
    ],
    [
        'process',
        'How it works'
    ],
    [
        'about',
        'About'
    ],
    [
        'quiz',
        'Health Check'
    ],
    [
        'faq',
        'FAQ'
    ],
    [
        'start',
        'Contact'
    ]
];
}),"[project]/lib/data/insights-articles.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "INSIGHTS_ARTICLES",
    ()=>INSIGHTS_ARTICLES
]);
const INSIGHTS_ARTICLES = [
    {
        slug: 'fractional-cfo-services-uae',
        title: 'Fractional CFO Services in UAE: When Does Your Business Need a CFO?',
        subtitle: 'Understand when basic accounting is no longer enough and how strategic CFO support drives growth without full-time executive costs.',
        category: 'CFO Advisory',
        readTime: '6 min read',
        publishedAt: '2026-12-01',
        updatedAt: '2026-12-21',
        lastUpdated: '21 December 2026',
        heroImage: '/images/hero_cfo_advisory_1797779867131.jpg',
        heroImageAlt: 'Fractional CFO advising a UAE founder on strategic growth forecasts and capital allocation',
        introduction: [
            'Many growing businesses reach a point where basic accounting is no longer enough. The business is generating revenue, the team is growing, and operations are becoming more complex.',
            'But business owners start facing new questions: Are we making enough profit from our growth? Do we have enough cash to expand? Which products or customers are most profitable? Should we hire more people? Can we invest in new opportunities? Are our financial systems ready for the next stage?',
            'These questions require more than bookkeeping. They require financial insight, planning, and strategic support. This is where a Fractional CFO can help.'
        ],
        sections: [
            {
                heading: 'What Is a Fractional CFO?',
                content: [
                    'A Fractional CFO is an experienced finance professional who works with a business on a flexible basis to provide strategic financial support.',
                    'Unlike a traditional accountant who mainly focuses on recording transactions and compliance, a Fractional CFO focuses on financial strategy, business performance, cash flow planning, forecasting, decision support, and finance process improvement.',
                    'The goal is to help business owners understand the financial story behind their business.'
                ],
                bullets: [
                    'Financial strategy and growth planning',
                    'Business performance and profitability analysis',
                    'Cash flow planning and 13-week forecasting',
                    'Decision support for hiring and expansion'
                ]
            },
            {
                heading: 'Fractional CFO vs Accountant: What Is the Difference?',
                content: [
                    'Many businesses confuse accounting support with CFO support. An accountant typically records transactions, handles bank reconciliations, prepares VAT returns, and compiles financial statements and tax preparation. This is crucial work, but mainly focused on historical information.',
                    'A Fractional CFO looks forward. They focus on where the business is going, future cash requirements, profitability improvement, and strategic growth decisions.'
                ]
            },
            {
                heading: 'When Does A Business Need a Fractional CFO?',
                content: [
                    '1. Revenue Is Growing but Cash Is Tight: Growth requires working capital for inventory, employees, and marketing. A CFO helps understand cash requirements and growth affordability.',
                    '2. The Owner Lacks Clear Financial Visibility: Knowing sales is not enough. You need visibility into product margins, 3-month cash position, and expense growth.',
                    '3. The Business Is Expanding: New locations, products, markets, or employees require evaluation of investment decisions and financial risks.',
                    '4. The Business Needs Better Financial Controls: As companies grow, informal processes become risky. A CFO improves budgeting, reporting, approval workflows, and cash controls.',
                    '5. Preparing for Investment or Financing: Banks and investors require robust financial forecasts, business plans, and investor reporting.'
                ]
            },
            {
                heading: 'How Much Does a Fractional CFO Cost in UAE?',
                content: [
                    'The cost depends on business size, operational complexity, level of involvement required, and reporting requirements.',
                    'A Fractional CFO model is generally more flexible and cost-effective than hiring a full-time CFO because businesses pay only for the strategic expertise they need.'
                ]
            }
        ],
        faqs: [
            {
                q: 'What is the difference between a CFO and a Fractional CFO?',
                a: 'A full-time CFO works exclusively for one company. A Fractional CFO provides similar high-level strategic support on a flexible, part-time or outsourced basis.'
            },
            {
                q: 'Can a small business benefit from a CFO?',
                a: 'Yes. Many growing businesses need financial direction and cash planning long before they are large enough or funded to hire a full-time executive.'
            },
            {
                q: 'Does a Fractional CFO replace an accountant?',
                a: 'No. Accounting provides accurate historical records and tax compliance. CFO support takes those records and translates them into forward-looking business decisions.'
            }
        ]
    },
    {
        slug: 'uae-vat-guide',
        title: 'UAE VAT Guide for Businesses: Registration, Compliance & Common Mistakes',
        subtitle: 'Navigate UAE VAT requirements, output vs input VAT, record-keeping, and avoid costly compliance pitfalls.',
        category: 'VAT & Tax',
        readTime: '7 min read',
        publishedAt: '2026-12-01',
        updatedAt: '2026-12-21',
        lastUpdated: '21 December 2026',
        heroImage: '/images/hero_uae_tax_compliance_1797779866411.jpg',
        heroImageAlt: 'UAE VAT compliance records, tax schedules, and input VAT verification desk',
        officialSources: [
            {
                label: 'Federal Tax Authority (FTA) — Official Portal',
                url: 'https://tax.gov.ae'
            },
            {
                label: 'UAE Ministry of Finance',
                url: 'https://mof.gov.ae'
            }
        ],
        introduction: [
            'Value Added Tax (VAT) has become an essential part of doing business in the UAE. Since its introduction, businesses have had to adapt their accounting processes, invoice requirements, and reporting practices.',
            'However, VAT is not just a filing obligation. For growing businesses, proper VAT management requires accurate accounting records, clear documentation, and strong financial controls to avoid penalties or rejected claims.'
        ],
        sections: [
            {
                heading: 'What is VAT in the UAE?',
                content: [
                    'VAT is an indirect tax charged on the supply of goods and services in the UAE at the standard rate of 5%.',
                    'Businesses collect VAT from customers (Output VAT) and pay eligible VAT on business purchases (Input VAT). The difference determines whether the business has a VAT payable or VAT refund position.'
                ]
            },
            {
                heading: 'Who Needs to Register for VAT?',
                content: [
                    'Businesses must register when taxable supplies and imports exceed the mandatory registration threshold set by the Federal Tax Authority (FTA). Businesses may also register voluntarily if they meet the voluntary threshold.',
                    'Registration creates ongoing responsibilities including filing VAT returns on time, maintaining accurate records, issuing compliant tax invoices, and applying correct VAT treatment.'
                ]
            },
            {
                heading: 'Common VAT Mistakes UAE Businesses Make',
                content: [
                    '1. Claiming VAT Without Proper Documentation: Claiming input tax without valid tax invoices, supplier details, or payment records.',
                    '2. Incorrect VAT Treatment of Expenses: Recovering VAT on non-recoverable expenses such as business entertainment or personal costs.',
                    '3. Poor Invoice Management: Invoices missing TRN numbers, invoice dates, or correct VAT amounts.',
                    '4. Mixing Personal and Business Transactions: Using company accounts for personal expenses, creating VAT recovery challenges.'
                ]
            },
            {
                heading: 'VAT Return Preparation Checklist',
                content: [
                    'Before submitting returns, review all sales transactions for correct VAT rates, verify supplier purchase invoices and input tax eligibility, and ensure VAT figures reconcile perfectly with accounting records.'
                ]
            }
        ],
        faqs: [
            {
                q: 'What is the standard VAT rate in the UAE?',
                a: 'The standard UAE VAT rate is 5% on taxable supplies of goods and services.'
            },
            {
                q: 'How long must VAT records be kept in the UAE?',
                a: 'Businesses must generally maintain tax records and invoices for a minimum of 5 years (and up to 15 years for real estate transactions).'
            }
        ]
    },
    {
        slug: 'cash-flow-management-uae',
        title: 'Cash Flow Management for UAE SMEs: How a 13-Week Forecast Keeps You in Control',
        subtitle: 'Why profit does not equal cash, and how a rolling 13-week cash flow forecast prevents liquidity crunches.',
        category: 'Cash Flow',
        readTime: '8 min read',
        publishedAt: '2026-12-01',
        updatedAt: '2026-12-21',
        lastUpdated: '21 December 2026',
        heroImage: '/images/hero_cfo_advisory_1797779867131.jpg',
        heroImageAlt: 'Business leader reviewing 13-week cash flow projections and liquidity runway with a finance advisor',
        introduction: [
            'Many businesses fail for a reason that surprises most owners: They are profitable on paper, but they run out of cash.',
            'A company can generate strong sales, maintain healthy margins, and still struggle to pay suppliers, salaries, or rent. Profit measures performance. Cash flow measures survival.'
        ],
        sections: [
            {
                heading: 'Profit Does Not Equal Cash',
                content: [
                    'One of the biggest misunderstandings is assuming that profit means cash availability. For instance, a company might show AED 50,000 net profit, but have AED 300,000 in outstanding customer invoices while supplier payments and inventory purchases are due immediately (illustrative example).',
                    'This is why businesses need both profit reporting and cash flow forecasting.'
                ]
            },
            {
                heading: 'What Is a 13-Week Cash Flow Forecast?',
                content: [
                    'A 13-week cash flow forecast is a short-term financial planning tool that predicts expected cash inflows and outflows over the next quarter (13 weeks).',
                    'It provides the ideal balance between planning and accuracy, allowing businesses to see upcoming payroll obligations, VAT payments, supplier commitments, and seasonal dips before they become crises.'
                ]
            },
            {
                heading: 'How to Build a 13-Week Forecast',
                content: [
                    'Step 1: Determine actual opening cash balance from bank accounts.',
                    'Step 2: Map expected customer collections based on payment history and terms.',
                    'Step 3: List all upcoming fixed and variable payments (salaries, rent, supplier bills, taxes).',
                    'Step 4: Calculate weekly net cash movement and closing cash balances.'
                ]
            }
        ],
        faqs: [
            {
                q: 'How often should a cash flow forecast be updated?',
                a: 'For growing businesses, a weekly update is recommended because customer collections and urgent expenses can change quickly.'
            },
            {
                q: 'Can Excel be used for cash flow forecasting?',
                a: 'Yes, many businesses start in Excel. However, as transaction volume grows, integrating cloud accounting systems improves accuracy and efficiency.'
            }
        ]
    },
    {
        slug: 'monthly-management-reporting',
        title: 'Monthly Management Reporting for UAE Businesses: The Reports Every Owner Needs',
        subtitle: 'Transform accounting data into actionable monthly insights with P&L analysis, cash reports, and KPI dashboards.',
        category: 'Reporting',
        readTime: '7 min read',
        publishedAt: '2026-12-01',
        updatedAt: '2026-12-21',
        lastUpdated: '21 December 2026',
        heroImage: '/images/hero_accounting_reporting_1797779865288.jpg',
        heroImageAlt: 'Monthly management report pack and financial KPI charts in a Dubai corporate office',
        introduction: [
            'Many business owners receive financial statements every month but still struggle to answer the questions that matter most: Are we actually making money? Which products are most profitable? Why is cash reducing despite sales?',
            'The problem is that traditional accounting reports explain what happened, but not why it happened or what action to take next. Monthly management reporting fills this gap.'
        ],
        sections: [
            {
                heading: 'Financial Reports Every Owner Should Review',
                content: [
                    '1. Profit & Loss (P&L) Statement: Review revenue growth, gross profit margins, and operating expenses against budget.',
                    '2. Cash Flow Report: Understand cash generated from operations, collections, and funding requirements.',
                    '3. Balance Sheet Review: Monitor accounts receivable aging, inventory levels, and supplier payables.',
                    '4. Budget vs Actual Analysis: Identify variances in revenue or marketing spend and understand why they occurred.',
                    '5. Key Performance Indicators (KPIs): Track gross margin %, EBITDA, customer acquisition cost, and cash runway.'
                ]
            },
            {
                heading: 'How Often Should Reports Be Prepared?',
                content: [
                    'Monthly: Profitability reviews, expense analysis, and management decisions.',
                    'Weekly: Cash flow monitoring, sales performance, and inventory control.',
                    'Quarterly: Strategic planning, budget reviews, and growth decisions.'
                ]
            }
        ],
        faqs: [
            {
                q: 'What is included in a monthly management report?',
                a: 'Typically: Profit & Loss, Balance Sheet, Cash Flow, Budget vs Actual analysis, KPIs, and executive management commentary.'
            },
            {
                q: 'Is management reporting only for large companies?',
                a: 'No. Growing SMEs benefit significantly because early visibility helps owners make timely decisions.'
            }
        ]
    },
    {
        slug: 'uae-e-invoicing-guide',
        title: 'UAE E-Invoicing Guide for Businesses: Everything You Need to Know',
        subtitle: 'Prepare your finance systems for the UAE electronic invoicing framework, deadlines, digital compliance, and structured data exchange.',
        category: 'E-Invoicing',
        readTime: '6 min read',
        publishedAt: '2026-12-01',
        updatedAt: '2026-12-21',
        lastUpdated: '21 December 2026',
        heroImage: '/images/hero_finance_systems_einvoicing_1797779868752.jpg',
        heroImageAlt: 'Structured electronic invoicing workflow displayed on a modern cloud finance workstation',
        officialSources: [
            {
                label: 'UAE Ministry of Finance — E-Invoicing Portal',
                url: 'https://mof.gov.ae/einvoicing'
            },
            {
                label: 'Federal Tax Authority (FTA)',
                url: 'https://tax.gov.ae'
            }
        ],
        introduction: [
            'E-Invoicing (Electronic Invoicing) is the digital exchange of invoice data between businesses in a structured electronic format.',
            'Unlike sending a PDF invoice by email, an e-invoice is created in a standardised format that accounting systems can automatically process, validate, and exchange.'
        ],
        sections: [
            {
                heading: 'Why is the UAE Introducing E-Invoicing?',
                content: [
                    'The UAE e-invoicing initiative aims to improve VAT compliance, reduce invoice fraud, standardise invoice formats, reduce manual processing, and support the nation’s digital economy.',
                    'For businesses, this means finance systems and accounting workflows will need to evolve beyond manual Excel invoices and emailed PDFs.'
                ]
            },
            {
                heading: 'UAE E-Invoicing Implementation Deadlines',
                content: [
                    'Businesses with annual revenue of AED 50 million or more had to appoint an Accredited Service Provider by 30 October 2026 and must implement by 1 January 2027. Those below AED 50 million must appoint one by 31 March 2027 and implement by 1 July 2027.'
                ]
            },
            {
                heading: 'Is a PDF Invoice an E-Invoice?',
                content: [
                    'No. A PDF sent by email is simply a digital document. An e-invoice contains structured data (such as XML/JSON data structures) that accounting systems can automatically read without manual data entry.'
                ]
            },
            {
                heading: 'How Finance Teams Can Prepare Today',
                content: [
                    'Review accounting software capabilities, clean customer and supplier master records, improve invoice approval processes, strengthen internal controls, and ensure VAT compliance.'
                ]
            }
        ],
        faqs: [
            {
                q: 'What are the UAE E-Invoicing deadlines?',
                a: 'Businesses with annual revenue of AED 50 million or more had to appoint an Accredited Service Provider by 30 October 2026 and must implement by 1 January 2027. Those below AED 50 million must appoint one by 31 March 2027 and implement by 1 July 2027.'
            },
            {
                q: 'Will Excel invoices still be enough?',
                a: 'No. Under structured e-invoicing requirements, invoices must follow standardized electronic formats rather than manual Excel sheets or plain PDFs.'
            },
            {
                q: 'Does e-invoicing replace accounting software?',
                a: 'No. E-invoicing is the exchange method. Businesses still require robust accounting software to manage financial records and reporting.'
            }
        ]
    },
    {
        slug: 'uae-corporate-tax-guide',
        title: 'UAE Corporate Tax Guide for SMEs: What Business Owners Need to Know',
        subtitle: 'Understand UAE federal corporate tax rates, deductible expenses, taxable income calculations, and compliance records.',
        category: 'Corporate Tax',
        readTime: '7 min read',
        publishedAt: '2026-12-01',
        updatedAt: '2026-12-21',
        lastUpdated: '21 December 2026',
        heroImage: '/images/hero_uae_tax_compliance_1797779866411.jpg',
        heroImageAlt: 'UAE Corporate Tax compliance dossier and taxable income analysis desk',
        officialSources: [
            {
                label: 'Federal Tax Authority (FTA) — Corporate Tax',
                url: 'https://tax.gov.ae'
            },
            {
                label: 'UAE Ministry of Finance',
                url: 'https://mof.gov.ae'
            }
        ],
        introduction: [
            'The introduction of Corporate Tax in the UAE has changed how businesses approach financial management.',
            'Corporate Tax is not only a tax compliance matter. It is a finance discipline issue. Businesses that maintain reliable accounting records and review financial performance regularly are best positioned to manage tax obligations.'
        ],
        sections: [
            {
                heading: 'What is UAE Corporate Tax?',
                content: [
                    'UAE Corporate Tax is a federal tax imposed on taxable income of businesses operating in the UAE at standard rates: 0% on taxable income up to AED 375,000, and 9% on taxable income above AED 375,000.'
                ]
            },
            {
                heading: 'Why Accurate Accounting Records Matter',
                content: [
                    'A company cannot accurately calculate taxable income without reliable information. Strong records help identify deductible expenses, support tax positions, prepare accurate filings, and respond confidently to FTA reviews.'
                ]
            },
            {
                heading: 'Common Corporate Tax Mistakes',
                content: [
                    'Treating personal expenses as business expenses, poor record keeping, focusing solely on annual compliance rather than monthly management accounts, and unclear documentation.'
                ]
            }
        ],
        faqs: [
            {
                q: 'What is the UAE Corporate Tax rate threshold?',
                a: 'The rate is 0% for taxable income up to AED 375,000 and 9% for taxable income exceeding AED 375,000.'
            },
            {
                q: 'Do free zone companies need to pay Corporate Tax?',
                a: 'Free zone businesses can benefit from 0% corporate tax on qualifying income, provided they meet specific substance and compliance conditions.'
            }
        ]
    }
];
}),"[project]/lib/data/services-data.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SERVICES_DATA",
    ()=>SERVICES_DATA
]);
const SERVICES_DATA = [
    {
        slug: 'accounting-bookkeeping',
        title: 'Accounting & Bookkeeping',
        shortDesc: 'Accurate records, bank reconciliations, payables, receivables and a dependable month-end close.',
        category: 'Core Operations',
        categoryGroup: 'Core Finance & Operations',
        iconName: 'book-open',
        seoTitle: 'Accounting & Bookkeeping Services in UAE | Outsourced Finance | Finackle',
        seoDescription: 'Outsourced accounting and bookkeeping for growing UAE businesses. Bank & card reconciliations, AP/AR tracking, marketplace payouts, and a clean month-end close.',
        heroHeading: 'Accounting & Bookkeeping Built for Growing UAE Businesses',
        heroSubtitle: 'Reliable day-to-day ledgers, bank reconciliations, and a clean month-end close.',
        heroDescription: 'Stop relying on fragmented side spreadsheets or delayed year-end catch-ups. Finackle reconciles your bank feeds, matches marketplace payouts, tracks receivables and payables, and closes your books accurately every month.',
        heroImage: '/images/hero_service_accounting_bookkeeping_1797785425476.jpg',
        heroImageAlt: 'Corporate accountant reviewing bank reconciliations and financial ledgers on a laptop in a Dubai office',
        overview: {
            whatItIs: 'Our Accounting & Bookkeeping service manages the complete recording, classification, reconciliation, and monthly closing of your company financial transactions inside cloud accounting software.',
            whyBusinessesNeedIt: 'When transactions pile up uncoded or bank balances remain unreconciled, business owners cannot trust their profit figures, miss supplier payments, or face stressful scrambles ahead of VAT and Corporate Tax deadlines.',
            howFinackleProvidesIt: 'We establish a clear chart of accounts tailored to your industry, connect your bank and sales channels, perform disciplined weekly or monthly reconciliations, and enforce a documented month-end closing checklist.',
            problemsSolved: [
                'Unreconciled bank accounts, credit cards, and payment gateways',
                'Unclear accounts receivable balances and overdue customer invoices',
                'Mixed business and owner expenses distorting profitability',
                'Backlog catch-up stress ahead of VAT returns or annual tax filings'
            ]
        },
        offerings: [
            {
                title: 'Bank & Card Reconciliations',
                desc: 'Weekly or monthly matching of all UAE and multi-currency bank accounts, corporate cards, and petty cash.'
            },
            {
                title: 'Sales & Marketplace Payout Matching',
                desc: 'Accurate reconciliation of POS terminals, Shopify, Amazon, Talabat, Deliveroo, and Stripe settlement fees.'
            },
            {
                title: 'Accounts Payable & Receivable Control',
                desc: 'Structured tracking of supplier bills, due dates, customer invoicing, and aging schedules.'
            },
            {
                title: 'Tailored Chart of Accounts',
                desc: 'Clean account structure designed for your UAE business model, separating direct costs from overheads.'
            },
            {
                title: 'Audit-Ready Document Archiving',
                desc: 'Digital attachment of supplier tax invoices, contracts, and receipts directly to accounting entries.'
            },
            {
                title: 'Disciplined Month-End Close',
                desc: 'Consistent accruals, prepayments, depreciation, and balance sheet checks completed on schedule.'
            }
        ],
        targetSegments: [
            {
                segment: 'Growing UAE SMEs',
                desc: 'Companies outgrowing manual spreadsheets that need dependable monthly records without hiring full-time internal staff.'
            },
            {
                segment: 'E-Commerce & Retail Brands',
                desc: 'Multi-channel sellers managing high transaction volumes, gateway payouts, refunds, and inventory movements.'
            },
            {
                segment: 'F&B & Hospitality Operators',
                desc: 'Restaurants and cafes balancing daily POS sales, aggregator commissions, and frequent supplier deliveries.'
            },
            {
                segment: 'Free Zone & Mainland Startups',
                desc: 'Newly established UAE entities building clean, tax-compliant accounting foundations from day one.'
            }
        ],
        processSteps: [
            {
                title: '01. Records & Systems Review',
                desc: 'We inspect your existing books, bank feeds, chart of accounts, and any historical backlog.'
            },
            {
                title: '02. Cloud Feed Integration',
                desc: 'We connect banking, billing, and sales channels into a structured workflow inside Xero, Zoho Books, Wafeq, or Odoo.'
            },
            {
                title: '03. Ongoing Reconciliation Rhythm',
                desc: 'Transactions are categorized, invoices matched, and exceptions flagged proactively throughout the month.'
            },
            {
                title: '04. Month-End Close & Handover',
                desc: 'Balance sheet schedules are verified and your books are locked cleanly ready for management reporting and tax filings.'
            }
        ],
        benefits: [
            {
                title: 'Numbers You Can Trust',
                desc: 'Every figure in your ledger ties directly back to verified bank statements and valid tax invoices.'
            },
            {
                title: 'Zero Year-End Scramble',
                desc: 'Monthly discipline eliminates painful, expensive clean-up projects before tax filing or external audits.'
            },
            {
                title: 'Clearer Working Capital Control',
                desc: 'Know exactly which customers owe you money and which supplier commitments are coming due.'
            },
            {
                title: 'Compliance-Ready Documentation',
                desc: 'Properly archived tax invoices and separated personal/business items protect your VAT and Corporate Tax position.'
            }
        ],
        whyFinackle: [
            {
                title: 'Structured Finance Discipline',
                desc: 'We go beyond passive data entry to enforce balance sheet reconciliations and clean cut-off controls.'
            },
            {
                title: 'UAE Free Zone & Mainland Fluency',
                desc: 'Records are structured specifically around UAE FTA record-keeping rules, VAT rules, and Corporate Tax readiness.'
            },
            {
                title: 'Transparent Communication',
                desc: 'Clear onboarding scope, scheduled close dates, and prompt responses from a dedicated UAE finance team.'
            },
            {
                title: 'Platform Flexibility',
                desc: 'Experienced across leading cloud platforms including Xero, Zoho Books, Odoo, QuickBooks, and Wafeq.'
            }
        ],
        faqs: [
            {
                q: 'Which accounting software do you support for bookkeeping?',
                a: 'We work seamlessly with Xero, Zoho Books, Wafeq, Odoo, and QuickBooks. If you do not yet have cloud accounting software, we help select and configure the best platform for your business.'
            },
            {
                q: 'Our books are several months behind. Can Finackle clean them up?',
                a: 'Yes. Historical backlog clean-up is a common starting point. We review the missing periods upfront, agree on a clear scope and timeline, and bring your accounts fully up to date.'
            },
            {
                q: 'How do you handle bank access securely?',
                a: 'We utilize read-only bank feeds or view-only banking profiles wherever available, ensuring your team retains complete custody and payment authorization control.'
            },
            {
                q: 'How quickly do you close the books each month?',
                a: 'Once onboarding and bank feeds are live, our standard target is a clean month-end close within the first 5 to 7 working days of the following month.'
            }
        ]
    },
    {
        slug: 'financial-reporting',
        title: 'Financial Reporting',
        shortDesc: 'P&L, balance sheet, cash flow and KPIs with practical commentary you can act on.',
        category: 'Reporting & Insights',
        categoryGroup: 'Reporting & Strategic Advisory',
        iconName: 'bar-chart',
        seoTitle: 'Monthly Financial & Management Reporting UAE | Finackle',
        seoDescription: 'Actionable monthly management reporting packs for UAE business owners: Profit & Loss, Balance Sheet, Cash Flow, margin analysis, and executive commentary.',
        heroHeading: 'Monthly Financial Reporting That Explains What Happened and Why',
        heroSubtitle: 'Move beyond raw statutory statements to clear management reporting built for owner decisions.',
        heroDescription: 'Receiving generic spreadsheets weeks after month-end helps no one. Finackle delivers an executive monthly management pack combining P&L, Balance Sheet, Cash Flow, product margins, and clear written commentary.',
        heroImage: '/images/hero_accounting_reporting_1797779865288.jpg',
        heroImageAlt: 'Finance analyst examining a bound monthly management report and performance charts on a laptop',
        overview: {
            whatItIs: 'Our Financial Reporting service transforms reconciled accounting data into a structured Monthly Management Pack designed specifically for founders, directors, and leadership teams.',
            whyBusinessesNeedIt: 'Growing businesses often increase top-line sales while quietly losing margin or draining cash. Without regular management reporting, owners only spot cost creep or unprofitable segments months too late.',
            howFinackleProvidesIt: 'Following our monthly close, we prepare profit & loss statements, balance sheet schedules, variance bridges, KPI scorecards, and concise commentary highlighting key drivers and recommended actions.',
            problemsSolved: [
                'Financial statements arriving too late to influence operational decisions',
                'Unclear gross margins across different product lines, branches, or channels',
                'Rising operating expenses hidden inside broad uncategorized ledger accounts',
                'Confusion over why reported accounting profit differs from actual bank cash'
            ]
        },
        offerings: [
            {
                title: 'Monthly P&L, Balance Sheet & Cash Flow',
                desc: 'Complete three-statement financial pack built on verified, reconciled closing balances.'
            },
            {
                title: 'Margin & Unit Economics Analysis',
                desc: 'Profitability broken down by service line, SKU, restaurant location, or sales channel.'
            },
            {
                title: 'Budget vs. Actual Variance Bridges',
                desc: 'Side-by-side comparison showing exactly which revenue lines or cost categories diverged from plan.'
            },
            {
                title: 'Department & Overhead Tracking',
                desc: 'Clear visibility into payroll ratios, marketing return, rent, software, and administrative drift.'
            },
            {
                title: 'Focused KPI Scorecard',
                desc: 'A concise executive dashboard tracking gross margin %, EBITDA, cash runway, AR days, and inventory turnover.'
            },
            {
                title: 'Executive Commentary & Walk-Through',
                desc: 'Plain-English notes summarizing risks, observations, and next steps, plus a monthly review call.'
            }
        ],
        targetSegments: [
            {
                segment: 'Multi-Branch F&B & Retail Groups',
                desc: 'Operators needing unit-by-unit food cost, labor ratio, and location margin comparisons each month.'
            },
            {
                segment: 'E-Commerce Brands',
                desc: 'Founders tracking net contribution after ad spend, marketplace commissions, shipping, and returns.'
            },
            {
                segment: 'Trading & Distribution Companies',
                desc: 'Businesses monitoring gross margin across supplier price changes, landed costs, and customer terms.'
            },
            {
                segment: 'Professional Service & Agency Leaders',
                desc: 'Partners reviewing team utilization, retainer profitability, and project margins.'
            }
        ],
        processSteps: [
            {
                title: '01. Define Key Business Drivers',
                desc: 'We align on the 6 to 10 metrics, cost centers, and margin views that actually drive your business.'
            },
            {
                title: '02. Close & Data Consolidation',
                desc: 'Books are reconciled cleanly and operational sales/inventory figures are verified.'
            },
            {
                title: '03. Variance Analysis & Pack Drafting',
                desc: 'We build the financial statements, margin bridges, and executive commentary explaining key movements.'
            },
            {
                title: '04. Monthly Management Review Call',
                desc: 'We walk through the pack together in a structured 30-minute call focused on upcoming actions.'
            }
        ],
        benefits: [
            {
                title: 'Early Risk Visibility',
                desc: 'Spot shrinking gross margins or creeping overhead expenses within days of month-end rather than at year-end.'
            },
            {
                title: 'Profitability Clarity by Segment',
                desc: 'Identify which customers, branches, or products genuinely drive net profit and which drain resources.'
            },
            {
                title: 'Faster Leadership Decisions',
                desc: 'Replace scattered spreadsheets with one trusted monthly pack everyone on the leadership team reads.'
            },
            {
                title: 'Bank & Stakeholder Readiness',
                desc: 'Consistent monthly management accounts establish immediate credibility with lenders, partners, and investors.'
            }
        ],
        whyFinackle: [
            {
                title: 'Decision-Focused Design',
                desc: 'We avoid cluttered 100-metric dashboards and focus cleanly on the figures and variances that require action.'
            },
            {
                title: 'Built on Reconciled Records',
                desc: 'Management reporting is only useful when underlying accounting entries are accurate and complete.'
            },
            {
                title: 'Industry-Tailored Views',
                desc: 'Reporting structures reflect the specific economics of F&B, e-commerce, trading, or service operations.'
            },
            {
                title: 'Consistent Monthly Cadence',
                desc: 'Delivered reliably every month with clear written narrative alongside the numbers.'
            }
        ],
        faqs: [
            {
                q: 'What reports are included in a standard Finackle monthly management pack?',
                a: 'A standard pack includes an Executive Summary with key observations, Profit & Loss statement (month and YTD), Balance Sheet, Cash Flow summary, Budget vs. Actual variance table, and tailored KPIs.'
            },
            {
                q: 'How is management reporting different from statutory accounting?',
                a: 'Statutory statements are produced primarily for annual compliance and tax filing. Management reports are produced monthly, formatted around operational segments, margins, and forward-looking decisions.'
            },
            {
                q: 'Can you report profitability separately by branch or product category?',
                a: 'Yes. During setup we configure tracking categories or cost centers in your accounting software so revenue and direct costs map cleanly to each branch, service line, or channel.'
            }
        ]
    },
    {
        slug: 'cfo-advisory',
        title: 'CFO Advisory',
        shortDesc: 'Budgets, forecasts, pricing and margin reviews, plus senior guidance on big decisions.',
        category: 'Strategic Advisory',
        categoryGroup: 'Reporting & Strategic Advisory',
        iconName: 'briefcase',
        seoTitle: 'Fractional CFO Advisory Services in UAE | Strategic Finance | Finackle',
        seoDescription: 'Fractional CFO support for UAE SMEs and growing enterprises. Financial strategy, annual budgeting, scenario modeling, margin optimization, and investor readiness.',
        heroHeading: 'Senior Fractional CFO Advisory Without Full-Time Executive Overhead',
        heroSubtitle: 'Strategic financial direction, scenario modeling, and margin guidance as your business scales.',
        heroDescription: 'At a certain stage of growth, accurate historical bookkeeping is no longer enough. Finackle provides experienced Fractional CFO support to help you price profitably, test expansion plans, strengthen financial controls, and make confident strategic decisions.',
        heroImage: '/images/hero_cfo_advisory_1797779867131.jpg',
        heroImageAlt: 'Senior Fractional CFO and business owner analyzing growth projections at a modern Dubai boardroom table',
        overview: {
            whatItIs: 'CFO Advisory gives your business direct access to senior strategic finance leadership on a flexible, part-time basis—focusing forward on cash, margins, capital allocation, and growth sustainability.',
            whyBusinessesNeedIt: 'Growing founders constantly face major financial decisions: Can we afford new hires? Should we open a second branch? Why is cash tight while revenue grows? Traditional bookkeeping looks backward; a CFO looks ahead.',
            howFinackleProvidesIt: 'We partner directly with owners and leadership teams to build annual budgets, test operational scenarios, tighten internal financial controls, and bring structured financial discipline to major commercial moves.',
            problemsSolved: [
                'Making major hiring, lease, or expansion commitments without cash impact modeling',
                'High revenue growth paired with unpredictable cash tightness or stagnant net profit',
                'Lack of structured annual budgets, approval controls, or pricing governance',
                'Difficulty preparing credible forecasts and financial packs for banks or investors'
            ]
        },
        offerings: [
            {
                title: 'Annual Budgeting & Rolling Forecasts',
                desc: 'Structured 12-month operating budgets updated continuously with rolling performance forecasts.'
            },
            {
                title: 'Expansion & Hiring Scenario Modeling',
                desc: 'Model new locations, headcount plans, or capital spend against cash runway before committing.'
            },
            {
                title: 'Pricing & Margin Architecture',
                desc: 'Deep review of unit economics, discount structures, cost-to-serve, and supplier terms.'
            },
            {
                title: 'Executive Board & Investor Packs',
                desc: 'Structured financial projections, business plans, and performance decks for lenders or stakeholders.'
            },
            {
                title: 'Internal Financial Controls Design',
                desc: 'Establish clear approval thresholds, cash controls, and risk governance as headcount grows.'
            },
            {
                title: 'Monthly Strategic Partner Calls',
                desc: 'Dedicated CFO working sessions focused on trade-offs, priorities, and commercial execution.'
            }
        ],
        targetSegments: [
            {
                segment: 'Scaling SMEs & Founders',
                desc: 'Businesses generating growing revenue that need senior financial direction before hiring a full-time CFO.'
            },
            {
                segment: 'Companies Preparing for Expansion',
                desc: 'Teams launching new Emirates locations, product lines, or regional distribution channels.'
            },
            {
                segment: 'Capital-Raising or Financing Entities',
                desc: 'Companies seeking credit facilities, trade finance, or external equity requiring lender-grade models.'
            },
            {
                segment: 'Multi-Partner Businesses',
                desc: 'Founders seeking objective, transparent financial governance and clear reporting among shareholders.'
            }
        ],
        processSteps: [
            {
                title: '01. Commercial & Financial Diagnostic',
                desc: 'We review historical margins, cash conversion cycles, current commitments, and owner objectives.'
            },
            {
                title: '02. Financial Model & Budget Build',
                desc: 'We construct a tailored driver-based budget and cash forecast reflecting how your business actually operates.'
            },
            {
                title: '03. Controls & Reporting Upgrade',
                desc: 'We refine chart-of-accounts structure, management KPIs, and approval workflows across the team.'
            },
            {
                title: '04. Ongoing Advisory Cadence',
                desc: 'Bi-weekly or monthly strategic sessions reviewing variance, testing new decisions, and guiding execution.'
            }
        ],
        benefits: [
            {
                title: 'Forward-Looking Decision Confidence',
                desc: 'Evaluate major commercial moves with clear quantitative answers: yes, not yet, or yes under specific terms.'
            },
            {
                title: 'Flexible Executive Access',
                desc: 'Gain senior financial judgment tailored to your operational complexity without full-time executive payroll.'
            },
            {
                title: 'Stronger Profitability & Margin Discipline',
                desc: 'Shift focus from chasing top-line sales to growing healthy, cash-generative contribution margins.'
            },
            {
                title: 'Seamless Alignment With Accounting',
                desc: 'CFO insights connect directly to your monthly books, reporting pack, and UAE tax strategy.'
            }
        ],
        whyFinackle: [
            {
                title: 'End-to-End Integration',
                desc: 'Because our team understands both underlying accounting operations and executive modeling, strategy stays grounded in real data.'
            },
            {
                title: 'Practical UAE SME Perspective',
                desc: 'Advice built around the realities of UAE market terms, WPS payroll obligations, and regional cost structures.'
            },
            {
                title: 'Plain-Spoken Clarity',
                desc: 'No dense academic jargon—just clear numbers, concrete risks, and actionable recommendations.'
            },
            {
                title: 'Structured Commitment',
                desc: 'Clear engagement scope and regular executive touchpoints aligned to your business rhythm.'
            }
        ],
        faqs: [
            {
                q: 'What is the difference between an accountant and a Fractional CFO?',
                a: 'An accountant focuses primarily on accurate historical transaction recording, reconciliations, and tax compliance. A Fractional CFO looks forward—guiding cash strategy, profitability, budgeting, and commercial decision-making.'
            },
            {
                q: 'Does a Fractional CFO replace our existing bookkeeper or accounting team?',
                a: 'No. Your CFO works alongside your accounting records (or integrates with Finackle’s bookkeeping and reporting team) to turn clean historical records into strategic plans.'
            },
            {
                q: 'Can smaller or mid-sized UAE businesses benefit from CFO support?',
                a: 'Yes. Growing SMEs often benefit the most because early margin optimization, working capital discipline, and cash planning prevent costly mistakes long before a full-time CFO hire makes sense.'
            }
        ]
    },
    {
        slug: 'vat-compliance',
        title: 'VAT Compliance',
        shortDesc: 'VAT registration support, return preparation and record reviews to keep you compliant.',
        category: 'Tax & Compliance',
        categoryGroup: 'Tax & Compliance',
        iconName: 'percent',
        seoTitle: 'UAE VAT Compliance & Filing Support Services | Finackle',
        seoDescription: 'Reliable UAE VAT compliance, registration guidance, input VAT eligibility reviews, tax invoice verification, and FTA return preparation for businesses.',
        heroHeading: 'Accurate UAE VAT Compliance Without Last-Minute Filing Stress',
        heroSubtitle: 'Protect input VAT recovery, issue compliant tax invoices, and file accurate returns on time.',
        heroDescription: 'In the UAE, small mistakes in VAT treatment or missing supplier documentation can trigger rejected input claims and unnecessary Federal Tax Authority (FTA) penalties. Finackle keeps your VAT records reconciled, verified, and filed ahead of every deadline.',
        heroImage: '/images/hero_service_vat_compliance_1797785426059.jpg',
        heroImageAlt: 'UAE tax compliance specialist reviewing VAT invoices, FTA schedules, and 5% VAT calculations at a sunny desk',
        overview: {
            whatItIs: 'Our VAT Compliance service ensures your sales, purchases, credit notes, imports, and exports are recorded under correct UAE VAT rules and reconciled completely before returns are submitted.',
            whyBusinessesNeedIt: 'Recovering input VAT without valid tax invoices, misclassifying mixed or entertainment expenses, or filing figures that fail to match your accounting ledger creates significant compliance exposure during FTA reviews.',
            howFinackleProvidesIt: 'We integrate VAT discipline directly into monthly bookkeeping, verify supplier TRN details and invoice formatting, reconcile output and input schedules to your general ledger, and prepare clear return summaries ahead of due dates.',
            problemsSolved: [
                'Claiming input VAT without complete tax invoices or valid supplier TRNs',
                'Incorrect VAT recovery on restricted items like client entertainment or personal costs',
                'Unreconciled gaps between submitted VAT returns and annual financial statements',
                'Missed FTA submission or payment deadlines resulting in administrative penalties'
            ]
        },
        offerings: [
            {
                title: 'Mandatory & Voluntary VAT Registration',
                desc: 'Assessment of taxable supply thresholds and guided submission of UAE VAT registration applications.'
            },
            {
                title: 'Monthly & Quarterly Return Preparation',
                desc: 'Comprehensive compilation of output VAT, recoverable input VAT, reverse charge entries, and credit notes.'
            },
            {
                title: 'Input Tax Eligibility Reviews',
                desc: 'Transaction-level checks separating recoverable business purchases from blocked or non-recoverable costs.'
            },
            {
                title: 'Tax Invoice & TRN Compliance Audits',
                desc: 'Verification that customer and supplier tax invoices contain all mandatory UAE FTA fields.'
            },
            {
                title: 'General Ledger Reconciliation',
                desc: 'Full tie-out confirming that VAT return boxes align cleanly with your accounting books and bank records.'
            },
            {
                title: 'FTA Query & Record Readiness',
                desc: 'Organized digital archiving of sales invoices, import customs declarations, and export proof for 5+ years.'
            }
        ],
        targetSegments: [
            {
                segment: 'Mainland & Free Zone UAE Businesses',
                desc: 'VAT-registered entities filing monthly or quarterly returns who want clean reconciliations every cycle.'
            },
            {
                segment: 'Businesses Approaching the Threshold',
                desc: 'Growing companies evaluating mandatory or voluntary VAT registration obligations.'
            },
            {
                segment: 'Import, Export & Trading Firms',
                desc: 'Entities handling customs VAT declarations, reverse charge mechanisms, and zero-rated export evidence.'
            },
            {
                segment: 'E-Commerce & High-Volume Sellers',
                desc: 'Retail and marketplace businesses managing high invoice volumes and credit note adjustments.'
            }
        ],
        processSteps: [
            {
                title: '01. Sales & Supply Mapping',
                desc: 'We verify standard-rated (5%), zero-rated, exempt, and out-of-scope revenue classifications.'
            },
            {
                title: '02. Purchase & Documentation Audit',
                desc: 'We inspect supplier tax invoices, TRNs, and expense categories for input VAT recovery eligibility.'
            },
            {
                title: '03. Ledger Tie-Out & Draft Summary',
                desc: 'We reconcile VAT control accounts to the trial balance and share the draft return well ahead of due date.'
            },
            {
                title: '04. Filing & Cash Planning Notice',
                desc: 'We support timely portal submission and feed exact VAT payable or refund figures into your cash forecast.'
            }
        ],
        benefits: [
            {
                title: 'Reduced Compliance Exposure',
                desc: 'Proper tax invoices and verified input classifications lower risk during Federal Tax Authority reviews.'
            },
            {
                title: 'Maximized Eligible Recovery',
                desc: 'Catch missing supplier documents early so eligible input VAT is documented and recovered properly.'
            },
            {
                title: 'Predictable Cash Flow Planning',
                desc: 'Know your VAT payable position early rather than facing unexpected tax outflows on the 28th.'
            },
            {
                title: 'Clean Audit Trail',
                desc: 'Every return links back seamlessly to supporting schedules, invoices, and reconciled financial statements.'
            }
        ],
        whyFinackle: [
            {
                title: 'VAT Accuracy Starts in Bookkeeping',
                desc: 'Because we inspect records continuously rather than once a quarter, errors are fixed before they compound.'
            },
            {
                title: 'Thorough Review Checklists',
                desc: 'Every return goes through structured review across sales completeness, credit notes, and reverse charge items.'
            },
            {
                title: 'Clear Calendar Management',
                desc: 'Proactive compliance reminders ensure registrations, filings, and payments happen ahead of schedule.'
            },
            {
                title: 'Integrated Tax Perspective',
                desc: 'VAT records align directly with your Corporate Tax records and monthly management accounts.'
            }
        ],
        faqs: [
            {
                q: 'When are UAE VAT returns due to the FTA?',
                a: 'Depending on your FTA-assigned tax period (typically quarterly or monthly), VAT returns and payments are generally due by the 28th day following the end of the tax period.'
            },
            {
                q: 'Can we recover VAT on business entertainment or employee expenses?',
                a: 'Under UAE VAT law, input VAT on certain expenses—such as entertainment provided to customers or personal use items—is generally blocked from recovery. We review expense classifications line by line.'
            },
            {
                q: 'How long do UAE businesses need to keep VAT records?',
                a: 'Businesses must maintain VAT books, tax invoices, credit notes, and import/export documents for at least 5 years (and longer for real estate or capital assets).'
            }
        ]
    },
    {
        slug: 'corporate-tax',
        title: 'Corporate Tax',
        shortDesc: 'Registration, computations and filing support shaped around your UAE structure.',
        category: 'Tax & Compliance',
        categoryGroup: 'Tax & Compliance',
        iconName: 'shield-check',
        seoTitle: 'UAE Corporate Tax Services for SMEs | Registration & Filing | Finackle',
        seoDescription: 'UAE Corporate Tax compliance, taxable income computation, deductible expense verification, Free Zone assessment, and return preparation for UAE businesses.',
        heroHeading: 'UAE Corporate Tax Compliance Grounded in Strong Accounting',
        heroSubtitle: 'Navigate 0% and 9% Corporate Tax rules with clean records, accurate computations, and full readiness.',
        heroDescription: 'UAE Corporate Tax is not just an annual filing obligation—it is a test of your ongoing financial discipline. Finackle ensures your accounting records, expense documentation, and tax computations stand up confidently to UAE requirements.',
        heroImage: '/images/hero_uae_tax_compliance_1797779866411.jpg',
        heroImageAlt: 'Executive desk with bound UAE Corporate Tax review files and digital tax calculation schedules',
        overview: {
            whatItIs: 'Our Corporate Tax service prepares your UAE entity for federal tax compliance—from registration and chart-of-accounts readiness through annual taxable income computation and filing support.',
            whyBusinessesNeedIt: 'Many tax issues happen not because rules are unclear, but because companies lack proper supporting invoices, mix personal and company spending, or fail to track disallowable expenses until after year-end.',
            howFinackleProvidesIt: 'We embed Corporate Tax discipline into your ongoing accounting, review mainland vs. free zone considerations, categorize deductible vs. restricted expenses cleanly, and prepare structured annual tax computations.',
            problemsSolved: [
                'Uncertainty around UAE mainland vs. Free Zone Corporate Tax applicability',
                'Missing supporting documentation that puts legitimate expense deductions at risk',
                'Personal or shareholder transactions mixed inside operating expense accounts',
                'Misaligned accounting profit vs. taxable income adjustments at financial year-end'
            ]
        },
        offerings: [
            {
                title: 'Corporate Tax Registration Support',
                desc: 'Ensure your mainland or Free Zone company registers within FTA timelines and avoids late penalties.'
            },
            {
                title: 'Accounting Record & Ledger Readiness',
                desc: 'Structure your chart of accounts and supporting document trails to substantiate tax positions.'
            },
            {
                title: 'Taxable Income Computation',
                desc: 'Bridge accounting net profit to taxable income, identifying non-deductible items and specific adjustments.'
            },
            {
                title: 'Deductible Expense & Separation Review',
                desc: 'Audit mixed-use costs, entertainment caps, related-party transactions, and owner drawings.'
            },
            {
                title: 'Free Zone & Exemption Evaluation',
                desc: 'Structured review of qualifying income conditions, small business relief eligibility, and substance requirements.'
            },
            {
                title: 'Annual Tax Return Preparation',
                desc: 'Complete tax return schedule compilation ready for timely FTA submission ahead of your 9-month deadline.'
            }
        ],
        targetSegments: [
            {
                segment: 'UAE Mainland Companies',
                desc: 'LLCs and civil companies subject to standard 0% (up to AED 375,000) and 9% (above AED 375,000) Corporate Tax tiers.'
            },
            {
                segment: 'UAE Free Zone Entities',
                desc: 'Free zone companies evaluating qualifying income conditions, separate accounting records, and filing obligations.'
            },
            {
                segment: 'SMEs Seeking Small Business Relief Review',
                desc: 'Eligible UAE resident businesses assessing turnover thresholds and proper documentation.'
            },
            {
                segment: 'Growing Multi-Entity Groups',
                desc: 'Founders managing related-party balances, management fees, or intercompany transactions.'
            }
        ],
        processSteps: [
            {
                title: '01. Entity & Tax Profile Assessment',
                desc: 'We review your trade license, mainland/free zone status, financial year-end, and registration status.'
            },
            {
                title: '02. Documentation & Controls Hygiene',
                desc: 'We separate personal vs. business entries and establish proper documentation for deductible expenses.'
            },
            {
                title: '03. Tax Computation & Adjustment Review',
                desc: 'At year-end close, we calculate taxable income, review entertainment/interest rules, and check applicable reliefs.'
            },
            {
                title: '04. Filing Package & Future Planning',
                desc: 'We prepare the return schedules for submission and factor tax obligations into next year’s cash plan.'
            }
        ],
        benefits: [
            {
                title: 'Accurate Tax Calculation',
                desc: 'Avoid overpaying tax due to missing expense records—or under-reporting due to misunderstood adjustments.'
            },
            {
                title: 'Clear Separation of Owner & Business',
                desc: 'Clean owner current accounts and documented remuneration policies protect compliance integrity.'
            },
            {
                title: 'Audit-Ready Financial Statements',
                desc: 'Organized ledgers and supporting schedules allow confident responses to any FTA review.'
            },
            {
                title: 'Integrated Monthly Discipline',
                desc: 'Tax readiness runs smoothly all year alongside your monthly management accounts rather than in a panic.'
            }
        ],
        whyFinackle: [
            {
                title: 'Beyond Tick-Box Filing',
                desc: 'We connect tax compliance directly to clean bookkeeping, reliable management accounts, and cash planning.'
            },
            {
                title: 'Practical UAE SME Guidance',
                desc: 'Clear explanations of how rules affect your specific structure without unnecessary complexity.'
            },
            {
                title: 'Consistent Documentation Standards',
                desc: 'Every deductible expense and adjustment is supported by organized digital records.'
            },
            {
                title: 'Proactive Calendar Oversight',
                desc: 'Track registration, accounting year-end, and return deadlines cleanly ahead of schedule.'
            }
        ],
        faqs: [
            {
                q: 'What are the standard UAE Corporate Tax rates?',
                a: 'Under UAE federal Corporate Tax law, the standard rate is 0% on taxable income up to AED 375,000, and 9% on taxable income exceeding AED 375,000.'
            },
            {
                q: 'Do UAE Free Zone companies still need to register and file Corporate Tax returns?',
                a: 'Yes. Even if a Free Zone company qualifies for a 0% rate on Qualifying Income, it is generally still required to register for Corporate Tax, maintain compliant financial records, and file an annual Corporate Tax return.'
            },
            {
                q: 'Why do regular monthly accounts matter for an annual Corporate Tax return?',
                a: 'Taxable income starts from accounting profit. Waiting until year-end often means lost supplier invoices, uncategorized expenses, and forgotten transactions—creating avoidable tax friction.'
            }
        ]
    },
    {
        slug: 'payroll-wps',
        title: 'Payroll & WPS',
        shortDesc: 'Payroll processing, payslips, WPS support and end-of-service calculations.',
        category: 'Core Operations',
        categoryGroup: 'Core Finance & Operations',
        iconName: 'credit-card',
        seoTitle: 'UAE Payroll Processing & WPS Compliance Services | Finackle',
        seoDescription: 'Accurate monthly payroll processing, Wage Protection System (WPS) SIF file preparation, employee payslips, and UAE end-of-service gratuity calculations.',
        heroHeading: 'Accurate UAE Payroll & WPS Compliance Every Single Month',
        heroSubtitle: 'Timely salary calculations, compliant WPS files, clean payslips, and gratuity tracking.',
        heroDescription: 'Payroll errors hurt team trust and create regulatory exposure under UAE Ministry of Human Resources and Emiratisation (MOHRE) rules. Finackle handles monthly salary calculations, allowances, deductions, WPS file preparation, and end-of-service provisions.',
        heroImage: '/images/hero_service_payroll_wps_1797785425214.jpg',
        heroImageAlt: 'Finance operations specialist processing monthly employee payroll schedules and UAE WPS compliance files',
        overview: {
            whatItIs: 'Our Payroll & WPS service manages the complete monthly payroll cycle for UAE companies—from verifying attendance, commissions, and leave balances to generating compliant WPS transfer files and employee payslips.',
            whyBusinessesNeedIt: 'Manual payroll spreadsheets frequently introduce errors in overtime, unpaid leave, expense reimbursements, or end-of-service gratuity calculations—risking MOHRE WPS blocks or disgruntled employees.',
            howFinackleProvidesIt: 'We establish a standardized monthly payroll calendar, verify inputs with management, generate clear salary sheets and WPS (SIF) files, issue structured payslips, and record clean payroll journals into your accounting software.',
            problemsSolved: [
                'Manual spreadsheet calculation errors in allowances, overtime, and leave deductions',
                'WPS (SIF) file formatting rejections or missed salary transfer windows',
                'Unrecorded end-of-service gratuity liabilities distorting the company balance sheet',
                'Confidential salary details mishandled in informal email threads'
            ]
        },
        offerings: [
            {
                title: 'Monthly Salary Sheet Preparation',
                desc: 'Accurate calculation of basic salary, housing/transport allowances, commissions, overtime, and deductions.'
            },
            {
                title: 'UAE WPS (SIF) File Creation',
                desc: 'Formatting and validation of Wage Protection System transfer files ready for bank or exchange upload.'
            },
            {
                title: 'Professional Employee Payslips',
                desc: 'Clear, itemized monthly payslips breaking down earnings, allowances, and net salary transfers.'
            },
            {
                title: 'Leave & Gratuity Liability Tracking',
                desc: 'Ongoing calculation of accrued annual leave and UAE Labor Law end-of-service gratuity benefits.'
            },
            {
                title: 'Final Settlement Calculations',
                desc: 'Structured offboarding computations covering notice, unused leave encashment, and statutory gratuity.'
            },
            {
                title: 'Clean Accounting Journal Posting',
                desc: 'Payroll costs, allowances, and provisions mapped accurately into your monthly P&L and balance sheet.'
            }
        ],
        targetSegments: [
            {
                segment: 'MOHRE-Registered Mainland Employers',
                desc: 'Companies subject to mandatory monthly UAE Wage Protection System (WPS) salary compliance.'
            },
            {
                segment: 'Free Zone Companies With Growing Teams',
                desc: 'Employers wanting consistent payslips, leave accruals, and clean final settlements.'
            },
            {
                segment: 'Hospitality, Retail & Service Businesses',
                desc: 'Teams managing shift allowances, tips/commissions, overtime adjustments, and regular onboarding.'
            },
            {
                segment: 'Founders Seeking Confidentiality',
                desc: 'Owners who want executive and staff payroll handled discreetly outside internal junior staff.'
            }
        ],
        processSteps: [
            {
                title: '01. Employee Master Setup',
                desc: 'We verify employment contracts, MOHRE/labor card IDs, salary splits, bank IBANs, and join dates.'
            },
            {
                title: '02. Monthly Cutoff & Input Review',
                desc: 'We collect monthly changes—new hires, commissions, overtime, or unpaid leave—ahead of cutoff.'
            },
            {
                title: '03. Draft Payroll & Owner Sign-Off',
                desc: 'You receive a clean salary register summarizing totals and changes for quick approval.'
            },
            {
                title: '04. WPS File, Payslips & Journals',
                desc: 'We deliver the WPS SIF file for payment execution, distribute payslips, and post payroll journals.'
            }
        ],
        benefits: [
            {
                title: 'Consistent On-Time Salaries',
                desc: 'Structured cutoff dates prevent last-minute delays and keep your team paid accurately every month.'
            },
            {
                title: 'Smooth MOHRE & WPS Standing',
                desc: 'Proper SIF files and compliant salary ratios reduce the risk of administrative blocks.'
            },
            {
                title: 'True Visibility on People Costs',
                desc: 'Monthly accruals for leave and gratuity ensure your financial statements reflect real employment liabilities.'
            },
            {
                title: 'Protected Confidentiality',
                desc: 'Sensitive compensation records stay restricted to your leadership and assigned Finackle specialists.'
            }
        ],
        whyFinackle: [
            {
                title: 'Connected Directly to Your Accounts',
                desc: 'Payroll does not sit in an isolated silo—every journal, accrual, and cash requirement flows into your books.'
            },
            {
                title: 'UAE Labor Law Familiarity',
                desc: 'Calculations align cleanly with current UAE employment standards for gratuity and leave.'
            },
            {
                title: 'Strict Approval Workflow',
                desc: 'Every payroll run requires clear management sign-off before files are finalized.'
            },
            {
                title: 'Reliable Monthly Rhythm',
                desc: 'Dedicated team coverage ensures payroll never stalls due to staff holidays or turnover.'
            }
        ],
        faqs: [
            {
                q: 'Is WPS mandatory for all companies in the UAE?',
                a: 'WPS is mandatory for companies registered with MOHRE on the UAE mainland and in certain free zones such as JAFZA and DMCC. Even where not mandatory, structured payroll schedules and payslips are essential HR and accounting best practices.'
            },
            {
                q: 'How is UAE end-of-service gratuity calculated?',
                a: 'End-of-service gratuity is calculated based on the employee’s last basic salary and years of continuous service under UAE Labor Law rules (21 days basic salary per year for the first 5 years, and 30 days per year thereafter, subject to statutory caps).'
            },
            {
                q: 'Do you make the bank transfers directly?',
                a: 'You retain 100% control over bank funds. We prepare the validated WPS SIF file and salary schedule, and your authorized signatory approves and releases the payment inside your bank portal.'
            }
        ]
    },
    {
        slug: 'cash-flow-budgeting',
        title: 'Cash Flow & Budgeting',
        shortDesc: 'Rolling 13-week cash flow forecasts and annual budgets that show liquidity ahead of time.',
        category: 'Reporting & Insights',
        categoryGroup: 'Reporting & Strategic Advisory',
        iconName: 'trending-up',
        seoTitle: '13-Week Cash Flow Forecasting & Budgeting UAE | Finackle',
        seoDescription: 'Stay in control of business liquidity with rolling 13-week cash flow forecasts, working capital management, and practical budgeting for UAE SMEs.',
        heroHeading: '13-Week Cash Flow Forecasting & Working Capital Control',
        heroSubtitle: 'Profit measures performance. Cash flow visibility secures survival and confident growth.',
        heroDescription: 'Profitable UAE businesses can still experience painful cash crunches when customer collections lag behind supplier bills, inventory purchases, payroll, and VAT payments. Finackle builds rolling 13-week cash flow forecasts so you spot cash pressure weeks before it arrives.',
        heroImage: '/images/hero_service_cash_flow_1797785425259.jpg',
        heroImageAlt: 'Financial advisor and business founder reviewing a 13-week cash flow forecast and liquidity chart',
        overview: {
            whatItIs: 'Our Cash Flow & Budgeting service pairs short-term weekly cash forecasting (13-week rolling window) with annual operating budgets to align your sales, collections, inventory, and spending.',
            whyBusinessesNeedIt: 'Checking today’s bank balance only shows what already happened. Expanding businesses need to know whether cash will cover next month’s payroll, rent checks, VAT payable, and stock replenishment.',
            howFinackleProvidesIt: 'We reconcile your starting cash position, map customer collection timing based on actual payment behavior, schedule every fixed and variable outflow, and update your rolling 13-week forecast regularly.',
            problemsSolved: [
                'Surprise liquidity gaps despite showing strong monthly revenue or net profit',
                'Over-investing cash into slow-moving inventory without working capital planning',
                'Long customer receivable collection delays starving day-to-day operations',
                'Making hiring or expansion decisions based purely on today’s bank balance'
            ]
        },
        offerings: [
            {
                title: '13-Week Rolling Cash Flow Forecast',
                desc: 'Weekly projection of opening cash, expected customer receipts, scheduled outflows, and closing bank runway.'
            },
            {
                title: 'Receivables & Collections Monitoring',
                desc: 'Detailed aging analysis tracking customer payment behavior and tightening collection follow-ups.'
            },
            {
                title: 'Payables & Commitment Scheduling',
                desc: 'Clear timing map for payroll, rent cheques, supplier invoices, loan repayments, VAT, and Corporate Tax.'
            },
            {
                title: 'Inventory & Working Capital Analysis',
                desc: 'Measure how quickly stock converts into cash and establish healthy purchasing limits.'
            },
            {
                title: 'Annual Operating Budget Build',
                desc: 'Department-level revenue and expense plan built around realistic commercial capacity.'
            },
            {
                title: 'Cash Buffer & Runway Targets',
                desc: 'Define minimum cash floor thresholds and early warning triggers for financing needs.'
            }
        ],
        targetSegments: [
            {
                segment: 'Rapidly Growing SMEs',
                desc: 'Companies where expansion requires upfront inventory, staff, and marketing ahead of customer collections.'
            },
            {
                segment: 'B2B Services & Trading Firms',
                desc: 'Businesses extending 30- to 90-day credit terms while paying staff and suppliers sooner.'
            },
            {
                segment: 'E-Commerce & Retail Businesses',
                desc: 'Brands balancing upfront supplier deposits, seasonal peaks, ad spend, and marketplace settlement delays.'
            },
            {
                segment: 'Restaurants & Multi-Site Groups',
                desc: 'Operators coordinating daily cash receipts alongside weekly supplier cycles, rent cheques, and payroll.'
            }
        ],
        processSteps: [
            {
                title: '01. Actual Cash Baseline',
                desc: 'We verify live bank balances, restricted funds, undeposited cheques, and immediate commitments.'
            },
            {
                title: '02. Inflow & Outflow Mapping',
                desc: 'We analyze historical customer payment timing alongside fixed and variable cost schedules.'
            },
            {
                title: '03. 13-Week Forecast Launch',
                desc: 'We deliver a practical weekly forecast highlighting cash dips, surplus weeks, and runway metrics.'
            },
            {
                title: '04. Weekly Update & Variance Check',
                desc: 'Forecasts are updated against actual bank movements so accuracy sharpens continuously over time.'
            }
        ],
        benefits: [
            {
                title: 'Prevent Cash Surprises',
                desc: 'See potential cash tightness 6 to 12 weeks ahead while there is still time to adjust timing or collections.'
            },
            {
                title: 'Smarter Growth Timing',
                desc: 'Time new hires, equipment purchases, or stock orders around actual cash availability rather than guesswork.'
            },
            {
                title: 'Shorter Cash Conversion Cycle',
                desc: 'Spot slow-paying clients and excessive inventory tie-up early to unlock trapped working capital.'
            },
            {
                title: 'Peace of Mind for Founders',
                desc: 'Stop checking the bank balance anxiously every morning and manage from a forward-looking plan.'
            }
        ],
        whyFinackle: [
            {
                title: 'Built From Live Ledger Data',
                desc: 'Unlike static once-a-year spreadsheets, our forecasts connect directly to actual receivables, payables, and bank records.'
            },
            {
                title: 'Practical UAE Timing Awareness',
                desc: 'Accounts for regional realities including post-dated cheques, VAT quarterly dates, and WPS payroll cycles.'
            },
            {
                title: 'Actionable Recommendations',
                desc: 'Every forecast highlights specific levers—collections to chase, payments to stage, or buffers to build.'
            },
            {
                title: 'Integrated With CFO Advisory',
                desc: 'Pairs naturally with annual budgeting and long-term strategic decision modeling.'
            }
        ],
        faqs: [
            {
                q: 'Why does a 13-week forecast work better than just having an annual budget?',
                a: 'An annual budget focuses on planned monthly income and expenses across the year. A 13-week forecast tracks the exact weekly timing of actual cash entering and leaving your bank accounts—close enough to be highly accurate yet far enough ahead to prevent crises.'
            },
            {
                q: 'How often should a cash flow forecast be updated?',
                a: 'For growing UAE SMEs, we recommend updating the 13-week cash forecast weekly so customer collection delays or urgent supplier bills are reflected immediately.'
            },
            {
                q: 'Can we start even if our business currently tracks cash in Excel?',
                a: 'Yes. Many businesses begin in Excel, and we help structure the model cleanly while integrating it with your cloud accounting platform for reliable actuals.'
            }
        ]
    },
    {
        slug: 'finance-systems-controls',
        title: 'Finance Systems & Controls',
        shortDesc: 'Cloud accounting setup, automation, approval workflows and a documented close.',
        category: 'Core Operations',
        categoryGroup: 'Core Finance & Operations',
        iconName: 'layers',
        seoTitle: 'Cloud Accounting Systems, Automation & Financial Controls UAE | Finackle',
        seoDescription: 'Implement cloud accounting software (Xero, Zoho Books, Odoo, Wafeq), approval workflows, internal cash controls, and e-invoicing readiness in the UAE.',
        heroHeading: 'Modern Cloud Finance Systems, Workflows & Internal Controls',
        heroSubtitle: 'Eliminate manual data entry, strengthen approval controls, and prepare for UAE e-invoicing.',
        heroDescription: 'Informal spreadsheet workflows break down quickly as headcount and transaction volume grow. Finackle designs and implements clean cloud accounting stacks, automated bank and receipt feeds, invoice approval matrices, and structured financial controls.',
        heroImage: '/images/hero_finance_systems_einvoicing_1797779868752.jpg',
        heroImageAlt: 'Integrated digital finance workstation showing cloud accounting software and automated electronic invoicing workflows',
        overview: {
            whatItIs: 'Our Finance Systems & Controls service modernizes your finance technology stack, standardizes invoice and payment approvals, and prepares your master data and workflows for UAE digital transformation and e-invoicing.',
            whyBusinessesNeedIt: 'Relying on manual Excel invoices, duplicate entry between POS/e-commerce and accounting, or unapproved company spending exposes growing businesses to errors, fraud risk, and delayed reporting.',
            howFinackleProvidesIt: 'We audit your current tools and bottlenecks, configure clean integrations across cloud accounting platforms, establish clear user permissions and approval thresholds, and document repeatable month-end SOPs.',
            problemsSolved: [
                'Duplicate manual data entry between invoicing, inventory, POS, and accounting software',
                'Duplicate supplier invoices, missing invoice numbers, or unapproved expenditures',
                'Disconnected spreadsheets creating version conflicts across staff members',
                'Accounting systems unprepared for structured UAE e-invoicing requirements'
            ]
        },
        offerings: [
            {
                title: 'Cloud Accounting Setup & Migration',
                desc: 'Selection, clean data migration, and configuration of Xero, Zoho Books, Wafeq, or Odoo.'
            },
            {
                title: 'E-Commerce, POS & Gateway Integrations',
                desc: 'Automated synchronization connecting Shopify, Stripe, Amazon, and hospitality POS systems cleanly.'
            },
            {
                title: 'Approval Matrices & Segregation of Duties',
                desc: 'Clear rules defining who creates invoices, who approves supplier bills, and who authorizes payments.'
            },
            {
                title: 'Digital Receipt & Expense Capture',
                desc: 'Streamlined tools for staff expense submissions, tax invoice capture, and automated OCR archiving.'
            },
            {
                title: 'Master Data Hygiene & E-Invoicing Readiness',
                desc: 'Clean customer and supplier records (TRNs, addresses, payment terms) aligned for structured e-invoicing.'
            },
            {
                title: 'Documented Month-End Close SOPs',
                desc: 'Written finance procedures and close checklists so accuracy never depends on a single individual.'
            }
        ],
        targetSegments: [
            {
                segment: 'Companies Migrating Off Excel or Legacy Tools',
                desc: 'Businesses ready to move from manual spreadsheets or outdated desktop software to cloud systems.'
            },
            {
                segment: 'Multi-Person Teams Needing Stronger Controls',
                desc: 'Growing companies where founders can no longer personally review every bill and need structured approvals.'
            },
            {
                segment: 'Omnichannel Retail & E-Commerce Operators',
                desc: 'Brands connecting multiple storefronts, payment gateways, and inventory feeds into one ledger.'
            },
            {
                segment: 'Businesses Preparing for UAE E-Invoicing',
                desc: 'Forward-looking SMEs cleaning customer/supplier master data and automating billing pipelines early.'
            }
        ],
        processSteps: [
            {
                title: '01. Tech Stack & Workflow Audit',
                desc: 'We map how sales, purchases, expenses, and approvals currently move through your business.'
            },
            {
                title: '02. Architecture & Controls Design',
                desc: 'We design a streamlined system layout with role-based permissions and clean integration rules.'
            },
            {
                title: '03. Build, Migration & Master Data Clean-Up',
                desc: 'We configure software, migrate clean opening balances, and verify customer/supplier tax records.'
            },
            {
                title: '04. SOP Documentation & Team Training',
                desc: 'We document workflows and train your finance and operational staff on consistent daily habits.'
            }
        ],
        benefits: [
            {
                title: 'Hours Saved Every Week',
                desc: 'Automated bank feeds, invoice matching, and receipt capture cut repetitive manual typing dramatically.'
            },
            {
                title: 'Stronger Financial Governance',
                desc: 'Prevent unauthorized spend, duplicate payments, and missing tax invoices before money leaves the bank.'
            },
            {
                title: 'Future-Ready Digital Infrastructure',
                desc: 'Structured systems and clean master data ensure a smooth transition as UAE e-invoicing phases roll out.'
            },
            {
                title: 'Consistent Reporting Accuracy',
                desc: 'Clean upstream data flows effortlessly into monthly management reporting and tax filings.'
            }
        ],
        whyFinackle: [
            {
                title: 'Finance-First Systems Thinking',
                desc: 'Software is only as strong as the accounting controls behind it—we design both together.'
            },
            {
                title: 'Platform-Agnostic Advice',
                desc: 'We recommend tools like Xero, Zoho Books, Wafeq, or Odoo based purely on what fits your operations best.'
            },
            {
                title: 'Pragmatic Implementation',
                desc: 'Focused on practical workflows your team will actually follow every day, not bloated enterprise complexity.'
            },
            {
                title: 'Long-Term Operational Support',
                desc: 'We stay alongside you post-implementation to run monthly closes, reporting, and ongoing compliance.'
            }
        ],
        faqs: [
            {
                q: 'How long does a cloud accounting implementation or migration typically take?',
                a: 'Most clean setups and migrations take between 2 to 4 weeks depending on the number of bank accounts, integrations, and volume of historical records.'
            },
            {
                q: 'Will Excel invoices still be enough when UAE e-invoicing rolls out?',
                a: 'No. Businesses with annual revenue of AED 50 million or more had to appoint an Accredited Service Provider by 30 October 2026 and must implement by 1 January 2027. Those below AED 50 million must appoint one by 31 March 2027 and implement by 1 July 2027. Official guidance: https://mof.gov.ae/einvoicing'
            },
            {
                q: 'Can you integrate our e-commerce store or restaurant POS directly into accounting?',
                a: 'Yes. We configure clean settlement and summary integrations for major e-commerce platforms, payment gateways, and hospitality POS systems so revenue, fees, and VAT reconcile accurately.'
            }
        ]
    }
];
})]})(),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0gpkn9d3o_d3x._.js.map