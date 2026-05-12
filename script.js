// =====================
// 🔐 LOGIN
// =====================
console.log("JS LOADED");
function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    if (user === "admin" && pass === "1234") {
        localStorage.setItem("isLogin", "true");
        window.location.href = "dashboard.html";
    } else {
        alert("Username atau password salah!");
    }
}

// =====================
// 🚪 LOGOUT
// =====================
function logout() {
    localStorage.removeItem("isLogin");
    window.location.href = "login.html";
}

// =====================
// 🎬 SLIDER FIX
// =====================
window.addEventListener("load", function () {

    let slides = document.querySelectorAll(".slide");
    let current = 0;

    function showSlide(i) {
        slides[current].classList.remove("active");
        current = i;
        slides[current].classList.add("active");
    }

    window.nextSlide = function () {
        let next = (current + 1) % slides.length;
        showSlide(next);
    };

    window.prevSlide = function () {
        let prev = (current - 1 + slides.length) % slides.length;
        showSlide(prev);
    };

});