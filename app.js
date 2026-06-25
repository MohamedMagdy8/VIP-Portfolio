/* ==========================================================================
   MEGO OS - Futuristic Operating System Portfolio JavaScript
   Manages booting, window systems, audio cues, CLI terminal, and command palette
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- System State Configuration ---
    const systemState = {
        bootComplete: false,
        theme: 'dark', // 'dark' or 'light'
        soundEnabled: true,
        activeWindows: new Set(),
        windowZIndex: 200,
        uptimeStart: Date.now(),
        githubUser: 'MohamedMagdy8',
        githubCache: null
    };

    // --- Audio Elements ---
    const audios = {
        click: document.getElementById('audio-click'),
        boot: document.getElementById('audio-boot'),
        error: document.getElementById('audio-error'),
        window: document.getElementById('audio-window')
    };

    function playSound(type) {
        if (systemState.soundEnabled && audios[type]) {
            audios[type].currentTime = 0;
            audios[type].play().catch(() => {/* Ignore autoplays */});
        }
    }

    // --- Simulated Loader Boot Sequence ---
    const bootLines = [
        { text: 'Initializing MEGO Kernel v1.1.0-LTS...', delay: 200 },
        { text: 'CPU: Neural-Magdy Core i7 @ 4.80GHz detected.', delay: 400 },
        { text: 'Memory: 16 GB WebRAM initialized successfully.', delay: 300 },
        { text: 'Loading UI subsystem, compiling glassmorphic filters...', delay: 500 },
        { text: 'Establishing secure connections to registries...', delay: 400 },
        { text: 'Connecting GitHub API: @MohamedMagdy8... Connected.', delay: 600, class: 'success' },
        { text: 'Querying project databases... 4 applications found.', delay: 400 },
        { text: 'Compiling skills ecosystem graph... Done.', delay: 300 },
        { text: 'System boot processes successfully finalized.', delay: 300, class: 'success' },
        { text: 'SYSTEM READY.', delay: 200, class: 'success' }
    ];

    const bootConsole = document.getElementById('boot-console');
    const bootProgressBar = document.querySelector('.boot-progress-bar');
    const bootStatus = document.getElementById('boot-status');
    const bootScreen = document.getElementById('boot-screen');
    const desktop = document.getElementById('desktop');

    let currentBootLine = 0;
    let bootProgress = 0;

    function runBootloader() {
        playSound('boot');
        
        // Progress bar simulation
        const progressInterval = setInterval(() => {
            if (bootProgress < 100) {
                bootProgress += 1;
                bootProgressBar.style.width = `${bootProgress}%`;
            }
        }, 35);

        function printNextLine() {
            if (currentBootLine < bootLines.length) {
                const lineInfo = bootLines[currentBootLine];
                const lineDiv = document.createElement('div');
                lineDiv.className = `boot-line ${lineInfo.class || ''}`;
                lineDiv.textContent = `> ${lineInfo.text}`;
                bootConsole.appendChild(lineDiv);
                bootConsole.scrollTop = bootConsole.scrollHeight;

                bootStatus.textContent = lineInfo.text;
                currentBootLine++;

                setTimeout(printNextLine, lineInfo.delay);
            } else {
                // Ensure progress reaches 100
                clearInterval(progressInterval);
                bootProgressBar.style.width = '100%';
                
                setTimeout(() => {
                    bootScreen.classList.add('boot-fade-out');
                    desktop.classList.remove('desktop-hidden');
                    systemState.bootComplete = true;
                    setTimeout(() => {
                        bootScreen.style.display = 'none';
                        // Trigger stats counter
                        startMetricCounters();
                        // Pre-populate GitHub info
                        fetchGitHubDetails();
                    }, 800);
                }, 600);
            }
        }

        setTimeout(printNextLine, 300);
    }

    // Begin boot process
    runBootloader();

    // --- Interactive Particles Background Canvas ---
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');

    let particles = [];
    const maxParticles = 60;
    let mousePos = { x: null, y: null };

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Boundary wrap around
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }

        draw() {
            ctx.fillStyle = systemState.theme === 'dark' 
                ? `rgba(56, 139, 253, ${this.opacity})` 
                : `rgba(37, 99, 235, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < maxParticles; i++) {
            particles.push(new Particle());
        }
    }
    initParticles();

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw links between nearby particles
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 100) {
                    ctx.strokeStyle = systemState.theme === 'dark'
                        ? `rgba(56, 139, 253, ${0.12 * (1 - dist / 100)})`
                        : `rgba(37, 99, 235, ${0.1 * (1 - dist / 100)})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }

            // Mouse proximity interact
            if (mousePos.x !== null) {
                const dx = particles[i].x - mousePos.x;
                const dy = particles[i].y - mousePos.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.strokeStyle = systemState.theme === 'dark'
                        ? `rgba(188, 140, 255, ${0.2 * (1 - dist / 120)})`
                        : `rgba(124, 58, 237, ${0.15 * (1 - dist / 120)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mousePos.x, mousePos.y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    window.addEventListener('pointermove', (e) => {
        mousePos.x = e.clientX;
        mousePos.y = e.clientY;
    });

    window.addEventListener('pointerleave', () => {
        mousePos.x = null;
        mousePos.y = null;
    });

    // --- Custom Cursor Logic ---
    const cursorDot = document.getElementById('custom-cursor');
    const cursorFollower = document.getElementById('custom-cursor-follower');

    window.addEventListener('pointermove', (e) => {
        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
        
        cursorFollower.animate({
            left: `${e.clientX}px`,
            top: `${e.clientY}px`
        }, { duration: 250, fill: 'forwards' });
    });

    // Handle cursor transformations on interactable hovers
    const setupCursorHovers = () => {
        const hoverables = document.querySelectorAll('button, a, .desktop-icon, .skill-tag, .sidebar-item, .project-app-card, input, textarea');
        hoverables.forEach(item => {
            item.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            item.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    };
    setupCursorHovers();

    // --- Theme System Switcher ---
    const themeBtn = document.getElementById('theme-toggle');
    const dropdownThemeBtn = document.getElementById('dropdown-theme-toggle');

    function toggleTheme() {
        playSound('click');
        const root = document.documentElement;
        if (systemState.theme === 'dark') {
            systemState.theme = 'light';
            root.setAttribute('data-theme', 'light');
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            if (dropdownThemeBtn) dropdownThemeBtn.innerHTML = '<i class="fa-solid fa-circle-half-stroke"></i> Set Dark Theme';
        } else {
            systemState.theme = 'dark';
            root.removeAttribute('data-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            if (dropdownThemeBtn) dropdownThemeBtn.innerHTML = '<i class="fa-solid fa-circle-half-stroke"></i> Set Light Theme';
        }
    }
    themeBtn.addEventListener('click', toggleTheme);
    if (dropdownThemeBtn) dropdownThemeBtn.addEventListener('click', toggleTheme);

    // --- Sound System Switcher ---
    const audioBtn = document.getElementById('audio-toggle');
    audioBtn.addEventListener('click', () => {
        systemState.soundEnabled = !systemState.soundEnabled;
        playSound('click');
        if (systemState.soundEnabled) {
            audioBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
        } else {
            audioBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
        }
    });

    // --- Top Bar clock ---
    const clockContainer = document.getElementById('system-clock');
    function updateClock() {
        const now = new Date();
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        const dayName = days[now.getDay()];
        const monthName = months[now.getMonth()];
        const dateNum = now.getDate();
        
        let hrs = now.getHours();
        const mins = String(now.getMinutes()).padStart(2, '0');
        const ampm = hrs >= 12 ? 'PM' : 'AM';
        hrs = hrs % 12;
        hrs = hrs ? hrs : 12; // 0 becomes 12
        const hrsStr = String(hrs).padStart(2, '0');

        clockContainer.textContent = `${dayName} ${monthName} ${dateNum} ${hrsStr}:${mins} ${ampm}`;
    }
    updateClock();
    setInterval(updateClock, 1000);

    // System Dropdown logic
    const sysTrigger = document.getElementById('system-menu-trigger');
    const sysDropdown = document.getElementById('system-dropdown');

    sysTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        playSound('click');
        sysDropdown.classList.toggle('hidden');
    });

    document.addEventListener('click', () => {
        sysDropdown.classList.add('hidden');
    });

    window.rebootSystem = function() {
        playSound('click');
        sysDropdown.classList.add('hidden');
        desktop.classList.add('desktop-hidden');
        bootScreen.style.display = 'flex';
        bootScreen.classList.remove('boot-fade-out');
        bootConsole.innerHTML = '';
        currentBootLine = 0;
        bootProgress = 0;
        systemState.bootComplete = false;
        setTimeout(runBootloader, 400);
    };

    // --- Uptime Counter ---
    const uptimeContainer = document.getElementById('uptime-counter');
    function updateUptime() {
        const diff = Date.now() - systemState.uptimeStart;
        const secs = Math.floor(diff / 1000) % 60;
        const mins = Math.floor(diff / (1000 * 60)) % 60;
        const hrs = Math.floor(diff / (1000 * 60 * 60));

        const hoursStr = String(hrs).padStart(2, '0');
        const minsStr = String(mins).padStart(2, '0');
        const secsStr = String(secs).padStart(2, '0');

        if (uptimeContainer) {
            uptimeContainer.textContent = `${hoursStr}:${minsStr}:${secsStr}`;
        }
    }
    setInterval(updateUptime, 1000);

    // --- Hero Section Cycling Role Text ---
    const rolesList = [
        'Full Stack Developer',
        'React Developer',
        'Next.js Developer',
        'Problem Solver',
        'Data Enthusiast'
    ];
    const roleElem = document.getElementById('animated-role');
    let currentRoleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function cycleRoles() {
        if (!roleElem) return;
        const currentRole = rolesList[currentRoleIdx];
        
        if (isDeleting) {
            roleElem.textContent = currentRole.substring(0, charIdx - 1);
            charIdx--;
            typingSpeed = 50;
        } else {
            roleElem.textContent = currentRole.substring(0, charIdx + 1);
            charIdx++;
            typingSpeed = 120;
        }

        if (!isDeleting && charIdx === currentRole.length) {
            // Stay briefly before deleting
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            currentRoleIdx = (currentRoleIdx + 1) % rolesList.length;
            typingSpeed = 500;
        }

        setTimeout(cycleRoles, typingSpeed);
    }
    setTimeout(cycleRoles, 1500);

    // --- Metrics Counter Animation ---
    function startMetricCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            let current = 0;
            const step = Math.ceil(target / 45); // Speed multiplier

            const countInterval = setInterval(() => {
                if (current < target) {
                    current += step;
                    if (current > target) current = target;
                    // Format commas for huge numbers
                    counter.textContent = current.toLocaleString();
                } else {
                    clearInterval(countInterval);
                }
            }, 30);
        });
    }

    // --- Window Management Subsystem ---
    const openWindowsMap = {}; // Tracks initialized/shown apps
    const windowContainer = document.getElementById('window-container');
    const dockContainer = document.getElementById('dock-container');

    window.openWindow = function(appId) {
        playSound('window');
        const win = document.getElementById(`win-${appId}`);
        if (!win) return;

        // Bring to front
        systemState.windowZIndex++;
        win.style.zIndex = systemState.windowZIndex;

        // Visual show
        win.classList.remove('hidden');
        win.classList.remove('window-minimized');
        setTimeout(() => win.classList.add('window-open'), 10);
        win.classList.add('active-window');

        // Remove active class from other windows
        document.querySelectorAll('.app-window').forEach(w => {
            if (w.id !== `win-${appId}`) w.classList.remove('active-window');
        });

        systemState.activeWindows.add(appId);
        updateDockIndicator(appId, true);

        // Specific app window launch events
        if (appId === 'terminal') {
            document.getElementById('cli-input').focus();
        }
    };

    window.closeWindow = function(appId) {
        playSound('click');
        const win = document.getElementById(`win-${appId}`);
        if (win) {
            win.classList.remove('window-open');
            win.classList.remove('active-window');
            setTimeout(() => {
                win.classList.add('hidden');
            }, 150);
        }
        systemState.activeWindows.delete(appId);
        updateDockIndicator(appId, false);
    };

    window.minimizeWindow = function(appId) {
        playSound('click');
        const win = document.getElementById(`win-${appId}`);
        if (win) {
            win.classList.remove('window-open');
            win.classList.remove('active-window');
            win.classList.add('window-minimized');
        }
        // Keep in active list but remove active-window glow styling
    };

    window.maximizeWindow = function(appId) {
        playSound('click');
        const win = document.getElementById(`win-${appId}`);
        if (win) {
            win.classList.toggle('window-maximized');
        }
    };

    function updateDockIndicator(appId, isRunning) {
        // Find dock item that triggers this app
        const dockItems = document.querySelectorAll('.dock-item');
        dockItems.forEach(item => {
            const clickAttr = item.getAttribute('onclick');
            if (clickAttr && clickAttr.includes(`'${appId}'`)) {
                if (isRunning) {
                    item.classList.add('running');
                } else {
                    item.classList.remove('running');
                }
            }
        });
    }

    // Focus window on click
    document.querySelectorAll('.app-window').forEach(win => {
        win.addEventListener('pointerdown', () => {
            const appId = win.getAttribute('data-app');
            // Bring to front
            systemState.windowZIndex++;
            win.style.zIndex = systemState.windowZIndex;

            win.classList.add('active-window');
            // Remove active style from others
            document.querySelectorAll('.app-window').forEach(w => {
                if (w.id !== win.id) w.classList.remove('active-window');
            });
        });
    });

    // --- Draggable Windows Implementation (PointerEvents) ---
    document.querySelectorAll('.app-window').forEach(win => {
        const header = win.querySelector('.window-header');
        if (!header) return;

        let isDragging = false;
        let startX, startY, initialX, initialY;

        header.addEventListener('pointerdown', (e) => {
            // Ignore click on control buttons
            if (e.target.closest('.window-controls')) return;

            // Prevent text selection
            e.preventDefault();

            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            
            // Current position parameters
            const style = window.getComputedStyle(win);
            initialX = parseInt(style.left, 10);
            initialY = parseInt(style.top, 10);

            // Capture pointer for smoothness
            header.setPointerCapture(e.pointerId);
            
            // Bring to front
            systemState.windowZIndex++;
            win.style.zIndex = systemState.windowZIndex;
            win.classList.add('active-window');
            document.querySelectorAll('.app-window').forEach(w => {
                if (w.id !== win.id) w.classList.remove('active-window');
            });
        });

        header.addEventListener('pointermove', (e) => {
            if (!isDragging) return;
            
            // Disable dragging if maximized
            if (win.classList.contains('window-maximized')) return;

            const dx = e.clientX - startX;
            const dy = e.clientY - startY;

            // New positioning
            let newX = initialX + dx;
            let newY = initialY + dy;

            // Boundary constraints (ensure header doesn't slip off top bar)
            if (newY < 5) newY = 5;
            if (newX < -win.offsetWidth + 80) newX = -win.offsetWidth + 80;
            if (newX > window.innerWidth - 80) newX = window.innerWidth - 80;

            win.style.left = `${newX}px`;
            win.style.top = `${newY}px`;
        });

        header.addEventListener('pointerup', (e) => {
            if (isDragging) {
                header.releasePointerCapture(e.pointerId);
                isDragging = false;
            }
        });

        header.addEventListener('pointercancel', (e) => {
            if (isDragging) {
                header.releasePointerCapture(e.pointerId);
                isDragging = false;
            }
        });
    });

    // --- Interactive Technology Ecosystem Inspector ---
    const skillTags = document.querySelectorAll('.skill-tag');
    const skillInspector = document.getElementById('skill-inspector');
    const inspectName = document.getElementById('inspector-tech-name');
    const inspectLvl = document.getElementById('inspector-tech-lvl');
    const inspectDesc = document.getElementById('inspector-tech-desc');

    const techDescriptions = {
        'React.js': 'Powerful component-driven library for crafting reactive SaaS dashboards and custom web tools.',
        'Next.js': 'Vercel framework optimization rendering static pages, SEO structures, and dynamic backend server rendering.',
        'JavaScript': 'ES6 script capabilities executing animations, desktop windows management, APIs, and client-side processing.',
        'HTML5': 'Semantic layout structures ensuring screen reader tags, accessibilities, and premium SEO standards.',
        'CSS3': 'Advanced styling grid architectures, Custom properties, Glassmorphism, animations, and responsive rules.',
        'Tailwind CSS': 'Utility-first library structuring layouts, neon themes, custom styles, and clean mobile interfaces.',
        'Bootstrap': 'Responsive framework structure, templates mapping, grid containers, and standard SaaS widgets layout.',
        'Node.js': 'Server environment architecture processing network requests, API paths, file queries, and database systems.',
        'REST APIs': 'Secure, unified endpoint methods transferring JSON parameters between database schemas and clients.',
        'JWT Auth': 'JSON Web Token security parameters generating hashes for identity tracking and access privilege boundaries.',
        'MongoDB': 'NoSQL document schema modeling data, queries, and scaling databases structures dynamically.',
        'Express.js': 'Clean router middleware system optimizing HTTP pathways and controller queries inside Node backends.',
        'Python': 'Data analytics pipeline utilizing robust numerical calculations, scripting tasks, and regressions mapping.',
        'Pandas': 'Python structural manipulation library cleansing datasets, rendering files, and query modeling.',
        'NumPy': 'Advanced mathematical module modeling multi-dimensional arrays, matrix products, and analytics.',
        'Scikit-learn': 'Machine Learning module mapping data points, modeling linear regressions, predictions, and valuations.',
        'Power BI': 'Microsoft reporting software compiling spreadsheets, building dashboards, and analyzing employee KPIs.',
        'Git': 'Version control ledger tracking file changes, commits, rollback tags, and branch syncs.',
        'GitHub': 'Repository registry hosting codes, executing actions workflows, and showcasing contribution grids.',
        'VS Code': 'Primary developer IDE customized with shell tools, diagnostics, code formatters, and debuggers.',
        'Jupyter': 'Interactive environment executing line-by-line python procedures, data charts, and model tests.'
    };

    skillTags.forEach(tag => {
        tag.addEventListener('click', () => {
            playSound('click');
            
            // Remove selection class from other tags
            skillTags.forEach(t => t.classList.remove('selected-tag'));
            tag.classList.add('selected-tag');

            // Set detail info
            const name = tag.textContent.trim();
            const lvl = tag.getAttribute('data-lvl');
            const desc = techDescriptions[name] || 'Active technical framework in Mohamed\'s professional systems.';

            inspectName.textContent = name;
            inspectLvl.textContent = lvl;
            inspectDesc.textContent = desc;

            // Highlight levels with visual coloring
            inspectLvl.className = 'detail-badge';
            if (lvl === 'Expert') inspectLvl.style.backgroundColor = 'var(--accent-green)';
            else if (lvl === 'Advanced') inspectLvl.style.backgroundColor = 'var(--accent-blue)';
            else inspectLvl.style.backgroundColor = 'var(--accent-purple)';

            skillInspector.classList.remove('hidden');
        });
    });

    // --- Projects Filtering & Detail Browser ---
    const filterItems = document.querySelectorAll('.sidebar-item');
    const projectCards = document.querySelectorAll('.project-app-card');
    const projectsGrid = document.getElementById('projects-grid');
    const projectDetail = document.getElementById('project-detail-view');
    const projectDetailContent = document.getElementById('project-detail-content');

    filterItems.forEach(item => {
        item.addEventListener('click', () => {
            playSound('click');
            filterItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const filterVal = item.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterVal === 'all' || category === filterVal) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });

            // If a detail was open, close it
            closeProjectDetail();
        });
    });

    const projectData = {
        dentcare: {
            title: 'DentCare Management System',
            category: 'Full Stack Architecture',
            badgeClass: 'dentcare-bg',
            icon: 'fa-heart-pulse',
            tags: ['React.js', 'Node.js', 'Express', 'MongoDB', 'JWT', 'RBAC', 'REST APIs'],
            desc: 'A comprehensive management platform built for dental clinics to manage client records, schedule checkups, configure bills, and organize workflows. Implements secure JWT authentication alongside role-based access control (RBAC) levels for Admins, Doctors, and Receptionists.',
            highlights: [
                'Secure Authentication: Custom JWT session tracking.',
                'Role-Based Authorization: Controls access scopes on route segments.',
                'Database System: Relational schema configurations modeled in MongoDB.',
                'REST Integration: High-performance endpoint querying.'
            ]
        },
        usedcars: {
            title: 'Used Cars Price Prediction',
            category: 'Machine Learning Models & Data Analytics',
            badgeClass: 'cars-bg',
            icon: 'fa-car-side',
            tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Regression Models', 'Data Analytics'],
            desc: 'A machine learning investigation platform analyzing 10,000+ used vehicle parameters (mileage, engine size, year, make) to output valuation predictions. Cleans and cleanses datasets, generates correlations, and optimizes multi-variable linear regressions.',
            highlights: [
                'Predictive Modeling: Linear, Ridge, and Random Forest regressions.',
                'Large Scale Cleanse: Maps and profiles 10,000+ data instances.',
                'Visualization Plots: Generates scatter graphs and feature coefficient grids.',
                'Notebook Workflow: Scripted in Jupyter with Pandas pipelines.'
            ]
        },
        hrdashboard: {
            title: 'HR Analytics Dashboard',
            category: 'Business Intelligence & Reporting',
            badgeClass: 'hr-bg',
            icon: 'fa-chart-column',
            tags: ['Power BI', 'Excel', 'Data Cleansing', 'KPI Metrics', 'Executive Reporting'],
            desc: 'A strategic dashboard capturing corporate human resources metrics. Focuses on employee attrition trends, career satisfaction indicators, income distribution, and performance KPIs. Enables executives to perform instant slice filters.',
            highlights: [
                'Interactive Slicers: Filter metrics by Department, Education, or Gender.',
                'Key KPI Trackers: Live attrition percentages and satisfaction indicators.',
                'Executive Reporting: Designed with corporate dashboard standards.',
                'Data Cleaning: Structured database views cleaned inside Power BI Query.'
            ]
        },
        footballstore: {
            title: 'Football Clothing Store',
            category: 'E-commerce UI & Responsive Client Layout',
            badgeClass: 'store-bg',
            icon: 'fa-shirt',
            tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'E-commerce UI'],
            desc: 'A sleek client storefront showcasing team jersey designs and sportswear. Configured with smooth CSS grid layouts, CSS custom property animation routines, interactive cart menus, and optimized responsive parameters for mobile screens.',
            highlights: [
                'Modern UI: Tesla and Apple styled products layout grid.',
                'Responsive Shell: Seamless adaptability on small mobile devices.',
                'Tactile Add-to-cart: Animations updating item counts.',
                'Fast Speeds: 98+ score on Lighthouse rendering speed audits.'
            ]
        }
    };

    window.openProjectDetail = function(projKey) {
        playSound('click');
        const data = projectData[projKey];
        if (!data) return;

        let tagsHTML = '';
        data.tags.forEach(tag => {
            tagsHTML += `<span>${tag}</span>`;
        });

        let highlightsHTML = '';
        data.highlights.forEach(hl => {
            highlightsHTML += `
                <div class="feature-node">
                    <i class="fa-solid fa-square-check"></i>
                    <span>${hl}</span>
                </div>
            `;
        });

        projectDetailContent.innerHTML = `
            <div class="detail-header-row">
                <div class="proj-app-icon ${data.badgeClass}">
                    <i class="fa-solid ${data.icon}"></i>
                </div>
                <div>
                    <h2 class="text-gradient">${data.title}</h2>
                    <p class="role-badge" style="margin-top: 5px;">${data.category}</p>
                </div>
            </div>
            
            <p class="detail-desc-text">${data.desc}</p>
            
            <div class="proj-tags" style="margin-top: 10px;">
                ${tagsHTML}
            </div>

            <div class="divider"></div>
            
            <h3 style="font-size: 0.9rem; font-weight: 700; margin-bottom: 10px;"><i class="fa-solid fa-star text-yellow"></i> System Highlights</h3>
            <div class="detail-features">
                ${highlightsHTML}
            </div>
        `;

        projectsGrid.classList.add('hidden');
        projectDetail.classList.remove('hidden');
        
        setupCursorHovers();
    };

    window.closeProjectDetail = function() {
        playSound('click');
        projectDetail.classList.add('hidden');
        projectsGrid.classList.remove('hidden');
    };

    // --- GitHub API Command Center Integration ---
    function fetchGitHubDetails() {
        // First render mock data to prevent empty states
        renderMockGitHubData();

        fetch(`https://api.github.com/users/${systemState.githubUser}`)
            .then(res => {
                if (!res.ok) throw new Error('API limit or network error');
                return res.json();
            })
            .then(data => {
                // Update avatar & info
                const avatar = document.getElementById('git-avatar-img');
                if (avatar) avatar.src = data.avatar_url;
                
                const reposBig = document.getElementById('git-repos-big');
                const reposCompact = document.getElementById('git-repos-count');
                if (reposBig) reposBig.textContent = data.public_repos;
                if (reposCompact) reposCompact.textContent = data.public_repos;
            })
            .catch(() => {
                // Keep static fallbacks silently
            });

        fetch(`https://api.github.com/users/${systemState.githubUser}/repos?sort=updated&per_page=6`)
            .then(res => {
                if (!res.ok) throw new Error('API limit or network error');
                return res.json();
            })
            .then(repos => {
                renderGitHubRepos(repos);
            })
            .catch(() => {
                // Keep default mocked repos
            });
    }

    const mockRepos = [
        {
            name: 'DentCare-System',
            html_url: 'https://github.com/MohamedMagdy8',
            description: 'Full stack dentist medical clinic records system built in React, Node, Express & MongoDB.',
            language: 'JavaScript',
            stargazers_count: 5,
            forks_count: 1
        },
        {
            name: 'used-cars-ml-predictions',
            html_url: 'https://github.com/MohamedMagdy8',
            description: 'Analyzing and modeling 10,000+ car listings to optimize valuation ML linear regressions.',
            language: 'Python',
            stargazers_count: 4,
            forks_count: 0
        },
        {
            name: 'HR-insights-dashboard',
            html_url: 'https://github.com/MohamedMagdy8',
            description: 'Power BI dynamic charts charting employee statistics, attrition rates, and executive KPIs.',
            language: 'PowerBI',
            stargazers_count: 3,
            forks_count: 1
        },
        {
            name: 'football-clothing-store',
            html_url: 'https://github.com/MohamedMagdy8',
            description: 'Premium responsive storefront structured in HTML5, CSS Grid, and custom animations.',
            language: 'CSS',
            stargazers_count: 6,
            forks_count: 2
        }
    ];

    function renderMockGitHubData() {
        renderGitHubRepos(mockRepos);
        generateContributionCalendar();
    }

    function renderGitHubRepos(repos) {
        const listContainer = document.getElementById('git-repos-list');
        if (!listContainer) return;
        
        listContainer.innerHTML = '';
        
        if (repos.length === 0) {
            listContainer.innerHTML = '<div class="git-repo-loader">No active repositories found.</div>';
            return;
        }

        repos.slice(0, 4).forEach(repo => {
            let langDotClass = 'js-dot';
            if (repo.language === 'Python') langDotClass = 'python-dot';
            else if (repo.language === 'CSS') langDotClass = 'css-dot';
            else if (repo.language === 'HTML') langDotClass = 'html-dot';
            else if (repo.language === 'PowerBI') langDotClass = 'react-dot';

            const card = document.createElement('div');
            card.className = 'git-repo-card';
            card.innerHTML = `
                <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="git-repo-name">
                    ${repo.name} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.65rem;"></i>
                </a>
                <p class="git-repo-desc">${repo.description || 'Public programming repository.'}</p>
                <div class="git-repo-meta">
                    <span class="repo-lang">
                        <span class="lang-dot ${langDotClass}"></span>
                        <span>${repo.language || 'Code'}</span>
                    </span>
                    <span>
                        <i class="fa-solid fa-star text-yellow"></i> ${repo.stargazers_count}
                    </span>
                </div>
            `;
            listContainer.appendChild(card);
        });
        setupCursorHovers();
    }

    // Dynamic rendering of contribution grid calendar
    function generateContributionCalendar() {
        const miniGraph = document.getElementById('git-mini-graph');
        const mainGraph = document.getElementById('git-main-graph');

        if (!mainGraph) return;

        // Populate mini graph (24 columns)
        if (miniGraph) {
            miniGraph.innerHTML = '';
            for (let c = 0; c < 24; c++) {
                const col = document.createElement('div');
                col.className = 'git-col';
                for (let r = 0; r < 7; r++) {
                    const sq = document.createElement('div');
                    const lvl = Math.floor(Math.random() * 5); // 0 to 4 levels
                    sq.className = `git-square lvl-${lvl}`;
                    col.appendChild(sq);
                }
                miniGraph.appendChild(col);
            }
        }

        // Populate main graph inside window (53 columns)
        mainGraph.innerHTML = '';
        for (let c = 0; c < 53; c++) {
            const col = document.createElement('div');
            col.className = 'git-col';
            for (let r = 0; r < 7; r++) {
                const sq = document.createElement('div');
                // Create a realistic-looking GitHub contribution graph
                let lvl = 0;
                const seed = Math.random();
                if (seed > 0.88) lvl = 4;
                else if (seed > 0.72) lvl = 3;
                else if (seed > 0.50) lvl = 2;
                else if (seed > 0.25) lvl = 1;
                sq.className = `git-square lvl-${lvl}`;
                col.appendChild(sq);
            }
            mainGraph.appendChild(col);
        }
    }

    // --- Simulated Shell CLI Terminal App ---
    const cliInput = document.getElementById('cli-input');
    const cliOutput = document.getElementById('cli-output');
    const cliBody = document.getElementById('cli-window-body');

    if (cliInput) {
        cliInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const cmdText = cliInput.value.trim();
                cliInput.value = '';
                
                if (cmdText) {
                    processTerminalCommand(cmdText);
                }
            }
        });
        
        // Refocus input if clicking body
        cliBody.addEventListener('click', () => {
            cliInput.focus();
        });
    }

    function writeCliLine(text, cssClass = '') {
        const line = document.createElement('div');
        line.className = `cli-line ${cssClass}`;
        line.innerHTML = text;
        cliOutput.appendChild(line);
        cliBody.scrollTop = cliBody.scrollHeight;
    }

    function processTerminalCommand(rawCmd) {
        // Echo command
        writeCliLine(`<span class="cli-prompt">mego@mego-os:~$</span> ${rawCmd}`);
        
        const args = rawCmd.toLowerCase().split(' ');
        const primary = args[0];

        switch(primary) {
            case 'help':
                writeCliLine('Available Commands:');
                writeCliLine('  <span class="text-blue">neofetch</span>      Display system diagnostic parameters.');
                writeCliLine('  <span class="text-blue">skills</span>        Query active technology stack.');
                writeCliLine('  <span class="text-blue">projects</span>      List installed software applications.');
                writeCliLine('  <span class="text-blue">contact</span>       Print secure communication connection parameters.');
                writeCliLine('  <span class="text-blue">theme [theme]</span> Switch theme (<span class="text-yellow">dark</span> or <span class="text-yellow">light</span>).');
                writeCliLine('  <span class="text-blue">clear</span>         Purge console buffer details.');
                break;
            case 'neofetch':
                writeCliLine(`
<span class="text-blue">       /\\___/\\</span>       <span class="text-purple">mego@mego-os</span>
<span class="text-blue">      (  o o  )</span>      ------------
<span class="text-blue">      (  =v=  )</span>      OS: MEGO OS v1.1.0-LTS
<span class="text-blue">      /       \\</span>      Kernel: Web-JS-Kernel-v1
<span class="text-blue">     / (     ) \\</span>     Uptime: ${document.getElementById('uptime-counter').textContent}
<span class="text-blue">    /   \\___/   \\</span>    CPU: Neural-Magdy Core i7
<span class="text-blue">    \\___________/</span>    Memory: 16 GB WebRAM
                     Student Status: Computer & Data Science (2023-27)
                `);
                break;
            case 'skills':
                writeCliLine('Executing Ecosystem Scan...', 'text-green');
                writeCliLine('  Frontend: React.js, Next.js, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap');
                writeCliLine('  Backend:  Node.js, Express, MongoDB, REST APIs, JWT Auth');
                writeCliLine('  Data/ML:  Python, Pandas, NumPy, Scikit-learn, Power BI');
                writeCliLine('  Tools:    Git, GitHub, VS Code, Jupyter Notebook');
                break;
            case 'projects':
                writeCliLine('Installed Software Applications:', 'text-green');
                writeCliLine('  01. <span class="text-yellow">DentCare</span> - Dentist Management system (Full Stack Stack)');
                writeCliLine('  02. <span class="text-yellow">UsedCars</span> - Machine Learning regressive valuation modeling');
                writeCliLine('  03. <span class="text-yellow">HR_Dashboard</span> - corporate KPI metrics tracking Power BI interface');
                writeCliLine('  04. <span class="text-yellow">FootballStore</span> - E-commerce clothing UI platform');
                break;
            case 'contact':
                writeCliLine('Establishing communication lines...', 'text-green');
                writeCliLine('  Email:    mohamedmagdy882005@gmail.com');
                writeCliLine('  Phone:    +20 101 569 7669');
                writeCliLine('  LinkedIn: linkedin.com/in/mohamed-magdy-882005');
                writeCliLine('  GitHub:   github.com/MohamedMagdy8');
                break;
            case 'theme':
                const selectedTheme = args[1];
                if (selectedTheme === 'light' || selectedTheme === 'white') {
                    if (systemState.theme !== 'light') toggleTheme();
                    writeCliLine('Switched system visual layout to LIGHT theme.');
                } else if (selectedTheme === 'dark' || selectedTheme === 'black') {
                    if (systemState.theme !== 'dark') toggleTheme();
                    writeCliLine('Switched system visual layout to DARK theme.');
                } else {
                    writeCliLine('Error: Invalid theme choice. Type <span class="text-orange">theme dark</span> or <span class="text-orange">theme light</span>.', 'text-orange');
                }
                break;
            case 'clear':
                cliOutput.innerHTML = '';
                break;
            default:
                playSound('error');
                writeCliLine(`bash: command not found: ${primary}. Type <span class="text-blue">help</span> to list active scripts.`, 'text-orange');
        }
        writeCliLine('&nbsp;');
    }

    // --- Command Palette System (Ctrl + K / Search icon) ---
    const cmdPalette = document.getElementById('cmd-palette-overlay');
    const cmdPaletteInput = document.getElementById('cmd-palette-input');
    const cmdPaletteResults = document.getElementById('cmd-palette-results');
    const ctrlKTrigger = document.getElementById('ctrl-k-trigger');
    const dockSearchBtn = document.getElementById('dock-ctrl-k');
    const dropdownSearchBtn = document.getElementById('dropdown-ctrl-k');

    const paletteActions = [
        { label: 'Profile.sys', desc: 'Open System Profile (About Mohamed)', category: 'app', id: 'about', icon: 'fa-user-gear' },
        { label: 'Ecosystem.sh', desc: 'Open interactive Skills Ecosystem', category: 'app', id: 'skills', icon: 'fa-cubes' },
        { label: 'Projects.app', desc: 'Open Projects explorer', category: 'app', id: 'projects', icon: 'fa-folder-open' },
        { label: 'Career.log', desc: 'Open Career Log Experience Timeline', category: 'app', id: 'experience', icon: 'fa-timeline' },
        { label: 'GitHub.cmd', desc: 'Open GitHub stats integration board', category: 'app', id: 'github', icon: 'fa-brands fa-github' },
        { label: 'Why_Me.info', desc: 'Open operational scorecard analysis card', category: 'app', id: 'why', icon: 'fa-brain' },
        { label: 'Connect.term', desc: 'Open secure communication connection portal', category: 'app', id: 'contact', icon: 'fa-envelope-open-text' },
        { label: 'Terminal', desc: 'Open simulated bin/bash CLI terminal', category: 'app', id: 'terminal', icon: 'fa-terminal' },
        
        { label: 'Switch Theme', desc: 'Toggle Dark / Light mode UI styling', category: 'setting', action: toggleTheme, icon: 'fa-circle-half-stroke' },
        { label: 'Toggle Sound Effects', desc: 'Enable/disable click & window audios', category: 'setting', action: () => audioBtn.click(), icon: 'fa-volume-high' },
        { label: 'Reboot System', desc: 'Restart OS loader simulation', category: 'action', action: () => window.rebootSystem(), icon: 'fa-rotate-right' }
    ];

    let selectedResultIdx = 0;
    let filteredActions = [...paletteActions];

    function showPalette() {
        playSound('click');
        cmdPalette.classList.remove('hidden');
        cmdPaletteInput.value = '';
        cmdPaletteInput.focus();
        filterPaletteResults('');
    }

    function hidePalette() {
        cmdPalette.classList.add('hidden');
    }

    ctrlKTrigger.addEventListener('click', showPalette);
    if (dockSearchBtn) dockSearchBtn.addEventListener('click', showPalette);
    if (dropdownSearchBtn) dropdownSearchBtn.addEventListener('click', showPalette);

    cmdPalette.addEventListener('click', (e) => {
        if (e.target === cmdPalette) hidePalette();
    });

    // Keyboard trigger Ctrl + K and Escape
    window.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdPalette.classList.contains('hidden')) {
                showPalette();
            } else {
                hidePalette();
            }
        }
        if (e.key === 'Escape') {
            hidePalette();
        }
    });

    cmdPaletteInput.addEventListener('input', (e) => {
        filterPaletteResults(e.target.value.trim());
    });

    cmdPaletteInput.addEventListener('keydown', (e) => {
        const items = cmdPaletteResults.querySelectorAll('.palette-result-item');
        if (items.length === 0) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            items[selectedResultIdx].classList.remove('selected');
            selectedResultIdx = (selectedResultIdx + 1) % items.length;
            items[selectedResultIdx].classList.add('selected');
            items[selectedResultIdx].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            items[selectedResultIdx].classList.remove('selected');
            selectedResultIdx = (selectedResultIdx - 1 + items.length) % items.length;
            items[selectedResultIdx].classList.add('selected');
            items[selectedResultIdx].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter') {
            e.preventDefault();
            items[selectedResultIdx].click();
        }
    });

    function filterPaletteResults(query) {
        selectedResultIdx = 0;
        cmdPaletteResults.innerHTML = '';
        
        filteredActions = paletteActions.filter(act => {
            return act.label.toLowerCase().includes(query.toLowerCase()) || 
                   act.desc.toLowerCase().includes(query.toLowerCase());
        });

        if (filteredActions.length === 0) {
            cmdPaletteResults.innerHTML = '<div style="text-align: center; padding: 20px; color: var(--text-secondary); font-size: 0.85rem;">No actions matching parameters found.</div>';
            return;
        }

        filteredActions.forEach((act, idx) => {
            const item = document.createElement('div');
            item.className = `palette-result-item ${idx === 0 ? 'selected' : ''}`;
            item.innerHTML = `
                <div class="result-left">
                    <i class="fa-solid ${act.icon}"></i>
                    <div>
                        <strong>${act.label}</strong>
                        <div class="result-cmd-desc">${act.desc}</div>
                    </div>
                </div>
                <div class="result-right">
                    <span class="result-kbd">${act.category}</span>
                </div>
            `;
            
            item.addEventListener('click', () => {
                hidePalette();
                if (act.action) {
                    act.action();
                } else if (act.id) {
                    window.openWindow(act.id);
                }
            });

            cmdPaletteResults.appendChild(item);
        });
        
        setupCursorHovers();
    }

    // --- Contact Form Handling (Futuristic Simulation & Feedback) ---
    const contactForm = document.getElementById('contact-form');
    const contactStatus = document.getElementById('contact-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // Check validation
            if (!contactForm.checkValidity()) return;
            
            playSound('click');
            contactStatus.style.color = 'var(--accent-blue)';
            contactStatus.textContent = 'Transmitting data packets...';
            
            // Allow the form to submit to formspree (it has target="_blank")
            // We clear input values locally after submit
            setTimeout(() => {
                contactStatus.style.color = 'var(--accent-green)';
                contactStatus.textContent = 'Transmission transmitted successfully!';
                contactForm.reset();
            }, 1000);
        });
    }

    // Launch standard about window as opening greeting
    setTimeout(() => {
        if (systemState.bootComplete) {
            window.openWindow('about');
        }
    }, 2500);

});
