// Fungsi Scroll ke About
function goToAbout() {
    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
}

// WhatsApp Function
function goToWhatsapp() {
    window.open("https://wa.me/6283872482025?text=Halo Rafly, saya tertarik dengan portfolio Anda!", "_blank");
}

function showMessage() {
    alert("Terima kasih telah berkunjung ke website saya!");
}

const toggle = document.getElementById("menu-toggle");
const navList = document.getElementById("nav-list");

toggle.addEventListener("click", () => {
    navList.classList.toggle("active");
});

const links = document.querySelectorAll(".nav-link");
links.forEach(link => {
    link.addEventListener("click", () => {
        navList.classList.remove("active");
        
        links.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});

window.addEventListener("scroll", () => {
    let current = "";
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-link");

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(item => {
        item.classList.remove("active");
        if (item.getAttribute("href").includes(current)) {
            item.classList.add("active");
        }
    });
});