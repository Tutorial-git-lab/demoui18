import React from "react";

export default function NextProjectSetup() {
  return (
    <div className="container py-5">
      <h2 className="mb-4 text-center text-primary">📘 Next Project Setup</h2>

      {/* Step 1 */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-primary text-white fw-bold">
          1. ✅ Project Initialization
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded overflow-auto">
            <code>
              {`npx create-next-app@latest myapp --ts
cd myapp
npm run dev`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 2 */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-primary text-white fw-bold">
          2. 📁 Folder Structure
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded overflow-auto">
            <code>
              {`myapp/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── about/
│       └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── Layout.tsx
├── public/
├── styles/
│   └── globals.css
└── next.config.js`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 3 */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-primary text-white fw-bold">
          🔹 Pages & Components
        </div>
        <div className="card-body">
          <h5 className="fw-bold mt-3">Home Page (page.tsx)</h5>
          <pre className="bg-light p-3 rounded overflow-auto">
            <code>
              {`export default function Home() {
  return (
    <main>
      <h1>Welcome to Home Page</h1>
    </main>
  );
}`}
            </code>
          </pre>

          <h5 className="fw-bold mt-3">About Page (about/page.tsx)</h5>
          <pre className="bg-light p-3 rounded overflow-auto">
            <code>
              {`export default function About() {
  return (
    <main>
      <h1>About Page</h1>
      <p>This is the about page of the Next app.</p>
    </main>
  );
}`}
            </code>
          </pre>

          <h5 className="fw-bold mt-3">Header.tsx</h5>
          <pre className="bg-light p-3 rounded overflow-auto">
            <code>
              {`import Link from 'next/link';

export default function Header() {
  return (
    <header>
      <h1>My Next App</h1>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}`}
            </code>
          </pre>

          <h5 className="fw-bold mt-3">Footer.tsx</h5>
          <pre className="bg-light p-3 rounded overflow-auto">
            <code>
              {`export default function Footer() {
  return (
    <footer>
      <p>&copy; {new Date().getFullYear()} My Next App</p>
    </footer>
  );
}`}
            </code>
          </pre>

          <h5 className="fw-bold mt-3">Layout.tsx</h5>
          <pre className="bg-light p-3 rounded overflow-auto">
            <code>
              {`import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}`}
            </code>
          </pre>

          <h5 className="fw-bold mt-3">App Layout (app/layout.tsx)</h5>
          <pre className="bg-light p-3 rounded overflow-auto">
            <code>
              {`import './globals.css';
import Layout from '../components/Layout';

export const metadata = {
  title: 'My Next App',
  description: 'Next Project Setup',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}`}
            </code>
          </pre>
        </div>
      </div>

      {/* Summary */}
      <div className="alert alert-info">
        <h5 className="fw-bold">✅ Summary</h5>
        <ul className="mb-0">
          <li>⚡ Next.js + TypeScript project initialized</li>
          <li>🧩 Modular component structure</li>
          <li>📄 Routing with Next.js file-based routing</li>
          <li>✅ Shared layout with Header and Footer components</li>
        </ul>
      </div>
    </div>
  );
}
