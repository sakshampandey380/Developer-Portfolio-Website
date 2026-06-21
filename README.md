# Developer Portfolio Website

This project is a multi-page portfolio website built with React, Vite, and React Router. I rebuilt it from an earlier practice project because I wanted the final result to feel closer to something I could confidently share for internships, entry-level roles, or freelance opportunities.

The site is structured like a real portfolio: it introduces the developer, highlights selected projects, groups technical skills, and provides a contact page with a working front-end form flow. Most personal details are intentionally stored as placeholders so the content can be customized quickly before submission.

## Why I Built It

The original version of this repository looked like a starter project for learning page routing. That was useful for practice, but it did not say much about UI decisions, project structure, or how I would present myself as a junior developer. This rebuild focuses on:

- turning React Router into a natural part of the product structure
- organizing content into reusable data files and components
- making the project feel like a believable junior developer portfolio instead of a tutorial
- keeping the code editable for future project and profile updates

## Features

- Multi-page portfolio routing with React Router
- Home, About, Projects, Skills, Contact, and 404 pages
- Responsive navigation with active link styling
- Mobile menu for smaller screens
- Reusable `Navbar`, `Footer`, `ProjectCard`, `SkillBadge`, and `ContactForm` components
- Separate data files for portfolio details, projects, and skills
- Contact form with client-side validation and success feedback
- Resume download placeholder
- GitHub and LinkedIn placeholder links ready to replace
- Accessible labels, semantic sections, and keyboard-friendly navigation

## Tech Stack

- React
- React Router DOM
- Vite
- JavaScript
- CSS

## Pages Included

- `/` - Home
- `/about` - About
- `/projects` - Projects
- `/skills` - Skills
- `/contact` - Contact
- `*` - 404 Not Found

## Folder Structure

```text
.
├── public/
│   └── resume-placeholder.txt
├── src/
│   ├── components/
│   │   ├── ContactForm.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   └── SkillBadge.jsx
│   ├── data/
│   │   ├── portfolio.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## How To Run Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## How To Customize Portfolio Details

Update these files before final submission:

- `src/data/portfolio.js`
  Replace your name, title, summary, location, email, GitHub link, LinkedIn link, and resume file path.
- `src/data/projects.js`
  Replace the placeholder projects with your real project titles, descriptions, stacks, and links.
- `src/data/skills.js`
  Adjust the skill groups to match your current strengths.
- `public/resume-placeholder.txt`
  Replace this file with your actual resume file and update the path if needed.

## Screenshots

If you do not have screenshots yet, use placeholder paths like these and replace them later:

- `docs/screens/home-page.png`
- `docs/screens/projects-page.png`
- `docs/screens/contact-page.png`

## What I Learned

- how to reshape a starter app into a more presentable junior portfolio project
- how to keep content separate from UI so future edits are easier
- how to use React Router for real information architecture instead of only route demos
- how small UI decisions like spacing, hierarchy, and navigation improve first impressions

## Challenges Faced

- replacing tutorial-style copy with content that still feels honest and believable
- keeping the design more polished without making the code overly complicated
- balancing placeholder content with enough structure to feel submission-ready
- making sure the final project still builds cleanly after a broad refactor

## Future Improvements

- connect the contact form to a real email or backend service
- add screenshots or project thumbnails
- include a downloadable PDF resume
- add project filters or detail pages
- introduce testing for form validation and route rendering

## Author

- Name: `Saksham Pandey`
- GitHub: `https://github.com/sakshampandey380`
- LinkedIn: `https://www.linkedin.com/in/saksham-pandey-184515250`
- Email: `pandeysaksham180@gmail.com`
- Location: `Patna, India`
