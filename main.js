let navList = document.getElementById("navList");
let navBar = document.getElementById("navBars");

navBar.addEventListener('click', () => {
    navList.classList.toggle("nav-active");
});