# BTVC Library System

Welcome to the modern digital library experience for Balagtas Technical Vocational College! This project transforms traditional library services into an intuitive, web-based platform that students and faculty can access anytime, anywhere.

## Project Structure

This project follows modern web development practices with a clean, organized structure:

```
Library Webpage/
├── index.html                 # The main webpage everyone sees
├── assets/
│   ├── css/                   # All the styling magic
│   │   ├── core.css          # Colors, fonts, and basic styles
│   │   ├── layout.css        # Page layouts and positioning
│   │   ├── components.css    # Reusable UI elements
│   │   ├── views.css         # Page-specific designs
│   │   └── themes.css        # Dark/light theme switching
│   ├── js/                    # Interactive features
│   │   ├── core/             # Brain of the application
│   │   │   ├── app.js        # Main controller
│   │   │   ├── router.js     # Page navigation
│   │   │   └── utils.js      # Helper tools
│   │   ├── components/       # Interactive components
│   │   │   ├── header.js     # Top navigation bar
│   │   │   ├── carousel.js   # Image slider
│   │   │   ├── search.js     # Search functionality
│   │   │   └── modals.js     # Pop-up windows
│   │   ├── services/         # Business logic
│   │   │   ├── auth.js       # User login system
│   │   │   └── i18n.js       # Language support
│   │   └── main.js           # Application starter
│   └── images/               # All pictures and graphics
└── README.md               # This guide you're reading!
```

## Features

### For Everyone
- **Browse Collections**: Explore our amazing book collection from anywhere
- **Smart Search**: Find exactly what you need with powerful search tools
- **Choose Your Language**: Switch between English and Filipino instantly
- **Pick Your Theme**: Read comfortably in light or dark mode
- **Use Any Device**: Works perfectly on your phone, tablet, or computer

### For Students & Faculty
- **Personal Dashboard**: See your borrowed books and due dates at a glance
- **Borrow Books**: Request books with just a few clicks
- **Study Room Booking**: Reserve quiet spaces for group projects
- **Get Notifications**: Stay updated with helpful reminders
- **Secure Login**: Your information is safe and protected

### Technical Features
- **Lightning Fast**: Modern code makes everything run smoothly
- **Beautiful Design**: Clean, modern interface that's easy to use
- **Auto-Save**: Your preferences are remembered automatically
- **Smart Alerts**: Friendly notifications keep you informed
- **Future-Ready**: Built with the latest web technologies

## Tech Stack

This project is built with modern, web-standard technologies:

- **HTML5**: Clean, semantic markup that's accessible to everyone
- **CSS3**: Modern styling with Grid, Flexbox, and custom properties
- **JavaScript ES6+**: Cutting-edge JavaScript with modules and classes
- **Google Fonts**: Beautiful typography (Syne & DM Sans fonts)
- **SVG Icons**: Crystal-clear icons that look great on any screen

## Browser Support

This library system works great on all modern browsers:

- **Chrome** (version 61 and newer)
- **Firefox** (version 60 and newer)  
- **Safari** (version 10.1 and newer)
- **Edge** (version 16 and newer)

## Quick Start

Ready to explore? It's super easy:

1. **Download** the project files to your computer
2. **Open `index.html`** in your favorite web browser
3. **That's it!** No installation or setup needed

### Demo Account
Want to test the student dashboard? Use these credentials:

- **Username**: `btvc_student`
- **Password**: `password123`

## Customization

Want to customize the library system? Here's how:

### Add New Languages
1. Open `assets/js/services/i18n.js`
2. Add your translations to the language list
3. Update the language switcher menu

### Change Colors & Themes
1. Edit color variables in `assets/css/core.css`
2. Add your custom styles in `assets/css/themes.css`

### Add New Features
1. Add your HTML to the right section in `index.html`
2. Style it in the appropriate CSS file
3. Create interactive features in `assets/js/components/`
4. Connect everything in `assets/js/main.js`

## Code Organization

### CSS Files Explained
- **core.css**: The foundation - colors, fonts, basic styles
- **layout.css**: Page structure - grids, containers, positioning
- **components.css**: Reusable pieces - buttons, cards, forms
- **views.css**: Page-specific designs - hero, dashboard, etc.
- **themes.css**: Theme magic - dark mode, responsive tweaks

### JavaScript Files Explained
- **core/**: The brain - main app logic, navigation, helpers
- **components/**: Interactive parts - header, search, modals
- **services/**: Business logic - login, languages, data
- **main.js**: The starter - brings everything together

## Migration Notes

This project got a major upgrade! Here's what changed:

- **Modular Design**: Broke down big files into organized pieces
- **Component System**: Reusable parts that are easy to maintain
- **Modern Code**: Updated to the latest JavaScript features
- **Better Organization**: Everything has its proper place
- **Future-Proof**: Easy to add new features

## Debug Mode (For Developers)

Need to troubleshoot? Enable debug mode:
```javascript
localStorage.setItem('library-debug', 'true');
```

This unlocks extra logging and development tools.

## Support

Have questions about the library system?

- **Email**: library@btvc.edu.ph
- **Visit**: Pulong Gubat, Balagtas, Bulacan
- **Hours**: Mon-Sat 3:00 PM - 9:00 PM

---

© 2026 Balagtas Technical Vocational College. All rights reserved.
