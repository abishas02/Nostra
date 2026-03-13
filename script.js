
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
            const navLinks = document.getElementById('nav-links');
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});

const scrollBtn = document.createElement("button");
scrollBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
scrollBtn.id = "scrollTopBtn";
document.body.appendChild(scrollBtn);
window.onscroll = function () {
    if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
        scrollBtn.style.display = "flex";
    } else {
        scrollBtn.style.display = "none";
    }
};

scrollBtn.onclick = function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
const closeTopBar = document.getElementById('close-top-bar');
const topBar = document.getElementById('top-bar');

closeTopBar.addEventListener('click', () => {
    topBar.style.display = 'none';
    document.body.style.paddingTop = "70px";
});

const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
let currentSlide = 0;

function moveSlider(direction) {
    const wrapper = document.getElementById('slider-wrapper');
    const totalSlides = document.querySelectorAll('.slide').length;
    currentSlide = currentSlide + direction;
    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }
    else if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }
    const offset = -currentSlide * 100;
    wrapper.style.transform = `translateX(${offset}%)`;
}
document.querySelectorAll('.shop-btn').forEach(button => {
    button.addEventListener('click', () => {
        alert("Redirecting to product collection...");
    });
});
function toggleHeart(element) {
    element.classList.toggle('active');
    const icon = element.querySelector('i');

    if (element.classList.contains('active')) {
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid');
    } else {
        icon.classList.remove('fa-solid');
        icon.classList.add('fa-regular');
    }
}
document.addEventListener("DOMContentLoaded", function () {
    const offerSection = document.querySelector('.offer-banner');

    const observerOptions = {
        root: null,
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    observer.observe(offerSection);
});
document.getElementById('newsletterForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const emailInput = this.querySelector('.newsletter-input');

    if (emailInput.value !== "") {
        alert(`Thank you! ${emailInput.value} has been added to our list.`);
        emailInput.value = "";
    }
});

document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const headerHeight = document.querySelector('.header-fixed').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            const navLinks = document.getElementById('nav-links');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});
