/**
 * Odoo Multi-Tenant Platform Demo
 * Premium Vanilla JS SPA
 */

// --- State Management ---
const State = {
    currentView: 'landing', // landing, login, dashboard, admin, marketplace, api, billing
    user: null,
    tenants: [
        { id: 't1', name: 'Global Logistics Corp', status: 'active', users: 124, region: 'EU-West', modules: ['CRM', 'Inventory'] },
        { id: 't2', name: 'EcoSmart Retail', status: 'active', users: 45, region: 'US-East', modules: ['eCommerce', 'Sales'] },
        { id: 't3', name: 'TechFlow Solutions', status: 'provisioning', users: 0, region: 'AP-South', modules: ['Project'] },
    ],
    modules: [
        { id: 'm1', name: 'CRM', icon: 'users', desc: 'Customer Relationship Management', price: 'Free', installed: true },
        { id: 'm2', name: 'Inventory', icon: 'package', desc: 'Real-time stock management', price: '$12/mo', installed: true },
        { id: 'm3', name: 'Accounting', icon: 'credit-card', desc: 'Financial management & reporting', price: '$24/mo', installed: false },
        { id: 'm4', name: 'Manufacturing', icon: 'settings', desc: 'MRP & PLM operations', price: '$35/mo', installed: false },
        { id: 'm5', name: 'eCommerce', icon: 'shopping-cart', desc: 'Modern online storefront', price: '$15/mo', installed: true },
        { id: 'm6', name: 'Project', icon: 'check-square', desc: 'Agile project tracking', price: 'Free', installed: false },
    ],
    isSidebarCollapsed: false,
};

// --- View Templates ---
const Views = {
    landing: () => `
        <div class="bg-mesh min-h-screen">
            <!-- Navbar -->
            <nav class="fixed top-0 w-full z-50 glass border-b border-white/20 px-6 py-4 flex justify-between items-center animate-fade-in">
                <div class="flex items-center gap-2">
                    <div class="w-8 h-8 bg-brand-500 rounded-lg rotate-45 flex items-center justify-center">
                        <i data-lucide="layers" class="text-white w-5 h-5 -rotate-45"></i>
                    </div>
                    <span class="font-display font-bold text-xl tracking-tight">Odoo<span class="text-brand-500">Cloud</span></span>
                </div>
                <div class="hidden md:flex gap-8 text-sm font-medium text-premium-muted">
                    <a href="#" class="hover:text-brand-500 transition-colors">Features</a>
                    <a href="#" class="hover:text-brand-500 transition-colors">Architecture</a>
                    <a href="#" class="hover:text-brand-500 transition-colors">Pricing</a>
                </div>
                <div class="flex gap-4">
                    <button onclick="router.navigate('login')" class="px-5 py-2 text-sm font-medium hover:text-brand-500 transition-colors">Sign in</button>
                    <button onclick="router.navigate('login')" class="px-5 py-2 bg-brand-500 text-white rounded-full text-sm font-medium hover:bg-brand-600 shadow-lg shadow-brand-500/20 transition-all hover:scale-105 active:scale-95">Get Started</button>
                </div>
            </nav>

            <!-- Hero Section -->
            <section class="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center relative">
                <!-- Floating Elements -->
                <div class="absolute top-20 left-10 w-24 h-24 bg-brand-200/20 blur-2xl rounded-full float-element"></div>
                <div class="absolute bottom-40 right-10 w-32 h-32 bg-indigo-200/20 blur-2xl rounded-full float-element [animation-delay:2s]"></div>
                
                <div class="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-xs font-bold uppercase tracking-wider mb-8 animate-slide-up relative z-10">
                    <span class="relative flex h-2 w-2">
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                        <span class="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                    </span>
                    Next-Gen Multi-Tenancy
                </div>
                <h1 class="font-display text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-6 max-w-4xl animate-slide-up [animation-delay:100ms] relative z-10">
                    Scale your Odoo ecosystem <br/><span class="text-gradient">without the complexity.</span>
                </h1>
                <p class="text-xl text-premium-muted max-w-2xl mb-10 animate-slide-up [animation-delay:200ms] relative z-10">
                    Deploy, manage, and scale thousands of isolated Odoo instances from a single, beautiful control plane. Built for enterprises and SaaS providers.
                </p>
                <div class="flex flex-col sm:flex-row gap-4 animate-slide-up [animation-delay:300ms] relative z-10">
                    <button onclick="router.navigate('login')" class="px-8 py-4 bg-slate-900 text-white rounded-xl font-semibold flex items-center gap-2 hover:bg-slate-800 transition-all hover:scale-105">
                        Start Building Free <i data-lucide="arrow-right" class="w-5 h-5"></i>
                    </button>
                    <button class="px-8 py-4 bg-white border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition-all">
                        Talk to Sales
                    </button>
                </div>
                
                <!-- Hero Image/Graphic -->
                <div class="mt-20 w-full max-w-5xl relative animate-slide-up [animation-delay:400ms] z-10">
                    <div class="absolute -inset-4 bg-gradient-to-r from-brand-500/10 to-indigo-500/10 blur-3xl rounded-3xl -z-10"></div>
                    <div class="glass rounded-2xl border border-white/40 shadow-2xl overflow-hidden p-2">
                        <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" alt="Dashboard Preview" class="rounded-xl w-full">
                    </div>
                    
                    <!-- Floating Card Overlay -->
                    <div class="absolute -bottom-10 -left-10 glass p-6 rounded-2xl border border-white/40 shadow-2xl hidden md:block animate-float">
                        <div class="flex items-center gap-4">
                            <div class="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                                <i data-lucide="check" class="text-white w-6 h-6"></i>
                            </div>
                            <div class="text-left">
                                <p class="text-xs text-premium-muted font-bold uppercase tracking-wider">Tenant Status</p>
                                <p class="text-sm font-bold">Successfully Provisioned</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Features -->
            <section class="py-24 px-6 max-w-7xl mx-auto">
                <div class="grid md:grid-cols-3 gap-8">
                    <div class="reveal premium-card p-8 bg-white rounded-2xl">
                        <div class="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-6">
                            <i data-lucide="cpu" class="w-6 h-6"></i>
                        </div>
                        <h3 class="font-display font-bold text-xl mb-3">Isolated Resources</h3>
                        <p class="text-premium-muted leading-relaxed">Each tenant gets dedicated DB isolation and encrypted storage for maximum security.</p>
                    </div>
                    <div class="reveal premium-card p-8 bg-white rounded-2xl [transition-delay:100ms]">
                        <div class="w-12 h-12 bg-purple-50 text-purple-500 rounded-xl flex items-center justify-center mb-6">
                            <i data-lucide="zap" class="w-6 h-6"></i>
                        </div>
                        <h3 class="font-display font-bold text-xl mb-3">Instant Provisioning</h3>
                        <p class="text-premium-muted leading-relaxed">Launch new Odoo environments in under 30 seconds with pre-configured modules.</p>
                    </div>
                    <div class="reveal premium-card p-8 bg-white rounded-2xl [transition-delay:200ms]">
                        <div class="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center mb-6">
                            <i data-lucide="bar-chart-3" class="w-6 h-6"></i>
                        </div>
                        <h3 class="font-display font-bold text-xl mb-3">Global Analytics</h3>
                        <p class="text-premium-muted leading-relaxed">Real-time usage metrics and health monitoring across your entire tenant network.</p>
                    </div>
                </div>
            </section>

            <!-- How it Works -->
            <section class="py-24 px-6 bg-slate-900 text-white rounded-[3rem] mx-6 mb-24 relative overflow-hidden">
                <div class="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 blur-[100px] rounded-full"></div>
                <div class="max-w-7xl mx-auto relative z-10">
                    <div class="text-center mb-20">
                        <h2 class="font-display text-4xl font-bold mb-4">Architecture for Scale</h2>
                        <p class="text-slate-400 max-w-xl mx-auto">Three steps to launch your entire enterprise ecosystem on our high-performance cloud.</p>
                    </div>
                    <div class="grid md:grid-cols-3 gap-12">
                        <div class="reveal">
                            <div class="text-5xl font-display font-bold text-brand-500/20 mb-6">01</div>
                            <h4 class="text-xl font-bold mb-3">Define Clusters</h4>
                            <p class="text-slate-400 text-sm leading-relaxed">Choose your global regions and resource limits. Our orchestrator handles the heavy lifting.</p>
                        </div>
                        <div class="reveal [transition-delay:100ms]">
                            <div class="text-5xl font-display font-bold text-brand-500/20 mb-6">02</div>
                            <h4 class="text-xl font-bold mb-3">Onboard Tenants</h4>
                            <p class="text-slate-400 text-sm leading-relaxed">Sync via API or manual entry. Each tenant gets a dedicated PostgreSQL schema automatically.</p>
                        </div>
                        <div class="reveal [transition-delay:200ms]">
                            <div class="text-5xl font-display font-bold text-brand-500/20 mb-6">03</div>
                            <h4 class="text-xl font-bold mb-3">Extend & Scale</h4>
                            <p class="text-slate-400 text-sm leading-relaxed">Install modules globally or per-tenant. Scale up resources in one click without downtime.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- API Preview Section -->
            <section class="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <div class="reveal">
                    <div class="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                        Developer First
                    </div>
                    <h2 class="font-display text-4xl font-bold mb-6">A Powerful API for <br/>Automated SaaS.</h2>
                    <p class="text-premium-muted mb-8 leading-relaxed">
                        Integrate Odoo provisioning directly into your own signup flow. Our REST API gives you full control over tenant lifecycles, module management, and global analytics.
                    </p>
                    <ul class="space-y-4 mb-10">
                        <li class="flex items-center gap-3 text-sm font-medium"><i data-lucide="check-circle" class="w-5 h-5 text-brand-500"></i> JSON-based Provisioning</li>
                        <li class="flex items-center gap-3 text-sm font-medium"><i data-lucide="check-circle" class="w-5 h-5 text-brand-500"></i> Webhook Notifications</li>
                        <li class="flex items-center gap-3 text-sm font-medium"><i data-lucide="check-circle" class="w-5 h-5 text-brand-500"></i> SDKs for Python & JS</li>
                    </ul>
                    <button onclick="router.navigate('login')" class="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all">
                        Read the Docs
                    </button>
                </div>
                <div class="reveal [transition-delay:200ms] glass-dark rounded-3xl p-8 shadow-2xl overflow-hidden relative">
                    <div class="flex items-center gap-2 mb-6">
                        <div class="w-3 h-3 rounded-full bg-red-500"></div>
                        <div class="w-3 h-3 rounded-full bg-amber-500"></div>
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                    </div>
                    <pre class="font-mono text-sm text-emerald-400 overflow-x-auto"><code>curl -X POST https://api.odoo.cloud/v1/tenants \
  -H "Authorization: Bearer sk_test_..." \
  -d '{
    "name": "Acme Global",
    "cluster": "eu-central-1",
    "modules": ["crm", "inventory"]
  }'</code></pre>
                </div>
            </section>

            <!-- Footer -->
            <footer class="py-20 border-t border-slate-100 bg-white">
                <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div class="flex items-center gap-2">
                        <div class="w-8 h-8 bg-brand-500 rounded-lg rotate-45 flex items-center justify-center">
                            <i data-lucide="layers" class="text-white w-5 h-5 -rotate-45"></i>
                        </div>
                        <span class="font-display font-bold text-xl tracking-tight">Odoo<span class="text-brand-500">Cloud</span></span>
                    </div>
                    <p class="text-sm text-premium-muted">© 2026 OdooCloud Multi-Tenant Platform. All rights reserved.</p>
                    <div class="flex gap-6">
                        <a href="#" class="text-premium-muted hover:text-brand-500 transition-colors"><i data-lucide="twitter" class="w-5 h-5"></i></a>
                        <a href="#" class="text-premium-muted hover:text-brand-500 transition-colors"><i data-lucide="github" class="w-5 h-5"></i></a>
                        <a href="#" class="text-premium-muted hover:text-brand-500 transition-colors"><i data-lucide="linkedin" class="w-5 h-5"></i></a>
                    </div>
                </div>
            </footer>
        </div>
    `,

    login: () => `
        <div class="min-h-screen flex items-center justify-center bg-premium-bg p-6">
            <div class="w-full max-w-md animate-slide-up">
                <div class="text-center mb-10">
                    <div class="w-12 h-12 bg-brand-500 rounded-xl rotate-45 flex items-center justify-center mx-auto mb-6">
                        <i data-lucide="layers" class="text-white w-7 h-7 -rotate-45"></i>
                    </div>
                    <h1 class="font-display text-3xl font-bold mb-2">Welcome Back</h1>
                    <p class="text-premium-muted">Sign in to manage your environment</p>
                </div>
                <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50">
                    <form onsubmit="event.preventDefault(); router.navigate('dashboard')" class="space-y-6">
                        <div>
                            <label class="block text-sm font-semibold mb-2">Email Address</label>
                            <input type="email" placeholder="name@company.com" class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" value="demo@odoo.cloud">
                        </div>
                        <div>
                            <div class="flex justify-between mb-2">
                                <label class="text-sm font-semibold">Password</label>
                                <a href="#" class="text-xs text-brand-600 font-medium">Forgot?</a>
                            </div>
                            <input type="password" placeholder="••••••••" class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" value="password123">
                        </div>
                        <button type="submit" class="w-full py-4 bg-brand-500 text-white rounded-xl font-bold shadow-lg shadow-brand-500/30 hover:bg-brand-600 transition-all active:scale-[0.98]">
                            Sign In
                        </button>
                    </form>
                    <div class="mt-8 pt-8 border-t border-slate-100 text-center">
                        <p class="text-sm text-premium-muted">New to OdooCloud? <a href="#" class="text-brand-600 font-bold">Create an account</a></p>
                    </div>
                </div>
            </div>
        </div>
    `,

    dashboard: () => `
        <div class="flex min-h-screen">
            ${Views._sidebar()}
            <!-- Content Area -->
            <main class="flex-1 overflow-y-auto bg-premium-bg">
                <header class="px-8 py-6 flex justify-between items-center bg-white border-b border-slate-200">
                    <h2 class="font-display font-bold text-2xl">System Overview</h2>
                    <div class="flex items-center gap-4">
                        <div class="relative">
                            <i data-lucide="bell" class="w-5 h-5 text-slate-400"></i>
                            <span class="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        </div>
                        <div class="h-8 w-[1px] bg-slate-200"></div>
                        <div class="flex items-center gap-3">
                            <div class="w-9 h-9 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center font-bold">AD</div>
                            <div class="hidden md:block">
                                <p class="text-sm font-bold leading-tight">Admin Demo</p>
                                <p class="text-xs text-premium-muted">Enterprise Plan</p>
                            </div>
                        </div>
                    </div>
                </header>

                <div class="p-8 space-y-8 animate-fade-in">
                    <!-- Stats Grid -->
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                            <p class="text-sm text-premium-muted mb-1">Total Tenants</p>
                            <h4 class="text-3xl font-bold">142</h4>
                            <div class="mt-4 flex items-center text-emerald-500 text-xs font-bold">
                                <i data-lucide="trending-up" class="w-3 h-3 mr-1"></i> +12% this month
                            </div>
                        </div>
                        <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                            <p class="text-sm text-premium-muted mb-1">Avg Response Time</p>
                            <h4 class="text-3xl font-bold">84ms</h4>
                            <div class="mt-4 flex items-center text-emerald-500 text-xs font-bold">
                                <i data-lucide="zap" class="w-3 h-3 mr-1"></i> Optimizing
                            </div>
                        </div>
                        <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                            <p class="text-sm text-premium-muted mb-1">Active Modules</p>
                            <h4 class="text-3xl font-bold">38</h4>
                            <div class="mt-4 flex items-center text-slate-400 text-xs font-bold">
                                <i data-lucide="package" class="w-3 h-3 mr-1"></i> 5 new available
                            </div>
                        </div>
                        <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                            <p class="text-sm text-premium-muted mb-1">System Load</p>
                            <h4 class="text-3xl font-bold text-emerald-500">Normal</h4>
                            <div class="mt-4 flex items-center text-emerald-500 text-xs font-bold">
                                <i data-lucide="check-circle" class="w-3 h-3 mr-1"></i> Healthy
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <!-- Chart Area -->
                        <div class="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[400px]">
                            <div class="flex justify-between items-center mb-8">
                                <h3 class="font-bold text-lg">Tenant Growth</h3>
                                <select class="text-sm border-none bg-slate-50 rounded-lg px-3 py-1 outline-none">
                                    <option>Last 30 Days</option>
                                    <option>Last 90 Days</option>
                                </select>
                            </div>
                            <div class="flex items-end justify-between h-[250px] gap-2">
                                ${[40, 60, 45, 80, 55, 90, 70, 85, 100, 75, 95, 110].map(h => `
                                    <div class="flex-1 bg-brand-100 rounded-t-lg transition-all hover:bg-brand-500 cursor-pointer group relative" style="height: ${h}%">
                                        <div class="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">${h} tenants</div>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="flex justify-between mt-4 text-[10px] text-premium-muted font-bold px-1">
                                <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span><span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span><span>NOV</span><span>DEC</span>
                            </div>
                        </div>

                        <!-- Side List -->
                        <div class="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                            <h3 class="font-bold text-lg mb-6">Recent Activity</h3>
                            <div class="space-y-6">
                                ${State.tenants.map(t => `
                                    <div class="flex gap-4 items-start">
                                        <div class="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                                            <i data-lucide="plus-circle" class="w-5 h-5 text-brand-500"></i>
                                        </div>
                                        <div>
                                            <p class="text-sm font-bold">${t.name}</p>
                                            <p class="text-xs text-premium-muted">New instance provisioned in ${t.region}</p>
                                            <span class="text-[10px] text-slate-300 font-bold uppercase tracking-widest">2 min ago</span>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                            <button class="w-full mt-8 py-3 text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors">View all logs</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    `,

    admin: () => `
        <div class="flex min-h-screen">
            ${Views._sidebar()}
            <main class="flex-1 bg-premium-bg overflow-y-auto">
                <header class="px-8 py-6 bg-white border-b border-slate-200 flex justify-between items-center">
                    <div>
                        <h2 class="font-display font-bold text-2xl">Tenant Management</h2>
                        <p class="text-sm text-premium-muted">Manage isolated Odoo environments</p>
                    </div>
                    <button onclick="actions.createTenant()" class="px-6 py-3 bg-brand-500 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-brand-600 shadow-lg shadow-brand-500/20 transition-all hover:scale-105">
                        <i data-lucide="plus" class="w-5 h-5"></i> Create New Tenant
                    </button>
                </header>

                <div class="p-8 animate-fade-in">
                    <div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="w-full text-left">
                                <thead class="bg-slate-50 border-b border-slate-100">
                                    <tr>
                                        <th class="px-8 py-4 text-xs font-bold uppercase tracking-widest text-premium-muted">Tenant Name</th>
                                        <th class="px-8 py-4 text-xs font-bold uppercase tracking-widest text-premium-muted">Status</th>
                                        <th class="px-8 py-4 text-xs font-bold uppercase tracking-widest text-premium-muted">Active Users</th>
                                        <th class="px-8 py-4 text-xs font-bold uppercase tracking-widest text-premium-muted">Region</th>
                                        <th class="px-8 py-4 text-xs font-bold uppercase tracking-widest text-premium-muted">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100">
                                    ${State.tenants.map(t => `
                                        <tr class="hover:bg-slate-50 transition-colors">
                                            <td class="px-8 py-6">
                                                <div class="flex items-center gap-3">
                                                    <div class="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
                                                        <i data-lucide="server" class="w-5 h-5"></i>
                                                    </div>
                                                    <span class="font-bold text-slate-800">${t.name}</span>
                                                </div>
                                            </td>
                                            <td class="px-8 py-6">
                                                <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${t.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}">
                                                    ${t.status}
                                                </span>
                                            </td>
                                            <td class="px-8 py-6 font-medium text-slate-600">${t.users}</td>
                                            <td class="px-8 py-6 font-medium text-slate-600">${t.region}</td>
                                            <td class="px-8 py-6">
                                                <div class="flex gap-2">
                                                    <button class="p-2 hover:bg-slate-200 rounded-lg transition-colors"><i data-lucide="edit-3" class="w-4 h-4"></i></button>
                                                    <button class="p-2 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                                                </div>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    `,

    marketplace: () => `
        <div class="flex min-h-screen">
            ${Views._sidebar()}
            <main class="flex-1 bg-premium-bg overflow-y-auto">
                <header class="px-8 py-6 bg-white border-b border-slate-200">
                    <h2 class="font-display font-bold text-2xl">Module Marketplace</h2>
                    <p class="text-sm text-premium-muted">Extend your tenant environments with premium modules</p>
                </header>

                <div class="p-8 animate-fade-in">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        ${State.modules.map(m => `
                            <div class="premium-card bg-white p-8 rounded-3xl flex flex-col">
                                <div class="flex justify-between items-start mb-6">
                                    <div class="w-14 h-14 bg-slate-50 text-brand-500 rounded-2xl flex items-center justify-center">
                                        <i data-lucide="${m.icon}" class="w-7 h-7"></i>
                                    </div>
                                    <span class="text-sm font-bold text-slate-400">${m.price}</span>
                                </div>
                                <h3 class="font-bold text-xl mb-2">${m.name}</h3>
                                <p class="text-premium-muted text-sm leading-relaxed mb-8 flex-1">${m.desc}</p>
                                <button onclick="actions.installModule('${m.id}')" class="w-full py-3 ${m.installed ? 'bg-slate-100 text-slate-400 cursor-default' : 'bg-brand-500 text-white hover:bg-brand-600 shadow-lg shadow-brand-500/20'} rounded-xl font-bold transition-all">
                                    ${m.installed ? 'Installed' : 'Install Module'}
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </main>
        </div>
    `,

    api: () => `
        <div class="flex min-h-screen">
            ${Views._sidebar()}
            <main class="flex-1 bg-premium-bg overflow-y-auto">
                <header class="px-8 py-6 bg-white border-b border-slate-200">
                    <h2 class="font-display font-bold text-2xl">API Playground</h2>
                    <p class="text-sm text-premium-muted">Test and simulate tenant provisioning via API</p>
                </header>

                <div class="p-8 animate-fade-in">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div class="space-y-6">
                            <div class="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                                <h3 class="font-bold mb-6">Request Builder</h3>
                                <div class="space-y-4">
                                    <div>
                                        <label class="text-xs font-bold uppercase tracking-widest text-premium-muted block mb-2">Endpoint</label>
                                        <div class="flex gap-2">
                                            <span class="px-3 py-2 bg-emerald-50 text-emerald-600 font-bold text-xs rounded-lg border border-emerald-100">POST</span>
                                            <input type="text" value="https://api.odoo.cloud/v1/tenants" class="flex-1 bg-slate-50 border border-slate-100 rounded-lg px-3 text-xs font-mono outline-none" readonly>
                                        </div>
                                    </div>
                                    <div>
                                        <label class="text-xs font-bold uppercase tracking-widest text-premium-muted block mb-2">Payload (JSON)</label>
                                        <textarea class="w-full h-40 bg-slate-900 text-emerald-400 p-4 rounded-xl font-mono text-xs outline-none">{
  "name": "Acme Corp",
  "region": "us-east-1",
  "plan": "enterprise",
  "modules": ["crm", "sales"]
}</textarea>
                                    </div>
                                    <button onclick="actions.simulateApiCall()" id="api-submit" class="w-full py-4 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all">
                                        <i data-lucide="play" class="w-4 h-4 fill-current"></i> Send Request
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div class="bg-slate-900 rounded-3xl p-8 relative overflow-hidden flex flex-col">
                            <div class="flex items-center gap-2 mb-6">
                                <div class="w-3 h-3 rounded-full bg-red-500"></div>
                                <div class="w-3 h-3 rounded-full bg-amber-500"></div>
                                <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                                <span class="text-xs text-slate-500 font-mono ml-4">response.json</span>
                            </div>
                            <div id="api-response" class="font-mono text-xs text-slate-300 whitespace-pre leading-relaxed">
// Click "Send Request" to see output...
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    `,

    billing: () => `
        <div class="flex min-h-screen">
            ${Views._sidebar()}
            <main class="flex-1 bg-premium-bg overflow-y-auto">
                <header class="px-8 py-6 bg-white border-b border-slate-200">
                    <h2 class="font-display font-bold text-2xl">Billing & Plans</h2>
                    <p class="text-sm text-premium-muted">Choose the scale that fits your enterprise</p>
                </header>

                <div class="p-8 animate-fade-in text-center max-w-6xl mx-auto">
                    <div class="inline-flex p-1 bg-slate-100 rounded-xl mb-12">
                        <button class="px-6 py-2 bg-white rounded-lg shadow-sm text-sm font-bold">Monthly</button>
                        <button class="px-6 py-2 text-sm font-bold text-premium-muted">Yearly (Save 20%)</button>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div class="premium-card bg-white p-10 rounded-[2.5rem]">
                            <h3 class="font-bold text-lg mb-2">Startup</h3>
                            <p class="text-premium-muted text-sm mb-8">For small businesses</p>
                            <div class="mb-8">
                                <span class="text-4xl font-bold">$49</span><span class="text-premium-muted">/mo</span>
                            </div>
                            <ul class="space-y-4 mb-10 text-sm text-left">
                                <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-emerald-500"></i> Up to 5 Tenants</li>
                                <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-emerald-500"></i> Basic Support</li>
                                <li class="flex items-center gap-3 text-slate-300"><i data-lucide="x" class="w-4 h-4"></i> API Access</li>
                            </ul>
                            <button class="w-full py-4 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all">Downgrade</button>
                        </div>

                        <div class="premium-card bg-white p-10 rounded-[2.5rem] border-2 border-brand-500 relative">
                            <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">Most Popular</div>
                            <h3 class="font-bold text-lg mb-2">Business</h3>
                            <p class="text-premium-muted text-sm mb-8">Scaling SaaS providers</p>
                            <div class="mb-8">
                                <span class="text-4xl font-bold text-brand-500">$199</span><span class="text-premium-muted">/mo</span>
                            </div>
                            <ul class="space-y-4 mb-10 text-sm text-left">
                                <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-emerald-500"></i> Up to 50 Tenants</li>
                                <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-emerald-500"></i> Priority Support</li>
                                <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-emerald-500"></i> Full API Access</li>
                            </ul>
                            <button class="w-full py-4 bg-brand-500 text-white rounded-2xl font-bold shadow-lg shadow-brand-500/20 hover:bg-brand-600 transition-all">Current Plan</button>
                        </div>

                        <div class="premium-card bg-white p-10 rounded-[2.5rem]">
                            <h3 class="font-bold text-lg mb-2">Enterprise</h3>
                            <p class="text-premium-muted text-sm mb-8">Unlimited potential</p>
                            <div class="mb-8">
                                <span class="text-4xl font-bold">$599</span><span class="text-premium-muted">/mo</span>
                            </div>
                            <ul class="space-y-4 mb-10 text-sm text-left">
                                <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-emerald-500"></i> Unlimited Tenants</li>
                                <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-emerald-500"></i> 24/7 Phone Support</li>
                                <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-emerald-500"></i> Dedicated Infrastructure</li>
                            </ul>
                            <button onclick="actions.showSuccessToast('Request sent! Sales will contact you.')" class="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all">Upgrade Now</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    `,

    _sidebar: () => `
        <aside id="sidebar" class="bg-slate-900 text-white transition-all duration-300 flex flex-col shrink-0 ${State.isSidebarCollapsed ? 'sidebar-collapsed' : 'sidebar-expanded'} h-screen sticky top-0">
            <div class="p-6 flex items-center justify-between">
                <div class="flex items-center gap-3 overflow-hidden">
                    <div class="min-w-[32px] w-8 h-8 bg-brand-500 rounded-lg rotate-45 flex items-center justify-center">
                        <i data-lucide="layers" class="text-white w-5 h-5 -rotate-45"></i>
                    </div>
                    <span class="font-display font-bold text-xl tracking-tight transition-opacity ${State.isSidebarCollapsed ? 'opacity-0' : 'opacity-100'}">Odoo<span class="text-brand-500">Cloud</span></span>
                </div>
            </div>
            
            <nav class="flex-1 px-4 py-6 space-y-2 overflow-hidden">
                <button onclick="router.navigate('dashboard')" class="w-full flex items-center gap-3 px-3 py-3 rounded-xl ${State.currentView === 'dashboard' ? 'bg-brand-500/10 text-brand-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'} font-medium transition-all">
                    <i data-lucide="layout-dashboard" class="w-5 h-5"></i>
                    <span class="${State.isSidebarCollapsed ? 'hidden' : 'block'}">Overview</span>
                </button>
                <button onclick="router.navigate('admin')" class="w-full flex items-center gap-3 px-3 py-3 rounded-xl ${State.currentView === 'admin' ? 'bg-brand-500/10 text-brand-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'} font-medium transition-all">
                    <i data-lucide="globe" class="w-5 h-5"></i>
                    <span class="${State.isSidebarCollapsed ? 'hidden' : 'block'}">Tenants</span>
                </button>
                <button onclick="router.navigate('marketplace')" class="w-full flex items-center gap-3 px-3 py-3 rounded-xl ${State.currentView === 'marketplace' ? 'bg-brand-500/10 text-brand-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'} font-medium transition-all">
                    <i data-lucide="shopping-bag" class="w-5 h-5"></i>
                    <span class="${State.isSidebarCollapsed ? 'hidden' : 'block'}">Marketplace</span>
                </button>
                <button onclick="router.navigate('api')" class="w-full flex items-center gap-3 px-3 py-3 rounded-xl ${State.currentView === 'api' ? 'bg-brand-500/10 text-brand-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'} font-medium transition-all">
                    <i data-lucide="terminal" class="w-5 h-5"></i>
                    <span class="${State.isSidebarCollapsed ? 'hidden' : 'block'}">API Playground</span>
                </button>
                <button onclick="router.navigate('billing')" class="w-full flex items-center gap-3 px-3 py-3 rounded-xl ${State.currentView === 'billing' ? 'bg-brand-500/10 text-brand-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'} font-medium transition-all">
                    <i data-lucide="credit-card" class="w-5 h-5"></i>
                    <span class="${State.isSidebarCollapsed ? 'hidden' : 'block'}">Billing</span>
                </button>
            </nav>

            <div class="p-6 mt-auto">
                <button onclick="actions.toggleSidebar()" class="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-slate-400 hover:text-white transition-all mb-4">
                    <i data-lucide="${State.isSidebarCollapsed ? 'chevron-right' : 'chevron-left'}" class="w-5 h-5"></i>
                    <span class="${State.isSidebarCollapsed ? 'hidden' : 'block'}">Collapse</span>
                </button>
                <button onclick="router.navigate('landing')" class="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-slate-400 hover:text-red-400 transition-all">
                    <i data-lucide="log-out" class="w-5 h-5"></i>
                    <span class="${State.isSidebarCollapsed ? 'hidden' : 'block'}">Logout</span>
                </button>
            </div>
        </aside>
    `
};

// --- Router ---
const router = {
    navigate(view) {
        const app = document.getElementById('app');
        app.classList.add('fade-out');
        
        setTimeout(() => {
            State.currentView = view;
            this.render();
            app.classList.remove('fade-out');
            app.classList.add('fade-in');
            window.scrollTo(0, 0);
            
            // Re-init lucide icons and scroll reveals
            lucide.createIcons();
            initScrollReveal();
        }, 400);
    },

    render() {
        const app = document.getElementById('app');
        const content = Views[State.currentView]();
        app.innerHTML = content;
        app.classList.remove('opacity-0');
        lucide.createIcons();
    }
};

// --- Actions ---
window.actions = {
    toggleSidebar() {
        State.isSidebarCollapsed = !State.isSidebarCollapsed;
        router.render();
    },

    createTenant() {
        const name = prompt("Enter Tenant Name:", "Acme Corp");
        if (name) {
            State.tenants.unshift({
                id: 't' + Date.now(),
                name: name,
                status: 'provisioning',
                users: 0,
                region: 'US-West',
                modules: []
            });
            this.showSuccessToast(`Provisioning environment for ${name}...`);
            router.render();
            
            // Simulate success
            setTimeout(() => {
                const tenant = State.tenants.find(t => t.name === name);
                if (tenant) tenant.status = 'active';
                router.render();
                this.showSuccessToast(`${name} is now active!`);
            }, 3000);
        }
    },

    installModule(id) {
        const module = State.modules.find(m => m.id === id);
        if (module && !module.installed) {
            this.showSuccessToast(`Installing ${module.name}...`);
            setTimeout(() => {
                module.installed = true;
                router.render();
                this.showSuccessToast(`${module.name} successfully installed.`);
            }, 1500);
        }
    },

    simulateApiCall() {
        const btn = document.getElementById('api-submit');
        const res = document.getElementById('api-response');
        if (!btn || !res) return;

        btn.innerHTML = '<div class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>';
        res.innerHTML = "// Processing request...";
        
        setTimeout(() => {
            btn.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i> Request Sent';
            lucide.createIcons();
            res.innerHTML = JSON.stringify({
                status: "success",
                tenant_id: "ten_94Jk21L",
                dns: "acme-corp.odoo.cloud",
                credentials: {
                    admin: "admin@acme.corp",
                    token: "sk_live_************************"
                },
                timestamp: new Date().toISOString()
            }, null, 2);
            
            setTimeout(() => {
                btn.innerHTML = '<i data-lucide="play" class="w-4 h-4 fill-current"></i> Send Request';
                lucide.createIcons();
            }, 2000);
        }, 1200);
    },

    showSuccessToast(msg) {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-slide-up z-[200] border border-white/10';
        toast.innerHTML = `
            <div class="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                <i data-lucide="check" class="w-4 h-4 text-white"></i>
            </div>
            <span class="font-medium text-sm">${msg}</span>
        `;
        document.body.appendChild(toast);
        lucide.createIcons();
        
        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }
};

// --- Initialization ---
function init() {
    // 1. Simulate Loading
    const loader = document.getElementById('loader');
    const progress = document.getElementById('loader-progress');
    let width = 0;
    
    const interval = setInterval(() => {
        width += Math.random() * 30;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
            
            // Hide loader
            setTimeout(() => {
                loader.classList.add('opacity-0');
                setTimeout(() => {
                    loader.style.display = 'none';
                    router.render();
                    initScrollReveal();
                    initScrollProgress();
                }, 1000);
            }, 500);
        }
        progress.style.width = width + '%';
    }, 200);
}

function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (bar) bar.style.width = scrolled + "%";
        
        // Performance: only show bar on landing page
        if (bar) bar.style.display = State.currentView === 'landing' ? 'block' : 'none';
    });
}

function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Global router access
window.router = router;

// Start app
document.addEventListener('DOMContentLoaded', init);
