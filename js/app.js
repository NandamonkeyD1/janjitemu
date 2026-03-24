// Shared utilities
function toggleNav() {
    document.getElementById('navMobile').classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', function () {
    // Close mobile nav on outside click
    document.addEventListener('click', function (e) {
        const nav = document.getElementById('navMobile');
        const toggle = document.querySelector('.nav-toggle');
        if (nav && nav.classList.contains('open') && !nav.contains(e.target) && toggle && !toggle.contains(e.target)) {
            nav.classList.remove('open');
        }
    });

    // Set active nav link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-desktop a, .nav-mobile a').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.split('?')[0] === currentPage) {
            link.classList.add('active');
        }
    });
});
