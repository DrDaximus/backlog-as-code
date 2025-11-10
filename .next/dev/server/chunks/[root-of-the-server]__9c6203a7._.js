module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/process [external] (process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[project]/src/schema.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BacklogSchema",
    ()=>BacklogSchema,
    "EpicSchema",
    ()=>EpicSchema,
    "EpicStatusSchema",
    ()=>EpicStatusSchema,
    "TicketSchema",
    ()=>TicketSchema,
    "TicketStatusSchema",
    ()=>TicketStatusSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-route] (ecmascript) <export * as z>");
;
const TicketStatusSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
    'todo',
    'in-progress',
    'done',
    'blocked'
]);
const EpicStatusSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
    'planned',
    'active',
    'completed',
    'archived'
]);
const TicketSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Ticket ID is required'),
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Ticket title is required'),
    status: TicketStatusSchema,
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    assignee: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    priority: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'low',
        'medium',
        'high',
        'critical'
    ]).optional(),
    points: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    branch: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    branchStatus: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'active',
        'synced',
        'merged'
    ]).optional(),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    approvedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
const EpicSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Epic ID is required'),
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Epic title is required'),
    status: EpicStatusSchema,
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    owner: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    tickets: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(TicketSchema).default([]),
    branch: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    branchStatus: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'active',
        'synced',
        'merged'
    ]).optional(),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    approvedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
const BacklogSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Backlog name is required'),
    version: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().default('1.0'),
    epics: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(EpicSchema),
    unassignedTickets: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(TicketSchema).optional().default([])
});
}),
"[project]/src/proposal-schema.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProposalsSchema",
    ()=>ProposalsSchema,
    "ProvenanceSchema",
    ()=>ProvenanceSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-route] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/schema.ts [app-route] (ecmascript)");
;
;
/**
 * Metadata about who/what created a proposal and when
 */ const ProvenanceSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    createdBy: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'ai',
        'human'
    ]),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    source: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    branch: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    validationStatus: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'valid',
        'invalid',
        'pending'
    ]),
    validationErrors: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).optional(),
    lastModifiedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    lastModifiedBy: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'ai',
        'human'
    ]).optional(),
    modificationReason: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
/**
 * A proposed ticket that hasn't been approved yet
 */ const ProposedTicketSchema = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TicketSchema"].extend({
    provenance: ProvenanceSchema,
    targetEpicId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
/**
 * A proposed epic that hasn't been approved yet
 */ const ProposedEpicSchema = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EpicSchema"].extend({
    provenance: ProvenanceSchema
});
const ProposalsSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    version: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    lastUpdated: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    proposedEpics: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(ProposedEpicSchema).default([]),
    proposedTickets: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(ProposedTicketSchema).default([])
});
;
}),
"[project]/src/rejection-schema.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RejectedEpicSchema",
    ()=>RejectedEpicSchema,
    "RejectedProposalsSchema",
    ()=>RejectedProposalsSchema,
    "RejectedTicketSchema",
    ()=>RejectedTicketSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-route] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$proposal$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/proposal-schema.ts [app-route] (ecmascript)");
;
;
const RejectedEpicSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'planned',
        'active',
        'completed',
        'archived'
    ]),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    owner: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    branch: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    rejectedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    rejectedBy: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'ai',
        'human'
    ]),
    rejectionReason: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    provenance: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$proposal$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProvenanceSchema"]
});
const RejectedTicketSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'todo',
        'in-progress',
        'done',
        'blocked'
    ]),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    assignee: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    priority: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'low',
        'medium',
        'high',
        'critical'
    ]).optional(),
    points: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    targetEpicId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    branch: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    rejectedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    rejectedBy: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'ai',
        'human'
    ]),
    rejectionReason: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    provenance: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$proposal$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProvenanceSchema"]
});
const RejectedProposalsSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    version: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    lastUpdated: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    rejectedEpics: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(RejectedEpicSchema),
    rejectedTickets: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(RejectedTicketSchema)
});
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/parser.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BacklogParser",
    ()=>BacklogParser
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/yaml/dist/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$ZodError$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/ZodError.js [app-route] (ecmascript)");
;
;
;
;
;
class BacklogParser {
    static async loadBacklog(filePath) {
        try {
            const absolutePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(filePath);
            if (!__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(absolutePath)) {
                throw new Error(`Backlog file not found: ${filePath}`);
            }
            const fileContent = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(absolutePath, 'utf-8');
            let parsedYaml;
            try {
                parsedYaml = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].parse(fileContent);
            } catch (error) {
                throw new Error(`Invalid YAML syntax: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
            try {
                const backlog = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BacklogSchema"].parse(parsedYaml);
                return backlog;
            } catch (error) {
                if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$ZodError$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ZodError"]) {
                    const formattedErrors = error.errors.map((err)=>`  - ${err.path.join('.')}: ${err.message}`).join('\n');
                    throw new Error(`Validation failed:\n${formattedErrors}`);
                }
                throw error;
            }
        } catch (error) {
            throw error;
        }
    }
}
}),
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[project]/src/provenance-validator.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProvenanceValidator",
    ()=>ProvenanceValidator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$ZodError$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/ZodError.js [app-route] (ecmascript)");
;
;
class ProvenanceValidator {
    /**
   * Validate a proposed ticket against the ticket schema
   */ static validateProposedTicket(ticket) {
        try {
            // Extract the ticket without provenance for schema validation
            const { provenance, targetEpicId, ...ticketData } = ticket;
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TicketSchema"].parse(ticketData);
            return {
                isValid: true,
                errors: []
            };
        } catch (error) {
            if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$ZodError$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ZodError"]) {
                const errors = error.errors.map((err)=>`${err.path.join('.')}: ${err.message}`);
                return {
                    isValid: false,
                    errors
                };
            }
            return {
                isValid: false,
                errors: [
                    'Unknown validation error'
                ]
            };
        }
    }
    /**
   * Validate a proposed epic against the epic schema
   */ static validateProposedEpic(epic) {
        try {
            // Extract the epic without provenance for schema validation
            const { provenance, ...epicData } = epic;
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EpicSchema"].parse(epicData);
            return {
                isValid: true,
                errors: []
            };
        } catch (error) {
            if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$ZodError$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ZodError"]) {
                const errors = error.errors.map((err)=>`${err.path.join('.')}: ${err.message}`);
                return {
                    isValid: false,
                    errors
                };
            }
            return {
                isValid: false,
                errors: [
                    'Unknown validation error'
                ]
            };
        }
    }
    /**
   * Create provenance metadata for a new item
   */ static createProvenance(createdBy, source, validationStatus = 'pending', validationErrors, providedBranch) {
        // Use provided branch or auto-detect current branch
        let branch;
        if (providedBranch) {
            branch = providedBranch;
        } else {
            const { execSync } = __turbopack_context__.r("[externals]/child_process [external] (child_process, cjs)");
            try {
                branch = execSync('git rev-parse --abbrev-ref HEAD', {
                    encoding: 'utf-8'
                }).trim();
            } catch  {
                // Fallback to main if not in git repo
                branch = 'main';
            }
        }
        return {
            createdBy,
            createdAt: new Date().toISOString(),
            source,
            branch,
            validationStatus,
            validationErrors
        };
    }
    /**
   * Generate merge metadata for approved proposals
   */ static generateMergeMetadata(provenance) {
        return {
            createdBy: provenance.createdBy,
            createdAt: provenance.createdAt,
            mergedAt: new Date().toISOString(),
            source: provenance.source
        };
    }
    /**
   * Update provenance validation status based on validation results
   */ static updateValidationStatus(provenance, validationResult) {
        return {
            ...provenance,
            validationStatus: validationResult.isValid ? 'valid' : 'invalid',
            validationErrors: validationResult.errors.length > 0 ? validationResult.errors : undefined
        };
    }
    /**
   * Track modification to a proposal
   */ static trackModification(provenance, modifiedBy, reason) {
        return {
            ...provenance,
            lastModifiedAt: new Date().toISOString(),
            lastModifiedBy: modifiedBy,
            modificationReason: reason
        };
    }
    /**
   * Audit trail formatter for logging
   */ static formatAuditTrail(provenance, itemId, itemType) {
        const lines = [
            `=== Audit Trail for ${itemType.toUpperCase()} ${itemId} ===`,
            `Created by: ${provenance.createdBy}`,
            `Created at: ${provenance.createdAt}`,
            `Validation: ${provenance.validationStatus}`
        ];
        if (provenance.source) {
            lines.push(`Source: ${provenance.source}`);
        }
        if (provenance.lastModifiedAt) {
            lines.push(`Last modified: ${provenance.lastModifiedAt}`);
            if (provenance.lastModifiedBy) {
                lines.push(`Modified by: ${provenance.lastModifiedBy}`);
            }
            if (provenance.modificationReason) {
                lines.push(`Reason: ${provenance.modificationReason}`);
            }
        }
        if (provenance.validationErrors && provenance.validationErrors.length > 0) {
            lines.push('Validation Errors:');
            provenance.validationErrors.forEach((err)=>lines.push(`  - ${err}`));
        }
        return lines.join('\n');
    }
}
}),
"[project]/src/proposal-generator.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProposalGenerator",
    ()=>ProposalGenerator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$proposal$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/proposal-schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$rejection$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/rejection-schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/parser.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/yaml/dist/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$provenance$2d$validator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/provenance-validator.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
class ProposalGenerator {
    /**
   * Load existing proposals from proposals.yaml
   */ static async loadProposals(filePath = 'proposals.yaml') {
        try {
            const absolutePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(filePath);
            if (!__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(absolutePath)) {
                // Create file with warning header if it doesn't exist
                const emptyProposals = {
                    version: '0.1',
                    lastUpdated: new Date().toISOString(),
                    proposedEpics: [],
                    proposedTickets: []
                };
                const header = `# ⚠️  WARNING: This file is managed by the BAC CLI tool
# Do not edit this file manually - use CLI commands instead:
#   - npx bac propose-epic
#   - npx bac propose-ticket
#   - npx bac approve-epic
#   - npx bac approve-ticket
#   - npx bac reject
# Manual edits may cause validation errors or data loss.
# See docs/USER_GUIDE.md for usage instructions.

`;
                const yamlContent = header + __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].stringify(emptyProposals);
                __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync(absolutePath, yamlContent, 'utf-8');
                return emptyProposals;
            }
            const fileContent = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(absolutePath, 'utf-8');
            const parsedYaml = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].parse(fileContent);
            // Validate against schema
            const proposals = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$proposal$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProposalsSchema"].parse(parsedYaml);
            return proposals;
        } catch (error) {
            throw new Error(`Error loading proposals: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
   * Save proposals to proposals.yaml
   */ static async saveProposals(proposals, filePath = 'proposals.yaml') {
        try {
            const absolutePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(filePath);
            proposals.lastUpdated = new Date().toISOString();
            const header = `# ⚠️  WARNING: This file is managed by the BAC CLI tool
# Do not edit this file manually - use CLI commands instead:
#   - npx bac propose-epic
#   - npx bac propose-ticket
#   - npx bac approve-epic
#   - npx bac approve-ticket
#   - npx bac reject
# Manual edits may cause validation errors or data loss.
# See docs/USER_GUIDE.md for usage instructions.

`;
            const yamlContent = header + __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].stringify(proposals);
            __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync(absolutePath, yamlContent, 'utf-8');
        } catch (error) {
            throw new Error(`Error saving proposals: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
   * Load rejected proposals from rejected.yaml
   */ static async loadRejected(filePath = 'rejected.yaml') {
        try {
            const absolutePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(filePath);
            if (!__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(absolutePath)) {
                const emptyRejected = {
                    version: '0.1',
                    lastUpdated: new Date().toISOString(),
                    rejectedEpics: [],
                    rejectedTickets: []
                };
                const header = `# ⚠️  WARNING: This file is managed by the BAC CLI tool
# Do not edit this file manually - use CLI commands instead:
#   - npx bac reject
#   - npx bac list-rejected
# Manual edits may cause validation errors or data loss.
# See docs/USER_GUIDE.md for usage instructions.

`;
                const yamlContent = header + __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].stringify(emptyRejected);
                __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync(absolutePath, yamlContent, 'utf-8');
                return emptyRejected;
            }
            const fileContent = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(absolutePath, 'utf-8');
            const parsedYaml = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].parse(fileContent);
            const rejected = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$rejection$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["RejectedProposalsSchema"].parse(parsedYaml);
            return rejected;
        } catch (error) {
            throw new Error(`Error loading rejected proposals: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
   * Save rejected proposals to rejected.yaml
   */ static async saveRejected(rejected, filePath = 'rejected.yaml') {
        try {
            const absolutePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(filePath);
            rejected.lastUpdated = new Date().toISOString();
            const header = `# ⚠️  WARNING: This file is managed by the BAC CLI tool
# Do not edit this file manually - use CLI commands instead:
#   - npx bac reject
#   - npx bac list-rejected
# Manual edits may cause validation errors or data loss.
# See docs/USER_GUIDE.md for usage instructions.

`;
            const yamlContent = header + __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].stringify(rejected);
            __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync(absolutePath, yamlContent, 'utf-8');
        } catch (error) {
            throw new Error(`Error saving rejected proposals: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
   * Reject a proposed ticket and move it to rejected.yaml
   */ static async rejectTicket(ticketId, rejectedBy = 'human', rejectionReason) {
        const proposals = await ProposalGenerator.loadProposals();
        const rejected = await ProposalGenerator.loadRejected();
        const ticketIndex = proposals.proposedTickets.findIndex((t)=>t.id === ticketId);
        if (ticketIndex === -1) {
            throw new Error(`Proposed ticket not found: ${ticketId}`);
        }
        const proposedTicket = proposals.proposedTickets[ticketIndex];
        const rejectedTicket = {
            ...proposedTicket,
            rejectedAt: new Date().toISOString(),
            rejectedBy,
            rejectionReason
        };
        rejected.rejectedTickets.push(rejectedTicket);
        proposals.proposedTickets.splice(ticketIndex, 1);
        await ProposalGenerator.saveRejected(rejected);
        await ProposalGenerator.saveProposals(proposals);
    }
    /**
   * Reject a proposed epic and move it to rejected.yaml
   */ static async rejectEpic(epicId, rejectedBy = 'human', rejectionReason) {
        const proposals = await ProposalGenerator.loadProposals();
        const rejected = await ProposalGenerator.loadRejected();
        const epicIndex = proposals.proposedEpics.findIndex((e)=>e.id === epicId);
        if (epicIndex === -1) {
            throw new Error(`Proposed epic not found: ${epicId}`);
        }
        const proposedEpic = proposals.proposedEpics[epicIndex];
        const rejectedEpic = {
            ...proposedEpic,
            rejectedAt: new Date().toISOString(),
            rejectedBy,
            rejectionReason
        };
        rejected.rejectedEpics.push(rejectedEpic);
        proposals.proposedEpics.splice(epicIndex, 1);
        await ProposalGenerator.saveRejected(rejected);
        await ProposalGenerator.saveProposals(proposals);
    }
    /**
   * Generate next available ticket ID
   */ static async getNextTicketId(backlogPath = 'backlog.yaml', proposalsPath = 'proposals.yaml') {
        const backlog = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BacklogParser"].loadBacklog(backlogPath);
        const proposals = await ProposalGenerator.loadProposals(proposalsPath);
        // Find all existing ticket IDs
        const existingIds = [];
        // From backlog
        backlog.epics.forEach((epic)=>{
            epic.tickets?.forEach((ticket)=>{
                const match = ticket.id.match(/TICKET-(\d+)/);
                if (match) existingIds.push(parseInt(match[1]));
            });
        });
        // From proposals
        proposals.proposedTickets.forEach((ticket)=>{
            const match = ticket.id.match(/TICKET-(\d+)/);
            if (match) existingIds.push(parseInt(match[1]));
        });
        const maxId = existingIds.length > 0 ? Math.max(...existingIds) : 0;
        return `TICKET-${String(maxId + 1).padStart(3, '0')}`;
    }
    /**
   * Generate next available epic ID
   */ static async getNextEpicId(backlogPath = 'backlog.yaml', proposalsPath = 'proposals.yaml') {
        const backlog = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BacklogParser"].loadBacklog(backlogPath);
        const proposals = await ProposalGenerator.loadProposals(proposalsPath);
        // Find all existing epic IDs
        const existingIds = [];
        // From backlog
        backlog.epics.forEach((epic)=>{
            const match = epic.id.match(/EPIC-(\d+)/);
            if (match) existingIds.push(parseInt(match[1]));
        });
        // From proposals
        proposals.proposedEpics.forEach((epic)=>{
            const match = epic.id.match(/EPIC-(\d+)/);
            if (match) existingIds.push(parseInt(match[1]));
        });
        const maxId = existingIds.length > 0 ? Math.max(...existingIds) : 0;
        return `EPIC-${String(maxId + 1).padStart(3, '0')}`;
    }
    /**
   * Propose a new ticket and validate it
   */ static async proposeTicket(title, description, options = {}) {
        const proposals = await ProposalGenerator.loadProposals();
        const ticketId = await ProposalGenerator.getNextTicketId();
        const proposedTicket = {
            id: ticketId,
            title,
            status: 'todo',
            description,
            assignee: options.assignee,
            priority: options.priority,
            points: options.points,
            targetEpicId: options.targetEpicId,
            branch: options.branch,
            provenance: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$provenance$2d$validator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProvenanceValidator"].createProvenance(options.createdBy || 'ai', options.source, 'pending', undefined, options.branch)
        };
        // Validate the proposed ticket
        const validationResult = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$provenance$2d$validator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProvenanceValidator"].validateProposedTicket(proposedTicket);
        proposedTicket.provenance = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$provenance$2d$validator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProvenanceValidator"].updateValidationStatus(proposedTicket.provenance, validationResult);
        proposals.proposedTickets.push(proposedTicket);
        await ProposalGenerator.saveProposals(proposals);
        return proposedTicket;
    }
    /**
   * Propose a new epic and validate it
   */ static async proposeEpic(title, description, options = {}) {
        const proposals = await ProposalGenerator.loadProposals();
        const epicId = await ProposalGenerator.getNextEpicId();
        const proposedEpic = {
            id: epicId,
            title,
            status: 'planned',
            description,
            owner: options.owner,
            tickets: [],
            branch: options.branch,
            provenance: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$provenance$2d$validator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProvenanceValidator"].createProvenance(options.createdBy || 'ai', options.source, 'pending', undefined, options.branch)
        };
        // Validate the proposed epic
        const validationResult = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$provenance$2d$validator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProvenanceValidator"].validateProposedEpic(proposedEpic);
        proposedEpic.provenance = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$provenance$2d$validator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProvenanceValidator"].updateValidationStatus(proposedEpic.provenance, validationResult);
        proposals.proposedEpics.push(proposedEpic);
        await ProposalGenerator.saveProposals(proposals);
        return proposedEpic;
    }
}
}),
"[project]/app/api/approve-ticket/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/yaml/dist/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$proposal$2d$generator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/proposal-generator.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/parser.ts [app-route] (ecmascript)");
;
;
;
;
;
const runtime = 'nodejs';
async function POST(request) {
    try {
        const { id } = await request.json();
        const { execSync } = __turbopack_context__.r("[externals]/child_process [external] (child_process, cjs)");
        const proposals = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$proposal$2d$generator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProposalGenerator"].loadProposals('proposals.yaml');
        const proposalIndex = proposals.proposedTickets.findIndex((t)=>t.id === id);
        if (proposalIndex === -1) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Proposed ticket not found'
            }, {
                status: 404
            });
        }
        const proposedTicket = proposals.proposedTickets[proposalIndex];
        const backlog = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BacklogParser"].loadBacklog('backlog.yaml');
        if (proposedTicket.provenance.validationStatus !== 'valid') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Cannot approve invalid ticket',
                validationErrors: proposedTicket.provenance.validationErrors
            }, {
                status: 400
            });
        }
        // Remove provenance metadata for backlog, but preserve createdAt, branch and add approvedAt
        const { provenance, targetEpicId, ...ticketData } = proposedTicket;
        ticketData.createdAt = provenance.createdAt;
        ticketData.approvedAt = new Date().toISOString();
        ticketData.branch = provenance.branch;
        ticketData.branchStatus = 'active';
        // Find target epic if specified
        if (targetEpicId) {
            const targetEpic = backlog.epics.find((e)=>e.id === targetEpicId);
            if (targetEpic) {
                if (!targetEpic.tickets) {
                    targetEpic.tickets = [];
                }
                targetEpic.tickets.push(ticketData);
            } else {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: `Epic ${targetEpicId} not found`
                }, {
                    status: 400
                });
            }
        } else {
            // No epic specified - add to unassigned tickets
            if (!backlog.unassignedTickets) {
                backlog.unassignedTickets = [];
            }
            backlog.unassignedTickets.push(ticketData);
        }
        // Remove from proposals
        proposals.proposedTickets.splice(proposalIndex, 1);
        proposals.lastUpdated = new Date().toISOString();
        // Save both files
        __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync('backlog.yaml', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].stringify(backlog), 'utf-8');
        __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync('proposals.yaml', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].stringify(proposals), 'utf-8');
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            id
        });
    } catch (error) {
        console.error('Error approving ticket:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error instanceof Error ? error.message : 'Failed to approve ticket'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9c6203a7._.js.map