import { Tone, LibraryComponentData, InspirationTemplate, DiagramTool, BadgeTemplate } from "./types";

export const OLD_README_CONTENT = `
# QueryPDF Setup Guide

Follow these steps to set up and run the QueryPDF.

## Prerequisites

1. **Groq API Key**: Obtain from [Groq API Key](https://console.groq.com/playground).
2. **Google API Key**: Obtain from [Google API Key](https://ai.google.dev/gemini-api/docs/api-key).

## .env File Configuration

Create a \`.env\` file in the root directory of your project with the following content:

\`\`\`plaintext
GROQ_API_KEY=your_groq_api_key_here
GOOGLE_API_KEY=your_google_api_key_here
\`\`\`

Replace \`your_groq_api_key_here\` and \`your_google_api_key_here\` with your actual API keys.

## Backend Setup

1. Open a terminal.
2. Install the required Python packages:

    \`\`\`sh
    pip install -r requirements.txt
    \`\`\`

3. Run the backend application:

    \`\`\`sh
    python app.py
    \`\`\`

## Frontend Setup

1. Open a new terminal.
2. Navigate to the \`pdf-upload\` directory:

    \`\`\`sh
    cd pdf-upload
    \`\`\`

3. Install the required Node.js packages:

    \`\`\`sh
    npm install
    \`\`\`

4. Start the frontend application:

    \`\`\`sh
    npm start
    \`\`\`
`;

export const NEW_README_CONTENT = `
# QueryPDF Setup Guide

Follow these steps to set up and run the QueryPDF application.

## Environment Configuration

### Backend .env File
Create a \`.env\` file in the root directory of your project with the following content:

\`\`\`plaintext
GROQ_API_KEY=your_groq_api_key_here
GOOGLE_API_KEY=your_google_api_key_here
\`\`\`
Replace your_groq_api_key_here and your_google_api_key_here with your actual API keys.
`;

export const TONES: { id: Tone, label: string }[] = [
    { id: 'Original', label: 'Keep Original Tone' },
    { id: 'Professional', label: 'Professional' },
    { id: 'Casual', label: 'Casual & Friendly' },
    { id: 'Concise', label: 'Concise & To-the-point' },
    { id: 'Detailed', label: 'Detailed & Technical' },
];

export const TEMPLATES: { [key: string]: { name: string; content: string } } = {
    'nodejs': {
        name: 'Node.js App',
        content: `
# Project Title

A brief description of what this project does and who it's for.`
    },
    'python': {
        name: 'Python Project',
        content: `
# Project Title

One paragraph of project description goes here.`
    },
    'react': {
        name: 'React Component',
        content: `
# Awesome React Component

A short description of your component.`
    }
};

export const COMPONENT_LIBRARY: LibraryComponentData[] = [
    {
        id: 'header-1',
        name: 'Simple Centered Header',
        category: 'Header / Banner',
        markdown: `<div align="center">
  <img src="your-logo-url.png" alt="Project Logo" width="150">
  <h1>Project Title</h1>
  <p>A brief, one-sentence description of the project.</p>
</div>`
    },
    {
        id: 'badges-1',
        name: 'Common Status Badges',
        category: 'Badges',
        markdown: `[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![Issues](https://img.shields.io/github/issues/your-username/your-repo)](your-issues-link)`
    },
    {
        id: 'install-2',
        name: 'Git Clone & Setup',
        category: 'Installation / Setup',
        markdown: `## 🚀 Getting Started

1. **Clone the repository:**
   \`\`\`bash
   git clone https://github.com/your-username/your-repo.git
   cd your-repo
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server:**
   \`\`\`bash
   npm run dev
   \`\`\``
    },
    {
        id: 'contrib-1',
        name: 'Simple Contributing Guide',
        category: 'Contributing',
        markdown: `## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](your-issues-link).`
    },
];

export const INSPIRATION_TEMPLATES: InspirationTemplate[] = [
  {
    id: 'dark-portfolio',
    title: 'Dark Futuristic Dev Portfolio',
    category: 'Portfolio',
    tags: ['dark', 'banner', 'tech-heavy'],
    previewImage: 'https://raw.githubusercontent.com/avneesh0612/avneesh0612/main/cover.png',
    markdown: `
<div align="center">
  <img src="https://raw.githubusercontent.com/avneesh0612/avneesh0612/main/cover.png" alt="Profile Banner">
  <h1>Hi, I'm [Your Name] 👋</h1>
  <p><strong>A passionate Full Stack Developer from [Your Location]</strong></p>
  
  <p>
    <a href="https://your-portfolio-link.com/">Portfolio</a> •
    <a href="https://linkedin.com/in/your-linkedin/">LinkedIn</a> •
    <a href="https://twitter.com/your-twitter/">Twitter</a>
  </p>
</div>

---

## 🚀 About Me

I'm a full stack developer with a passion for building beautiful and functional web applications. I love learning new technologies and solving complex problems.

- 🔭 I’m currently working on **[Project Name]**
- 🌱 I’m currently learning **[Technology]**
- 👯 I’m looking to collaborate on **Open Source Projects**
- 💬 Ask me about **React, Node.js, and anything JavaScript!**
- 📫 How to reach me: **your.email@example.com**

## 🛠️ My Skills

### Frontend
![React](https://img.shields.io/badge/-React-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/-Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

### Backend
![Node.js](https://img.shields.io/badge/-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/-Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

---

<div align="center">
  <h3>GitHub Stats</h3>
  <img src="https://github-readme-stats.vercel.app/api?username=your-github-username&show_icons=true&theme=dracula&include_all_commits=true&count_private=true" alt="GitHub Stats">
</div>
`,
  },
  {
    id: 'clean-open-source',
    title: 'Minimal Clean Open Source',
    category: 'Open Source',
    tags: ['minimal', 'clean', 'badges'],
    previewImage: 'https://user-images.githubusercontent.com/2842361/224536343-2337a38a-a756-42f0-a868-0a256920f671.png',
    markdown: `
# Project Name

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](http://makeapullrequest.com)
[![Issues](https://img.shields.io/github/issues/your-username/your-repo)](https://github.com/your-username/your-repo/issues)

A concise and clear one-sentence description of what your project does.

## ✨ Features

- **Feature A:** Brief description of the feature.
- **Feature B:** Why this feature is useful.
- **Feature C:** Another cool thing it can do.

## 📦 Installation

\`\`\`bash
npm install your-package-name
\`\`\`

## 🚀 Usage

Provide a simple, clear code example that demonstrates the primary use case of your project.

\`\`\`javascript
import yourPackage from 'your-package-name';

// Quickstart example
const result = yourPackage.mainFunction();
console.log(result);
\`\`\`

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

Please see our [Contributing Guide](CONTRIBUTING.md) for more details.

## 📜 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
`,
  },
  {
    id: 'fancy-project',
    title: 'Fancy & Modern Project',
    category: 'Fancy',
    tags: ['fancy', 'gradient', 'emoji-style'],
    previewImage: 'https://repository-images.githubusercontent.com/399557431/992c90a3-b328-4443-9892-20921a9a2a3f',
    markdown: `
<div align="center">
  <h1><a href="your-project-link">🎨 Project Name</a></h1>
  <p>A modern, stylish, and feature-rich project that solves a real-world problem.</p>
</div>

<p align="center">
  <img src="https://your-cool-project-logo-or-gif.com/demo.gif" alt="Project Demo GIF" width="80%">
</p>

## <p align="center">🚀 Key Features</p>

| Feature             | Description                                       |
| ------------------- | ------------------------------------------------- |
| **✨ Sleek UI/UX**      | A beautiful and intuitive user interface.         |
| **⚙️ Powerful API**     | Robust and well-documented API for developers.    |
| **🌐 I18n Ready**      | Supports multiple languages out of the box.       |
| **⚡ Blazing Fast**    | Optimized for performance and speed.              |

## 🛠️ Built With

- **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[Next.js](https://nextjs.org/)**: The React Framework for Production.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework.
- **[Prisma](https://www.prisma.io/)**: Next-generation ORM for Node.js and TypeScript.

## 🎬 Getting Started

To get a local copy up and running, follow these simple steps.

\`\`\`bash
# 1. Clone the repo
git clone https://github.com/your-username/your-repo.git

# 2. Install NPM packages
npm install

# 3. Start the development server
npm run dev
\`\`\`

---

<p align="center">
  Made with ❤️ by [Your Name]
</p>
`
  },
];


export const DIAGRAM_TOOLS: DiagramTool[] = [
    {
        category: 'Architecture & Flowcharts',
        name: 'Excalidraw',
        description: 'Freehand-style wireframes and diagrams with a hand-drawn feel.',
        url: 'https://excalidraw.com/'
    },
    {
        category: 'Architecture & Flowcharts',
        name: 'Diagrams.net (Draw.io)',
        description: 'Versatile drag-and-drop tool for flowcharts, UML, and network diagrams.',
        url: 'https://app.diagrams.net/'
    },
    {
        category: 'Mindmaps',
        name: 'Miro',
        description: 'Collaborative online whiteboard perfect for brainstorming and mind mapping.',
        url: 'https://miro.com/'
    },
    {
        category: 'UML / Code-Based',
        name: 'Mermaid Live Editor',
        description: 'Create diagrams and charts from text in a Markdown-like syntax.',
        url: 'https://mermaid.live/'
    },
    {
        category: 'UML / Code-Based',
        name: 'PlantUML',
        description: 'Generate UML diagrams (sequence, use case, class) from simple text language.',
        url: 'http://www.plantuml.com/plantuml/uml/'
    },
     {
        category: 'General Drawing Tools',
        name: 'Figma',
        description: 'Powerful design tool for creating any kind of visual, exportable as PNG/SVG.',
        url: 'https://www.figma.com/'
    },
];

export const MERMAID_SNIPPET = "``````mermaid\nflowchart TD\n    A[Start] --> B{Is it...};\n    B -- Yes --> C[OK];\n    C --> D[End];\n    B -- No --> E[Go back];\n    E --> A;\n``````";
export const PLANTUML_SNIPPET = "``````plantuml\n@startuml\nactor User\nparticipant \"Web Browser\" as WB\nparticipant Server\n\nUser -> WB : Clicks link\nWB -> Server : Sends HTTP GET request\nServer --> WB : Returns HTML page\nWB --> User : Renders page\n@enduml\n``````";

export const BADGE_TEMPLATES: BadgeTemplate[] = [
    {
        id: 'license',
        label: 'License',
        markdown: (user, repo) => `[![License: MIT](https://img.shields.io/github/license/${user}/${repo}.svg)](https://opensource.org/licenses/MIT)`
    },
    {
        id: 'stars',
        label: 'GitHub Stars',
        markdown: (user, repo) => `[![GitHub stars](https://img.shields.io/github/stars/${user}/${repo}.svg?style=social)](https://github.com/${user}/${repo}/stargazers)`
    },
    {
        id: 'forks',
        label: 'GitHub Forks',
        markdown: (user, repo) => `[![GitHub forks](https://img.shields.io/github/forks/${user}/${repo}.svg?style=social)](https://github.com/${user}/${repo}/network/members)`
    },
    {
        id: 'issues',
        label: 'GitHub Issues',
        markdown: (user, repo) => `[![GitHub issues](https://img.shields.io/github/issues/${user}/${repo}.svg)](https://github.com/${user}/${repo}/issues)`
    },
];