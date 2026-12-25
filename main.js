
const sidebar = document.querySelector('.sidebar');
const toggleButton = document.querySelector('.sidebar-toggle');
const tabs = document.querySelectorAll('.sidebar-tab');
const sidebarContent = document.querySelector('.sidebar-content');
const logo = document.querySelector('.logo');
const sidebarHeader = document.querySelector('.sidebar-header');
const themeToggle = document.querySelector('.theme-toggle');
const contents = document.querySelectorAll('.content');

toggleButton.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');

    if (sidebar.classList.contains('collapsed')) {
        sidebarContent.style.paddingLeft = '10px';
        toggleButton.style.transform = 'rotate(180deg)';
        logo.style.maxWidth = '0px';
        logo.style.maxHeight = '0px';
    } else {
        sidebarContent.style.paddingLeft = '30px';
        toggleButton.style.transform = 'rotate(0deg)';
        logo.style.maxWidth = '100px';
        logo.style.maxHeight = '100px';
    }
});

themeToggle.addEventListener('click', () => {
    sidebar.classList.toggle('dark');
    sidebar.classList.toggle('light');

    sidebarHeader.classList.toggle('dark');
    sidebarHeader.classList.toggle('light');

    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');

    sidebarContent.classList.toggle('dark');
    sidebarContent.classList.toggle('light');

    themeToggle.querySelector("span").innerHTML = sidebar.classList.contains('dark') ? 'light_mode' : 'dark_mode';
});

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const target = tab.querySelector('.text').innerText.trim();
        contents.forEach(content => {
            if (content.id === target) {
                content.classList.add('shown');
            } else {
                content.classList.remove('shown');
            }
        });
    });
});