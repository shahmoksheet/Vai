// © 2026 Moksheet Shah. All rights reserved. Shared for viewing only — no copying, modification or redistribution without written permission. See LICENSE.
'use strict';

(async function () {
    const $ = id => document.getElementById(id);
    try { $('ver').textContent = 'v' + chrome.runtime.getManifest().version; } catch (e) {}

    // Load video links + active user profile
    const st = await chrome.storage.local.get(['vasyActiveProfile', 'vasyVideoLinks']);
    const prof = st && st.vasyActiveProfile;
    const links = (st && st.vasyVideoLinks) || {};
    const hostedUrl = links.setupVideoUrl || links.setupEmbedUrl || 'https://files.catbox.moe/zugozy.mp4';
    const localSrc  = chrome.runtime.getURL('media/setup-walkthrough.mp4');
    const previewSrc = chrome.runtime.getURL('media/setup-preview.mp4');

    const vid = $('tourVideo');
    const hostedLink = $('hostedLink');
    hostedLink.href = hostedUrl;
    // Play instant bundled 720p HD walkthrough locally with zero buffering, while offering
    // the direct hosted 1080p link & remote fallback if local media is ever stripped!
    vid.src = localSrc;
    vid.addEventListener('error', () => {
        if (vid.src !== hostedUrl) vid.src = hostedUrl;
        else if (vid.src !== previewSrc) vid.src = previewSrc;
    }, { once: true });

    document.querySelectorAll('.ch-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const t = parseFloat(btn.dataset.t || '0');
            if (isFinite(t)) { vid.currentTime = t; vid.play().catch(() => {}); }
        });
    });

    const EXAMPLES_BY_ROLE = {
        owner: [
            ['Morning Sales & Health (Hinglish or English)', '"aaj ka sale kitna hua" · "how healthy is my business"'],
            ['Instant Party Balances', '"how much does Apex Tech Distributors owe"'],
            ['Inter-Branch Stock Transfer', '"stock transfer 2 NovaPhone X1 128GB to VoltEdge Surat Branch"'],
            ['Settings & Reports', '"open transfer settings" · "open profit and loss report"'],
        ],
        manager: [
            ['Check Live Stock', '"stock of NovaPhone X1 128GB"'],
            ['Send Stock to Branch/Franchise', '"stock transfer 2 ZapCharge 65W GaN Charger to VoltEdge Surat Branch"'],
            ['Raise a Purchase Order', '"create purchase order for Apex Tech Distributors 5 PulseBuds Pro Earbuds at 1400"'],
            ['Sales & Outstanding Reports', '"open sales summary report"'],
        ],
        cashier: [
            ['Record UPI or Cash Receipt in ~9s', '"collect 5000 from Karan Joshi upi"'],
            ['Add Walk-in Customer', '"add customer Rahul Sharma 9825012345"'],
            ['Create Sales Invoice', '"create sales invoice for Aarav Shah 1 ZapCharge 65W GaN Charger"'],
            ['Check Customer Due', '"how much does Karan Joshi owe"'],
        ],
        purchase: [
            ['1-Line Purchase Order', '"create purchase order for Apex Tech Distributors 10 NovaPhone X1 128GB at 18000"'],
            ['Check Stock on Hand', '"stock of NovaPhone X1 128GB"'],
            ['Check Supplier Payable', '"how much does Apex Tech Distributors owe"'],
        ],
        accountant: [
            ['Record Customer Receipt / Supplier Payment', '"collect 5000 from Karan Joshi upi"'],
            ['Bank Reconciliation', '"open bank reconciliation"'],
            ['Financial & GST Reports', '"open profit and loss report" · "open gstr 1 report"'],
        ],
    };

    if (prof) {
        $('roleBadge').textContent = `${prof.personaEmoji || '✨'} ${prof.personaLabel || 'Workspace Ready'} · ${prof.moduleCount || 0} menus active`;
        $('roleTitle').textContent = `Personalized for ${prof.personaLabel}`;
        $('roleDesc').textContent = prof.personaTagline || $('roleDesc').textContent;
        $('statusPill').textContent = `✓ Set up for ${prof.personaShort || prof.personaLabel}${prof.host ? ' · ' + prof.host : ''}`;
    }

    const list = EXAMPLES_BY_ROLE[(prof && prof.personaId) || 'owner'] || EXAMPLES_BY_ROLE.owner;
    const box = $('roleCommands');
    box.innerHTML = list.map(([title, code]) =>
        `<div class="cmd-item"><b>${title}</b><code>${code}</code></div>`
    ).join('');

    $('backToErpBtn').addEventListener('click', () => {
        chrome.runtime.sendMessage({ action: 'console_focus_erp' }).catch(() => {});
        window.close();
    });
})();
