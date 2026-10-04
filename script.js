/* ==========================================================================
   আর রাজী ইন্টারন্যাশনাল মাদ্রাসা — স্ক্রিপ্ট ফাইল (Interactive Features)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ১. মোবাইল নেভিগেশন মেনু ড্রয়ার ও ব্যাকড্রপ ওভারলে লজিক (Responsive Mobile Drawer & Overlay)
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');
    const drawerCloseBtn = document.getElementById('drawerCloseBtn');

    // ড্রয়ার খোলার ও বন্ধ করার কমন ফাংশন
    const toggleMenu = (shouldOpen) => {
        const isOpen = typeof shouldOpen === 'boolean' ? shouldOpen : !navLinks.classList.contains('active');
        navLinks.classList.toggle('active', isOpen);
        hamburgerMenu.classList.toggle('active', isOpen);
        hamburgerMenu.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (navOverlay) {
            navOverlay.classList.toggle('active', isOpen);
        }
        // ড্রয়ার চলাকালীন ব্যাকগ্রাউন্ড বডি স্ক্রোল লক/আনলক
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    if (hamburgerMenu && navLinks) {
        hamburgerMenu.addEventListener('click', () => toggleMenu());

        if (drawerCloseBtn) {
            drawerCloseBtn.addEventListener('click', () => toggleMenu(false));
        }

        if (navOverlay) {
            navOverlay.addEventListener('click', () => toggleMenu(false));
        }

        // ড্রয়ারের যেকোনো লিংকে বা ভর্তি বাটনে ক্লিক করলে নিজে থেকেই বন্ধ হবে
        const navItems = navLinks.querySelectorAll('.nav-item, .drawer-reg-btn');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    toggleMenu(false);
                }
            });
        });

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
        button.addEventListener('click', () => {
            // অ্যাক্টিভ বাটন পরিবর্তন
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            // কার্ড ফিল্টারিং অ্যানিমেশন ও স্মুথ ট্রানজিশন
            teacherCards.forEach(card => {
                const categoryAttr = card.getAttribute('data-category') || '';
                const categories = categoryAttr.split(' ');
                
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'flex';
                    card.style.animation = 'fadeIn 0.35s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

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

// ৬. ভিডিও অ্যানিমেশন পপআপ মডাল (Video Player Modal Functions)
function openVideoModal() {
    const videoModal = document.getElementById('videoModal');
    const video = document.getElementById('introVideo');
    if (videoModal) {
        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (video) {
            video.play();
        }
    }
}

function closeVideoModal() {
    const videoModal = document.getElementById('videoModal');
    const video = document.getElementById('introVideo');
    if (videoModal) {
        videoModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    }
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

// ৭. ফরম সাবমিট নোটিফিকেশন হ্যান্ডলার
function handleFormSubmit(event) {
    event.preventDefault();
    alert('ধন্যবাদ! আপনার বার্তাটি সফলভাবে পাঠানো হয়েছে। আমাদের প্রতিনিধি দ্রুত আপনার সাথে যোগাযোগ করবেন।');
    event.target.reset();
}

function handleAdmissionSubmit(event) {
    event.preventDefault();
    // শিক্ষার্থীর নাম এবং নির্বাচিত শাখা সংগ্রহ করা
    const studentName = document.getElementById('studentName')?.value || 'শিক্ষার্থী';
    const branchName = document.getElementById('selectedBranch')?.value || 'নির্বাচিত শাখা';
    
    // সফল রেজিস্ট্রেশন নিশ্চিতকরণ ও পরবর্তী ধাপের স্পষ্ট বার্তা
    alert(`আলহামদুলিল্লাহ! ${studentName}-এর অনলাইন রেজিস্ট্রেশন (${branchName})-এ সফলভাবে জমা হয়েছে।\n\n📌 পরবর্তী ধাপ: আগামী ২৪ ঘণ্টার মধ্যে আমাদের ভর্তি সেল থেকে আপনার অভিভাবক নম্বরে কল করে ভর্তি পরীক্ষা ও সাক্ষাৎকারের সময় জানিয়ে দেওয়া হবে।`);
    
    closeAdmissionModal();
    event.target.reset();
}
