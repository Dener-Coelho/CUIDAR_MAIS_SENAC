const themeToggleBtn = document.querySelector('.theme-toggle');
const body = document.body;
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggleBtn.textContent = 'dark_mode';
}


themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = 'dark_mode'; 
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggleBtn.textContent = 'light_mode';
        localStorage.setItem('theme', 'light');
    }
});