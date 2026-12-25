
## Sidebar

A responsive, accessible sidebar navigation component with smooth expand/collapse transitions 
(full width to icon-only rail) and instant light/dark theme switching. Built with clean, variable-based 
CSS architecture so it can be dropped into dashboards, web apps, or portfolios with minimal setup.


## Features

• Collapsible Rail Layout: Smoothly toggles between an expanded navigation menu and a compact icon-only rail.

• Theme Switching: Built-in Light and Dark mode toggle powered by CSS vairables.
• Virtually No Dependency: Just a Browser is needed.


## Tech Stack

• HTML5 – Semantic navigation structure with accessible ARIA attributes

• CSS3 – Custom properties (tokens), Flexbox/Grid layout, and smooth width/opacity transitions

• JavaScript (ES6+) – Toggle state handling, theme switching, and localStorage persistence

## Customization

Simply editing these field will change that part of the sidebar.

```
/* Common Theme */
--tab-hover-color: white;

/* Light Theme */
--tab-background-light: #eaeaea;
--sidebar-background-light: #eefeee;
--tab-hover-background: #77f;

/* Dark Theme */
--tab-background-dark: #151515;
--sidebar-background-dark: #05051a;
--tab-hover-background-dark: #8877ff;
```
