// Mobile Navigation Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const menuIcon = document.getElementById('menuIcon');
const mobileMenu = document.getElementById('mobileMenu');

const toggleMenu = (forceClose = false) => {
    if (!mobileMenu || !menuIcon) return;
    const isHidden = mobileMenu.classList.contains('hidden');

    if (forceClose || !isHidden) {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        menuIcon.classList.replace('fa-times', 'fa-bars');
    } else {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
        menuIcon.classList.replace('fa-bars', 'fa-times');
    }
};

menuBtn?.addEventListener('click', () => toggleMenu());

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => toggleMenu(true));
});

// Scroll to Top Button Functionality
const scrollTopBtn = document.getElementById('scrollTopBtn');

const handleScroll = () => {
    if (!scrollTopBtn) return;
    if (window.scrollY > 400) {
        scrollTopBtn.classList.remove('hidden');
        scrollTopBtn.classList.add('flex');
    } else {
        scrollTopBtn.classList.add('hidden');
        scrollTopBtn.classList.remove('flex');
    }
};

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Functional Project Details Modal
const projectsData = {
    moh: {
        title: 'Ministry of Health — HMS',
        stack: 'JAVA • ERP • SWING • SQL',
        description: 'Multi-stakeholder Hospital Management System connecting Pharmacy inventory, Doctor records, patient queues, and Billing in one synchronized workflow.',
        highlights: [
            'Role-based access for doctors, pharmacists, and reception',
            'Automated billing & stock-level alerts',
            'Structured relational database integration'
        ],
        repoUrl: 'https://github.com/hakimi1616',
        demoUrl: './moh-project.html',
        externalDemo: false
    },
    hq: {
        title: 'Elnatan HQ',
        stack: 'FULL-STACK • UI/UX • COMMERCE',
        description: 'High-conversion digital storefront and brand hub focused on fast rendering, clean product presentation, and direct customer inquiry flows.',
        highlights: [
            'Responsive glassmorphic interface',
            'Optimized asset delivery & SEO structure',
            'Direct social & messaging integration'
        ],
        repoUrl: 'https://github.com/hakimi1616',
        demoUrl: './hq-project.html',
        externalDemo: false
    }
};

const projectModal = document.getElementById('projectModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalTitle = document.getElementById('modalTitle');
const modalStack = document.getElementById('modalStack');
const modalDescription = document.getElementById('modalDescription');
const modalHighlights = document.getElementById('modalHighlights');
const modalRepoLink = document.getElementById('modalRepoLink');
const modalDemoLink = document.getElementById('modalDemoLink');

let lastFocusedTrigger = null;

const openModal = (key, triggerEl = null) => {
    const project = projectsData[key];
    if (!project || !projectModal) return;

    lastFocusedTrigger = triggerEl;

    if (modalTitle) modalTitle.textContent = project.title;
    if (modalStack) modalStack.textContent = project.stack;
    if (modalDescription) modalDescription.textContent = project.description;

    if (modalRepoLink) modalRepoLink.href = project.repoUrl;
    if (modalDemoLink) {
        modalDemoLink.href = project.demoUrl;
        if (project.externalDemo) {
            modalDemoLink.target = '_blank';
            modalDemoLink.rel = 'noopener noreferrer';
        } else {
            modalDemoLink.removeAttribute('target');
            modalDemoLink.removeAttribute('rel');
        }
    }

    if (modalHighlights) {
        modalHighlights.innerHTML = '';
        project.highlights.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            modalHighlights.appendChild(li);
        });
    }

    projectModal.classList.remove('hidden');
    projectModal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    closeModalBtn?.focus();
};

const closeModal = () => {
    if (!projectModal) return;
    projectModal.classList.add('hidden');
    projectModal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
    lastFocusedTrigger?.focus();
    lastFocusedTrigger = null;
};

document.querySelectorAll('.open-project-btn').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.project, btn));
});

closeModalBtn?.addEventListener('click', closeModal);

projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && !projectModal.classList.contains('hidden')) {
        closeModal();
    }
});