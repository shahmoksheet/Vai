// © 2026 Moksheet Shah. All rights reserved. Shared for viewing only — no copying, modification or redistribution without written permission. See LICENSE.
'use strict';
// vasy_profile.js v18.2 — Local Role & Workspace Profiler, Store Vocabulary Grounding,
// Spoken Hinglish Number Normalizer & Low-Spec Hardware Detector.
// 100% in-browser: zero cloud AI, zero API keys.

(function () {
    if (window.__vasyProfiler) return;

    // Central video links — login-free hosted WebM + MP4 (plays inline in Chrome & Chromium!) + local fallback.
    const VIDEO_LINKS = {
        setupWebmUrl:  'https://files.catbox.moe/erqh6l.webm',
        setupEmbedUrl: 'https://files.catbox.moe/zugozy.mp4',
        setupVideoUrl: 'https://files.catbox.moe/zugozy.mp4',
        compareAdUrl:  'https://files.catbox.moe/s8p2cg.mp4',
        heroVideoUrl:  'https://files.catbox.moe/s8p2cg.mp4',
        verticalUrl:   'https://files.catbox.moe/qelrpm.mp4',
        localPreview:  'media/setup-walkthrough.mp4',
        setupDurationSec: 138,
        durationLabel: '2 min 18 s',
    };

    const PERSONAS = {
        owner: {
            id: 'owner', emoji: '👑', label: 'Owner / Admin', short: 'Owner',
            tagline: 'Full store control — live sales, BHI, approvals, settings & all modules',
            chips: [
                { e: '📊', l: 'Sales Today',      p: 'total sales today',                        r: '/dashboard' },
                { e: '❤️', l: 'Business Health',  p: 'how healthy is my business',               r: '/dashboard' },
                { e: '💰', l: 'Who Owes Me',      p: 'who owes me money',                        r: '/contact' },
                { e: '💸', l: 'Supplier Dues',    p: 'how much does Apex Tech Distributors owe', r: '/contact' },
                { e: '🚚', l: 'Stock Transfer',   p: 'Create stock transfer',                    r: '/transfer' },
                { e: '📈', l: 'P&L Report',       p: 'open profit and loss report',              r: '/report' },
                { e: '⚙️', l: 'Transfer Settings',p: 'open transfer settings',                   r: '/setting/transfer' },
                { e: '💡', l: 'Tips for My Role', p: 'give me tips for my role',                 r: null },
            ],
            tips: [
                '<b>Morning 10-second check:</b> Ask <i>"aaj ka sale kitna hua"</i>, <i>"how healthy is my business"</i>, or <i>"who owes me money"</i> from any screen.',
                '<b>Instant party balances:</b> Ask <i>"how much does Karan Joshi owe"</i> or <i>"Apex Tech Distributors ka kitna baki hai"</i> — no report filters needed.',
                '<b>Safe delegation:</b> Create tailored staff logins with <i>"create a cashier role"</i> or <i>"create a purchase manager role"</i> (never grants delete rights).',
                '<b>Settings without hunting:</b> Say <i>"open transfer settings"</i> or <i>"enable allow partial receipt"</i> to jump straight to the right switch.',
            ],
        },
        manager: {
            id: 'manager', emoji: '🏬', label: 'Store Manager', short: 'Store Manager',
            tagline: 'Daily operations — stock, transfers, purchase orders, billing & reports',
            chips: [
                { e: '📦', l: 'Check Stock',      p: 'stock of NovaPhone X1 128GB',              r: '/item' },
                { e: '🚚', l: 'Send Stock',       p: 'Create stock transfer',                    r: '/transfer' },
                { e: '📋', l: 'Request Stock',    p: 'Create stock transfer request',            r: '/transfer' },
                { e: '🛒', l: 'New PO',           p: 'Create a new purchase order',              r: '/purchase/order' },
                { e: '🧾', l: 'New Invoice',      p: 'Create a new sales invoice',               r: '/sales/invoice' },
                { e: '👤', l: 'New Customer',     p: 'Create a new customer contact',            r: '/contact' },
                { e: '📊', l: 'Sales Summary',    p: 'open sales summary report',                r: '/report' },
                { e: '💡', l: 'Tips for My Role', p: 'give me tips for my role',                 r: null },
            ],
            tips: [
                '<b>1-line stock transfers:</b> Say <i>"stock transfer 2 NovaPhone X1 128GB to VoltEdge Surat Branch"</i> — remember to click <b>Dispatch</b> after posting.',
                '<b>Fast stock checks:</b> Ask <i>"stock of NovaPhone X1 128GB"</i> or speak 🎤 <i>"PulseBuds kitna bacha hai"</i> while talking to a customer.',
                '<b>Replenish fast:</b> Raise a PO in one sentence: <i>"create purchase order for Apex Tech Distributors 5 ZapCharge 65W GaN Charger at 650"</i>.',
                '<b>Track receivables:</b> Ask <i>"open customer outstanding report"</i> or <i>"how much does Karan Joshi owe"</i>.',
            ],
        },
        cashier: {
            id: 'cashier', emoji: '🧾', label: 'Cashier & Billing', short: 'Cashier',
            tagline: 'Fast counter billing — invoices, UPI/cash receipts, customers & POS',
            chips: [
                { e: '🧾', l: 'New Invoice',      p: 'Create a new sales invoice',               r: '/sales/invoice' },
                { e: '💰', l: 'Collect Receipt',  p: 'Record receipt from customer',             r: '/transactions' },
                { e: '👤', l: 'Add Customer',     p: 'Create a new customer contact',            r: '/contact' },
                { e: '💵', l: 'Check Balance',    p: 'how much does Karan Joshi owe',            r: '/contact' },
                { e: '🏪', l: 'POS Orders',       p: 'open pos orders',                          r: '/report/pos' },
                { e: '↩️', l: 'POS Credit Note',  p: 'open pos credit notes',                    r: '/pos/creditnote' },
                { e: '💡', l: 'Tips for My Role', p: 'give me tips for my role',                 r: null },
            ],
            tips: [
                '<b>9-second UPI/Cash receipts:</b> Say <i>"collect 5000 from Karan Joshi upi"</i> or <i>"Karan Joshi ne 1000 diye cash"</i> — Vasy picks the bank and fills everything.',
                '<b>Add walk-in buyers fast:</b> Say <i>"add customer Rahul Verma 9825012345"</i> — automatically set to Retailer.',
                '<b>Instant khata check:</b> Ask <i>"how much does Karan Joshi owe"</i> before closing a credit bill.',
                '<b>Print any bill:</b> Say <i>"print INV281"</i> to open its print/PDF view immediately.',
            ],
        },
        purchase: {
            id: 'purchase', emoji: '📦', label: 'Purchase & Inventory', short: 'Purchase Mgr',
            tagline: 'Supply chain — purchase orders, GRN, supplier bills, stock & transfers',
            chips: [
                { e: '🛒', l: 'New PO',           p: 'Create a new purchase order',              r: '/purchase/order' },
                { e: '📦', l: 'New GRN',          p: 'Create material inward',                   r: '/purchase/materialinward' },
                { e: '🧾', l: 'Supplier Bill',    p: 'Create supplier bill',                     r: '/purchase/bill' },
                { e: '🏭', l: 'Add Supplier',     p: 'Create a new supplier contact',            r: '/contact' },
                { e: '📦', l: 'Check Stock',      p: 'stock of NovaPhone X1 128GB',              r: '/item' },
                { e: '🚚', l: 'Stock Transfer',   p: 'Create stock transfer',                    r: '/transfer' },
                { e: '💡', l: 'Tips for My Role', p: 'give me tips for my role',                 r: null },
            ],
            tips: [
                '<b>1-sentence Purchase Orders:</b> <i>"create purchase order for Apex Tech Distributors 10 NovaPhone X1 128GB at 18000"</i>.',
                '<b>Check supplier payables:</b> <i>"how much does Apex Tech Distributors owe"</i>.',
                '<b>Add new SKUs cleanly:</b> <i>"create product ZapCable Type-C purchase 150 price 399 category Chargers & Cables unit PCS"</i>.',
            ],
        },
        accountant: {
            id: 'accountant', emoji: '📊', label: 'Accountant & Finance', short: 'Accountant',
            tagline: 'Books & compliance — receipts, payments, expenses, reconciliation & GST',
            chips: [
                { e: '💰', l: 'Record Receipt',   p: 'Record receipt from customer',             r: '/transactions' },
                { e: '💸', l: 'Pay Supplier',     p: 'Record payment to supplier',               r: '/transactions' },
                { e: '🧾', l: 'Add Expense',      p: 'Record expense',                           r: '/expense' },
                { e: '📒', l: 'Journal Voucher',  p: 'Create journal voucher',                   r: '/journalvoucher' },
                { e: '🏦', l: 'Bank Recon',       p: 'open bank reconciliation',                 r: '/bank-reconciliation' },
                { e: '📈', l: 'P&L Report',       p: 'open profit and loss report',              r: '/report' },
                { e: '📋', l: 'GSTR-1',           p: 'open gstr 1 report',                       r: '/report' },
                { e: '💡', l: 'Tips for My Role', p: 'give me tips for my role',                 r: null },
            ],
            tips: [
                '<b>Bank payment clearance:</b> Bank/UPI entries on <code>/transactions</code> save as <b>PENDING</b> — click <b>Accept</b> so party ledgers update.',
                '<b>Fast ledgers & GST:</b> Say <i>"open customer outstanding report"</i>, <i>"open profit and loss report"</i>, or <i>"export sales to tally"</i>.',
            ],
        },
        custom: {
            id: 'custom', emoji: '✨', label: 'Workspace Member', short: 'Member',
            tagline: 'Shortcuts tailored to the modules enabled on your account',
            chips: [
                { e: '👤', l: 'Contacts',         p: 'open contacts',                            r: '/contact' },
                { e: '📦', l: 'Check Stock',      p: 'stock of ',                                r: '/item' },
                { e: '🧾', l: 'New Invoice',      p: 'Create a new sales invoice',               r: '/sales/invoice' },
                { e: '💰', l: 'Transactions',     p: 'open transactions',                        r: '/transactions' },
                { e: '💡', l: 'Tips for My Role', p: 'give me tips for my role',                 r: null },
            ],
            tips: [
                '<b>Use Tab to autocomplete:</b> Start typing any task and press <b>Tab</b> to accept Vasy’s suggestion.',
                '<b>Speak in English or Hinglish:</b> Tap 🎤 (or press <b>Alt+M</b>) and talk naturally.',
            ],
        },
    };

    // Detect low-spec machine (<= 4 logical cores or <= 4 GB RAM or reduced-motion)
    function isLowSpecMachine() {
        try {
            const cores = navigator.hardwareConcurrency || 8;
            const mem   = navigator.deviceMemory || 8;
            const red   = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            return cores <= 4 || mem <= 4 || red;
        } catch (e) { return false; }
    }

    // Simple deterministic string hash for sidebar fingerprint
    function quickHash(str) {
        let h = 2166136261;
        for (let i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return (h >>> 0).toString(36);
    }

    // Canonical VasyERP top-level menu groups -> allowed route prefixes
    const GROUP_TO_ROUTES = [
        ['Dashboard',          /^dashboard$/i,                  ['/dashboard']],
        ['vinaAI',             /^vina(?:\s*ai)?$/i,             ['/vina']],
        ['Contacts',           /^contacts?$/i,                  ['/contact']],
        ['Users',              /^users?$/i,                     ['/employee', '/users/user-roles', '/userrole']],
        ['Locations / Outlet', /^locations?\s*\/?\s*outlets?$/i,['/branch', '/transfer', '/stocktransfer', '/stocktransferrequest']],
        ['Items',              /^items?$/i,                     ['/item', '/product', '/inventorytracking', '/item-masters', '/category-wise-variants', '/unit-of-measurement', '/combo-products']],
        ['Production',         /^production$/i,                 ['/recipe', '/billofmaterials', '/materialcreation', '/materialconsumption']],
        ['Purchase',           /^purchase$/i,                   ['/purchase', '/purchase-terms']],
        ['Sales',              /^sales$/i,                      ['/sales', '/ecommerce-catalog', '/sales-terms', '/customer-category-pricing']],
        ['Bank / Cash',        /^bank\s*\/?\s*cash$/i,          ['/bank', '/transactions', '/receipt', '/payment', '/expense', '/owner/cashflow', '/manager/cashflow', '/bank-reconciliation', '/manager/internaltransfer']],
        ['Point of Sale',      /^point\s+of\s+sale$/i,          ['/pos', '/report/pos', '/salesregister']],
        ['CRM',                /^crm$/i,                        ['/coupon', '/discount', '/crm', '/loyalty', '/membershipmaster']],
        ['Accounting',         /^accounting$/i,                 ['/chart-of-accounts', '/account', '/accountgroup', '/cr-dr-notes', '/journalvoucher']],
        ['Report / Analytics', /^reports?\s*\/?\s*analytics$/i, ['/report', '/accountreport']],
        ['Utilities',          /^utilities$/i,                  ['/storage', '/drive', '/printlables', '/barcodeutility', '/tally']],
        ['Global Setup',       /^global\s+setup$/i,             ['/prefix', '/tax', '/payment-terms', '/additional-charges', '/mac-binding']],
        ['Settings',           /^settings?$/i,                  ['/setting']],
        ['Apps & Integration', /^apps?\s*(?:&|and)\s*integrations?$/i, ['/settingnew']],
        ['Logs',               /^logs?$/i,                      ['/logs']],
        ['Versions',           /^versions?$/i,                  ['/changelog']],
    ];

    // Read permission-filtered sidebar directly from #m_ver_menu (verified live across
    // Cashier=4 menus/6 hrefs, Store Manager=7 menus/18 hrefs, Owner=21 menus/68 hrefs!).
    // Note: querySelector(':scope > a .m-menu__link-text') MUST NOT be combined with
    // ':scope > a span', which matched the empty icon <span> first!
    function readSidebar() {
        if (/^\/login\b/i.test(location.pathname)) return { routes: [], groups: [] };
        const verNav = document.querySelector('#m_ver_menu > ul.m-menu__nav');
        const routeSet = new Set();
        const groupSet = new Set();

        if (verNav) {
            for (const li of verNav.children) {
                if (!li || li.tagName !== 'LI') continue;
                const txtEl = li.querySelector(':scope > a .m-menu__link-text');
                const nm = (txtEl ? txtEl.textContent : '').replace(/\s+/g, ' ').replace(/\s*New$/i, '').trim();
                if (nm && nm.length > 1 && nm.length < 40) groupSet.add(nm);
            }
            for (const a of verNav.querySelectorAll('a[href]')) {
                const raw = (a.getAttribute('href') || '').trim();
                if (!raw || raw === '#' || raw.startsWith('javascript:')) continue;
                try {
                    const u = new URL(raw, location.origin);
                    if (u.origin === location.origin) {
                        const p = u.pathname.replace(/\/+$/, '') || '/';
                        if (p !== '/') routeSet.add(p);
                    }
                } catch (e) {}
            }
        }
        return { routes: [...routeSet].sort(), groups: [...groupSet] };
    }

    // Wait for VasyERP's React shell & permission script to finish pruning #m_ver_menu!
    // At document_end (t=0ms), the server HTML template briefly lists all 19 default <li>s
    // and prunes unauthorized menus ~1s later once permissions hydrate.
    async function readSidebarWhenReady(maxMs = 6000) {
        if (document.readyState !== 'complete') {
            await new Promise(res => {
                window.addEventListener('load', res, { once: true });
                setTimeout(res, 2000);
            });
        }
        // Let React/Metronic permission pruning settle (~1.4s after load)
        await new Promise(r => setTimeout(r, 1500));
        const t0 = Date.now();
        let res = readSidebar();
        while (res.groups.length === 0 && Date.now() - t0 < maxMs) {
            await new Promise(r => setTimeout(r, 250));
            res = readSidebar();
        }
        return res;
    }

    // Identify the logged-in user / outlet / FY from the top bar so different logins on
    // the same browser never collide and automatically get their own first-run setup!
    function readSessionIdentity(sidebarHash) {
        let userLabel = '';
        const profSelectors = [
            '.m-topbar__username', '.m-card-user__name', '.m-card-user__email',
            '.m-nav__item--user-profile', '[class*="user-profile" i]', 'header'
        ];
        for (const sel of profSelectors) {
            const el = document.querySelector(sel);
            if (el) {
                const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
                if (t && t.length >= 2 && t.length <= 60) { userLabel = t; break; }
            }
        }
        const bodyHeader = (document.querySelector('.m-header, header')?.innerText || '').replace(/\s+/g, ' ');
        const fyMatch = bodyHeader.match(/\bFY\s*\d{4}\s*-\s*\d{4}\b/i);
        const fy = fyMatch ? fyMatch[0].trim() : '';
        // Key combines host + sidebar permissions hash + user snippet so switching users
        // (e.g. Owner -> Store Manager -> Cashier) immediately triggers each user's profile!
        const userKey = `${location.host}::${quickHash((userLabel || 'u') + '|' + sidebarHash)}`;
        return { userKey, userLabel: userLabel.slice(0, 40), fy };
    }

    function classifyPersona(routes, groups) {
        const has = (prefix) => routes.some(r => r === prefix || r.startsWith(prefix + '/'));
        const hasAny = (...prefixes) => prefixes.some(has);

        const canUsers    = hasAny('/users/user-roles', '/userrole', '/employee');
        const canSettings = hasAny('/setting', '/settingnew', '/prefix', '/tax');
        const canBranch   = has('/branch');
        const canPurchase = has('/purchase');
        const canSales    = has('/sales');
        const canPOS      = hasAny('/pos', '/report/pos', '/salesregister');
        const canItems    = hasAny('/item', '/product', '/inventorytracking');
        const canTransfer = hasAny('/transfer', '/stocktransfer');
        const canAcct     = hasAny('/chart-of-accounts', '/journalvoucher', '/cr-dr-notes', '/bank-reconciliation');
        const canReports  = has('/report');

        if ((canUsers && canSettings) || groups.length >= 14) return PERSONAS.owner;
        if (canAcct && canReports && !canPOS && !canUsers) return PERSONAS.accountant;
        if (canPurchase && canItems && !canSales && !canPOS) return PERSONAS.purchase;
        if (canPurchase && canSales && (canItems || canTransfer) && !canSettings && !canUsers) return PERSONAS.manager;
        if ((canPOS || canSales) && !canPurchase && !canSettings && !canUsers && !canReports) return PERSONAS.cashier;
        if (canPurchase && canSales) return PERSONAS.manager;
        if (canPOS || canSales) return PERSONAS.cashier;
        return PERSONAS.custom;
    }

    // Check if a target route is permitted by the user's scanned sidebar
    function checkRouteAccess(targetPath, profile) {
        if (!profile || !Array.isArray(profile.allowedRoutes) || profile.allowedRoutes.length < 2) {
            return { allowed: true };
        }
        if (profile.personaId === 'owner' && (profile.menuGroups || []).length >= 14) {
            return { allowed: true };
        }
        const clean = String(targetPath || '').split('?')[0].replace(/\/+$/, '') || '/';
        if (clean === '/' || clean === '/changepassword') return { allowed: true };

        // Map creation/detail subpaths back to their base sidebar path
        const equivalences = [
            ['/item', ['/product']],
            ['/transfer', ['/stocktransfer', '/stocktransferrequest']],
            ['/transactions', ['/receipt', '/payment']],
            ['/users/user-roles', ['/userrole']],
            ['/report', ['/accountreport']],
        ];
        const candidates = [clean];
        for (const [canon, aliases] of equivalences) {
            if (clean.startsWith(canon) || aliases.some(a => clean.startsWith(a))) {
                candidates.push(canon, ...aliases);
            }
        }

        const isReportHub = clean === '/report' || clean.startsWith('/accountreport');
        const hasReportMenu = (profile.menuGroups || []).some(g => /report/i.test(g));
        const ok = isReportHub
            ? hasReportMenu
            : profile.allowedRoutes.some(ar =>
                candidates.some(c => c === ar || c.startsWith(ar + '/') || (c !== '/report' && ar.startsWith(c + '/')))
            );
        if (ok) return { allowed: true };

        const pObj = PERSONAS[profile.personaId] || PERSONAS.custom;
        const avail = (profile.menuGroups || []).slice(0, 6).join(', ') || 'your assigned modules';
        return {
            allowed: false,
            personaLabel: pObj.label,
            availableSummary: avail,
        };
    }

    function filterChipsForProfile(chips, profile) {
        if (!Array.isArray(chips)) return [];
        if (!profile || !Array.isArray(profile.allowedRoutes) || profile.allowedRoutes.length < 2) return chips;
        return chips.filter(c => {
            if (profile.personaId === 'cashier' && /supplier/i.test(c.l || '')) return false;
            if (!c.r) return true;
            return checkRouteAccess(c.r, profile).allowed;
        });
    }

    function getPersonaChips(profile) {
        const p = (profile && PERSONAS[profile.personaId]) || PERSONAS.owner;
        const filtered = filterChipsForProfile(p.chips, profile);
        return filtered.length ? filtered : PERSONAS.custom.chips;
    }

    // ── Deep Account Intelligence & Habit-Loop Engine (v18.2) ────────────────
    // Captures real products, contacts (Company <-> Person aliases!), outlets, KPIs,
    // and clicks/time saved from the pages & session endpoints the user already accesses.
    const CLICK_SAVINGS = {
        PurchaseOrder: [22, 90], SalesInvoice: [22, 90], SupplierBill: [22, 90], MaterialInward: [18, 75],
        Receipt: [18, 75], Payment: [18, 75], StockTransfer: [16, 70], StockTransferRequest: [14, 60],
        Product: [18, 80], Contact: [14, 55], Employee: [16, 65], UserRole: [20, 85],
        PartyBalance: [8, 30], StockQuery: [7, 25], PageQA: [8, 30], Report: [9, 35], Setting: [10, 40],
    };

    function parseContactsFromDom(intel) {
        if (!/^\/contact/i.test(location.pathname)) return false;
        let changed = false;
        const ph = (document.querySelector('.custom-toolbar-revamp-container input.search-input')?.placeholder || '').toLowerCase();
        const isSupp = ph.includes('supplier');
        for (const tr of document.querySelectorAll('table tbody tr')) {
            const cells = [...tr.cells].map(td => (td.innerText || '').trim());
            if (cells.length < 5) continue;
            // Column 2 on /contact has: "<Avatar>\n<Primary Name>\n<Secondary Company/Person - City>"
            const lines = (tr.cells[2]?.innerText || '').split('\n').map(s => s.trim()).filter(Boolean)
                .filter(s => !/^[A-Z0-9]{1,2}$/.test(s));
            if (!lines.length) continue;
            const line0 = lines[0];
            const line1 = (lines[1] || '').split(' - ')[0].trim();
            const mobMatch = (tr.innerText || '').match(/\b([6-9]\d{9})\b/);
            const amtMatch = (tr.innerText || '').match(/₹\s*([\d,]+(?:\.\d+)?)/);
            const due = amtMatch ? parseFloat(amtMatch[1].replace(/,/g, '')) : null;

            const person  = isSupp ? (line1 || line0) : line0;
            const company = isSupp ? line0 : (line1 && !/kurumbapet|ahmedabad|surat|mumbai|pune|delhi/i.test(line1) ? line1 : '');
            const key = (company || person).toLowerCase();
            if (!key || key.length < 2) continue;

            const existingIdx = intel.contacts.findIndex(c => (c.company || c.person).toLowerCase() === key);
            const entry = {
                person: person.slice(0, 45),
                company: company.slice(0, 50),
                display: company ? `${person} (${company})` : person,
                type: isSupp ? 'supplier' : 'customer',
                mobile: mobMatch ? mobMatch[1] : '',
                due: isFinite(due) ? due : null,
            };
            if (existingIdx >= 0) intel.contacts[existingIdx] = { ...intel.contacts[existingIdx], ...entry };
            else if (intel.contacts.length < 120) intel.contacts.push(entry);
            changed = true;
        }
        return changed;
    }

    function parseProductsFromDom(intel) {
        if (!/^\/item\b|^\/product\b/i.test(location.pathname)) return false;
        let changed = false;
        const table = document.querySelector('table');
        if (!table || !table.tHead) return false;
        const heads = [...table.tHead.rows[0].cells].map(c => (c.innerText || '').replace(/\s+/g, ' ').trim());
        const iName = heads.findIndex(h => /^(product|name)/i.test(h));
        const iCode = heads.findIndex(h => /item\s*code/i.test(h));
        const iQty  = heads.findIndex(h => /on\s*hand|qty|stock/i.test(h));
        const iSp   = heads.findIndex(h => /selling/i.test(h));
        if (iName < 0) return false;

        for (const tr of table.querySelectorAll('tbody tr')) {
            const nm = (tr.cells[iName]?.innerText || '').split('\n').map(s => s.trim()).filter(Boolean)
                .filter(s => !/^[A-Z0-9]{1,2}$/.test(s))[0] || '';
            if (!nm || nm.length < 2) continue;
            const code = iCode >= 0 ? (tr.cells[iCode]?.innerText || '').trim() : '';
            const qty  = iQty >= 0 ? parseFloat((tr.cells[iQty]?.innerText || '').replace(/[^\d.\-]/g, '')) : null;
            const sp   = iSp >= 0 ? (tr.cells[iSp]?.innerText || '').trim() : '';
            const idx  = intel.products.findIndex(p => p.name.toLowerCase() === nm.toLowerCase());
            const item = { name: nm.slice(0, 50), code, stock: isFinite(qty) ? qty : null, price: sp };
            if (idx >= 0) intel.products[idx] = { ...intel.products[idx], ...item };
            else if (intel.products.length < 120) intel.products.push(item);
            changed = true;
        }
        return changed;
    }

    function parseBranchesAndDashboardFromDom(intel) {
        let changed = false;
        if (/^\/branch/i.test(location.pathname)) {
            for (const el of document.querySelectorAll('table tbody tr, [class*="card" i] h4, [class*="location" i]')) {
                const m = (el.innerText || '').match(/\b([A-Z][A-Za-z0-9 &'-]{2,32}\s+(?:Branch|Franchise|Outlet|Store))\b/);
                if (m && !intel.outlets.includes(m[1].trim()) && intel.outlets.length < 30) {
                    intel.outlets.push(m[1].trim());
                    changed = true;
                }
            }
        }
        if (/^\/dashboard/i.test(location.pathname)) {
            for (const tile of document.querySelectorAll('[role="button"][aria-label*=": "]')) {
                const al = tile.getAttribute('aria-label') || '';
                const [k, v] = al.split(':').map(s => (s || '').trim());
                if (/^total sales$/i.test(k) && v) { intel.kpis.totalSales = v; changed = true; }
                if (/^stock value$/i.test(k) && v) { intel.kpis.stockValue = v; changed = true; }
                if (/^cash in hand$/i.test(k) && v) { intel.kpis.cashInHand = v; changed = true; }
            }
        }
        return changed;
    }

    async function loadAccountIntel() {
        const key = `vasyAccountIntel::${location.host}`;
        try {
            const st = await chrome.storage.local.get([key]);
            if (st && st[key]) return st[key];
        } catch (e) {}
        return { host: location.host, contacts: [], products: [], outlets: [], kpis: {}, updatedAt: 0 };
    }

    async function saveAccountIntel(intel) {
        const key = `vasyAccountIntel::${location.host}`;
        intel.updatedAt = Date.now();
        try { await chrome.storage.local.set({ [key]: intel, vasyLatestIntel: intel }); } catch (e) {}
        return intel;
    }

    // Passively harvests visible account entities whenever the user visits a page
    async function observeLiveAccountDom() {
        const intel = await loadAccountIntel();
        const c1 = parseContactsFromDom(intel);
        const c2 = parseProductsFromDom(intel);
        const c3 = parseBranchesAndDashboardFromDom(intel);
        if (c1 || c2 || c3) await saveAccountIntel(intel);
        return intel;
    }

    // Lightweight background store vocabulary & account intelligence seeder (cached 12h)
    async function seedStoreVocabulary(allowedRoutes) {
        const cacheKey = `vasyVocab::${location.host}`;
        const intel = await observeLiveAccountDom();

        const can = (p) => !allowedRoutes.length || allowedRoutes.some(r => r.startsWith(p));
        // Session-cookie-friendly endpoints (legacy Select2 & vector search work without Bearer JWT!)
        if (can('/contact') && intel.contacts.length < 8) {
            for (const type of ['customers', 'suppliers']) {
                try {
                    const r = await fetch(`/contact/${type}/find/select/json`, {
                        method: 'POST', credentials: 'include',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Requested-With': 'XMLHttpRequest' },
                        body: 'contactname=a&page=1'
                    });
                    if (r.ok) {
                        const j = await r.json();
                        for (const it of (j.items || []).slice(0, 25)) {
                            const txt = String(it.text || '').replace(/\s+/g, ' ').trim();
                            if (txt.length >= 3 && !intel.contacts.some(c => c.display === txt)) {
                                intel.contacts.push({ person: txt, company: '', display: txt, type: type === 'suppliers' ? 'supplier' : 'customer', mobile: it.mobNo || '', due: null });
                            }
                        }
                    }
                } catch (e) {}
            }
        }
        if (can('/item') && intel.products.length < 8) {
            try {
                const r = await fetch('/product/vector/search', {
                    method: 'POST', credentials: 'include',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Requested-With': 'XMLHttpRequest' },
                    body: 'q=a'
                });
                if (r.ok) {
                    const j = await r.json();
                    for (const it of (j.items || j.data || []).slice(0, 25)) {
                        const nm = String(it.productName || it.name || it.text || '').trim();
                        if (nm.length >= 3 && !intel.products.some(p => p.name.toLowerCase() === nm.toLowerCase())) {
                            intel.products.push({ name: nm, code: it.itemCode || '', stock: it.qty ?? null, price: it.sellingPrice || '' });
                        }
                    }
                }
            } catch (e) {}
        }
        await saveAccountIntel(intel);

        const prodNames = intel.products.map(p => p.name);
        const partyNames = [];
        for (const c of intel.contacts) {
            if (c.person) partyNames.push(c.person);
            if (c.company) partyNames.push(c.company);
        }
        const out = {
            ts: Date.now(),
            products: [...new Set(prodNames)].slice(0, 70),
            parties:  [...new Set(partyNames)].slice(0, 90),
            outlets:  [...new Set(intel.outlets)].slice(0, 30),
            terms:    [...new Set([...prodNames, ...partyNames, ...intel.outlets])].slice(0, 140),
            intel,
        };
        try { await chrome.storage.local.set({ [cacheKey]: out }); } catch (e) {}
        return out;
    }

    // Smart Entity & Company->Person Alias Grounding before dispatching a task!
    // Example: On /transactions/new, searching "PixelWorld" fails because VasyERP's
    // transaction party API searches primary contact name ("Karan Joshi"). Grounding
    // resolves "PixelWorld" -> "Karan Joshi" automatically using captured accountIntel!
    function groundFieldsWithIntel(entity, fields, intel) {
        if (!fields || !intel) return { fields, note: '' };
        const out = { ...fields };
        const notes = [];
        const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

        // 1) Resolve Company <-> Contact Person on Receipt / Payment / SalesInvoice
        if (['Receipt', 'Payment', 'SalesInvoice', 'SalesOrder', 'SalesEstimate'].includes(entity)) {
            const keyField = ['partyName', 'customerName', 'supplierName'].find(k => out[k]);
            if (keyField && Array.isArray(intel.contacts) && intel.contacts.length) {
                const q = norm(out[keyField]);
                if (q.length >= 4) {
                    const hit = intel.contacts.find(c =>
                        (c.company && norm(c.company).includes(q)) ||
                        (c.person && norm(c.person) === q)
                    );
                    // /transactions/new requires contact person name for customers when company != person
                    if (hit && entity === 'Receipt' && hit.person && hit.company && norm(out[keyField]) !== norm(hit.person)) {
                        notes.push(`Matched <b>${out[keyField]}</b> → <b>${hit.person}</b>`);
                        out[keyField] = hit.person;
                    }
                }
            }
        }

        // 2) Expand short unambiguous branch nickname ("Surat" -> "VoltEdge Surat Branch")
        if (['StockTransfer', 'StockTransferRequest'].includes(entity) && (out.toLocation || out.toBranch)) {
            const locKey = out.toLocation ? 'toLocation' : 'toBranch';
            const q = norm(out[locKey]);
            if (q.length >= 3 && Array.isArray(intel.outlets) && intel.outlets.length) {
                const matches = intel.outlets.filter(o => norm(o).includes(q));
                if (matches.length === 1 && norm(matches[0]) !== q) {
                    out[locKey] = matches[0];
                }
            }
        }

        // 3) Expand short unambiguous product name ("NovaPhone" -> "NovaPhone X1 128GB")
        if (out.itemName && Array.isArray(intel.products) && intel.products.length) {
            const q = norm(out.itemName);
            if (q.length >= 4) {
                const matches = intel.products.filter(p => norm(p.name).includes(q) || (p.code && norm(p.code) === q));
                if (matches.length === 1 && norm(matches[0].name) !== q) {
                    out.itemName = matches[0].name;
                }
            }
        }
        return { fields: out, note: notes.join(' · ') };
    }

    // Track clicks & seconds saved so users feel the daily value over traditional clicking!
    async function recordTaskSavings(entity) {
        const [clicks, secs] = CLICK_SAVINGS[entity] || [10, 40];
        let stats = { tasks: 0, clicks: 0, secs: 0 };
        try {
            const st = await chrome.storage.local.get(['vasyRoiStats']);
            if (st && st.vasyRoiStats) stats = st.vasyRoiStats;
        } catch (e) {}
        stats.tasks  = (stats.tasks || 0) + 1;
        stats.clicks = (stats.clicks || 0) + clicks;
        stats.secs   = (stats.secs || 0) + secs;
        try { await chrome.storage.local.set({ vasyRoiStats: stats }); } catch (e) {}
        return { addedClicks: clicks, addedSecs: secs, totalClicks: stats.clicks, totalMins: Math.max(1, Math.round(stats.secs / 60)), totalTasks: stats.tasks };
    }

    // Build 1-tap Next-Step Follow-Up Chips after a task finishes (filtered to user's role!)
    function getNextStepFollowUps(entity, fields, resultMsg, profile) {
        const f = fields || {};
        const plain = String(resultMsg || '').replace(/<[^>]*>/g, '');
        const cands = [];

        if (entity === 'PartyBalance') {
            const amtM = plain.match(/₹\s*([\d,]+(?:\.\d+)?)/);
            const amt  = amtM ? Math.round(parseFloat(amtM[1].replace(/,/g, ''))) : null;
            const party = (f.partyName || '').split('#')[0].trim();
            if (amt && amt > 0 && party) {
                if (/owes you/i.test(plain)) {
                    cands.push({ label: `💰 Collect ₹${amt} UPI`, value: `collect ${amt} from ${party} upi`, r: '/transactions' });
                    cands.push({ label: `💵 Collect ₹${amt} Cash`, value: `collect ${amt} from ${party} cash`, r: '/transactions' });
                } else if (/you owe/i.test(plain)) {
                    cands.push({ label: `💸 Pay ₹${amt} NEFT`, value: `pay ${amt} to ${party} neft`, r: '/transactions' });
                }
            }
        } else if (entity === 'StockQuery' && f.itemName) {
            if (/out of stock|\b0 in stock/i.test(plain)) {
                cands.push({ label: `🛒 Raise PO for ${f.itemName}`, value: `create purchase order for ${f.itemName}`, r: '/purchase/order' });
                cands.push({ label: `📋 Request Stock`, value: `create stock transfer request for ${f.itemName}`, r: '/transfer' });
            } else {
                cands.push({ label: `🧾 Invoice ${f.itemName}`, value: `create sales invoice for ${f.itemName}`, r: '/sales/invoice' });
                cands.push({ label: `🚚 Transfer to Branch`, value: `stock transfer 1 ${f.itemName} to `, r: '/transfer' });
            }
        } else if (entity === 'Contact' && (f.firstName || f.companyName)) {
            const nm = [f.firstName, f.lastName].filter(Boolean).join(' ').trim() || f.companyName;
            if ((f.contactType || 'Customer').toLowerCase() === 'supplier') {
                cands.push({ label: `🛒 Create PO for ${nm}`, value: `create purchase order for ${nm}`, r: '/purchase/order' });
            } else {
                cands.push({ label: `🧾 Create Invoice for ${nm}`, value: `create sales invoice for ${nm}`, r: '/sales/invoice' });
            }
        } else if (entity === 'Receipt' || entity === 'Payment') {
            const p = f.partyName || f.customerName || f.supplierName;
            cands.push({ label: `🖨️ Print Voucher`, value: `print this`, r: null });
            if (p) cands.push({ label: `💵 Check ${p} Balance`, value: `how much does ${p} owe`, r: '/contact' });
        } else if (entity === 'StockTransfer') {
            cands.push({ label: `🚚 Open Transfers List`, value: `open stock transfers`, r: '/transfer' });
            if (f.itemName) cands.push({ label: `📦 Check Remaining Stock`, value: `stock of ${f.itemName}`, r: '/item' });
        }

        return cands.filter(c => !c.r || checkRouteAccess(c.r, profile).allowed).slice(0, 3);
    }

    async function formatAccountSummaryHtml(profile) {
        const intel = await observeLiveAccountDom();
        let stats = { tasks: 0, clicks: 0, secs: 0 };
        try { const st = await chrome.storage.local.get(['vasyRoiStats']); if (st?.vasyRoiStats) stats = st.vasyRoiStats; } catch (e) {}

        const role = profile ? `${profile.personaEmoji} <b>${profile.personaLabel}</b> (${profile.moduleCount || 0} menus${profile.fy ? ' · ' + profile.fy : ''})` : '<b>Active Session</b>';
        const topProds = intel.products.slice(0, 4).map(p => `${p.name}${p.stock != null ? ` (${p.stock})` : ''}`).join(' · ') || 'Visit Products once to index';
        const dueParties = intel.contacts.filter(c => c.due && c.due > 0).slice(0, 3)
            .map(c => `${c.company || c.person}: ₹${Number(c.due).toLocaleString('en-IN')}`).join(' · ');
        const topParties = dueParties || intel.contacts.slice(0, 4).map(c => c.company || c.person).join(' · ') || 'Visit Contacts once to index';
        const outlets = intel.outlets.slice(0, 3).join(' · ');
        const mins = Math.max(1, Math.round((stats.secs || 0) / 60));

        return `🧠 <b>What Vasy Knows About Your Store</b> <small style="opacity:.75">(stored 100% locally in Chrome)</small><br><br>` +
            `• <b>Your Login:</b> ${role}<br>` +
            `• <b>Indexed Products (${intel.products.length}):</b> ${topProds}<br>` +
            `• <b>Indexed Contacts (${intel.contacts.length}):</b> ${topParties}<br>` +
            (outlets ? `• <b>Branches / Franchises:</b> ${outlets}<br>` : '') +
            (intel.kpis?.totalSales ? `• <b>Last Seen Dashboard Sales:</b> ${intel.kpis.totalSales}<br>` : '') +
            `• <b>Your Effort Saved:</b> ⚡ <b>${stats.clicks || 0} manual clicks</b> (~${stats.tasks ? mins + ' min' : '0 min'} across ${stats.tasks || 0} tasks)<br><br>` +
            `<small style="opacity:.75">Vasy uses this to resolve nicknames (like company ↔ contact person), speed up voice recognition, and suggest 1-tap next steps.</small>`;
    }

    // Spoken Hinglish & Indian number normalizer for voice transcripts
    // e.g. "karan joshi se paanch hazaar upi" -> "karan joshi se 5000 upi"
    function normalizeSpokenNumbers(raw) {
        if (!raw) return raw;
        let s = String(raw);
        const COMPOUNDS = [
            [/\bdedh\s+lakh\b/gi, '150000'],
            [/\bdhai\s+lakh\b/gi, '250000'],
            [/\bdedh\s+haza+r\b/gi, '1500'],
            [/\bdhai\s+haza+r\b/gi, '2500'],
            [/\bdedh\s+sau\b/gi, '150'],
            [/\bdhai\s+sau\b/gi, '250'],
        ];
        for (const [re, val] of COMPOUNDS) s = s.replace(re, val);

        const SMALL = {
            ek: 1, one: 1, do: 2, two: 2, teen: 3, three: 3, char: 4, chaar: 4, four: 4,
            paanch: 5, panch: 5, five: 5, chhe: 6, che: 6, six: 6, saat: 7, seven: 7,
            aath: 8, eight: 8, nau: 9, nine: 9, das: 10, ten: 10, gyarah: 11, barah: 12,
            pandrah: 15, bees: 20, पच्चीस: 25, pachis: 25, pachees: 25, tees: 30,
            chalis: 40, chaalees: 40, pachaas: 50, pachas: 50, saath: 60, sattar: 70,
            assi: 80, nabbe: 90,
        };
        const smallRe = Object.keys(SMALL).join('|');
        // "<small> hazaar" / "<small> sau" / "<number> lakh"
        s = s.replace(new RegExp(`\\b(${smallRe}|\\d+(?:\\.\\d+)?)\\s*(lakh|lac|lakhs)\\b`, 'gi'),
            (_, n) => String(Math.round((SMALL[n.toLowerCase()] || parseFloat(n)) * 100000)));
        s = s.replace(new RegExp(`\\b(${smallRe}|\\d+(?:\\.\\d+)?)\\s*(haza+r|thousand)\\b`, 'gi'),
            (_, n) => String(Math.round((SMALL[n.toLowerCase()] || parseFloat(n)) * 1000)));
        s = s.replace(new RegExp(`\\b(${smallRe}|\\d+)\\s*(sau|hundred)\\b`, 'gi'),
            (_, n) => String(Math.round((SMALL[n.toLowerCase()] || parseFloat(n)) * 100)));
        // Standalone Hindi number words before product/unit/currency cues
        s = s.replace(new RegExp(`\\b(ek|do|teen|chaar|paanch|panch|chhe|saat|aath|nau|das|bees|pachaas)\\b(?=\\s+(?:pcs?|qty|nova|pulse|zap|armor|rupay|rupees?|rs\\b|upi|cash))`, 'gi'),
            (_, w) => String(SMALL[w.toLowerCase()] || w));
        return s;
    }

    // Score multiple Web Speech alternatives against ERP commands + store vocabulary
    function pickBestTranscript(alternatives, vocabTerms = []) {
        if (!alternatives || !alternatives.length) return '';
        if (alternatives.length === 1) return normalizeSpokenNumbers(alternatives[0].transcript || '');

        const ERP_CUES = /\b(create|add|new|open|stock|balance|owe|kitna|bacha|baaki|baki|invoice|bill|purchase|order|transfer|collect|pay|upi|cash|neft|customer|supplier|product|sales|today|aaj|print|report|gst|profit)\b/gi;
        const norm = x => String(x || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const vNorms = (vocabTerms || []).map(norm).filter(x => x.length >= 4);

        let bestTxt = alternatives[0].transcript || '';
        let bestScore = -1e9;
        alternatives.forEach((alt, idx) => {
            const raw = String(alt.transcript || '').trim();
            if (!raw) return;
            let score = (typeof alt.confidence === 'number' ? alt.confidence * 10 : 5) - idx * 0.6;
            const cueHits = (raw.match(ERP_CUES) || []).length;
            score += cueHits * 2.5;
            const rn = norm(raw);
            for (const v of vNorms) {
                if (rn.includes(v)) score += 4.0;
            }
            if (score > bestScore) { bestScore = score; bestTxt = raw; }
        });
        return normalizeSpokenNumbers(bestTxt);
    }

    // Full workspace scan + persistence
    async function scanAndSaveWorkspace(overridePersonaId) {
        const { routes, groups } = await readSidebarWhenReady();
        const sidebarHash = quickHash(groups.join('|') + '::' + routes.join('|'));
        const { userKey, userLabel, fy } = readSessionIdentity(sidebarHash);
        const autoPersona = classifyPersona(routes, groups);
        const chosen = (overridePersonaId && PERSONAS[overridePersonaId]) ? PERSONAS[overridePersonaId] : autoPersona;

        const profile = {
            userKey,
            host: location.host,
            userLabel,
            fy,
            sidebarHash,
            allowedRoutes: routes,
            menuGroups: groups,
            moduleCount: groups.length || routes.length,
            personaId: chosen.id,
            autoPersonaId: autoPersona.id,
            personaLabel: chosen.label,
            personaShort: chosen.short,
            personaEmoji: chosen.emoji,
            personaTagline: chosen.tagline,
            lowSpec: isLowSpecMachine(),
            scannedAt: Date.now(),
            version: '18.2.0',
        };

        try {
            const storeObj = await chrome.storage.local.get(['vasyProfilesByKey']);
            const map = (storeObj && storeObj.vasyProfilesByKey) || {};
            map[userKey] = profile;
            await chrome.storage.local.set({
                vasyProfilesByKey: map,
                vasyActiveProfile: profile,
            });
        } catch (e) {}
        return profile;
    }

    async function loadOrDetectProfile() {
        const { routes, groups } = await readSidebarWhenReady();
        const sidebarHash = quickHash(groups.join('|') + '::' + routes.join('|'));
        const { userKey } = readSessionIdentity(sidebarHash);
        try {
            const st = await chrome.storage.local.get(['vasyProfilesByKey']);
            const map = (st && st.vasyProfilesByKey) || {};
            const existing = map[userKey];
            if (existing && existing.sidebarHash === sidebarHash && groups.length > 0) {
                await chrome.storage.local.set({ vasyActiveProfile: existing });
                return { profile: existing, isFirstRun: false };
            }
        } catch (e) {}
        const profile = await scanAndSaveWorkspace(null);
        return { profile, isFirstRun: groups.length > 0 };
    }

    function formatRoleTipsHtml(profile) {
        const p = (profile && PERSONAS[profile.personaId]) || PERSONAS.owner;
        return `<b>${p.emoji} Smart Tips for ${p.label}</b>` +
            (profile && profile.moduleCount ? ` <small style="opacity:.75">(${profile.moduleCount} active menus on your login)</small>` : '') +
            `<br><br>` +
            p.tips.map(t => `• ${t}`).join('<br><br>') +
            `<br><br><small style="opacity:.75">Want to watch the 75s video tour again? Open <b>⚙️ Settings → Watch Setup & Tour Video</b>.</small>`;
    }

    // Reset cached profile & store vocabulary for this tenant and re-scan afresh
    async function resetAndRescanWorkspace(overridePersonaId) {
        const cacheKey = `vasyVocab::${location.host}`;
        try {
            const st = await chrome.storage.local.get(['vasyProfilesByKey', 'vasyActiveProfile']);
            const map = (st && st.vasyProfilesByKey) || {};
            for (const k of Object.keys(map)) {
                if (k.startsWith(location.host + '::')) delete map[k];
            }
            await chrome.storage.local.remove([cacheKey, 'vasyActiveProfile']);
            await chrome.storage.local.set({ vasyProfilesByKey: map });
        } catch (e) {}
        const prof = await scanAndSaveWorkspace(overridePersonaId || null);
        return prof;
    }

    window.__vasyProfiler = {
        VIDEO_LINKS,
        PERSONAS,
        isLowSpecMachine,
        readSidebar,
        classifyPersona,
        checkRouteAccess,
        filterChipsForProfile,
        getPersonaChips,
        seedStoreVocabulary,
        normalizeSpokenNumbers,
        pickBestTranscript,
        scanAndSaveWorkspace,
        resetAndRescanWorkspace,
        loadOrDetectProfile,
        formatRoleTipsHtml,
        observeLiveAccountDom,
        loadAccountIntel,
        groundFieldsWithIntel,
        recordTaskSavings,
        getNextStepFollowUps,
        formatAccountSummaryHtml,
    };
})();
