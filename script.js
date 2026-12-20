// Theme Toggle (persisted, respects system preference on first visit)
(function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem('ag-theme');
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    root.setAttribute('data-theme', 'light');
  }

  const toggleBtn = document.getElementById('themeToggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('ag-theme', next);
    });
  }
})();

// Interactive Project Filter
(function initProjectFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const visible = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !visible);
      });
    });
  });
})();

// Project Architecture Modal Data (verified from actual repos)
const PROJECT_DETAILS = {
  phishguard: {
    domain: 'Applied ML · Security · Backend',
    title: 'PhishGuard — Explainable Phishing Detection',
    summary:
      'End-to-end supervised phishing classification pipeline coupled with a three-band human-in-the-loop inbox triage workflow and corpus domain-shift auditing.',
    points: [
      '<strong>5,019-Dim Hybrid Feature Vector:</strong> 5,000 TF-IDF unigrams/bigrams fused with 19 offline URL forensics, SPF/DKIM/DMARC header-auth, and urgency features across 4,882 SHA-256-deduplicated emails.',
      '<strong>Benchmarked Classifiers:</strong> Compared Logistic Regression, Random Forest, and Gradient Boosting via 5-fold stratified CV and held-out 70/15/15 splits—Random Forest reached <strong>0.9987 ± 0.0016 CV F1</strong> at 84.75 ms CPU inference and 38× faster fit than GBDT.',
      '<strong>Safe Human Triage &amp; Retraining:</strong> Maps probabilities to Safe (&lt;50%), Needs Review (50–85%), and Quarantined (≥85%, read-only IMAP status flag), logs SQLite overrides with a SHA-256 frozen test-set leakage guard, and supports 1-click model rollback.'
    ],
    learned:
      'Why a 1.0000 held-out lab F1 is a warning sign to audit Gini importances for temporal/collector shortcuts rather than proof of real-inbox generalization.',
    links: [
      { label: 'View Repository', href: 'https://github.com/anshgill7/PhishGuard', primary: true }
    ]
  },
  'tag-arena': {
    domain: 'Unity 6 (URP) · C# · Multiplayer & AI',
    title: 'Tag Arena — 3D Multiplayer Action Game',
    summary:
      'Playable 3D first-person arena chase game engineered across 32 modular C# scripts and 9 staged milestones, supporting both solo A* bots and online Unity Relay rooms.',
    points: [
      '<strong>Zero-GC 3D A* Navigation (<code>ArenaNavGrid.cs</code>):</strong> Custom multi-layer navigation graph spanning ground floors, elevated platforms, and bidirectional ramp links using reusable stamp buffers and a binary heap to eliminate per-repath GC allocations.',
      '<strong>Gameplay &amp; Arcade Feel:</strong> <code>FirstPersonController</code> locomotion (stamina/sprint/vaulting + URP motion blur &amp; vignette), trigger-collider coins &amp; speed surges (<code>PickupItem</code>), slow hazards (<code>FloorTrap</code>), boost pads (<code>JumpPad</code>), and full <code>GameManager</code> state machine.',
      '<strong>Multiplayer &amp; Procedural Systems:</strong> Unity Netcode for GameObjects + Unity Relay join-code lobbies (Classic 1v1 &amp; Freeze Tag), in-engine procedural 9-slice UI/icons, synthesized SFX via <code>AudioClip.Create</code>, and colorblind accessibility palettes.'
    ],
    learned:
      'Structuring a multi-system Unity C# project cleanly into decoupled AI, UI, Visual, and Networking modules while staying under a <0.9 ms/frame UI/FX overhead budget.',
    links: [
      { label: 'Play on itch.io', href: 'https://ansh-gill7.itch.io/', accent: true },
      { label: 'View Repository', href: 'https://github.com/anshgill7/Tag-Arena', primary: true }
    ]
  },
  metro: {
    domain: 'C++17 · Graph Algorithms · CMake',
    title: 'Metro Route Finder',
    summary:
      'Modular weighted-graph shortest-path engine written in C++17 with CMake build automation and unit tests, paired with an interactive Streamlit interface.',
    points: [
      '<strong>Clean C++17 Core:</strong> Separated into <code>include/</code>, <code>src/</code>, <code>test/</code>, and <code>CMakeLists.txt</code> modeling transit stations and weighted edges with adjacency lists.',
      '<strong>Shortest-Path Engine:</strong> Combines priority-queue Dijkstra&rsquo;s algorithm with BFS/DFS traversal to compute optimal distance, estimated travel time, station/interchange counts, and fare.',
      '<strong>Interactive Visualization:</strong> Paired with a Streamlit interface (<code>app.py</code>) for station lookup and route exploration.'
    ],
    learned:
      'Designing testable, maintainable C++17 modules with CMake and choosing between weighted Dijkstra costs and unweighted BFS hop counts for multi-line interchanges.',
    links: [
      { label: 'View Repository', href: 'https://github.com/anshgill7/Metro-Route-Finder', primary: true }
    ]
  },
  rise: {
    domain: 'Unsupervised ML · Geospatial Analytics',
    title: 'RISE — Regional Interest Search Explorer',
    summary:
      'Interactive unsupervised machine learning dashboard turning raw Google Trends regional exports into validated behavioral clusters, 2D PCA projections, and India choropleth maps.',
    points: [
      '<strong>Automated Data Cleaning:</strong> Ingests built-in 36-state/UT India data or uploaded Google Trends CSVs, normalizes <code>&lt;1</code> strings to 0.5, removes duplicate regions, and applies z-score <code>StandardScaler</code>.',
      '<strong>Dual Clustering Engines:</strong> Benchmarks scikit-learn K-Means (Euclidean L2) against a custom multi-restart coordinate-wise K-Medians (Manhattan L1) implementation resilient to viral spikes.',
      '<strong>Diagnostics &amp; Visuals:</strong> Evaluates partitions with Silhouette Score and Davies–Bouldin Index, projects clusters onto 2D PCA, and maps labels onto RFC 7946 India GeoJSON boundaries.'
    ],
    learned:
      'Implementing L1 K-Medians from scratch and communicating statistical caveats clearly—treating relative Trends indices as exploratory patterns rather than absolute population counts.',
    links: [
      { label: 'View Repository', href: 'https://github.com/anshgill7/Regional-Search-Interest-Explorer', primary: true }
    ]
  }
};

// Modal Controls
(function initModal() {
  const backdrop = document.getElementById('projectModal');
  const closeBtn = document.getElementById('closeModalBtn');
  const domainEl = document.getElementById('modalDomain');
  const titleEl = document.getElementById('modalTitle');
  const summaryEl = document.getElementById('modalSummary');
  const pointsEl = document.getElementById('modalPoints');
  const learnedEl = document.getElementById('modalLearned');
  const linksEl = document.getElementById('modalLinks');

  function openModal(key) {
    const data = PROJECT_DETAILS[key];
    if (!data) return;

    domainEl.textContent = data.domain;
    titleEl.textContent = data.title;
    summaryEl.textContent = data.summary;
    pointsEl.innerHTML = data.points.map((p) => `<li>${p}</li>`).join('');
    learnedEl.textContent = data.learned;
    linksEl.innerHTML = data.links
      .map((l) => {
        const cls = l.accent ? 'btn-card-accent' : 'btn-primary';
        return `<a href="${l.href}" target="_blank" rel="noopener noreferrer" class="${cls}">${l.label} &rarr;</a>`;
      })
      .join('');

    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openModal));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop && !backdrop.hidden) closeModal();
  });
})();

// Copy Email Micro-Interaction
(function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  if (!btn || !toast) return;

  let timer;
  btn.addEventListener('click', async () => {
    const email = btn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = 'Email copied to clipboard';
    } catch {
      toast.textContent = email;
    }
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2200);
  });
})();

// Graceful Live GitHub Public Repo Counter
(function hydrateGithubMeta() {
  const countEl = document.getElementById('repoCountMetric');
  if (!countEl) return;
  fetch('https://api.github.com/users/anshgill7')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && typeof data.public_repos === 'number') {
        countEl.textContent = String(data.public_repos);
      }
    })
    .catch(() => {});
})();
