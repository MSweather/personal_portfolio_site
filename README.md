# 🚀 Modern Portfolio Template

A beautiful, responsive portfolio website template built with React and TailwindCSS. Features smooth animations, secure contact form, and modern design patterns.

## ✨ Features

- **Modern Design**: Clean, professional interface with beautiful gradients
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Powered by Framer Motion for engaging user experience
- **Secure Contact Form**: Form validation, rate limiting, and EmailJS integration
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Fast Performance**: Optimized build with efficient code splitting
- **Security First**: Input sanitization, XSS protection, and security headers

## 🛠️ Tech Stack

- **Frontend**: React 18, TailwindCSS 3.3
- **Animations**: Framer Motion 10
- **Routing**: React Router DOM 6
- **Email Service**: EmailJS
- **Security**: Custom input validation and sanitization
- **Build Tool**: Create React App

## 🚀 Quick Start

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd portfolio-template
npm install
```

### 2. Replace Images (Essential)
```bash
# Replace these placeholder images with your own:
# src/assets/images/Main.png (your profile photo)
# src/assets/images/work_with_me.png (your work/collaboration image)
```

### 3. Basic Customization
```bash
# Search and replace these placeholders in all files:
# [Your Name] → Your actual name
# [Your Title] → Your job title
# your.email@example.com → Your email address
# Your City, Your Country → Your location
```

### 🎯 Quick Skills Update
```bash
# Update your technical skills in these 3 key files:
# 1. src/pages/About.js (main skills section)
# 2. src/components/AboutSection.js (skills preview)
# 3. src/components/WorkWithMe.js (collaboration skills)
```

### 4. Environment Setup (Optional - for contact form)
```bash
# Copy the environment template
cp .env.example .env

# Edit .env with your EmailJS credentials (see EmailJS Setup section below)
# NOTE: Without this setup, the contact form works in DEMO MODE only
# (shows success message but doesn't actually send emails)
```

### 5. Run Development Server
```bash
npm start
```

### 6. Build for Production
```bash
npm run build
```

### 🎯 Priority Order:
1. **Images** (most visible change)
2. **Personal Info** (name, title, contact)
3. **Content** (skills, experience)
4. **EmailJS** (contact form functionality)

## 📧 EmailJS Setup Guide

To enable the contact form, you'll need to set up EmailJS:

### Step 1: Create EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### Step 2: Connect Email Service
1. Go to **Email Services** in your dashboard
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred email provider)
4. Follow the connection steps
5. Copy the **Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template
1. Go to **Email Templates** in your dashboard
2. Click **Create New Template**
3. Use this template structure:

**Subject:** New Contact Form Submission from {{from_name}}

**Content:**
```html
<h2>New Contact Form Submission</h2>
<p><strong>Name:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Message:</strong></p>
<p>{{message}}</p>
<hr>
<p><small>Submitted at: {{timestamp}}</small></p>
```

4. Save and copy the **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key
1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `user_def456`)

### Step 5: Update Environment Variables
Edit your `.env` file:
```bash
REACT_APP_EMAILJS_SERVICE_ID=service_abc123
REACT_APP_EMAILJS_TEMPLATE_ID=template_xyz789
REACT_APP_EMAILJS_PUBLIC_KEY=user_def456
```

### Step 6: Test
```bash
npm start
# Go to /contact and test the form
```

## 🎭 Demo Mode vs Live Mode

### Demo Mode (Default)
**When EmailJS is NOT configured:**
- ✅ Form validation works perfectly
- ✅ All security features active
- ✅ Shows success message after submission
- ❌ **No actual emails are sent**
- ℹ️ Perfect for testing and development

### Live Mode
**When EmailJS IS configured:**
- ✅ All demo mode features PLUS
- ✅ **Real emails sent to your inbox**
- ✅ Automatic email notifications
- ✅ Professional email templates

**To enable Live Mode:** Follow the EmailJS Setup Guide above and configure your `.env` file.

## 🎨 Customization Guide

### 📝 Personal Information

Replace all placeholder content marked with `[Your ...]` or `CUSTOMIZE:` comments:

#### 1. Basic Information
**Files to update:**
- `src/components/Navbar.js` - Your name in header
- `src/components/Footer.js` - Name, description, location, email
- `src/components/Hero.js` - Name, title, description
- `src/pages/Contact.js` - Email, location, social links

**What to replace:**
```javascript
// Replace these placeholders:
[Your Name] → Your actual name
[Your Title] → Your job title
[Your Specialization] → Your area of expertise
your.email@example.com → Your email address
Your City, Your Country → Your location
https://linkedin.com/in/your-profile → Your LinkedIn URL
https://medium.com/@your-username → Your Medium/blog URL
```

#### 2. Technical Skills & Professional Content

**📊 Skills Configuration:**

**Main Skills (About Page) - `src/pages/About.js`:**
```javascript
// Update the skills array with your actual tech stack:
const skills = [
  {
    category: 'Frontend', // Your skill category
    items: ['React', 'Vue.js', 'TypeScript', 'Next.js'] // Your actual skills
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Python', 'Express', 'Django']
  },
  {
    category: 'Database',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis']
  },
  {
    category: 'Tools & Others',
    items: ['Git', 'Docker', 'AWS', 'Figma']
  }
];
```

**Skills Preview (Home Page) - `src/components/AboutSection.js`:**
```javascript
// Update the key points array:
{[
  'Expert in [your main technology stack]',
  '[Your certification or achievement]',
  'Experience with [your specialization]',
  '[Another key skill or achievement]'
].map((point, index) => (
  // ... component code
))}
```

**Work Skills (Collaboration Section) - `src/components/WorkWithMe.js`:**
```javascript
// Update the skills/technologies tags:
{['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS', 'Docker', 'Git', 'Figma'].map((skill, index) => (
  <motion.span
    key={skill}
    className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
  >
    {skill}
  </motion.span>
))}

// Update what you offer:
{[
  'Full-stack web development',
  'UI/UX design and prototyping', 
  'Performance optimization',
  'Ongoing support and maintenance'
].map((offer, index) => (
  // ... component code
))}
```

**🏢 Experience Configuration:**

**Professional Experience - `src/pages/About.js`:**
```javascript
// Update the experience array:
const experience = [
  {
    company: '[Your Current Company]', // Your actual company
    position: '[Your Current Position]', // Your job title
    period: '[Start Date] - Present', // Your employment period
    description: 'Brief description of your current role and main responsibilities.',
    achievements: [
      'Achievement or project you worked on',
      'Another significant accomplishment',
      'Third major contribution or result',
      'Any awards, recognitions, or metrics'
    ]
  },
  // Add more experience entries as needed
];
```

**📈 Stats Configuration:**

**Update Statistics - Multiple Files:**
```javascript
// In src/pages/About.js and src/components/AboutSection.js:
// Update these stat objects with your actual numbers:
{ number: '[X]+', label: 'Years Experience' },
{ number: '[X]+', label: 'Projects Completed' },
{ number: '[X]+', label: 'Happy Clients' },
{ number: '[X]+', label: 'Technologies Mastered' }
```

### 🖼️ Images & Assets

#### Required Image Replacements

Replace the placeholder images in `src/assets/images/` with your own:

**📸 Profile Images (MUST REPLACE):**
1. **`Main.png`** - Your professional headshot
   - **Current**: Random placeholder image
   - **Recommended size**: 400x400px (square format)
   - **Format**: PNG or JPG
   - **Usage**: About page, hero sections
   - **Tips**: Use a high-quality, professional photo with good lighting

2. **`work_with_me.png`** - Professional/collaboration image  
   - **Current**: Random placeholder image
   - **Recommended size**: 500x400px (landscape format)
   - **Format**: PNG or JPG
   - **Usage**: "Work With Me" section
   - **Tips**: Can be a workspace photo, team collaboration, or professional setup

**🔗 Social Media Icons (OPTIONAL):**
3. **`LI-In-Bug.png`** - LinkedIn icon
   - **Current**: Official LinkedIn icon (keep as is)
   - **Alternative**: Replace with your preferred professional network icon

4. **`Medium-Icon-Black.svg`** - Medium/Blog icon
   - **Current**: Medium icon
   - **Alternative**: Replace with your blog platform icon (Dev.to, Hashnode, etc.)

#### Image Replacement Steps

1. **Prepare your images:**
   ```bash
   # Recommended image sizes:
   # Profile photo: 400x400px
   # Work image: 500x400px
   ```

2. **Replace the files:**
   ```bash
   # Navigate to images folder
   cd src/assets/images/
   
   # Replace with your images (keep the same filenames)
   # Option 1: Copy your images
   cp /path/to/your/profile-photo.jpg Main.png
   cp /path/to/your/work-photo.jpg work_with_me.png
   
   # Option 2: Rename your images
   mv your-profile-photo.jpg Main.png
   mv your-work-photo.jpg work_with_me.png
   ```

3. **Test the changes:**
   ```bash
   npm start
   # Check all pages to ensure images display correctly
   ```

#### Image Optimization Tips

- **File Size**: Keep images under 500KB for better performance
- **Format**: Use PNG for images with transparency, JPG for photos
- **Quality**: High resolution for crisp display on all devices
- **Aspect Ratio**: Maintain recommended ratios to avoid stretching
- **Professional Look**: Use consistent lighting and style across images

### 🎨 Styling & Colors

#### Update Colors
Edit `tailwind.config.js`:
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',   // Light blue
          500: '#3b82f6',  // Main blue
          600: '#2563eb',  // Dark blue
        },
        accent: {
          50: '#ecfdf5',   // Light green
          500: '#10b981',  // Main green
          600: '#059669',  // Dark green
        }
      }
    }
  }
}
```

#### Update Fonts
Edit `public/index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### 📱 Content Sections

#### Home Page (`src/pages/Home.js`)
- Hero section text and call-to-action
- About section preview
- Work with me section

#### About Page (`src/pages/About.js`)
- Professional summary
- Skills and technologies
- Work experience timeline
- Statistics (years, projects, clients)

#### Contact Page (`src/pages/Contact.js`)
- Contact methods
- Social media links
- Form customization

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js              # Navigation bar
│   ├── Footer.js              # Site footer
│   ├── Hero.js                # Hero section
│   ├── AboutSection.js        # About preview + key skills
│   ├── WorkWithMe.js          # Collaboration section + skill tags
│   ├── ContactForm.js         # Contact form with security
│   └── SecurityProvider.js    # Security context
├── pages/
│   ├── Home.js               # Home page (includes AboutSection, WorkWithMe)
│   ├── About.js              # About page + main skills section + experience
│   └── Contact.js            # Contact page
├── utils/
│   └── security.js           # Security utilities
├── assets/
│   └── images/               # Image assets
├── App.js                    # Main app component
├── index.js                  # Entry point
└── index.css                 # Global styles
```

### 🎯 Skills Display Locations

**Skills appear in 3 main places:**
1. **About Page** (`src/pages/About.js`) - **Main skills grid** with categories
2. **Home Page Preview** (`src/components/AboutSection.js`) - **Key achievements** list
3. **Work Section** (`src/components/WorkWithMe.js`) - **Skill tags** + services offered

## 🔒 Security Features

This template includes enterprise-grade security:

- **Input Sanitization**: XSS prevention and HTML tag removal
- **Rate Limiting**: 5 attempts per 15 minutes
- **Form Validation**: Advanced email and content validation
- **Security Headers**: CSP, XSS protection, clickjacking prevention
- **Error Handling**: Secure error messages in production
- **Environment Protection**: Secure handling of API keys

## 🚀 Deployment

### Netlify
1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `build`
4. Environment variables: Add your EmailJS keys

### Vercel
1. Import project from GitHub
2. Add environment variables in project settings
3. Deploy automatically

### AWS S3 + CloudFront
1. Build the project: `npm run build`
2. Upload `build/` contents to S3 bucket
3. Configure CloudFront for SPA routing
4. Set up security headers

## 📋 Customization Checklist

### ✅ Essential Customizations (Required)
- [ ] **Personal Info**: Replace `[Your Name]`, `[Your Title]`, etc.
- [ ] **Contact Details**: Update email, location, social media links
- [ ] **Profile Images**: Replace `Main.png` and `work_with_me.png`
- [ ] **Technical Skills**: Update skills arrays in 3 components (see Skills Configuration above)
- [ ] **Professional Experience**: Update work history and achievements
- [ ] **Statistics**: Update years of experience, project counts, etc.
- [ ] **EmailJS Setup**: Configure email service (optional but recommended)

### 🎨 Styling & Branding (Optional)
- [ ] **Colors**: Update brand colors in `tailwind.config.js`
- [ ] **Fonts**: Change fonts in `public/index.html`
- [ ] **Logo/Icons**: Replace social media icons if needed
- [ ] **Favicon**: Replace favicon in `public/` folder

### 📝 Content & SEO (Recommended)
- [ ] **Meta Tags**: Update SEO information in `public/index.html`
- [ ] **Page Titles**: Customize page titles and descriptions
- [ ] **Content Review**: Ensure all placeholder text is replaced
- [ ] **Links**: Verify all external links work correctly

### 🧪 Testing & Deployment
- [ ] **Local Testing**: Test all pages and functionality
- [ ] **Form Testing**: Test contact form submission
- [ ] **Responsive**: Check mobile and tablet views
- [ ] **Performance**: Optimize images and test load times
- [ ] **Deploy**: Choose and deploy to your preferred platform

## 🤝 Contributing

This is a template project. Feel free to:
- Fork and customize for your own use
- Submit issues for bugs or improvements
- Create pull requests for enhancements

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you need help customizing this template:
1. Check the customization comments in the code (marked with `CUSTOMIZE:`)
2. Review this README thoroughly
3. Create an issue in the repository
4. Refer to the component documentation in the code

---

**Built with ❤️ using React, TailwindCSS, and modern web security practices.**

Happy coding! 🎉