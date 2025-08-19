import "bootstrap/dist/css/bootstrap.min.css";

export default function Reactprojectsetup() {
  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h2 className="mb-4 text-primary text-center">
          📘 React Project Setup
        </h2>

        {/* Project Initialization */}
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-bold">
            1. ✅ Project Initialization
          </div>
          <div className="card-body">
            <pre className="bg-light p-3 rounded overflow-auto">
              <code>{`npm create vite@latest myapp -- --template react-ts
cd myapp
npm i
npm run dev
npm install axios
npm i react-router-dom
npm i bootstrap
npm i bootstrap-icons
npm i lucide-react
npm i react-bootstrap
npm i react-icons
npm i react-select
npm i sweetalert2`}</code>
            </pre>
          </div>
        </div>

        {/* Folder Structure */}
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-bold">2. 📁 Folder Structure</div>
          <div className="card-body">
            <pre className="bg-light p-3 rounded overflow-auto">
              <code>{`myapp/
├── src/
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── About.tsx
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Layout.tsx
│   ├── App.tsx
│   └── main.tsx
├── public/
└── index.html`}</code>
            </pre>
          </div>
        </div>

        {/* Sample Components */}
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-bold">🔹 Sample Components</div>
          <div className="card-body">
            {[
              {
                title: "Home.tsx",
                code: `function Home() {
  return (
    <main>
      <h1>Welcome to Home Page</h1>
    </main>
  );
}

export default Home`,
              },
              {
                title: "About.tsx",
                code: `function About() {
  return (
    <>
      <b>About Page</b>
      <p>This is the about page of the static website.</p>
    </>
  );
}

export default About`,
              },
              {
                title: "Header.tsx",
                code: `import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="d-flex justify-content-between align-items-center p-3 bg-primary text-white">
      <h1>My App</h1>
      <nav>
        <Link to="/" className="text-white me-3">Home</Link>
        <Link to="/about" className="text-white">About</Link>
      </nav>
    </header>
  );
}

export default Header`,
              },
              {
                title: "Footer.tsx",
                code: `function Footer() {
  return (
    <footer className="text-center p-3 bg-secondary text-white mt-4">
      <p>&copy; {new Date().getFullYear()} My Static Site</p>
    </footer>
  );
}

export default Footer`,
              },
              {
                title: "Layout.tsx",
                code: `import Header from './Header';
import Footer from './Footer';
import { ReactNode } from 'react';

function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default Layout`,
              },
              {
                title: "App.tsx",
                code: `import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;`,
              },
              {
                title: "main.tsx",
                code: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
              },
            ].map((file, idx) => (
              <div key={idx} className="mb-3">
                <b>🧩 {file.title}</b>
                <pre className="bg-light p-3 rounded overflow-auto">
                  <code>{file.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-bold">✅ Summary</div>
          <div className="card-body">
            <ul className="mb-0">
              <li>⚛️ React + Vite project initialized</li>
              <li>🧩 Modular component structure</li>
              <li>
                📄 Page routing with <code>react-router-dom</code>
              </li>
              <li>✅ Consistent layout with shared Header and Footer</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
