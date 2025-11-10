module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/app/page.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.default = Home;
const jsx_runtime_1 = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-runtime.js [app-ssr] (ecmascript)");
const react_1 = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
function Home() {
    const [backlog, setBacklog] = (0, react_1.useState)(null);
    const [proposals, setProposals] = (0, react_1.useState)(null);
    const [error, setError] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [lastSync, setLastSync] = (0, react_1.useState)(new Date());
    const [activeTab, setActiveTab] = (0, react_1.useState)("backlog");
    const [hideCompleted, setHideCompleted] = (0, react_1.useState)(false);
    const [hideDone, setHideDone] = (0, react_1.useState)(false);
    const [expandedTickets, setExpandedTickets] = (0, react_1.useState)(new Set());
    const isInitialLoad = (0, react_1.useRef)(true);
    const [expandedDescriptions, setExpandedDescriptions] = (0, react_1.useState)({});
    const toggleTicketDescription = (ticketId)=>{
        setExpandedTickets((prev)=>{
            const newSet = new Set(prev);
            if (newSet.has(ticketId)) {
                newSet.delete(ticketId);
            } else {
                newSet.add(ticketId);
            }
            return newSet;
        });
    };
    const toggleDescription = (ticketId)=>{
        setExpandedDescriptions((prev)=>({
                ...prev,
                [ticketId]: !prev[ticketId]
            }));
    };
    const truncateDescription = (description, maxLength = 100)=>{
        if (description.length <= maxLength) return description;
        return description.substring(0, maxLength) + '...';
    };
    const loadBacklog = async ()=>{
        try {
            if (isInitialLoad.current) {
                setLoading(true);
            }
            const response = await fetch("/api/backlog");
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to load backlog");
            }
            const data = await response.json();
            setBacklog(data);
            setError(null);
            setLastSync(new Date());
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error occurred");
        } finally{
            if (isInitialLoad.current) {
                setLoading(false);
                isInitialLoad.current = false;
            }
        }
    };
    const loadProposals = async ()=>{
        try {
            const response = await fetch("/api/proposals");
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to load proposals");
            }
            const data = await response.json();
            setProposals(data);
        } catch (err) {
            console.error("Error loading proposals:", err);
        }
    };
    (0, react_1.useEffect)(()=>{
        loadBacklog();
        loadProposals();
        // Poll for changes every 2 seconds
        const interval = setInterval(()=>{
            loadBacklog();
            loadProposals();
        }, 2000);
        return ()=>clearInterval(interval);
    }, []);
    const updateStatus = async (id, status)=>{
        const previousBacklog = backlog;
        try {
            if (backlog) {
                const updatedBacklog = {
                    ...backlog
                };
                updatedBacklog.epics = updatedBacklog.epics.map((epic)=>{
                    if (epic.id === id) {
                        return {
                            ...epic,
                            status: status
                        };
                    }
                    return {
                        ...epic,
                        tickets: epic.tickets?.map((ticket)=>ticket.id === id ? {
                                ...ticket,
                                status: status
                            } : ticket)
                    };
                });
                setBacklog(updatedBacklog);
            }
            const response = await fetch("/api/update", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id,
                    status
                })
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to update status");
            }
            await loadBacklog();
        } catch (err) {
            setBacklog(previousBacklog);
            alert(err instanceof Error ? err.message : "Failed to update status");
        }
    };
    const approveEpic = async (id)=>{
        try {
            const response = await fetch("/api/approve-epic", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id
                })
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to approve epic");
            }
            await loadBacklog();
            await loadProposals();
        } catch (err) {
            alert(err instanceof Error ? err.message : "Failed to approve epic");
        }
    };
    const approveTicket = async (id)=>{
        try {
            const response = await fetch("/api/approve-ticket", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id
                })
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to approve ticket");
            }
            await loadBacklog();
            await loadProposals();
        } catch (err) {
            alert(err instanceof Error ? err.message : "Failed to approve ticket");
        }
    };
    const rejectProposal = async (id)=>{
        try {
            const response = await fetch("/api/reject", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id
                })
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to reject proposal");
            }
            await loadProposals();
        } catch (err) {
            alert(err instanceof Error ? err.message : "Failed to reject proposal");
        }
    };
    if (loading) {
        return (0, jsx_runtime_1.jsx)("div", {
            className: "container",
            children: (0, jsx_runtime_1.jsx)("div", {
                className: "header",
                children: (0, jsx_runtime_1.jsx)("h1", {
                    children: "Loading..."
                })
            })
        });
    }
    if (error) {
        return (0, jsx_runtime_1.jsx)("div", {
            className: "container",
            children: (0, jsx_runtime_1.jsxs)("div", {
                className: "header",
                children: [
                    (0, jsx_runtime_1.jsx)("h1", {
                        children: "\u274C Error Loading Backlog"
                    }),
                    (0, jsx_runtime_1.jsx)("p", {
                        style: {
                            color: "#d32f2f",
                            marginTop: "1rem"
                        },
                        children: error
                    })
                ]
            })
        });
    }
    if (!backlog) return null;
    const totalTickets = backlog.epics.reduce((sum, epic)=>sum + (epic.tickets?.length || 0), 0);
    const proposalCount = (proposals?.proposedEpics.length || 0) + (proposals?.proposedTickets.length || 0);
    return (0, jsx_runtime_1.jsxs)("div", {
        className: "container",
        children: [
            (0, jsx_runtime_1.jsxs)("div", {
                className: "header",
                children: [
                    (0, jsx_runtime_1.jsx)("h1", {
                        children: backlog.name
                    }),
                    (0, jsx_runtime_1.jsxs)("div", {
                        className: "version",
                        children: [
                            "Version: ",
                            backlog.version,
                            (0, jsx_runtime_1.jsxs)("span", {
                                style: {
                                    marginLeft: "1rem",
                                    fontSize: "0.85rem",
                                    color: "#666"
                                },
                                children: [
                                    "Last synced: ",
                                    lastSync.toLocaleTimeString()
                                ]
                            })
                        ]
                    }),
                    (0, jsx_runtime_1.jsxs)("div", {
                        className: "filter-controls",
                        children: [
                            (0, jsx_runtime_1.jsxs)("label", {
                                className: "filter-toggle",
                                children: [
                                    (0, jsx_runtime_1.jsx)("input", {
                                        type: "checkbox",
                                        checked: hideCompleted,
                                        onChange: (e)=>setHideCompleted(e.target.checked)
                                    }),
                                    (0, jsx_runtime_1.jsx)("span", {
                                        children: "Hide completed epics"
                                    })
                                ]
                            }),
                            (0, jsx_runtime_1.jsxs)("label", {
                                className: "filter-toggle",
                                children: [
                                    (0, jsx_runtime_1.jsx)("input", {
                                        type: "checkbox",
                                        checked: hideDone,
                                        onChange: (e)=>setHideDone(e.target.checked)
                                    }),
                                    (0, jsx_runtime_1.jsx)("span", {
                                        children: "Hide done tickets"
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            (0, jsx_runtime_1.jsxs)("div", {
                style: {
                    marginBottom: "2rem",
                    display: "flex",
                    gap: "1rem",
                    borderBottom: "2px solid #e0e0e0"
                },
                children: [
                    (0, jsx_runtime_1.jsxs)("button", {
                        onClick: ()=>setActiveTab("backlog"),
                        style: {
                            padding: "0.75rem 1.5rem",
                            background: "none",
                            border: "none",
                            borderBottom: activeTab === "backlog" ? "3px solid #7a9d96" : "3px solid transparent",
                            color: activeTab === "backlog" ? "#2c2c2c" : "#6b6b6b",
                            fontWeight: activeTab === "backlog" ? "bold" : "normal",
                            cursor: "pointer",
                            fontSize: "1rem"
                        },
                        children: [
                            "Backlog (",
                            backlog.epics.length,
                            " epics)"
                        ]
                    }),
                    (0, jsx_runtime_1.jsxs)("button", {
                        onClick: ()=>setActiveTab("proposals"),
                        style: {
                            padding: "0.75rem 1.5rem",
                            background: "none",
                            border: "none",
                            borderBottom: activeTab === "proposals" ? "3px solid #7a9d96" : "3px solid transparent",
                            color: activeTab === "proposals" ? "#2c2c2c" : "#6b6b6b",
                            fontWeight: activeTab === "proposals" ? "bold" : "normal",
                            cursor: "pointer",
                            fontSize: "1rem"
                        },
                        children: [
                            "Proposals (",
                            proposalCount,
                            ")"
                        ]
                    })
                ]
            }),
            activeTab === "backlog" && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, {
                children: [
                    backlog.unassignedTickets && backlog.unassignedTickets.length > 0 && (0, jsx_runtime_1.jsxs)("div", {
                        style: {
                            marginTop: "3rem"
                        },
                        children: [
                            (0, jsx_runtime_1.jsxs)("h2", {
                                style: {
                                    marginBottom: "1rem",
                                    color: "#666"
                                },
                                children: [
                                    "Unassigned Tickets (",
                                    backlog.unassignedTickets.length,
                                    ")"
                                ]
                            }),
                            (0, jsx_runtime_1.jsx)("div", {
                                className: "tickets",
                                children: backlog.unassignedTickets.map((ticket, ticketIndex)=>(0, jsx_runtime_1.jsxs)("div", {
                                        className: "ticket",
                                        style: {
                                            borderLeft: "4px solid #999"
                                        },
                                        children: [
                                            (0, jsx_runtime_1.jsxs)("div", {
                                                className: "ticket-header",
                                                children: [
                                                    (0, jsx_runtime_1.jsxs)("div", {
                                                        children: [
                                                            (0, jsx_runtime_1.jsxs)("span", {
                                                                className: "ticket-title",
                                                                children: [
                                                                    ticketIndex + 1,
                                                                    ". ",
                                                                    ticket.title
                                                                ]
                                                            }),
                                                            (0, jsx_runtime_1.jsx)("span", {
                                                                className: "ticket-id",
                                                                children: ticket.id
                                                            }),
                                                            ticket.branch && (0, jsx_runtime_1.jsxs)("span", {
                                                                style: {
                                                                    fontSize: "0.75rem",
                                                                    color: "#666",
                                                                    marginLeft: "0.5rem"
                                                                },
                                                                children: [
                                                                    "[",
                                                                    ticket.branch,
                                                                    "]"
                                                                ]
                                                            })
                                                        ]
                                                    }),
                                                    (0, jsx_runtime_1.jsxs)("div", {
                                                        style: {
                                                            display: "flex",
                                                            gap: "0.5rem",
                                                            alignItems: "center"
                                                        },
                                                        children: [
                                                            (0, jsx_runtime_1.jsx)("span", {
                                                                className: `status-badge status-${ticket.status}`,
                                                                children: ticket.status
                                                            }),
                                                            ticket.status === "todo" && (0, jsx_runtime_1.jsx)("button", {
                                                                className: "action-btn start-btn",
                                                                onClick: ()=>updateStatus(ticket.id, "in-progress"),
                                                                title: "Start working",
                                                                children: "\u25B6 Start"
                                                            }),
                                                            ticket.status === "in-progress" && (0, jsx_runtime_1.jsx)("button", {
                                                                className: "action-btn approve-btn",
                                                                onClick: ()=>updateStatus(ticket.id, "done"),
                                                                title: "Mark as done",
                                                                children: "\u2713 Done"
                                                            }),
                                                            ticket.status !== "blocked" && ticket.status !== "done" && (0, jsx_runtime_1.jsx)("button", {
                                                                className: "action-btn reject-btn",
                                                                onClick: ()=>updateStatus(ticket.id, "blocked"),
                                                                title: "Block ticket",
                                                                children: "\u2715 Block"
                                                            })
                                                        ]
                                                    })
                                                ]
                                            }),
                                            (0, jsx_runtime_1.jsxs)("div", {
                                                className: "ticket-meta",
                                                children: [
                                                    ticket.assignee && (0, jsx_runtime_1.jsx)("span", {
                                                        className: "assignee-badge",
                                                        children: ticket.assignee
                                                    }),
                                                    ticket.priority && (0, jsx_runtime_1.jsx)("span", {
                                                        className: `priority-badge priority-${ticket.priority}`,
                                                        children: ticket.priority
                                                    }),
                                                    ticket.points && (0, jsx_runtime_1.jsxs)("span", {
                                                        children: [
                                                            ticket.points,
                                                            " pts"
                                                        ]
                                                    })
                                                ]
                                            }),
                                            ticket.description && (0, jsx_runtime_1.jsxs)("div", {
                                                children: [
                                                    (0, jsx_runtime_1.jsx)("div", {
                                                        className: "ticket-description",
                                                        children: expandedTickets.has(ticket.id) ? ticket.description : truncateDescription(ticket.description)
                                                    }),
                                                    ticket.description.length > 100 && (0, jsx_runtime_1.jsx)("button", {
                                                        className: "expand-btn",
                                                        onClick: ()=>toggleTicketDescription(ticket.id),
                                                        children: expandedTickets.has(ticket.id) ? '▲ Show less' : '▼ Show more'
                                                    })
                                                ]
                                            }),
                                            ticket.createdAt && (0, jsx_runtime_1.jsxs)("div", {
                                                style: {
                                                    fontSize: "0.85rem",
                                                    color: "#666",
                                                    marginTop: "0.25rem"
                                                },
                                                children: [
                                                    "Created: ",
                                                    new Date(ticket.createdAt).toLocaleString()
                                                ]
                                            }),
                                            ticket.approvedAt && (0, jsx_runtime_1.jsxs)("div", {
                                                style: {
                                                    fontSize: "0.85rem",
                                                    color: "#666",
                                                    marginTop: "0.25rem"
                                                },
                                                children: [
                                                    "Approved: ",
                                                    new Date(ticket.approvedAt).toLocaleString()
                                                ]
                                            })
                                        ]
                                    }, ticket.id))
                            })
                        ]
                    }),
                    backlog.epics.filter((epic)=>!hideCompleted || epic.status !== "completed" && epic.status !== "archived").map((epic, epicIndex)=>(0, jsx_runtime_1.jsxs)("div", {
                            className: "epic",
                            children: [
                                (0, jsx_runtime_1.jsxs)("div", {
                                    className: "epic-header",
                                    children: [
                                        (0, jsx_runtime_1.jsxs)("div", {
                                            children: [
                                                (0, jsx_runtime_1.jsxs)("span", {
                                                    className: "epic-title",
                                                    children: [
                                                        "Epic ",
                                                        epicIndex + 1,
                                                        ". ",
                                                        epic.title
                                                    ]
                                                }),
                                                (0, jsx_runtime_1.jsx)("span", {
                                                    className: "epic-id",
                                                    children: epic.id
                                                }),
                                                epic.branch && (0, jsx_runtime_1.jsxs)("span", {
                                                    style: {
                                                        fontSize: "0.75rem",
                                                        color: "#666",
                                                        marginLeft: "0.5rem"
                                                    },
                                                    children: [
                                                        "[",
                                                        epic.branch,
                                                        "]"
                                                    ]
                                                })
                                            ]
                                        }),
                                        (0, jsx_runtime_1.jsxs)("div", {
                                            style: {
                                                display: "flex",
                                                gap: "0.5rem",
                                                alignItems: "center"
                                            },
                                            children: [
                                                (0, jsx_runtime_1.jsx)("span", {
                                                    className: `status-badge status-${epic.status}`,
                                                    children: epic.status
                                                }),
                                                epic.status !== "completed" && (0, jsx_runtime_1.jsx)("button", {
                                                    className: "action-btn approve-btn",
                                                    onClick: ()=>updateStatus(epic.id, "completed"),
                                                    title: "Mark as completed",
                                                    children: "\u2713 Complete"
                                                }),
                                                epic.status !== "archived" && (0, jsx_runtime_1.jsx)("button", {
                                                    className: "action-btn archive-btn",
                                                    onClick: ()=>updateStatus(epic.id, "archived"),
                                                    title: "Archive epic",
                                                    children: "\uD83D\uDCE6 Archive"
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                (0, jsx_runtime_1.jsx)("div", {
                                    className: "epic-description",
                                    children: epic.description
                                }),
                                (0, jsx_runtime_1.jsxs)("div", {
                                    className: "epic-owner",
                                    children: [
                                        "Owner: ",
                                        epic.owner
                                    ]
                                }),
                                epic.createdAt && (0, jsx_runtime_1.jsxs)("div", {
                                    style: {
                                        fontSize: "0.85rem",
                                        color: "#666",
                                        marginTop: "0.25rem"
                                    },
                                    children: [
                                        "Created: ",
                                        new Date(epic.createdAt).toLocaleString()
                                    ]
                                }),
                                epic.approvedAt && (0, jsx_runtime_1.jsxs)("div", {
                                    style: {
                                        fontSize: "0.85rem",
                                        color: "#666",
                                        marginTop: "0.25rem"
                                    },
                                    children: [
                                        "Approved: ",
                                        new Date(epic.approvedAt).toLocaleString()
                                    ]
                                }),
                                epic.tickets && epic.tickets.length > 0 && (0, jsx_runtime_1.jsxs)("div", {
                                    className: "tickets",
                                    children: [
                                        (0, jsx_runtime_1.jsxs)("strong", {
                                            children: [
                                                "Tickets (",
                                                epic.tickets.filter((t)=>!hideDone || t.status !== "done").length,
                                                "):"
                                            ]
                                        }),
                                        epic.tickets.filter((ticket)=>!hideDone || ticket.status !== "done").map((ticket, ticketIndex)=>(0, jsx_runtime_1.jsxs)("div", {
                                                className: "ticket",
                                                children: [
                                                    (0, jsx_runtime_1.jsxs)("div", {
                                                        className: "ticket-header",
                                                        children: [
                                                            (0, jsx_runtime_1.jsxs)("div", {
                                                                children: [
                                                                    (0, jsx_runtime_1.jsxs)("span", {
                                                                        className: "ticket-title",
                                                                        children: [
                                                                            ticketIndex + 1,
                                                                            ". ",
                                                                            ticket.title
                                                                        ]
                                                                    }),
                                                                    (0, jsx_runtime_1.jsx)("span", {
                                                                        className: "ticket-id",
                                                                        children: ticket.id
                                                                    }),
                                                                    ticket.branch && (0, jsx_runtime_1.jsxs)("span", {
                                                                        style: {
                                                                            fontSize: "0.75rem",
                                                                            color: "#666",
                                                                            marginLeft: "0.5rem"
                                                                        },
                                                                        children: [
                                                                            "[",
                                                                            ticket.branch,
                                                                            "]"
                                                                        ]
                                                                    })
                                                                ]
                                                            }),
                                                            (0, jsx_runtime_1.jsxs)("div", {
                                                                style: {
                                                                    display: "flex",
                                                                    gap: "0.5rem",
                                                                    alignItems: "center"
                                                                },
                                                                children: [
                                                                    (0, jsx_runtime_1.jsx)("span", {
                                                                        className: `status-badge status-${ticket.status}`,
                                                                        children: ticket.status
                                                                    }),
                                                                    ticket.status === "todo" && (0, jsx_runtime_1.jsx)("button", {
                                                                        className: "action-btn start-btn",
                                                                        onClick: ()=>updateStatus(ticket.id, "in-progress"),
                                                                        title: "Start working",
                                                                        children: "\u25B6 Start"
                                                                    }),
                                                                    ticket.status === "in-progress" && (0, jsx_runtime_1.jsx)("button", {
                                                                        className: "action-btn approve-btn",
                                                                        onClick: ()=>updateStatus(ticket.id, "done"),
                                                                        title: "Mark as done",
                                                                        children: "\u2713 Done"
                                                                    }),
                                                                    ticket.status !== "blocked" && ticket.status !== "done" && (0, jsx_runtime_1.jsx)("button", {
                                                                        className: "action-btn reject-btn",
                                                                        onClick: ()=>updateStatus(ticket.id, "blocked"),
                                                                        title: "Block ticket",
                                                                        children: "\u2715 Block"
                                                                    })
                                                                ]
                                                            })
                                                        ]
                                                    }),
                                                    (0, jsx_runtime_1.jsxs)("div", {
                                                        className: "ticket-meta",
                                                        children: [
                                                            ticket.assignee && (0, jsx_runtime_1.jsx)("span", {
                                                                className: "assignee-badge",
                                                                children: ticket.assignee
                                                            }),
                                                            ticket.priority && (0, jsx_runtime_1.jsx)("span", {
                                                                className: `priority-badge priority-${ticket.priority}`,
                                                                children: ticket.priority
                                                            }),
                                                            ticket.points && (0, jsx_runtime_1.jsxs)("span", {
                                                                children: [
                                                                    ticket.points,
                                                                    " pts"
                                                                ]
                                                            })
                                                        ]
                                                    }),
                                                    ticket.description && (0, jsx_runtime_1.jsxs)("div", {
                                                        children: [
                                                            (0, jsx_runtime_1.jsx)("div", {
                                                                className: "ticket-description",
                                                                children: expandedTickets.has(ticket.id) ? ticket.description : truncateDescription(ticket.description)
                                                            }),
                                                            ticket.description.length > 100 && (0, jsx_runtime_1.jsx)("button", {
                                                                className: "expand-btn",
                                                                onClick: ()=>toggleTicketDescription(ticket.id),
                                                                children: expandedTickets.has(ticket.id) ? '▲ Show less' : '▼ Show more'
                                                            })
                                                        ]
                                                    }),
                                                    ticket.createdAt && (0, jsx_runtime_1.jsxs)("div", {
                                                        style: {
                                                            fontSize: "0.85rem",
                                                            color: "#666",
                                                            marginTop: "0.25rem"
                                                        },
                                                        children: [
                                                            "Created: ",
                                                            new Date(ticket.createdAt).toLocaleString()
                                                        ]
                                                    }),
                                                    ticket.approvedAt && (0, jsx_runtime_1.jsxs)("div", {
                                                        style: {
                                                            fontSize: "0.85rem",
                                                            color: "#666",
                                                            marginTop: "0.25rem"
                                                        },
                                                        children: [
                                                            "Approved: ",
                                                            new Date(ticket.approvedAt).toLocaleString()
                                                        ]
                                                    })
                                                ]
                                            }, ticket.id))
                                    ]
                                })
                            ]
                        }, epic.id)),
                    (0, jsx_runtime_1.jsxs)("div", {
                        className: "summary",
                        children: [
                            "\u2713 Total: ",
                            backlog.epics.filter((e)=>!hideCompleted || e.status !== "completed" && e.status !== "archived").length,
                            " epics, ",
                            backlog.epics.reduce((sum, epic)=>{
                                const tickets = epic.tickets || [];
                                const filtered = tickets.filter((t)=>!hideDone || t.status !== "done");
                                return sum + filtered.length;
                            }, 0),
                            " tickets"
                        ]
                    })
                ]
            }),
            activeTab === "proposals" && proposals && (0, jsx_runtime_1.jsxs)("div", {
                children: [
                    proposalCount === 0 && (0, jsx_runtime_1.jsx)("div", {
                        style: {
                            padding: "2rem",
                            textAlign: "center",
                            color: "#666"
                        },
                        children: "No proposals pending review"
                    }),
                    proposals.proposedEpics.length > 0 && (0, jsx_runtime_1.jsxs)("div", {
                        children: [
                            (0, jsx_runtime_1.jsx)("h2", {
                                style: {
                                    marginBottom: "1rem",
                                    color: "#333"
                                },
                                children: "Proposed Epics"
                            }),
                            proposals.proposedEpics.map((epic)=>(0, jsx_runtime_1.jsxs)("div", {
                                    className: "epic",
                                    style: {
                                        border: "2px solid #bbbb1b",
                                        borderLeft: "4px solid #757500"
                                    },
                                    children: [
                                        (0, jsx_runtime_1.jsxs)("div", {
                                            className: "epic-header",
                                            children: [
                                                (0, jsx_runtime_1.jsxs)("div", {
                                                    children: [
                                                        (0, jsx_runtime_1.jsx)("span", {
                                                            className: "epic-title",
                                                            children: epic.title
                                                        }),
                                                        (0, jsx_runtime_1.jsx)("span", {
                                                            className: "epic-id",
                                                            children: epic.id
                                                        }),
                                                        epic.provenance.branch && (0, jsx_runtime_1.jsxs)("span", {
                                                            style: {
                                                                fontSize: "0.75rem",
                                                                color: "#666",
                                                                marginLeft: "0.5rem"
                                                            },
                                                            children: [
                                                                "[",
                                                                epic.provenance.branch,
                                                                "]"
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                (0, jsx_runtime_1.jsxs)("div", {
                                                    style: {
                                                        display: "flex",
                                                        gap: "0.5rem",
                                                        alignItems: "center"
                                                    },
                                                    children: [
                                                        (0, jsx_runtime_1.jsx)("span", {
                                                            className: `status-badge status-${epic.provenance.validationStatus === "valid" ? "planned" : "blocked"}`,
                                                            children: epic.provenance.validationStatus
                                                        }),
                                                        epic.provenance.validationStatus === "valid" && (0, jsx_runtime_1.jsx)("button", {
                                                            className: "action-btn approve-btn",
                                                            onClick: ()=>approveEpic(epic.id),
                                                            title: "Approve and merge into backlog",
                                                            children: "\u2713 Approve"
                                                        }),
                                                        (0, jsx_runtime_1.jsx)("button", {
                                                            className: "action-btn reject-btn",
                                                            onClick: ()=>rejectProposal(epic.id),
                                                            title: "Reject proposal",
                                                            children: "\u2715 Reject"
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        (0, jsx_runtime_1.jsx)("div", {
                                            className: "epic-description",
                                            children: epic.description
                                        }),
                                        (0, jsx_runtime_1.jsxs)("div", {
                                            className: "epic-owner",
                                            children: [
                                                "Created by: ",
                                                epic.provenance.createdBy,
                                                " at",
                                                " ",
                                                new Date(epic.provenance.createdAt).toLocaleString()
                                            ]
                                        }),
                                        epic.provenance.source && (0, jsx_runtime_1.jsxs)("div", {
                                            style: {
                                                fontSize: "0.85rem",
                                                color: "#666",
                                                marginTop: "0.5rem"
                                            },
                                            children: [
                                                "Source: ",
                                                epic.provenance.source
                                            ]
                                        }),
                                        epic.provenance.validationErrors && epic.provenance.validationErrors.length > 0 && (0, jsx_runtime_1.jsxs)("div", {
                                            style: {
                                                marginTop: "0.5rem",
                                                padding: "0.5rem",
                                                background: "#ffebee",
                                                borderRadius: "4px"
                                            },
                                            children: [
                                                (0, jsx_runtime_1.jsx)("strong", {
                                                    style: {
                                                        color: "#d32f2f"
                                                    },
                                                    children: "Validation Errors:"
                                                }),
                                                (0, jsx_runtime_1.jsx)("ul", {
                                                    style: {
                                                        margin: "0.5rem 0 0 1.5rem",
                                                        color: "#d32f2f"
                                                    },
                                                    children: epic.provenance.validationErrors.map((err, i)=>(0, jsx_runtime_1.jsx)("li", {
                                                            children: err
                                                        }, i))
                                                })
                                            ]
                                        })
                                    ]
                                }, epic.id))
                        ]
                    }),
                    proposals.proposedTickets.length > 0 && (0, jsx_runtime_1.jsxs)("div", {
                        style: {
                            marginTop: proposals.proposedEpics.length > 0 ? "2rem" : "0"
                        },
                        children: [
                            (0, jsx_runtime_1.jsx)("h2", {
                                style: {
                                    marginBottom: "1rem",
                                    color: "#333"
                                },
                                children: "Proposed Tickets"
                            }),
                            proposals.proposedTickets.map((ticket)=>(0, jsx_runtime_1.jsxs)("div", {
                                    className: "ticket",
                                    style: {
                                        borderLeft: "4px solid #757500",
                                        marginBottom: "1rem"
                                    },
                                    children: [
                                        (0, jsx_runtime_1.jsxs)("div", {
                                            className: "ticket-header",
                                            children: [
                                                (0, jsx_runtime_1.jsxs)("div", {
                                                    children: [
                                                        (0, jsx_runtime_1.jsx)("span", {
                                                            className: "ticket-title",
                                                            children: ticket.title
                                                        }),
                                                        (0, jsx_runtime_1.jsx)("span", {
                                                            className: "ticket-id",
                                                            children: ticket.id
                                                        }),
                                                        ticket.provenance.branch && (0, jsx_runtime_1.jsxs)("span", {
                                                            style: {
                                                                fontSize: "0.75rem",
                                                                color: "#666",
                                                                marginLeft: "0.5rem"
                                                            },
                                                            children: [
                                                                "[",
                                                                ticket.provenance.branch,
                                                                "]"
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                (0, jsx_runtime_1.jsxs)("div", {
                                                    style: {
                                                        display: "flex",
                                                        gap: "0.5rem",
                                                        alignItems: "center"
                                                    },
                                                    children: [
                                                        (0, jsx_runtime_1.jsx)("span", {
                                                            className: `status-badge status-${ticket.provenance.validationStatus === "valid" ? "todo" : "blocked"}`,
                                                            children: ticket.provenance.validationStatus
                                                        }),
                                                        ticket.provenance.validationStatus === "valid" && (0, jsx_runtime_1.jsx)("button", {
                                                            className: "action-btn approve-btn",
                                                            onClick: ()=>approveTicket(ticket.id),
                                                            title: "Approve and merge into backlog",
                                                            children: "\u2713 Approve"
                                                        }),
                                                        (0, jsx_runtime_1.jsx)("button", {
                                                            className: "action-btn reject-btn",
                                                            onClick: ()=>rejectProposal(ticket.id),
                                                            title: "Reject proposal",
                                                            children: "\u2715 Reject"
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        (0, jsx_runtime_1.jsxs)("div", {
                                            className: "ticket-meta",
                                            children: [
                                                ticket.assignee && (0, jsx_runtime_1.jsx)("span", {
                                                    className: "assignee-badge",
                                                    children: ticket.assignee
                                                }),
                                                ticket.priority && (0, jsx_runtime_1.jsx)("span", {
                                                    className: `priority-badge priority-${ticket.priority}`,
                                                    children: ticket.priority
                                                }),
                                                ticket.points && (0, jsx_runtime_1.jsxs)("span", {
                                                    children: [
                                                        ticket.points,
                                                        " pts"
                                                    ]
                                                }),
                                                ticket.targetEpicId && (0, jsx_runtime_1.jsxs)("span", {
                                                    children: [
                                                        "Target: ",
                                                        ticket.targetEpicId
                                                    ]
                                                })
                                            ]
                                        }),
                                        ticket.description && (0, jsx_runtime_1.jsxs)("div", {
                                            children: [
                                                (0, jsx_runtime_1.jsx)("div", {
                                                    className: "ticket-description",
                                                    children: expandedTickets.has(ticket.id) ? ticket.description : truncateDescription(ticket.description)
                                                }),
                                                ticket.description.length > 100 && (0, jsx_runtime_1.jsx)("button", {
                                                    className: "expand-btn",
                                                    onClick: ()=>toggleTicketDescription(ticket.id),
                                                    children: expandedTickets.has(ticket.id) ? '▲ Show less' : '▼ Show more'
                                                })
                                            ]
                                        }),
                                        (0, jsx_runtime_1.jsxs)("div", {
                                            style: {
                                                fontSize: "0.85rem",
                                                color: "#666",
                                                marginTop: "0.5rem"
                                            },
                                            children: [
                                                "Created by: ",
                                                ticket.provenance.createdBy,
                                                " at",
                                                " ",
                                                new Date(ticket.provenance.createdAt).toLocaleString()
                                            ]
                                        }),
                                        ticket.provenance.source && (0, jsx_runtime_1.jsxs)("div", {
                                            style: {
                                                fontSize: "0.85rem",
                                                color: "#666",
                                                marginTop: "0.25rem"
                                            },
                                            children: [
                                                "Source: ",
                                                ticket.provenance.source
                                            ]
                                        }),
                                        ticket.provenance.lastModifiedAt && (0, jsx_runtime_1.jsxs)("div", {
                                            style: {
                                                fontSize: "0.85rem",
                                                color: "#ff8c00",
                                                marginTop: "0.25rem",
                                                fontStyle: "italic"
                                            },
                                            children: [
                                                "Modified by: ",
                                                ticket.provenance.lastModifiedBy,
                                                " at",
                                                " ",
                                                new Date(ticket.provenance.lastModifiedAt).toLocaleString(),
                                                ticket.provenance.modificationReason && (0, jsx_runtime_1.jsxs)("span", {
                                                    children: [
                                                        " - ",
                                                        ticket.provenance.modificationReason
                                                    ]
                                                })
                                            ]
                                        }),
                                        ticket.provenance.validationErrors && ticket.provenance.validationErrors.length > 0 && (0, jsx_runtime_1.jsxs)("div", {
                                            style: {
                                                marginTop: "0.5rem",
                                                padding: "0.5rem",
                                                background: "#ffebee",
                                                borderRadius: "4px"
                                            },
                                            children: [
                                                (0, jsx_runtime_1.jsx)("strong", {
                                                    style: {
                                                        color: "#d32f2f"
                                                    },
                                                    children: "Validation Errors:"
                                                }),
                                                (0, jsx_runtime_1.jsx)("ul", {
                                                    style: {
                                                        margin: "0.5rem 0 0 1.5rem",
                                                        color: "#d32f2f"
                                                    },
                                                    children: ticket.provenance.validationErrors.map((err, i)=>(0, jsx_runtime_1.jsx)("li", {
                                                            children: err
                                                        }, i))
                                                })
                                            ]
                                        })
                                    ]
                                }, ticket.id))
                        ]
                    })
                ]
            }),
            (0, jsx_runtime_1.jsx)("div", {
                style: {
                    marginTop: "3rem"
                }
            })
        ]
    });
}
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ("TURBOPACK compile-time truthy", 1) {
                module.exports = __turbopack_context__.r("[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)");
            } else //TURBOPACK unreachable
            ;
        } else //TURBOPACK unreachable
        ;
    }
} //# sourceMappingURL=module.compiled.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxRuntime; //# sourceMappingURL=react-jsx-runtime.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React; //# sourceMappingURL=react.js.map
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__a9b45c02._.js.map