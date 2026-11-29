function setTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
}

function toggleThemeIcon(theme) {
    const sunIcon = document.getElementById('icon-sun');
    const moonIcon = document.getElementById('icon-moon');
    
    // if next theme is "dark" => display sun
    // else, display moon
    
    if (theme === "light") {
        sunIcon.style.display = 'inline-block';
        moonIcon.style.display = 'none';
    } else {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'inline-block';
    }
}

(function () {
    const stored = localStorage.getItem('theme');
    const theme = stored ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(theme);
})();

document.addEventListener('DOMContentLoaded', function () {
    const theme = localStorage.getItem('theme');
    toggleThemeIcon(theme === "dark" ? "light" : "dark");
    
    document.getElementById("theme-toggle").addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-bs-theme");
        setTheme(current === "dark" ? "light" : "dark");
        toggleThemeIcon(current);
    });
})