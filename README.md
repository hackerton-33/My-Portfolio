# Personal Portfolio Website

A minimalist, modern, and professional portfolio website designed for IT students and aspiring web developers.

## Features

✨ **Modern Design**
- Clean, minimalist aesthetic with plenty of white space
- Professional color palette (soft neutrals with blue accent)
- Responsive design for mobile, tablet, and desktop

⚡ **Performance**
- Fast loading with optimized assets
- Accessibility-friendly (WCAG compliant)
- Smooth transitions and subtle animations
- Mobile-optimized

🎨 **Components**
- Sticky navigation with smooth scrolling
- Hero section with call-to-action
- About me section
- Skills grid with icon support
- Projects showcase with tech tags
- Contact form with email integration
- Social media links
- Mobile hamburger menu

🔧 **Technology Stack**
- HTML5 (semantic markup)
- CSS3 (modern flexbox & grid layout)
- Vanilla JavaScript (no dependencies)

## File Structure

```
My_Portfolio/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # Interactivity and functionality
└── README.md       # This file
```

## Getting Started

### 1. Open the Portfolio
Simply open `index.html` in your web browser to view the portfolio locally.

### 2. Customize Your Information
Edit `index.html` and replace the following placeholder content:

**Hero Section:**
```html
<h1 class="hero-title">Hi, I'm Your Name</h1>
<p class="hero-tagline">IT Student | Aspiring Web Developer | Tech Enthusiast</p>
<p class="hero-description">Your description here...</p>
```

**About Section:**
```html
<p class="about-text">
    Your about text here...
</p>
```

**Skills Section:**
Replace the existing skill cards with your actual skills:
```html
<div class="skill-card">
    <div class="skill-icon">💻</div>
    <h3>Your Skill Category</h3>
    <p>Your skills list</p>
</div>
```

**Projects Section:**
Add your real projects:
```html
<div class="project-card">
    <div class="project-header">
        <h3>Your Project Title</h3>
    </div>
    <p class="project-description">Your project description</p>
    <div class="project-tech">
        <span class="tech-tag">Technology 1</span>
        <span class="tech-tag">Technology 2</span>
    </div>
    <div class="project-links">
        <a href="your-project-link" class="project-btn">View Project</a>
        <a href="your-github-link" class="project-btn secondary">GitHub</a>
    </div>
</div>
```

**Contact Section:**
Update your email and social links:
```html
<a href="mailto:your.email@example.com">your.email@example.com</a>
<a href="https://github.com/yourprofile" target="_blank">GitHub</a>
<a href="https://linkedin.com/in/yourprofile" target="_blank">LinkedIn</a>
```

### 3. Deploy to the Web

#### Option A: GitHub Pages (Free & Easy)
1. Create a GitHub repository named `username.github.io`
2. Push your portfolio files to the repository
3. Access your portfolio at `https://username.github.io`

#### Option B: Other Hosting
- **Netlify**: Drag-and-drop your portfolio folder at [netlify.com](https://netlify.com)
- **Vercel**: Connect your GitHub repository at [vercel.com](https://vercel.com)
- **Heroku**: Perfect for adding backend features later
- **Shared Hosting**: FTP your files to your hosting provider

## Customization Guide

### Colors
Edit the CSS variables in `styles.css` (lines 8-16):

```css
:root {
    --primary-color: #0f0f0f;        /* Dark text */
    --secondary-color: #666666;      /* Gray text */
    --accent-color: #2563eb;         /* Blue highlights */
    --light-bg: #ffffff;             /* White background */
    --gray-light: #f5f5f5;           /* Light gray */
    --gray-medium: #e0e0e0;          /* Medium gray */
}
```

### Fonts
Change the font family in CSS variables:
```css
--font-main: 'Your Font', sans-serif;
```

Add custom fonts from Google Fonts:
1. Go to [fonts.google.com](https://fonts.google.com)
2. Select your font
3. Copy the import link
4. Paste in `styles.css` at the top

Example:
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
```

### Spacing
Adjust padding and margins globally via CSS variables:
```css
--spacing-md: 16px;
--spacing-lg: 24px;
--spacing-xl: 32px;
```

### Adding More Projects
Duplicate a project card and update the content:
```html
<div class="project-card">
    <!-- Your new project -->
</div>
```

## Form Integration

The contact form currently logs messages to the browser console. To make it functional:

### Option A: Email Service (Recommended)
Use **Formspree** or **EmailJS**:

1. **For Formspree:**
   - Go to [formspree.io](https://formspree.io)
   - Create an account and form
   - Update form action:
   ```html
   <form class="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

2. **For EmailJS:**
   - Sign up at [emailjs.com](https://emailjs.com)
   - Install EmailJS in your `script.js`:
   ```javascript
   emailjs.init('your_public_key');
   ```

### Option B: Backend Server
Build a simple Node.js/Python backend to handle emails.

## SEO Optimization

Update the meta tags in `index.html` for better search engine visibility:

```html
<title>Your Name - Portfolio | IT Student & Developer</title>
<meta name="description" content="Portfolio of [Your Name], IT student showcasing web development projects and skills.">
<meta name="keywords" content="portfolio, web developer, IT student, projects">
<meta name="author" content="Your Name">
```

## Accessibility Features

✅ Semantic HTML5
✅ ARIA labels on interactive elements
✅ Keyboard navigation support
✅ Focus states on buttons and links
✅ Proper color contrast ratios
✅ Mobile-friendly viewport settings

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Optimize Images**: Use tools like [TinyPNG](https://tinypng.com) to compress images
2. **Add Lazy Loading**: For multiple images, implement intersection observer
3. **Minify CSS/JS**: Use tools like [UglifyCSS](https://github.com/fmartin00/UglifyCSS) for production
4. **CDN**: Use a CDN to serve static assets faster

## Future Enhancements

- [ ] Add blog section
- [ ] Integrate GitHub API to display live project data
- [ ] Add dark mode toggle
- [ ] Implement backend email service
- [ ] Add analytics tracking
- [ ] Create CMS integration
- [ ] Add PWA support
- [ ] Implement search functionality

## Troubleshooting

### Mobile Menu Not Working
- Ensure `script.js` is linked in HTML
- Check browser console for JavaScript errors

### Styling Not Applied
- Clear browser cache (Ctrl+Shift+Del)
- Verify `styles.css` path is correct
- Check CSS class names match

### Links Not Scrolling Smoothly
- Ensure `scroll-behavior: smooth;` is in CSS
- Check that section IDs match href values

## License

This portfolio template is free to use and modify for personal use.

## Support

For issues or questions, feel free to reach out or raise an issue. Happy portfolding! 🚀

---

**Made with ❤️ for aspiring IT students and developers**
