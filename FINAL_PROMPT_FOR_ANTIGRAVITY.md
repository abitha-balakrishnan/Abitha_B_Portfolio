

## Tech Stack
- React (Vite) + Tailwind CSS
- Framer Motion for animations
- React Icons (or lucide-react) for icons
- Fully responsive (mobile, tablet, desktop)

## Theme System (IMPORTANT)
Build a theme switcher with 3 themes toggled via a button in the navbar (top-right corner):
1. **Dark theme**: background `#0F172A` (slate-900), text `#F1F5F9`, accent gradient `from-indigo-500 to-purple-600`
2. **Light theme**: background `#FFFFFF`, text `#1E293B`, accent gradient `from-blue-500 to-cyan-500`
3. **Colorful theme**: background gradient `from-purple-900 via-pink-800 to-orange-700`, text `#FFFFFF`, accent `from-yellow-400 to-pink-500`

Save the selected theme in React state (useState, NOT localStorage). Default to Dark theme on load. Toggle button = 3 icon buttons (sun/moon/palette) in the navbar, active theme highlighted.

## Buttons & Colors — be specific
- **Primary CTA buttons** ("Download Resume", "Contact Me"): pill-shaped (rounded-full), gradient background matching active theme's accent gradient, white bold text, hover:scale-105, soft shadow (shadow-lg shadow-indigo-500/30 in dark mode).
- **Secondary buttons** ("View Project", "GitHub"): outlined, 2px border in accent color, transparent background, fills with accent color on hover, smooth transition.
- **Social icon buttons**: circular, 44px, glassmorphism (backdrop-blur, semi-transparent background), icon in accent color, hover:-translate-y-1.
- All buttons: transition-all duration-300, cursor-pointer, focus-visible ring for accessibility.

## Sections (in this order)

1. **Navbar** (sticky, glassmorphism on scroll): Logo/name left, nav links center (About, Skills, Projects, Experience, Certifications, Contact), theme switcher + resume download button right, hamburger menu on mobile.

2. **Hero**: Left — "Hi, I'm", name "Abitha B" in large bold gradient text, animated typing effect cycling "IT Student" / "Full-Stack Developer" / "AI Enthusiast", short tagline from career objective, two buttons: "View My Work" (scrolls to projects) and "Download Resume". Right — circular profile photo (`profile_photo.jpeg`) with animated gradient glow ring, subtle floating animation. Social icon row below (GitHub, LinkedIn, LeetCode, HackerRank).

3. **About**: Career objective text + stats row cards ("8.42 CGPA", "2 Major Projects", "3-Month Internship") with icons.

4. **Skills**: 4 category cards (Languages, Frameworks, Databases, Tools), each skill as a pill/badge with icon where possible, hover lift + glassmorphism.

5. **Experience**: Timeline layout for Infosys Springboard internship — company/role/dates one side, bullet achievements other side, vertical line with dot marker.

6. **Projects**: 2-column grid. Each card — title, category tag, tech stack pills, 2-3 bullets, "View Code" button to GitHub repo (use `#` placeholder), border glow + scale-up on hover.

7. **Certifications**: Cards with name, issuer, year, and a "View Certificate" button — ALL buttons link to this real Google Drive folder (new tab): `https://drive.google.com/drive/folders/16AsthVHoq4mutLgucClTR9DSzhMA3ITm`

8. **Contact**: Email + phone as clickable cards with icons, simple CTA, social buttons repeated.

9. **Footer**: Name, © 2026, "Built with React & Tailwind".

## Animation Guidelines
Sections fade-in-up on scroll (framer-motion `whileInView`), staggered children for grids/cards, subtle and professional (300-500ms), not excessive.

## My Content — use exactly as-is, do not invent or change any facts

**Name**: Abitha B
**Location**: Dindigul, Tamil Nadu, India
**Phone**: +91 9345606672
**Email**: abithabalakrishnan2005@gmail.com

**Social Links**:
- GitHub: https://github.com/abitha-balakrishnan
- LeetCode: https://leetcode.com/u/abitha_balakrishnan/
- HackerRank: https://www.hackerrank.com/profile/abithabalakrish1
- LinkedIn: NOT AVAILABLE YET — hide the LinkedIn icon everywhere, or link it to `#` with `title="Coming soon"`. Don't break the build over this.

**Career Objective**: An aspiring IT professional pursuing a Bachelor of Technology in Information Technology. Passionate about software development, problem-solving, and building innovative full-stack applications. Committed to leveraging technical knowledge and teamwork skills to contribute to a leading technology organization.

**Education**:
1. V.S.B Engineering College, Karur (2023 – 2027) — Bachelor of Technology in Information Technology, CGPA: 8.42
2. P A Vidya Bhavan Higher Secondary School (2021 – 2023) — HSC, Percentage: 79.3%

**Technical Skills**:
- Programming Languages: Python, Java, HTML, CSS
- Frameworks & Libraries: ReactJS, Spring Boot, FastAPI
- Databases: MySQL, MongoDB, SQLite
- Developer Tools: VS Code, Eclipse, Git, GitHub, Canva

**Internship**: Developer Intern — Infosys Springboard (Oct 2025 – Dec 2025)
- Independently designed and developed the SkillForge LMS, building backend REST APIs, JWT authentication, course/quiz modules, and a responsive frontend.
- Delivered a production-ready LMS with AI-powered quiz generation, role-based access for three user types, and a real-time analytics dashboard.

**Projects**:

1. **Cattle Identification System** — AI & Computer Vision | Python, PyTorch, FastAPI, ResNet-18, OpenCV
   - Built an AI system using PyTorch/ResNet-18 to classify Indian cattle and buffalo breeds via a FastAPI backend, achieving 85–90% accuracy across 5 breeds.
   - Deployed via Docker on Render with a drag-and-drop web interface for easy breed identification.

2. **SnipSense** — Developer Tool | Python, FastAPI, React (Vite), Endee Vector DB, Groq LLaMA3
   - Built a semantic code search engine using FastAPI and React (Vite) with an Endee vector database storing 5000+ code embeddings.
   - Implemented a 4-step agentic AI pipeline with Groq LLaMA3, returning relevant code with AI explanations across Python, JavaScript, Java, Go, and Ruby.

**Certifications**:
- AWS Cloud Practitioner Essentials — AWS Training & Certification (2026)
- Data Science for Beginners — NASSCOM FutureSkills Prime (2026)
- Programming in Java — NPTEL (2025)
- Introduction to Web Development with HTML, CSS, JavaScript — Coursera (2025)
(All link to: https://drive.google.com/drive/folders/16AsthVHoq4mutLgucClTR9DSzhMA3ITm)

## Image
Use the attached `profile_photo.jpeg` as the hero image, circular crop, centered. It's already a clean professional headshot — don't alter it beyond cropping to a circle.

## Folder Structure
```
src/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Experience.jsx
    Projects.jsx
    Certifications.jsx
    Contact.jsx
    Footer.jsx
    ThemeSwitcher.jsx
  data/
    constants.js
  App.jsx
  main.jsx
  index.css
public/
  profile_photo.jpeg
```

## Do This Fully — Don't Stop Halfway
1. Generate the complete project with all components wired up correctly.
2. Run `npm install` and `npm run build` yourself to confirm there are zero errors before calling it done.
3. Initialize git, create a proper `.gitignore` (node_modules, dist, .env), commit with a clear message, and push to GitHub at `https://github.com/abitha-balakrishnan/portfolio` (create the repo if it doesn't exist yet — if you can't create GitHub repos directly, tell me the exact one-time command to create it, but do everything else yourself).
4. After pushing, give me the exact Vercel deployment steps (import repo → Vercel, build command `npm run build`, output directory `dist`, deploy) so I just click through and my site goes live.
5. Confirm at the end with a short summary: what was built, where the code lives, and what I need to click to see it live.

Keep the code clean, componentized, and well-commented so a beginner can read and edit it later. Make it look genuinely attractive, modern, and professional — not like a generic template — since this will represent me to recruiters.
