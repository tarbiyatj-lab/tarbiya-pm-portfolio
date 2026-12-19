(() => {
  // 1. Six Distinct Projects for the Rotating Fanned Wheel
  const PROJECTS = [
    {
      id: 'proddaily',
      num: '01',
      shortLabel: 'Teardown App',
      title: 'Daily PM Product Teardown App',
      codename: 'ProdDaily · Live on Vercel',
      heroMetric: '20+',
      metricSub: 'Live teardowns · 60s voice drill',
      cardBg: 'linear-gradient(155deg, #1e3a8a, #172554)',
      cardInk: '#f8fafc',
      cardAccent: '#93c5fd',
      cardTag: 'AI & PRODUCT SENSE',
      problem: 'Transitioning from engineering into product meant I needed daily breadth across consumer and SaaS products for PM product-sense interviews.',
      options: 'Read static PM blogs and books, use passive flashcards, or build an active daily teardown habit with spoken recall.',
      call: 'Built a one-product-a-day web app with an in-browser 60-second audio pitch recorder, Sunday synthesis quiz, and searchable archive.',
      result: '20+ product teardowns live on Vercel across 4 product tracks, used daily for PM interview prep.',
      cta: { label: 'Launch proddaily.vercel.app ↗', href: 'https://proddaily.vercel.app' }
    },
    {
      id: 'azaadi',
      num: '02',
      shortLabel: 'Voice Finance',
      title: 'Voice-First Personal Finance Assistant',
      codename: 'Azaadi · Google AI Studio',
      heroMetric: 'Voice',
      metricSub: 'Plain speech · Zero jargon',
      cardBg: 'linear-gradient(155deg, #c84f2c, #8c2f16)',
      cardInk: '#fffaf5',
      cardAccent: '#fde68a',
      cardTag: 'CONSUMER FINTECH',
      problem: 'In user discovery interviews, everyday savers did not want more finance charts. They froze on intimidating terms like APR spread and hesitated to make basic money decisions.',
      options: 'Build a text-only finance chatbot, a chart-heavy dashboard, or a voice-first plain-language companion.',
      call: 'Built a voice-first AI companion that explains trade-offs in plain speech and runs safety guardrails before replying.',
      result: 'Live voice prototype shipped on Google AI Studio and validated in user discovery sessions.',
      cta: { label: 'Launch Voice App on AI Studio ↗', href: 'https://ai.studio/apps/8779f064-6bbb-4c2a-902a-7927cfefa7a1' }
    },
    {
      id: 'chief',
      num: '03',
      shortLabel: 'Chief of Staff',
      title: 'Personal Multi-Agent Chief of Staff',
      codename: 'Viv, Tara & Thea · 6 Code Gates',
      heroMetric: '6 Gates',
      metricSub: '85 scripts cut to 8 tools',
      cardBg: 'linear-gradient(155deg, #131c18, #090d0b)',
      cardInk: '#f4f6f4',
      cardAccent: '#f4b93b',
      cardTag: 'MULTI-AGENT OS',
      problem: 'Juggling MBA coursework, running the 187-member PM Club, and managing daily inbox triage was taking hours, and standard AI assistants forgot preferences or made quiet mistakes.',
      options: 'Manage everything manually, rely on one giant AI prompt that drifted on long tasks, or split the work across specialist agents backed by strict code checks.',
      call: 'Built a 3-agent personal operating system (Viv to plan, Tara for parallel coursework and replies, read-only Thea to audit) and moved hard rules into 6 code gates, cutting 85 old scripts to 8 tools.',
      result: 'v4 runs daily in two 15 to 20 minute review blocks, stops flawed drafts automatically at Gate 3, and never sends anything without my final approval.'
    },
    {
      id: 'kbc',
      num: '04',
      shortLabel: 'KBC Banking AI',
      title: 'Banking AI Latency & Risk Systems',
      codename: 'KBC · Senior Software Engineer',
      heroMetric: '-25%',
      metricSub: 'KATE AI latency · -12% losses',
      cardBg: 'linear-gradient(155deg, #0f4c5c, #082d38)',
      cardInk: '#f0fdfa',
      cardAccent: '#5eead4',
      cardTag: 'ENTERPRISE BANKING',
      problem: 'KBC\'s customer-facing KATE AI banking assistant felt sluggish due to sequential backend lookups, while legacy insurance pipelines carried EUR 450K+ in GDPR exposure.',
      options: 'Swap the AI model alone, add surface caching without fixing compliance, or redesign the backend data path and risk signals together.',
      call: 'Refactored core service orchestration for parallel execution, shipped automated GDPR masking, and built insurance claim risk scoring.',
      result: '25% faster KATE AI responses (+8% CSAT), 12% lower high-risk claim losses, and EUR 450K+ in GDPR exposure mitigated.'
    },
    {
      id: 'worldline',
      num: '05',
      shortLabel: 'Worldline POS',
      title: 'European POS Partner Scoring & GTM',
      codename: 'Worldline · Product & GTM Strategy',
      heroMetric: '19→4',
      metricSub: '70% value · 20% below ask',
      cardBg: 'linear-gradient(155deg, #1b3b2c, #0f241a)',
      cardInk: '#f4efe6',
      cardAccent: '#f4b93b',
      cardTag: 'PAYMENTS GTM',
      problem: 'Worldline tracked 19 point-of-sale (POS) software partners across 5 European markets in scattered spreadsheets, making partner prioritization and fee renewals slow.',
      options: 'Keep regional teams negotiating case by case, or build one comparable scoring framework across commercial, technical, and regional fit.',
      call: 'Built an LLM-assisted scoring model across all 19 providers and tracked 124 roadmap initiatives across 18 engineering and commercial teams.',
      result: 'Identified 4 partners driving 70% of commercial value and supported a renegotiation 20% below the initial ask. 1st place Worldline x HEC Hackathon (EUR 67B TAM).'
    },
    {
      id: 'more',
      num: '06',
      shortLabel: 'mosAIc & More',
      title: 'Campus AI, Card Networks & Retail Ops',
      codename: 'mosAIc · AMEX · DXC · Sahaay',
      heroMetric: '62%',
      metricSub: 'HEC cohort adoption + 3 tracks',
      cardBg: 'linear-gradient(155deg, #eab338, #c98e1a)',
      cardInk: '#13251c',
      cardAccent: '#1b3226',
      cardTag: 'MORE SHIPPED WORK',
      isCollection: true,
      problem: '',
      options: '',
      call: '',
      result: ''
    }
  ];

  let activeIdx = 0;
  let activeTimers = [];
  let pitchInterval = null;
  let pitchSecs = 60;

  const stage = document.getElementById('wheel-stage');
  const compass = document.getElementById('compass-ring');
  const counter = document.getElementById('wheel-counter');
  const pillsWrap = document.getElementById('wheel-pills');
  const openCenteredBtn = document.getElementById('open-centered-btn');
  const projModal = document.getElementById('modal-project');
  const projEyebrow = document.getElementById('proj-modal-eyebrow');
  const projTitle = document.getElementById('proj-modal-title');
  const projBody = document.getElementById('proj-modal-body');

  const clearInteractiveTimers = () => {
    activeTimers.forEach(clearTimeout);
    activeTimers = [];
    if (pitchInterval) {
      clearInterval(pitchInterval);
      pitchInterval = null;
    }
  };

  const CARD_MOTIFS = {
    proddaily: '<svg class="card-motif" viewBox="0 0 268 356" fill="none"><path d="M0 60H268M0 120H268M0 180H268M0 240H268M0 300H268M67 0V356M134 0V356M201 0V356" stroke="#93c5fd" stroke-width="0.9"/></svg>',
    azaadi: '<svg class="card-motif" viewBox="0 0 268 356" fill="none"><circle cx="210" cy="90" r="46" stroke="#fde68a" stroke-width="1.2"/><circle cx="210" cy="90" r="82" stroke="#fde68a" stroke-width="1"/><circle cx="210" cy="90" r="120" stroke="#fde68a" stroke-width="0.8"/></svg>',
    chief: '<svg class="card-motif" viewBox="0 0 268 356" fill="none"><rect x="160" y="42" width="84" height="5" rx="2.5" fill="#f4b93b"/><rect x="176" y="58" width="68" height="5" rx="2.5" fill="#f4b93b"/><rect x="150" y="74" width="94" height="5" rx="2.5" fill="#f4b93b"/><rect x="168" y="90" width="76" height="5" rx="2.5" fill="#f4b93b"/><rect x="156" y="106" width="88" height="5" rx="2.5" fill="#f4b93b"/><rect x="172" y="122" width="72" height="5" rx="2.5" fill="#f4b93b"/></svg>',
    kbc: '<svg class="card-motif" viewBox="0 0 268 356" fill="none"><path d="M18 84H250M18 104H210M18 124H250" stroke="#5eead4" stroke-width="2" stroke-linecap="round"/><circle cx="230" cy="84" r="5" fill="#5eead4"/><circle cx="195" cy="104" r="5" fill="#5eead4"/><circle cx="230" cy="124" r="5" fill="#5eead4"/></svg>',
    worldline: '<svg class="card-motif" viewBox="0 0 268 356" fill="none"><path d="M0 40C90 40 130 110 268 110M0 70C90 70 130 118 268 118M0 100C90 100 130 126 268 126M0 130C90 130 130 134 268 134M0 160C90 160 130 142 268 142" stroke="#f4b93b" stroke-width="1.3"/></svg>',
    more: '<svg class="card-motif" viewBox="0 0 268 356" fill="none"><rect x="148" y="42" width="44" height="44" rx="6" stroke="#1b3226" stroke-width="1.3"/><rect x="200" y="42" width="44" height="44" rx="6" stroke="#1b3226" stroke-width="1.3"/><rect x="148" y="94" width="44" height="44" rx="6" stroke="#1b3226" stroke-width="1.3"/><rect x="200" y="94" width="44" height="44" rx="6" stroke="#1b3226" stroke-width="1.3"/></svg>'
  };

  // Build fanned wheel cards once
  if (stage) {
    stage.innerHTML = PROJECTS.map(
      (p, idx) => `
      <button type="button" class="fan-card" data-card-idx="${idx}" style="background: ${p.cardBg}; color: ${p.cardInk};">
        ${CARD_MOTIFS[p.id] || ''}
        <div class="flex items-center justify-between text-[10.5px] font-mono-ui uppercase tracking-wider" style="color: ${p.cardAccent};">
          <span>${p.num} · ${p.cardTag}</span>
          <span>&#10022;</span>
        </div>
        <div class="my-auto py-3">
          <p class="font-poster text-5xl sm:text-6xl font-extrabold leading-none mb-2" style="color: ${p.cardAccent};">${p.heroMetric}</p>
          <p class="text-[12px] font-mono-ui opacity-85 mb-4">${p.metricSub}</p>
          <h3 class="font-poster text-xl sm:text-2xl font-bold leading-tight">${p.title}</h3>
        </div>
        <div class="pt-3 text-[11px] font-mono-ui flex items-center justify-between" style="border-top: 1px solid rgba(255,255,255,0.18);">
          <span class="card-footer-label opacity-90 truncate">${p.codename}</span>
          <span class="card-footer-cue font-bold">Open &#8599;</span>
        </div>
      </button>`
    ).join('');

    stage.querySelectorAll('.fan-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-card-idx'));
        if (idx === activeIdx) {
          openProjectModal(idx);
        } else {
          setActive(idx);
        }
      });
    });
  }

  // Build quick jumper pills
  if (pillsWrap) {
    pillsWrap.innerHTML = PROJECTS.map(
      (p, idx) => `<button type="button" data-pill-idx="${idx}" class="px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition">${p.num} · ${p.shortLabel}</button>`
    ).join('');
    pillsWrap.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => setActive(Number(b.getAttribute('data-pill-idx'))));
    });
  }

  // Render bespoke interactive widget for each centered project
  const renderInteractivePanel = (p) => {
    if (p.id === 'proddaily') {
      return `
        <div class="p-5 rounded-xl bg-white border" style="border-color: var(--rule-dark);">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="font-mono-ui text-[10.5px] uppercase tracking-wider font-semibold" style="color: #1d4ed8;">Real Live Teardowns</span>
            <div class="flex gap-1.5">
              <button type="button" class="pd-btn px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer border" data-pd="rippling" style="background: #1d4ed8; color: #fff; border-color: #1d4ed8;">Day 16 · Rippling</button>
              <button type="button" class="pd-btn px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer border" data-pd="shopify" style="background: transparent; color: var(--ink); border-color: var(--rule-dark);">Day 15 · Shopify</button>
              <button type="button" class="pd-btn px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer border" data-pd="cursor" style="background: transparent; color: var(--ink); border-color: var(--rule-dark);">Day 13 · Cursor</button>
            </div>
          </div>
          <p id="pd-headline" class="font-poster text-xl font-bold mb-1" style="color: var(--forest);">Rippling: HR, IT &amp; Finance on one employee graph</p>
          <p id="pd-detail" class="text-[13.5px] leading-relaxed mb-4" style="color: var(--ink-muted);">$350M+ ARR, &gt;130% NRR, $13.5B valuation. Compound startup moat vs. fragmented point solutions.</p>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-3" style="border-top: 1px solid var(--rule-dark);">
            <div class="flex items-center gap-3">
              <span class="font-mono-ui text-xs font-semibold" style="color: var(--ink-muted);">60s Voice Pitch Drill:</span>
              <span id="nora-timer" class="font-mono-ui text-sm font-bold tabular-nums" style="color: #1d4ed8;">01:00</span>
            </div>
            <div class="flex gap-2">
              <button type="button" id="nora-timer-start" class="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border-0" style="background: #1d4ed8; color: #fff;">Start Drill</button>
              <button type="button" id="nora-timer-reset" class="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border" style="background: transparent; border-color: var(--rule-dark);">Reset</button>
              <button type="button" id="pd-embed-toggle" class="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border" style="background: rgba(29,78,216,0.08); border-color: #1d4ed8; color: #1d4ed8;">Live Preview</button>
            </div>
          </div>
          <div id="pd-live-box" class="hidden mt-4 rounded-xl overflow-hidden border" style="height: 280px; border-color: var(--rule-dark);">
            <iframe id="pd-live-iframe" title="ProdDaily Live App" class="w-full h-full border-0"></iframe>
          </div>
        </div>
      `;
    }

    if (p.id === 'azaadi') {
      return `
        <div class="p-5 rounded-xl bg-white border" style="border-color: var(--rule-dark);">
          <p class="font-mono-ui text-[10.5px] uppercase tracking-wider font-semibold mb-2.5" style="color: var(--terracotta);">Test 3 Spoken User Scenarios</p>
          <div class="flex flex-wrap gap-1.5 mb-3.5">
            <button type="button" class="az-btn px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border" data-az="debt" style="background: var(--terracotta); color: #fff; border-color: var(--terracotta);">Credit card debt</button>
            <button type="button" class="az-btn px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border" data-az="cash" style="background: transparent; color: var(--ink); border-color: var(--rule-dark);">Idle savings</button>
            <button type="button" class="az-btn px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border" data-az="salary" style="background: transparent; color: var(--ink); border-color: var(--rule-dark);">First salary</button>
          </div>
          <p id="az-q" class="font-poster text-lg italic mb-2" style="color: var(--terracotta);">"My credit card charges 21.9% APR. Should I empty my savings account today to clear it?"</p>
          <p id="az-a" class="text-[13.5px] leading-relaxed mb-3" style="color: var(--ink);">Keep one month of essential rent and food safe in cash first. Put every euro above that buffer toward the 21.9% balance immediately, because no safe savings account pays anywhere near that rate.</p>
          <p id="az-rule" class="font-mono-ui text-[11px] px-3 py-1.5 rounded-lg inline-block" style="background: rgba(217, 90, 56, 0.1); color: var(--terracotta);">Guardrail: Emergency buffer verified before debt payoff · Zero stock tips</p>
        </div>
      `;
    }

    if (p.id === 'chief') {
      return `
        <div class="p-5 rounded-xl bg-white border" style="border-color: var(--rule-dark);">
          <p class="text-[12.5px] leading-relaxed p-3 rounded-lg mb-3.5" style="background: var(--cream); color: var(--forest);">
            <strong>How a real morning works:</strong> Viv reads my calendar and inbox to draft the day's plan and replies, Tara handles parallel MBA &amp; PM Club tasks, 6 code checks verify every draft, and I approve the final table in 15 minutes.
          </p>

          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div class="flex flex-wrap gap-1.5">
              <button type="button" class="chief-tab px-3 py-1 rounded-full text-xs font-bold cursor-pointer border" data-ctab="gates" style="background: var(--forest); color: var(--cream); border-color: var(--forest);">6-Gate Demo</button>
              <button type="button" class="chief-tab px-3 py-1 rounded-full text-xs font-bold cursor-pointer border" data-ctab="flow" style="background: transparent; color: var(--ink); border-color: var(--rule-dark);">Flowchart</button>
              <button type="button" class="chief-tab px-3 py-1 rounded-full text-xs font-bold cursor-pointer border" data-ctab="roadmap" style="background: transparent; color: var(--ink); border-color: var(--rule-dark);">Roadmap (v1&#8594;Next)</button>
            </div>
            <div class="flex gap-1.5">
              <button type="button" id="c-bad" class="px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer border" style="background: rgba(190,18,60,0.09); border-color: #be123c; color: #be123c;">Test bad draft</button>
              <button type="button" id="c-good" class="px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer border" style="background: rgba(21,128,61,0.09); border-color: #15803d; color: #15803d;">Test good draft</button>
            </div>
          </div>

          <!-- TAB 1: 6-GATE DEMO -->
          <div id="c-panel-gates" class="space-y-1.5">
            <div id="c-sample-box" class="hidden p-2.5 rounded-lg border text-[12px] font-mono-ui mb-2" style="background: var(--cream); border-color: var(--rule-dark); color: var(--ink);"></div>
            <div class="gate-pill" data-ng="1"><span><strong>1. Truth</strong> · Reads live calendar &amp; sent mail (no guessing)</span><span class="nst font-mono-ui text-[10.5px]">IDLE</span></div>
            <div class="gate-pill" data-ng="2"><span><strong>2. Nothing lost</strong> · Clears yesterday's saved items first</span><span class="nst font-mono-ui text-[10.5px]">IDLE</span></div>
            <div class="gate-pill" data-ng="3"><span><strong>3. Draft</strong> · Written from real source + checked by code</span><span class="nst font-mono-ui text-[10.5px]">IDLE</span></div>
            <div class="gate-pill" data-ng="4"><span><strong>4. Right box</strong> · Verifies recipient &amp; clears old draft text</span><span class="nst font-mono-ui text-[10.5px]">IDLE</span></div>
            <div class="gate-pill" data-ng="5"><span><strong>5. Safe send</strong> · Halts if reply box fails (no blank sends)</span><span class="nst font-mono-ui text-[10.5px]">IDLE</span></div>
            <div class="gate-pill" data-ng="6"><span><strong>6. Ready</strong> · All checks pass before I approve final send</span><span class="nst font-mono-ui text-[10.5px]">IDLE</span></div>
            <p id="c-log" class="font-mono-ui text-[11.5px] pt-2" style="color: var(--ink-muted);">Click "Test bad draft" or "Test good draft" to see an example message run through the 6 gates.</p>
          </div>

          <!-- TAB 2: SYSTEM ARCHITECTURE FLOWCHART -->
          <div id="c-panel-flow" class="hidden">
            <svg viewBox="0 0 460 285" class="w-full h-auto" role="img" aria-label="Viv, Tara and Thea architecture flowchart">
              <!-- Top: Inputs -->
              <rect x="120" y="6" width="220" height="32" rx="16" fill="#f4efe6" stroke="#1b3226" stroke-width="1.2"/>
              <text x="230" y="26" text-anchor="middle" font-size="11" font-weight="600" fill="#1b3226">Live Calendar · Inbox · Coursework</text>
              <path d="M180 38V62M280 38V62" stroke="#1b3226" stroke-width="1.4" stroke-dasharray="3 2"/>

              <!-- Middle: Viv & Tara -->
              <rect x="20" y="62" width="185" height="62" rx="10" fill="#1b3226"/>
              <text x="112" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#f4b93b">VIV (Planner)</text>
              <text x="112" y="102" text-anchor="middle" font-size="10" fill="#f4efe6">Plans day &amp; builds</text>
              <text x="112" y="114" text-anchor="middle" font-size="10" fill="#f4efe6">one approval table</text>

              <rect x="255" y="62" width="185" height="62" rx="10" fill="#0f4c5c"/>
              <text x="347" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#fde68a">TARA (Parallel PA)</text>
              <text x="347" y="102" text-anchor="middle" font-size="10" fill="#f4efe6">Coursework, PM Club,</text>
              <text x="347" y="114" text-anchor="middle" font-size="10" fill="#f4efe6">urgent replies (zero tab clash)</text>

              <!-- Shared Memory bridge -->
              <line x1="205" y1="93" x2="255" y2="93" stroke="#d95a38" stroke-width="1.8"/>
              <text x="230" y="86" text-anchor="middle" font-size="8.5" font-weight="700" fill="#d95a38">SHARED</text>

              <!-- Arrows down to 6 Code Gates -->
              <path d="M112 124V152H347V124M230 152V168" stroke="#1b3226" stroke-width="1.4" fill="none"/>

              <!-- 6 Code Gates Box -->
              <rect x="35" y="168" width="390" height="44" rx="10" fill="#f4b93b" stroke="#1b3226" stroke-width="1.2"/>
              <text x="230" y="187" text-anchor="middle" font-size="11.5" font-weight="700" fill="#13251c">6 EXECUTABLE CODE GATES</text>
              <text x="230" y="202" text-anchor="middle" font-size="9.5" fill="#13251c">1 Truth → 2 Saved → 3 Draft Check → 4 Box → 5 Safe Send → 6 Ready</text>

              <!-- Down to Human Approval -->
              <path d="M150 212V238" stroke="#15803d" stroke-width="1.8"/>
              <rect x="35" y="238" width="215" height="40" rx="10" fill="#15803d"/>
              <text x="142" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">MY FINAL APPROVAL</text>
              <text x="142" y="269" text-anchor="middle" font-size="9.5" fill="#dcfce7">Two 15 to 20 min reviews/day</text>

              <!-- Thea Read-only Auditor -->
              <path d="M335 212V238" stroke="#be123c" stroke-width="1.5" stroke-dasharray="3 2"/>
              <rect x="268" y="238" width="157" height="40" rx="10" fill="#f4efe6" stroke="#be123c" stroke-width="1.3"/>
              <text x="346" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">THEA (Read-Only)</text>
              <text x="346" y="269" text-anchor="middle" font-size="9" fill="#4b554f">Scores quality · Max 3 edits</text>
            </svg>
          </div>

          <!-- TAB 3: CLEAR STRANGER-PROOF ROADMAP (WHAT BROKE -> WHAT I CHANGED) -->
          <div id="c-panel-road" class="hidden space-y-2 text-[12.5px] leading-snug">
            <div class="p-2.5 rounded-lg" style="background: var(--cream);"><strong>v1 · Single Prompt:</strong> All rules lived in one long prompt. <em>What broke:</em> Forgot rules halfway through long runs.</div>
            <div class="p-2.5 rounded-lg" style="background: var(--cream);"><strong>v2 · 3 Specialist Roles:</strong> Split Viv (planner), Tara (parallel PA), and read-only Thea (auditor) so no agent graded its own work.</div>
            <div class="p-2.5 rounded-lg" style="background: var(--cream);"><strong>v3 · Volume Quotas:</strong> Added daily output targets. <em>What broke:</em> Speed rose, but low-quality drafts created manual rework.</div>
            <div class="p-2.5 rounded-lg border" style="background: rgba(21,128,61,0.08); border-color: #15803d;"><strong>v4 · Live Now (Code Gates):</strong> Dropped quotas for quality, moved rules into 6 code gates, cut 85 old scripts to 8 tools (two 15 to 20 min reviews/day).</div>
            <div class="p-2.5 rounded-lg" style="background: rgba(244,185,59,0.2);"><strong>Next · Score-Driven Tuning:</strong> Use Thea's first-pass quality score to decide every future change (strict 1-in, 1-out limit).</div>
          </div>
        </div>
      `;
    }

    if (p.id === 'kbc') {
      return `
        <div class="space-y-3.5">
          <div class="grid grid-cols-3 gap-2.5">
            <div class="p-3.5 rounded-xl bg-white border text-center" style="border-color: var(--rule-dark);">
              <p class="font-poster text-2xl font-extrabold leading-none" style="color: #0f4c5c;">-25%</p>
              <p class="text-[11px] mt-1" style="color: var(--ink-muted);">KATE AI (+8% CSAT)</p>
            </div>
            <div class="p-3.5 rounded-xl bg-white border text-center" style="border-color: var(--rule-dark);">
              <p class="font-poster text-2xl font-extrabold leading-none" style="color: var(--forest);">-12%</p>
              <p class="text-[11px] mt-1" style="color: var(--ink-muted);">Claim losses</p>
            </div>
            <div class="p-3.5 rounded-xl bg-white border text-center" style="border-color: var(--rule-dark);">
              <p class="font-mono-ui text-sm font-bold leading-tight" style="color: var(--terracotta);">EUR 450K+</p>
              <p class="text-[11px] mt-1" style="color: var(--ink-muted);">GDPR mitigated</p>
            </div>
          </div>

          <div class="p-5 rounded-xl bg-white border" style="border-color: var(--rule-dark);">
            <div class="flex items-center justify-between mb-3.5">
              <span class="font-mono-ui text-[10.5px] uppercase tracking-wider font-semibold" style="color: #0f4c5c;">Execution Path Comparison</span>
              <div class="flex gap-1.5">
                <button type="button" class="kbc-btn px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border" data-kmode="before" style="background: transparent; border-color: var(--rule-dark);">Before</button>
                <button type="button" class="kbc-btn px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border" data-kmode="after" style="background: #0f4c5c; color: #fff; border-color: #0f4c5c;">After (-25%)</button>
              </div>
            </div>

            <div class="space-y-2.5 text-xs font-mono-ui mb-3.5">
              <div>
                <div class="flex justify-between mb-1"><span>1. Core Bank Lookup</span><span id="kbc-s1">Parallel</span></div>
                <div class="w-full h-2 rounded-full" style="background: var(--cream-dark);"><div id="kbc-b1" class="h-full rounded-full transition-all duration-500" style="width: 48%; background: #0f4c5c;"></div></div>
              </div>
              <div>
                <div class="flex justify-between mb-1"><span>2. Automated GDPR Masking</span><span id="kbc-s2">Concurrent</span></div>
                <div class="w-full h-2 rounded-full" style="background: var(--cream-dark);"><div id="kbc-b2" class="h-full rounded-full transition-all duration-500" style="width: 36%; background: #15803d;"></div></div>
              </div>
              <div>
                <div class="flex justify-between mb-1"><span>3. Total KATE Wait Time</span><span id="kbc-s3">75% (-25%)</span></div>
                <div class="w-full h-2.5 rounded-full" style="background: var(--cream-dark);"><div id="kbc-bar" class="h-full rounded-full transition-all duration-500" style="width: 75%; background: #0f4c5c;"></div></div>
              </div>
            </div>
            <p id="kbc-desc" class="text-[12.5px] leading-relaxed" style="color: var(--ink-muted);">Parallel banking lookups + automated GDPR masking cut KATE AI wait time by 25% (+8% CSAT) while eliminating legacy compliance risk.</p>
          </div>

          <div class="p-4 rounded-xl border-l-4 text-[13px]" style="background: rgba(27, 50, 38, 0.06); border-color: var(--forest);">
            <strong style="color: var(--forest);">What I said no to:</strong> Swapping the AI model alone or adding a quick cache over raw PII, which would have masked latency briefly while widening GDPR exposure.
          </div>
        </div>
      `;
    }

    if (p.id === 'worldline') {
      return `
        <div class="space-y-3.5">
          <div class="grid grid-cols-3 gap-2.5">
            <div class="p-3.5 rounded-xl bg-white border text-center" style="border-color: var(--rule-dark);">
              <p class="font-poster text-2xl font-extrabold leading-none" style="color: var(--forest);">19&#8594;4</p>
              <p class="text-[11px] mt-1" style="color: var(--ink-muted);">70% of value</p>
            </div>
            <div class="p-3.5 rounded-xl bg-white border text-center" style="border-color: var(--rule-dark);">
              <p class="font-poster text-2xl font-extrabold leading-none" style="color: var(--terracotta);">20%</p>
              <p class="text-[11px] mt-1" style="color: var(--ink-muted);">Below initial ask</p>
            </div>
            <div class="p-3.5 rounded-xl bg-white border text-center" style="border-color: var(--rule-dark);">
              <p class="font-mono-ui text-sm font-bold leading-tight" style="color: var(--forest);">124 / 18</p>
              <p class="text-[11px] mt-1" style="color: var(--ink-muted);">Initiatives / teams</p>
            </div>
          </div>

          <div class="p-5 rounded-xl bg-white border" style="border-color: var(--rule-dark);">
            <p class="font-mono-ui text-[10.5px] uppercase tracking-wider font-semibold mb-3" style="color: var(--forest);">19 SMB POS Partners Ranked Across 5 Regions</p>
            <div class="space-y-2.5 text-xs font-mono-ui">
              <div>
                <div class="flex justify-between mb-1"><strong>Top 4 Strategic Partners</strong><span>70% of value</span></div>
                <div class="w-full h-2.5 rounded-full" style="background: var(--cream-dark);"><div class="h-full rounded-full" style="width: 70%; background: var(--forest);"></div></div>
              </div>
              <div>
                <div class="flex justify-between mb-1"><span>Next 6 Regional Partners</span><span>21% of value</span></div>
                <div class="w-full h-2.5 rounded-full" style="background: var(--cream-dark);"><div class="h-full rounded-full" style="width: 21%; background: var(--mustard);"></div></div>
              </div>
              <div>
                <div class="flex justify-between mb-1"><span>Remaining 9 Tail Providers</span><span>9% of value</span></div>
                <div class="w-full h-2.5 rounded-full" style="background: var(--cream-dark);"><div class="h-full rounded-full" style="width: 9%; background: var(--terracotta);"></div></div>
              </div>
            </div>
          </div>

          <div class="p-4 rounded-xl border-l-4 text-[13px]" style="background: rgba(244, 185, 59, 0.16); border-color: var(--mustard);">
            <strong style="color: var(--forest);">What I said no to:</strong> Treating all 19 regional partners equally or negotiating renewals country-by-country without a unified scoring yardstick.
          </div>
        </div>
      `;
    }

    return `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
        <div class="p-4 rounded-xl bg-white border" style="border-color: var(--rule-dark);"><strong>mosAIc (HEC Paris):</strong> Campus AI news feed adopted by <strong>62%</strong> of my MBA cohort.</div>
        <div class="p-4 rounded-xl bg-white border" style="border-color: var(--rule-dark);"><strong>Mindtree (AMEX):</strong> -30% LATAM card resolution, -25% errors, Feb 29 fix, $830K childcare retention.</div>
        <div class="p-4 rounded-xl bg-white border" style="border-color: var(--rule-dark);"><strong>DXC Technology:</strong> -31% food spoilage, $2M+ billback saved, $300K+ saved moving reporting in-house.</div>
        <div class="p-4 rounded-xl bg-white border" style="border-color: var(--rule-dark);"><strong>Sahaay Health:</strong> 40 primary interviews, 70 partner care facilities, EUR 3.6M recurring revenue model.</div>
      </div>
    `;
  };

  const wireInteractivePanel = (p) => {
    if (p.id === 'proddaily') {
      const items = {
        rippling: ['Rippling: HR, IT & Finance on one employee graph', '$350M+ ARR, >130% NRR, $13.5B valuation. Compound startup moat vs. fragmented point solutions.'],
        shopify: ['Shopify: SaaS-to-fintech take-rate flywheel', '$235B+ GMV, Shop Pay driving 50%+ higher checkout conversion across 150M+ buyers.'],
        cursor: ['Cursor: Why forking VS Code beat a plugin', '$100M+ ARR in 18 months. Owning multi-file Composer diffs & Tab prediction in the core loop.']
      };
      document.querySelectorAll('.pd-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [h, d] = items[btn.getAttribute('data-pd')];
          document.querySelectorAll('.pd-btn').forEach((b) => {
            const on = b === btn;
            b.style.background = on ? '#1d4ed8' : 'transparent';
            b.style.color = on ? '#fff' : 'var(--ink)';
            b.style.borderColor = on ? '#1d4ed8' : 'var(--rule-dark)';
          });
          const hl = document.getElementById('pd-headline');
          const dt = document.getElementById('pd-detail');
          if (hl) hl.textContent = h;
          if (dt) dt.textContent = d;
        });
      });

      pitchSecs = 60;
      const tEl = document.getElementById('nora-timer');
      const sBtn = document.getElementById('nora-timer-start');
      const rBtn = document.getElementById('nora-timer-reset');
      const fmt = () => `${String(Math.floor(pitchSecs / 60)).padStart(2, '0')}:${String(pitchSecs % 60).padStart(2, '0')}`;
      sBtn?.addEventListener('click', () => {
        if (pitchInterval) {
          clearInterval(pitchInterval);
          pitchInterval = null;
          sBtn.textContent = 'Resume';
          return;
        }
        if (pitchSecs === 0) pitchSecs = 60;
        sBtn.textContent = 'Pause';
        pitchInterval = setInterval(() => {
          pitchSecs = Math.max(0, pitchSecs - 1);
          if (tEl) tEl.textContent = pitchSecs === 0 ? 'DONE' : fmt();
          if (pitchSecs === 0) {
            clearInterval(pitchInterval);
            pitchInterval = null;
            sBtn.textContent = 'Start Drill';
          }
        }, 1000);
      });
      rBtn?.addEventListener('click', () => {
        if (pitchInterval) { clearInterval(pitchInterval); pitchInterval = null; }
        pitchSecs = 60;
        if (tEl) tEl.textContent = '01:00';
        if (sBtn) sBtn.textContent = 'Start Drill';
      });
      const embBtn = document.getElementById('pd-embed-toggle');
      const embBox = document.getElementById('pd-live-box');
      const embFrame = document.getElementById('pd-live-iframe');
      embBtn?.addEventListener('click', () => {
        if (!embBox) return;
        const willShow = embBox.classList.contains('hidden');
        embBox.classList.toggle('hidden', !willShow);
        embBtn.textContent = willShow ? 'Hide Preview' : 'Live Preview';
        if (willShow && embFrame && !embFrame.getAttribute('src')) {
          embFrame.setAttribute('src', 'https://proddaily.vercel.app');
        }
      });
    }

    if (p.id === 'azaadi') {
      const sc = {
        debt: [
          '"My credit card charges 21.9% APR. Should I empty my savings account today to clear it?"',
          'Keep one month of essential rent and food safe in cash first. Put every euro above that buffer toward the 21.9% balance immediately, because no safe savings account pays anywhere near that rate.',
          'Guardrail: Emergency buffer verified before debt payoff · Zero stock tips'
        ],
        cash: [
          '"I have EUR 8,000 sitting in my checking account earning 0%. What should I do with it?"',
          'Keep 3 to 6 months of fixed expenses in an instant-access savings account. Only money you will not need for 3+ years belongs in longer-term investments.',
          'Guardrail: Short-term liquidity separated from long-term investing'
        ],
        salary: [
          '"I just started my first full-time job. How do I stop running out of money by week three?"',
          'Automate two transfers on payday morning: fixed rent/bills and a small savings transfer even at 5%. Whatever stays in your main account is guilt-free spending.',
          'Guardrail: One concrete payday habit instead of complex spreadsheets'
        ]
      };
      document.querySelectorAll('.az-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [q, a, r] = sc[btn.getAttribute('data-az')];
          document.querySelectorAll('.az-btn').forEach((b) => {
            const on = b === btn;
            b.style.background = on ? 'var(--terracotta)' : 'transparent';
            b.style.color = on ? '#fff' : 'var(--ink)';
            b.style.borderColor = on ? 'var(--terracotta)' : 'var(--rule-dark)';
          });
          document.getElementById('az-q').textContent = q;
          document.getElementById('az-a').textContent = a;
          document.getElementById('az-rule').textContent = r;
        });
      });
    }

    if (p.id === 'chief') {
      const pGates = document.getElementById('c-panel-gates');
      const pFlow = document.getElementById('c-panel-flow');
      const pRoad = document.getElementById('c-panel-road');
      const switchChiefTab = (tab) => {
        document.querySelectorAll('.chief-tab').forEach((b) => {
          const on = b.getAttribute('data-ctab') === tab;
          b.style.background = on ? 'var(--forest)' : 'transparent';
          b.style.color = on ? 'var(--cream)' : 'var(--ink)';
          b.style.borderColor = on ? 'var(--forest)' : 'var(--rule-dark)';
        });
        pGates?.classList.toggle('hidden', tab !== 'gates');
        pFlow?.classList.toggle('hidden', tab !== 'flow');
        pRoad?.classList.toggle('hidden', tab !== 'roadmap');
      };
      document.querySelectorAll('.chief-tab').forEach((btn) => {
        btn.addEventListener('click', () => switchChiefTab(btn.getAttribute('data-ctab')));
      });

      const run = (isBad) => {
        clearInteractiveTimers();
        switchChiefTab('gates');
        document.querySelectorAll('[data-ng]').forEach((el) => {
          el.classList.remove('pass', 'stop', 'skip');
          const st = el.querySelector('.nst');
          if (st) st.textContent = 'IDLE';
        });
        const log = document.getElementById('c-log');
        const sampleBox = document.getElementById('c-sample-box');
        if (sampleBox) {
          sampleBox.classList.remove('hidden');
          sampleBox.innerHTML = isBad
            ? '<strong>Sample flawed reply:</strong> "Hi Alex, loved the panel; here is an unverified claim I guessed from memory..."'
            : '<strong>Sample grounded reply:</strong> "Hi Alex, thanks for speaking at the HEC PM Club panel. Here are the 3 follow-up notes we agreed on."';
        }
        if (log) log.textContent = isBad ? 'Checking flawed reply against 6 code gates...' : 'Checking grounded reply against 6 code gates...';

        for (let i = 1; i <= 6; i += 1) {
          activeTimers.push(
            setTimeout(() => {
              const el = document.querySelector(`[data-ng="${i}"]`);
              if (!el) return;
              const st = el.querySelector('.nst');
              if (isBad && i === 3) {
                el.classList.add('stop');
                if (st) st.textContent = 'STOPPED';
                for (let j = 4; j <= 6; j += 1) {
                  const l = document.querySelector(`[data-ng="${j}"]`);
                  if (l) {
                    l.classList.add('skip');
                    const ls = l.querySelector('.nst');
                    if (ls) ls.textContent = 'SKIPPED';
                  }
                }
                if (log) {
                  log.textContent = 'STOPPED AT GATE 3 (DRAFT): Script caught an unverified claim and forbidden semicolon before it ever reached my review table.';
                  log.style.color = '#be123c';
                }
                return;
              }
              if (isBad && i > 3) return;
              el.classList.add('pass');
              if (st) st.textContent = 'PASS';
              if (!isBad && i === 6 && log) {
                log.textContent = 'ALL 6 GATES PASSED: Grounded in real context, verified, and queued in my 15-min review table. Nothing sends until I approve.';
                log.style.color = '#15803d';
              }
            }, (i - 1) * 230)
          );
        }
      };

      document.getElementById('c-bad')?.addEventListener('click', () => run(true));
      document.getElementById('c-good')?.addEventListener('click', () => run(false));
    }

    if (p.id === 'kbc') {
      document.querySelectorAll('.kbc-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const isBefore = btn.getAttribute('data-kmode') === 'before';
          document.querySelectorAll('.kbc-btn').forEach((b) => {
            const on = b === btn;
            b.style.background = on ? '#0f4c5c' : 'transparent';
            b.style.color = on ? '#fff' : 'var(--ink)';
            b.style.borderColor = on ? '#0f4c5c' : 'var(--rule-dark)';
          });
          const bar = document.getElementById('kbc-bar');
          const b1 = document.getElementById('kbc-b1');
          const b2 = document.getElementById('kbc-b2');
          const s1 = document.getElementById('kbc-s1');
          const s2 = document.getElementById('kbc-s2');
          const s3 = document.getElementById('kbc-s3');
          const desc = document.getElementById('kbc-desc');
          if (b1) { b1.style.width = isBefore ? '72%' : '48%'; b1.style.background = isBefore ? 'var(--terracotta)' : '#0f4c5c'; }
          if (b2) { b2.style.width = isBefore ? '28%' : '36%'; b2.style.background = isBefore ? '#b45309' : '#15803d'; }
          if (bar) { bar.style.width = isBefore ? '100%' : '75%'; bar.style.background = isBefore ? 'var(--terracotta)' : '#0f4c5c'; }
          if (s1) s1.textContent = isBefore ? 'Sequential' : 'Parallel';
          if (s2) s2.textContent = isBefore ? 'Manual / Raw PII' : 'Concurrent';
          if (s3) s3.textContent = isBefore ? '100% baseline' : '75% (-25%)';
          if (desc) {
            desc.textContent = isBefore
              ? 'Before: Sequential blocking core banking queries slowed KATE AI responses, while legacy insurance pipelines carried EUR 450K+ in GDPR exposure.'
              : 'Parallel banking lookups + automated GDPR masking cut KATE AI wait time by 25% (+8% CSAT) while eliminating legacy compliance risk.';
          }
        });
      });
    }
  };

  const renderProjectModalContent = (idx) => {
    clearInteractiveTimers();
    const p = PROJECTS[idx];
    if (!p || !projBody) return;
    if (projEyebrow) projEyebrow.textContent = `${p.num} · ${p.codename}`;
    if (projTitle) projTitle.textContent = p.title;

    if (p.isCollection) {
      projBody.innerHTML = `
        <p class="text-[14.5px] leading-relaxed mb-5" style="color: var(--ink-muted);">Four additional shipped initiatives across campus AI adoption, global card networks, retail supply chains, and healthtech.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
          <div class="p-5 rounded-xl bg-white border" style="border-color: var(--rule-dark);">
            <p class="font-mono-ui text-[10.5px] uppercase tracking-wider mb-1 font-semibold" style="color: var(--terracotta);">mosAIc · HEC Paris</p>
            <h4 class="font-poster text-xl font-bold mb-2" style="color: var(--forest);">Campus AI News Feed</h4>
            <p class="leading-relaxed mb-3" style="color: var(--ink-muted);">MBA classmates wanted to keep up with AI releases without wading through hype threads. Built a curated daily feed tailored for busy students.</p>
            <p class="font-mono-ui text-xs font-bold" style="color: var(--forest);">Result: 62% HEC cohort adoption</p>
          </div>
          <div class="p-5 rounded-xl bg-white border" style="border-color: var(--rule-dark);">
            <p class="font-mono-ui text-[10.5px] uppercase tracking-wider mb-1 font-semibold" style="color: var(--terracotta);">Mindtree · American Express</p>
            <h4 class="font-poster text-xl font-bold mb-2" style="color: var(--forest);">LATAM Card Automation</h4>
            <p class="leading-relaxed mb-3" style="color: var(--ink-muted);">Automated lost and stolen card deregistration workflows, fixed a leap-year rewards bug, and led a working-mothers retention initiative.</p>
            <p class="font-mono-ui text-xs font-bold" style="color: var(--forest);">Result: -30% resolution · -25% errors · $830K saved</p>
          </div>
          <div class="p-5 rounded-xl bg-white border" style="border-color: var(--rule-dark);">
            <p class="font-mono-ui text-[10.5px] uppercase tracking-wider mb-1 font-semibold" style="color: var(--terracotta);">DXC Technology</p>
            <h4 class="font-poster text-xl font-bold mb-2" style="color: var(--forest);">Retail Spoilage &amp; Billback</h4>
            <p class="leading-relaxed mb-3" style="color: var(--ink-muted);">Built expiry-mapping alerts across warehouse inventory systems and replaced third-party reporting with an in-house analytics solution.</p>
            <p class="font-mono-ui text-xs font-bold" style="color: var(--forest);">Result: -31% spoilage · 20% faster insights · EUR 275K+ saved</p>
          </div>
          <div class="p-5 rounded-xl bg-white border" style="border-color: var(--rule-dark);">
            <p class="font-mono-ui text-[10.5px] uppercase tracking-wider mb-1 font-semibold" style="color: var(--terracotta);">Sahaay Health · Venture</p>
            <h4 class="font-poster text-xl font-bold mb-2" style="color: var(--forest);">Clinical Quality Ledger</h4>
            <p class="leading-relaxed mb-3" style="color: var(--ink-muted);">Conducted 40 primary interviews with families and clinics to design a verified eldercare discovery and quality tracking model.</p>
            <p class="font-mono-ui text-xs font-bold" style="color: var(--forest);">Result: 70 partner facilities · EUR 3.6M model</p>
          </div>
        </div>
      `;
      return;
    }

    const ctaHtml = p.cta
      ? `<a href="${p.cta.href}" target="_blank" rel="noopener" class="pill-terracotta !py-2.5 !px-5 !text-xs mt-5">${p.cta.label}</a>`
      : '';

    projBody.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div class="lg:col-span-6">
          <dl style="border-top: 1px solid var(--rule-dark);">
            <div class="nora-spec"><dt>Problem</dt><dd>${p.problem}</dd></div>
            <div class="nora-spec"><dt>Options</dt><dd>${p.options}</dd></div>
            <div class="nora-spec"><dt>My call</dt><dd>${p.call}</dd></div>
            <div class="nora-spec"><dt>Result</dt><dd><strong>${p.result}</strong></dd></div>
          </dl>
          ${ctaHtml}
        </div>
        <div class="lg:col-span-6">
          ${renderInteractivePanel(p)}
        </div>
      </div>
    `;
    wireInteractivePanel(p);
  };

  const openProjectModal = (idx) => {
    setActive(idx);
    renderProjectModalContent(activeIdx);
    openModal('project');
  };

  // Position all 6 fanned cards along a circular arc
  const setActive = (idx) => {
    const total = PROJECTS.length;
    activeIdx = ((idx % total) + total) % total;

    const cards = stage?.querySelectorAll('.fan-card') || [];
    const isSmall = window.innerWidth < 640;
    const xStep = isSmall ? 165 : 225;

    cards.forEach((card, i) => {
      let diff = i - activeIdx;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      const abs = Math.abs(diff);
      const tx = diff * xStep;
      const ty = abs * abs * 18;
      const rot = diff * 11;
      const scale = diff === 0 ? 1.03 : Math.max(0.8, 1 - abs * 0.08);
      const opacity = abs > 2 ? 0 : 1 - abs * 0.16;

      card.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale})`;
      card.style.opacity = String(opacity);
      card.style.zIndex = String(15 - abs * 3);
      card.style.pointerEvents = abs > 2 ? 'none' : 'auto';
      card.classList.toggle('is-center', diff === 0);

      const cue = card.querySelector('.card-footer-cue');
      if (cue) cue.textContent = diff === 0 ? 'Click to open ↗' : 'Select →';
    });

    if (compass) {
      compass.style.transform = `rotate(${-activeIdx * 60}deg)`;
    }
    if (counter) {
      counter.textContent = `${String(activeIdx + 1).padStart(2, '0')} / 0${total}`;
    }

    pillsWrap?.querySelectorAll('button').forEach((b, i) => {
      const on = i === activeIdx;
      b.style.background = on ? 'var(--forest)' : 'var(--cream)';
      b.style.color = on ? 'var(--cream)' : 'var(--forest)';
      b.style.borderColor = on ? 'var(--forest)' : 'rgba(27,50,38,0.22)';
    });

    const p = PROJECTS[activeIdx];
    if (openCenteredBtn && p) {
      openCenteredBtn.textContent = `Open ${p.title} ↗`;
    }
  };

  openCenteredBtn?.addEventListener('click', () => openProjectModal(activeIdx));
  document.querySelectorAll('[data-metric-project]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(Number(btn.getAttribute('data-metric-project'))));
  });
  document.querySelectorAll('[data-metric-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.getAttribute('data-metric-jump'))?.scrollIntoView({ behavior: 'smooth' });
    });
  });
  document.getElementById('proj-modal-prev')?.addEventListener('click', () => {
    setActive(activeIdx - 1);
    renderProjectModalContent(activeIdx);
  });
  document.getElementById('proj-modal-next')?.addEventListener('click', () => {
    setActive(activeIdx + 1);
    renderProjectModalContent(activeIdx);
  });

  document.getElementById('wheel-prev')?.addEventListener('click', () => setActive(activeIdx - 1));
  document.getElementById('wheel-next')?.addEventListener('click', () => setActive(activeIdx + 1));

  // Drag / Swipe to Spin the Wheel
  let dragStartX = null;
  stage?.addEventListener('pointerdown', (e) => { dragStartX = e.clientX; });
  stage?.addEventListener('pointerup', (e) => {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(dx) > 40) {
      setActive(dx < 0 ? activeIdx + 1 : activeIdx - 1);
    }
  });

  // Trackpad horizontal scroll on wheel stage
  let wheelLock = false;
  stage?.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 18) {
      e.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      setActive(e.deltaX > 0 ? activeIdx + 1 : activeIdx - 1);
      setTimeout(() => { wheelLock = false; }, 420);
    }
  }, { passive: false });

  window.addEventListener('resize', () => setActive(activeIdx));
  setActive(0);

  // 2. Modals (Project Showcase, 15-Second Recruiter Brief & Resume PDF)
  let lastTrigger = null;
  function openModal(name) {
    const m = document.getElementById(`modal-${name}`);
    if (!m) return;
    lastTrigger = document.activeElement;
    m.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    m.querySelector('[data-close-modal]')?.focus();
  }
  function closeModals() {
    clearInteractiveTimers();
    document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  document.querySelectorAll('[data-open-modal]').forEach((b) => {
    b.addEventListener('click', () => openModal(b.getAttribute('data-open-modal')));
  });
  document.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', closeModals));
  document.querySelectorAll('.modal-backdrop').forEach((o) => {
    o.addEventListener('click', (e) => { if (e.target === o) closeModals(); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModals();
  });
})();
