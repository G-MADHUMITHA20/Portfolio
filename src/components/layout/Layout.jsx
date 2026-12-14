import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function Layout({ children }) {
  return (
    <div id="top" className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="app-main">
        {children}
      </main>
      <Footer />
    </div>
  );
}

