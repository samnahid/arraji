/* ==========================================================================
   আর রাজী ইন্টারন্যাশনাল মাদ্রাসা — স্ক্রিপ্ট ফাইল (Interactive Features)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ১. মোবাইল নেভিগেশন মেনু ড্রয়ার ও ব্যাকড্রপ ওভারলে লজিক (Responsive Mobile Drawer & Overlay)
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');
    const drawerCloseBtn = document.getElementById('drawerCloseBtn');
    const mobileDrawerMedia = window.matchMedia('(max-width: 1024px)');

    const hasActiveModal = () => {
        return Boolean(
            document.querySelector('#admissionModal.active, #videoModal.active, #lightboxModal.active')
        );
    };

    const syncDrawerAria = (isOpen) => {
        if (!navLinks) return;
        if (mobileDrawerMedia.matches) {
            navLinks.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
        } else {
            navLinks.removeAttribute('aria-hidden');
        }
    };

    // ড্রয়ার খোলার ও বন্ধ করার কমন ফাংশন
    const toggleMenu = (shouldOpen) => {
        if (!navLinks || !hamburgerMenu) return;
        const isOpen = typeof shouldOpen === 'boolean' ? shouldOpen : !navLinks.classList.contains('active');
        navLinks.classList.toggle('active', isOpen);
        hamburgerMenu.classList.toggle('active', isOpen);
        hamburgerMenu.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        syncDrawerAria(isOpen);

        if (navOverlay) {
            navOverlay.classList.toggle('active', isOpen);
        }

        // ড্রয়ার চলাকালীন ব্যাকগ্রাউন্ড বডি স্ক্রোল লক/আনলক (অন্য মডাল খোলা থাকলে লক বজায় রাখা)
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else if (!hasActiveModal()) {
            document.body.style.overflow = '';
        }
    };

    if (hamburgerMenu && navLinks) {
        syncDrawerAria(false);

        hamburgerMenu.addEventListener('click', () => toggleMenu());

        if (drawerCloseBtn) {
            drawerCloseBtn.addEventListener('click', () => toggleMenu(false));
        }

        if (navOverlay) {
            navOverlay.addEventListener('click', () => toggleMenu(false));
        }

        // ড্রয়ারের যেকোনো লিংকে বা ভর্তি বাটনে ক্লিক করলে নিজে থেকেই বন্ধ হবে এবং অ্যাক্টিভ স্টেট আপডেট হবে
        const navSectionLinks = Array.from(navLinks.querySelectorAll('.nav-item[href^="#"]'));
        const navInteractiveItems = navLinks.querySelectorAll('.nav-item, .drawer-reg-btn');
        navInteractiveItems.forEach(item => {
            item.addEventListener('click', () => {
                if (item.matches('.nav-item[href^="#"]')) {
                    navSectionLinks.forEach(link => link.classList.remove('active'));
                    item.classList.add('active');
                }
                if (navLinks.classList.contains('active')) {
                    toggleMenu(false);
                }
            });
        });

        // স্ক্রোল অনুযায়ী বর্তমান সেকশনের নেভিগেশন লিংক অ্যাক্টিভ রাখা
        const trackedSections = navSectionLinks
            .map(link => {
                const targetId = link.getAttribute('href').slice(1);
                const sectionEl = targetId ? document.getElementById(targetId) : null;
                return sectionEl ? { link, sectionEl } : null;
            })
            .filter(Boolean);

        if (trackedSections.length > 0 && typeof IntersectionObserver !== 'undefined') {
            const navSectionObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const matched = trackedSections.find(item => item.sectionEl === entry.target);
                        if (matched) {
                            navSectionLinks.forEach(link => link.classList.remove('active'));
                            matched.link.classList.add('active');
                        }
                    }
                });
            }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

            trackedSections.forEach(({ sectionEl }) => navSectionObserver.observe(sectionEl));
        }

        // মোবাইল ড্রয়ার ডানদিকে সোয়াইপ করে বন্ধ করার টাচ সাপোর্ট
        let touchStartX = 0;
        let touchStartY = 0;
        navLinks.addEventListener('touchstart', (e) => {
            if (!navLinks.classList.contains('active') || e.touches.length !== 1) return;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        navLinks.addEventListener('touchend', (e) => {
            if (!navLinks.classList.contains('active') || e.changedTouches.length !== 1) return;
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            const deltaY = Math.abs(e.changedTouches[0].clientY - touchStartY);
            if (deltaX > 65 && deltaX > deltaY * 1.4) {
                toggleMenu(false);
            }
        }, { passive: true });

        // ডেস্কটপ ভিউতে রিসাইজ করলে ড্রয়ার স্বয়ংক্রিয়ভাবে রিসেট হবে
        const handleViewportChange = (e) => {
            if (!e.matches && navLinks.classList.contains('active')) {
                toggleMenu(false);
            } else {
                syncDrawerAria(navLinks.classList.contains('active'));
            }
        };
        if (typeof mobileDrawerMedia.addEventListener === 'function') {
            mobileDrawerMedia.addEventListener('change', handleViewportChange);
        } else {
            window.addEventListener('resize', () => handleViewportChange(mobileDrawerMedia));
        }

        // Esc কি চাপলে ড্রয়ার বন্ধ হবে
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                toggleMenu(false);
            }
        });
    }

    // ২. একর্ডিয়ন প্রশ্নাবলী টগল (Accordion FAQs)
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // পূর্বের সচল একর্ডিয়নগুলো বন্ধ করা
            accordionItems.forEach(i => i.classList.remove('active'));

            // ক্লিক করা আইটেম টগল করা
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ৩. শিক্ষকমণ্ডলী ফিল্টারিং লজিক (Teacher Category Filter Pills)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const teacherCards = document.querySelectorAll('.teacher-card');

    filterButtons.forEach(button => {
        button.setAttribute('aria-pressed', button.classList.contains('active') ? 'true' : 'false');
        button.addEventListener('click', () => {
            // অ্যাক্টিভ বাটন পরিবর্তন
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            const filter = button.getAttribute('data-filter');

            // কার্ড ফিল্টারিং অ্যানিমেশন ও স্মুথ ট্রানজিশন
            teacherCards.forEach(card => {
                const categoryAttr = card.getAttribute('data-category') || '';
                const categories = categoryAttr.split(' ');
                
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'flex';
                    card.style.animation = 'fadeIn 0.25s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ৩.৫. রিডিং প্রগ্রেস বার ও উপরে ফিরে যান বাটন (Scroll Progress & Back to Top)
    const scrollProgressBar = document.getElementById('scrollProgressBar');
    const backToTopBtn = document.getElementById('backToTopBtn');
    let scrollTicking = false;

    const updateScrollUI = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

        if (scrollProgressBar) {
            scrollProgressBar.style.transform = `scaleX(${progress})`;
        }
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('visible', scrollTop > 420);
        }
        scrollTicking = false;
    };

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(updateScrollUI);
        }
    }, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ৩.৬. গ্যালারি ও হিরো ফটো লাইটবক্স ইন্টিগ্রেশন (Interactive Lightbox Gallery)
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
    const galleryData = galleryItems.map((item) => {
        const img = item.querySelector('img');
        const caption = item.querySelector('.gallery-overlay span')?.textContent?.trim() || img?.alt || '';
        return { src: img?.getAttribute('src') || '', alt: img?.alt || '', caption };
    }).filter(entry => entry.src);

    galleryItems.forEach((item, idx) => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        const label = galleryData[idx]?.caption || 'ছবি বড় করে দেখুন';
        item.setAttribute('aria-label', `${label} — বড় করে দেখুন`);

        const openItem = () => openGalleryLightbox(galleryData, idx);
        item.addEventListener('click', openItem);
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openItem();
            }
        });
    });

    // হিরো ছবির জায়গায় ক্লিক করলে সেখানেই পরিচিতি ভিডিও চলবে (ক্লিকের আগে কিছু লোড হয় না)
    const heroPhotoBox = document.querySelector('.hero-graphic .illustration-box');
    const heroPlayBtn = document.getElementById('heroPlayBtn');
    if (heroPhotoBox && heroPlayBtn) {
        heroPhotoBox.addEventListener('click', () => {
            if (heroPhotoBox.classList.contains('is-playing')) return;
            heroPhotoBox.classList.add('is-playing');
            const iframe = document.createElement('iframe');
            iframe.className = 'hero-video-frame';
            iframe.src = 'https://www.youtube-nocookie.com/embed/' + heroPlayBtn.dataset.youtubeId + '?autoplay=1&rel=0&playsinline=1';
            iframe.title = 'আর রাজী ইন্টারন্যাশনাল মাদ্রাসা পরিচিতি ভিডিও';
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            iframe.referrerPolicy = 'strict-origin-when-cross-origin';
            iframe.allowFullscreen = true;
            heroPhotoBox.appendChild(iframe);
        });
    }

    const lightboxModalEl = document.getElementById('lightboxModal');
    const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
    const lightboxNextBtn = document.getElementById('lightboxNextBtn');

    if (lightboxPrevBtn) {
        lightboxPrevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            stepGalleryLightbox(-1);
        });
    }
    if (lightboxNextBtn) {
        lightboxNextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            stepGalleryLightbox(1);
        });
    }
    if (lightboxModalEl) {
        lightboxModalEl.addEventListener('click', (e) => {
            if (e.target === lightboxModalEl) {
                closeLightbox();
            }
        });
    }

    // ৪. স্ক্রোল অ্যানিমেশন সহ কাউন্টার সংখ্যা (Animated Number Counter)
    const counters = document.querySelectorAll('.counter');
    let speed = 200;

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // ইন্টারসেকশন অবজারভার দিয়ে স্ক্রোলে কাউন্টার চালু
    let counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const statsWrapper = document.querySelector('.admission-notice-section');
    if (statsWrapper) {
        counterObserver.observe(statsWrapper);
    }

    // ৬. শামীম ম্যাগনেটিক রেইনবো ক্রেডিট ব্যাজ ৩ডি ফিজিক্স ও প্যারালাক্স (Shamim Magnetic Badge Physics)
    const badgePhysicsAnchor = document.getElementById('physics-anchor');
    const innerDot = document.getElementById('live-dot');
    const innerAvatar = document.getElementById('avatar-layer');
    const innerText = document.getElementById('text-layer');
    const innerArrow = document.getElementById('arrow-layer');
    const innerCta = document.getElementById('cta-element');

    if (badgePhysicsAnchor && innerDot && innerAvatar && innerText && innerArrow && innerCta) {
        let mouse = { x: -1000, y: -1000 };
        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;

        // মাউস মুভমেন্ট ইভেন্ট লিসেনার
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        // মাউস উইন্ডোর বাইরে গেলে রিসেট করা
        document.addEventListener('mouseleave', () => {
            mouse.x = -1000;
            mouse.y = -1000;
        });

        // টাচ স্ক্রিন ডিভাইসের জন্য টাচ মুভমেন্ট সাপোর্ট
        window.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                mouse.x = e.touches[0].clientX;
                mouse.y = e.touches[0].clientY;
            }
        }, { passive: true });

        // টাচ রিলিজ হলে পজিশন রিসেট করা
        window.addEventListener('touchend', () => {
            mouse.x = -1000;
            mouse.y = -1000;
        });

        const activeRadius = 220; // ম্যাগনেটিক ফিল্ডের সক্রিয় ব্যাসার্ধ (পিক্সেল)

        const tickMagneticBadge = () => {
            const rect = badgePhysicsAnchor.getBoundingClientRect();
            const badgeCenterX = rect.left + rect.width / 2;
            const badgeCenterY = rect.top + rect.height / 2;

            // মাউস থেকে ব্যাজের দূরত্বের হিসাব
            const dx = mouse.x - badgeCenterX;
            const dy = mouse.y - badgeCenterY;
            const distance = Math.hypot(dx, dy);

            let targetColorSpeed = 4.0; // ডিফল্ট কালার রোটেশন স্পিড (সেকেন্ডে)

            if (distance < activeRadius) {
                // মাউস কাছে আসলে ফোর্স হিসাব করা
                const force = (activeRadius - distance) / activeRadius;
                const maxDisplacement = 45;
                targetX = dx * force * (maxDisplacement / 100);
                targetY = dy * force * (maxDisplacement / 100);

                // মাউস যত কাছে আসবে, কালার চেঞ্জিং স্পিড তত দ্রুত হবে
                targetColorSpeed = 4.0 - (3.65 * force);

                // মাউস সক্রিয় থাকা অবস্থায় লাইভ ইন্ডিকেটরের রঙ অনবরত পরিবর্তন করা
                const dotHue = (Date.now() / 15) % 360;
                const ctaHue = (Date.now() / 8) % 360;
                innerDot.style.background = `hsl(${dotHue}, 100%, 65%)`;
                innerDot.style.boxShadow = `0 0 25px hsl(${dotHue}, 100%, 65%)`;
                innerCta.style.color = `hsl(${ctaHue}, 100%, 70%)`;
            } else {
                // মাউস দূরে থাকলে ব্যাজকে তার আদি অবস্থানে ফিরিয়ে আনা
                targetX = 0;
                targetY = 0;

                // স্বাভাবিক শান্ত অবস্থায় কালার ফিরিয়ে আনা
                innerDot.style.background = '#00ffc4';
                innerDot.style.boxShadow = '0 0 15px #00ffc4';
                innerCta.style.color = '#00ffc4';
            }

            // স্প্রিং ফিজিক্সের জন্য লিনিয়ার ইন্টারপোলেশন (Lerp)
            currentX += (targetX - currentX) * 0.15;
            currentY += (targetY - currentY) * 0.15;

            // ৩ডি রোটেশন এবং ট্রান্সফর্ম হিসাব করা
            const rotationYLimit = currentX * 0.35;
            const rotationXLimit = currentY * -0.35;

            // ব্যাজ কন্টেইনারে ৩ডি ট্রান্সফর্ম প্রয়োগ
            badgePhysicsAnchor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotateY(${rotationYLimit}deg) rotateX(${rotationXLimit}deg)`;

            // ব্যাজের ভেতরের বিভিন্ন লেয়ারের প্যারালাক্স (Parallax) ইফেক্ট
            innerDot.style.transform = `translate3d(${currentX * -0.15}px, ${currentY * -0.15}px, 5px)`;
            innerAvatar.style.transform = `translate3d(${currentX * 0.22}px, ${currentY * 0.22}px, 15px)`;
            innerText.style.transform = `translate3d(${currentX * 0.06}px, ${currentY * 0.06}px, 10px)`;
            innerArrow.style.transform = `translate3d(${currentX * 0.35}px, ${currentY * 0.35}px, 20px)`;

            // CSS ভেরিয়েবলে ডাইনামিক স্পিড সেট করা
            document.documentElement.style.setProperty('--shamim-speed', `${targetColorSpeed}s`);

            requestAnimationFrame(tickMagneticBadge);
        };

        requestAnimationFrame(tickMagneticBadge);
    }
});

// ৫. অনলাইন ভর্তি মডাল হ্যান্ডলার (Admission Modal Functions)
function openAdmissionModal(courseName = '') {
    const modal = document.getElementById('admissionModal');
    const selectedCourse = document.getElementById('selectedCourse');
    
    if (selectedCourse && courseName) {
        selectedCourse.value = courseName;
    }

    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeAdmissionModal() {
    const modal = document.getElementById('admissionModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// ৬. পরিচিতি ভিডিও পপআপ (YouTube, শুধু খুললেই লোড হয়)
function openVideoModal() {
    const videoModal = document.getElementById('videoModal');
    const wrap = document.getElementById('introVideoWrap');
    if (!videoModal) return;
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (wrap && !wrap.querySelector('iframe')) {
        const iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + wrap.dataset.youtubeId + '?autoplay=1&rel=0&playsinline=1';
        iframe.title = 'আর রাজী ইন্টারন্যাশনাল মাদ্রাসা পরিচিতি ভিডিও';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allowFullscreen = true;
        wrap.appendChild(iframe);
    }
}

function closeVideoModal() {
    const videoModal = document.getElementById('videoModal');
    const wrap = document.getElementById('introVideoWrap');
    if (!videoModal) return;
    videoModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    // iframe সরিয়ে দিলে ভিডিও বন্ধ হয়ে যায়
    if (wrap) wrap.innerHTML = '';
}

// মডালের বাইরের ব্যাকগ্রাউন্ডে ক্লিক করলে বন্ধ হওয়া
window.addEventListener('click', (e) => {
    const admissionModal = document.getElementById('admissionModal');
    const videoModal = document.getElementById('videoModal');
    if (e.target === admissionModal) {
        closeAdmissionModal();
    }
    if (e.target === videoModal) {
        closeVideoModal();
    }
});

// ৭. ইন-অ্যাপ টোস্ট নোটিফিকেশন ও ফরম সাবমিট হ্যান্ডলার
function showToast(title, message, duration = 6000) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML = `
        <div class="toast-icon"><i class="fa-solid fa-circle-check"></i></div>
        <div class="toast-body">
            <div class="toast-title"></div>
            <p class="toast-msg"></p>
        </div>
        <button class="toast-close" type="button" aria-label="নোটিফিকেশন বন্ধ করুন">
            <i class="fa-solid fa-xmark"></i>
        </button>
    `;

    toast.querySelector('.toast-title').textContent = title;
    toast.querySelector('.toast-msg').textContent = message;

    const dismiss = () => {
        toast.classList.add('toast-leaving');
        setTimeout(() => toast.remove(), 220);
    };

    toast.querySelector('.toast-close').addEventListener('click', dismiss);
    container.appendChild(toast);

    if (duration > 0) {
        setTimeout(dismiss, duration);
    }
}

function handleFormSubmit(event) {
    event.preventDefault();
    showToast(
        'বার্তা সফলভাবে পাঠানো হয়েছে',
        'ধন্যবাদ! আমাদের প্রতিনিধি দ্রুত আপনার সাথে যোগাযোগ করবেন।'
    );
    event.target.reset();
}

function handleAdmissionSubmit(event) {
    event.preventDefault();
    // শিক্ষার্থীর নাম এবং নির্বাচিত শাখা সংগ্রহ করা
    const studentName = document.getElementById('studentName')?.value?.trim() || 'শিক্ষার্থী';
    const branchName = document.getElementById('selectedBranch')?.value || 'নির্বাচিত শাখা';
    
    closeAdmissionModal();
    event.target.reset();

    // সফল রেজিস্ট্রেশন নিশ্চিতকরণ ও পরবর্তী ধাপের স্পষ্ট বার্তা
    showToast(
        `আলহামদুলিল্লাহ! ${studentName}-এর রেজিস্ট্রেশন সম্পন্ন`,
        `(${branchName}) — আগামী ২৪ ঘণ্টার মধ্যে আমাদের ভর্তি সেল থেকে আপনার অভিভাবক নম্বরে কল করে সাক্ষাৎকারের সময় জানিয়ে দেওয়া হবে।`,
        7500
    );
}

// ==========================================================================
// নতুন সংযোজন: ডিজিটাল প্রসপেক্টাস ও গ্যালারি লাইটবক্স ভিউয়ার লজিক
// ==========================================================================
const prospectusPages = [
    'prospectus/01-01.webp',
    'prospectus/01-02.webp',
    'prospectus/01-03.webp',
    'prospectus/01-04.webp',
    'prospectus/01-05.webp',
    'prospectus/01-06.webp',
    'prospectus/01-07.webp',
    'prospectus/01-08.webp',
    'prospectus/01-09.webp',
    'prospectus/01-10.webp',
    'prospectus/01-11.webp',
    'prospectus/01-12.webp',
    'prospectus/01-13.webp',
    'prospectus/01-14.webp'
];

let currentProspectusIdx = 0;
let activeLightboxItems = [];
let activeLightboxIdx = -1;

function setProspectusPage(index) {
    if (index < 0 || index >= prospectusPages.length) return;
    currentProspectusIdx = index;
    const mainImg = document.getElementById('prospectusMainImg');
    const pageBadge = document.getElementById('prospectusPageBadge');
    const thumbs = document.querySelectorAll('.prospectus-thumb-item');

    if (mainImg) {
        mainImg.src = prospectusPages[currentProspectusIdx];
    }
    if (pageBadge) {
        pageBadge.innerText = `পৃষ্ঠা ${currentProspectusIdx + 1} / ${prospectusPages.length}`;
    }
    thumbs.forEach((thumb, idx) => {
        thumb.classList.toggle('active', idx === currentProspectusIdx);
    });
}

function prevProspectusPage() {
    let nextIdx = (currentProspectusIdx - 1 + prospectusPages.length) % prospectusPages.length;
    setProspectusPage(nextIdx);
}

function nextProspectusPage() {
    let nextIdx = (currentProspectusIdx + 1) % prospectusPages.length;
    setProspectusPage(nextIdx);
}

function renderLightboxItem(src, caption = '', alt = '') {
    const modal = document.getElementById('lightboxModal');
    const img = document.getElementById('lightboxImg');
    const captionEl = document.getElementById('lightboxCaption');
    const prevBtn = document.getElementById('lightboxPrevBtn');
    const nextBtn = document.getElementById('lightboxNextBtn');

    if (modal && img) {
        img.src = src;
        img.alt = alt || caption || 'ক্যাম্পাস গ্যালারি ছবি';
        if (captionEl) {
            captionEl.textContent = caption;
        }
        const hasMultiple = activeLightboxItems.length > 1;
        if (prevBtn) prevBtn.hidden = !hasMultiple;
        if (nextBtn) nextBtn.hidden = !hasMultiple;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// লাইটবক্স জুম মডাল (Prospectus & Gallery Image Fullscreen Zoom)
function openLightbox(src, caption = '') {
    activeLightboxItems = [];
    activeLightboxIdx = -1;
    renderLightboxItem(src, caption, caption);
}

function openGalleryLightbox(items, index) {
    if (!items || !items.length) return;
    activeLightboxItems = items;
    activeLightboxIdx = index;
    const item = activeLightboxItems[activeLightboxIdx];
    renderLightboxItem(item.src, item.caption, item.alt);
}

function stepGalleryLightbox(delta) {
    if (activeLightboxItems.length <= 1) return;
    activeLightboxIdx = (activeLightboxIdx + delta + activeLightboxItems.length) % activeLightboxItems.length;
    const item = activeLightboxItems[activeLightboxIdx];
    renderLightboxItem(item.src, item.caption, item.alt);
}

function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (modal && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// কীবোর্ড এরো কী দিয়ে লাইটবক্স/প্রসপেক্টাস পরিবর্তন ও Esc দিয়ে সকল মডাল বন্ধ
document.addEventListener('keydown', (e) => {
    const lightboxActive = document.getElementById('lightboxModal')?.classList.contains('active');

    if (e.key === 'Escape') {
        closeLightbox();
        closeAdmissionModal();
        closeVideoModal();
        return;
    }

    if (lightboxActive && activeLightboxItems.length > 1) {
        if (e.key === 'ArrowLeft') {
            stepGalleryLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            stepGalleryLightbox(1);
        }
        return;
    }

    if (document.getElementById('prospectusMainImg')) {
        if (e.key === 'ArrowLeft') {
            prevProspectusPage();
        } else if (e.key === 'ArrowRight') {
            nextProspectusPage();
        }
    }
});
