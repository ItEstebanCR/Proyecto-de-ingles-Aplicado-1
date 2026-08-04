/* ==========================================
   CITAMAKER - script.js
========================================== */

// ============================
// Mobile Menu
// ============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// ============================
// Header Scroll Effect
// ============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 60){

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";
        header.style.background = "#ffffff";

    }else{

        header.style.boxShadow = "0 2px 15px rgba(0,0,0,.05)";

    }

});


// ============================
// Back To Top Button
// ============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});


// ============================
// Contact Form
// ============================

const form = document.getElementById("contactForm");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("✅ Thank you! Your message has been sent successfully.");

    form.reset();

});


// ============================
// Scroll Animation
// ============================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.15
});

sections.forEach(section=>{

    section.style.opacity="0";
    section.style.transform="translateY(60px)";
    section.style.transition="all .8s ease";

    observer.observe(section);

});


// ============================
// Active Navbar Link
// ============================

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active-link");

        if(link.getAttribute("href") == "#" + current){

            link.classList.add("active-link");

        }

    });

});


// ============================
// Hero Buttons Animation
// ============================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-4px)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0)";

    });

});


// ============================
// Console Message
// ============================

console.log("✅ Welcome to CitaMaker!");