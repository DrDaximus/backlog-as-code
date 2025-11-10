module.exports = [
"[project]/app/layout.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.metadata = void 0;
exports.default = RootLayout;
const jsx_runtime_1 = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-runtime.js [app-rsc] (ecmascript)");
(()=>{
    throw new Error('could not resolve "' + "./globals.css" + '" into a module');
})();
exports.metadata = {
    title: 'Backlog as Code',
    description: 'Visual interface for your backlog'
};
function RootLayout({ children }) {
    return (0, jsx_runtime_1.jsx)("html", {
        lang: "en",
        children: (0, jsx_runtime_1.jsx)("body", {
            children: children
        })
    });
}
}),
];

//# sourceMappingURL=app_layout_5a7e0b9f.js.map