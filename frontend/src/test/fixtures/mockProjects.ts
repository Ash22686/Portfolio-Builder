import { GenerationResult } from '../../types';

export const mockHtmlProject: GenerationResult = {
  explanation: 'A beautiful vanilla HTML, CSS, and JavaScript portfolio showcasing responsive design and smooth scrolling navigation.',
  files: [
    {
      path: 'index.html',
      content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>John Doe - Portfolio</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }
        .navbar {
            background: #333;
            color: white;
            padding: 1rem 0;
            position: sticky;
            top: 0;
        }
        .navbar h1 {
            display: inline-block;
            font-size: 1.5rem;
        }
        .nav-links {
            list-style: none;
            float: right;
        }
        .nav-links li {
            display: inline-block;
            margin-left: 2rem;
        }
        .nav-links a {
            color: white;
            text-decoration: none;
            transition: color 0.3s;
        }
        .nav-links a:hover {
            color: #667eea;
        }
        .hero {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 100px 0;
            text-align: center;
        }
        .hero h2 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
        }
        .hero p {
            font-size: 1.2rem;
        }
        .about {
            padding: 50px 0;
            text-align: center;
        }
        .about h2 {
            font-size: 2rem;
            margin-bottom: 1rem;
        }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="container">
            <h1>John Doe</h1>
            <ul class="nav-links">
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </div>
    </nav>

    <section id="hero" class="hero">
        <div class="container">
            <h2>Full Stack Developer</h2>
            <p>Building beautiful web experiences</p>
        </div>
    </section>

    <section id="about" class="about">
        <div class="container">
            <h2>About Me</h2>
            <p>I'm a passionate developer with 5+ years of experience in web development.</p>
        </div>
    </section>

    <script>
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    </script>
</body>
</html>`,
    },
  ],
};

export const mockReactProject: GenerationResult = {
  explanation: 'A modern React portfolio built with Tailwind CSS.',
  files: [
    {
      path: 'package.json',
      content: `{
  "name": "portfolio-app",
  "version": "0.1.0",
  "type": "module",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^5.0.0",
    "tailwindcss": "^3.3.0"
  }
}`,
    },
    {
      path: 'index.html',
      content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>React Portfolio</title>
    <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"><\/script>
</body>
</html>`,
    },
    {
      path: 'src/main.jsx',
      content: `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`,
    },
    {
      path: 'src/App.jsx',
      content: `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-600">
      <nav className="bg-black bg-opacity-50 text-white p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Portfolio</h1>
          <ul className="flex gap-6">
            <li><a href="#" className="hover:text-purple-400">About</a></li>
            <li><a href="#" className="hover:text-purple-400">Projects</a></li>
            <li><a href="#" className="hover:text-purple-400">Contact</a></li>
          </ul>
        </div>
      </nav>

      <section className="max-w-4xl mx-auto px-4 py-20 text-white text-center">
        <h2 className="text-5xl font-bold mb-4">Full Stack Developer</h2>
        <p className="text-xl mb-8">Building amazing web experiences</p>
        <button 
          onClick={() => setCount(count + 1)}
          className="bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-purple-100 transition"
        >
          Click me! ({count})
        </button>
      </section>

      <section className="max-w-4xl mx-auto px-4 pb-20">
        <h3 className="text-3xl font-bold text-white mb-8">Featured Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white rounded-lg p-6 shadow-lg">
              <h4 className="text-xl font-bold mb-2">Project {i}</h4>
              <p className="text-gray-600 mb-4">An amazing project built with React and Tailwind CSS</p>
              <a href="#" className="text-purple-600 hover:text-purple-800 font-semibold">View →</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}`,
    },
    {
      path: 'src/index.css',
      content: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}`,
    },
  ],
};

export const mockNextProject: GenerationResult = {
  explanation: 'A Next.js portfolio with TypeScript support and modern styling.',
  files: [
    {
      path: 'package.json',
      content: `{
  "name": "portfolio-next",
  "version": "0.1.0",
  "type": "module",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}`,
    },
    {
      path: 'app/page.tsx',
      content: `export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold">Next.js Portfolio</h1>
        <ul className="flex gap-4">
          <li><a href="#" className="hover:text-blue-400">Home</a></li>
          <li><a href="#" className="hover:text-blue-400">About</a></li>
          <li><a href="#" className="hover:text-blue-400">Contact</a></li>
        </ul>
      </nav>

      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-5xl font-bold mb-4">Full Stack Developer</h2>
        <p className="text-xl text-gray-300 mb-8">Modern web solutions with Next.js</p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h3 className="text-3xl font-bold mb-8">Featured Work</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-slate-800 rounded-lg p-6 hover:bg-slate-700 transition">
              <h4 className="text-xl font-bold mb-2">Project {i}</h4>
              <p className="text-gray-400 mb-4">Built with Next.js and modern web technologies</p>
              <a href="#" className="text-blue-400 hover:text-blue-300">Learn more →</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}`,
    },
    {
      path: 'app/layout.tsx',
      content: `import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'My professional portfolio',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}`,
    },
  ],
};
