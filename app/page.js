import ScreenshotCarousel from "./screenshot-carousel";

const repository = "https://github.com/Face-works/nativium";
const releases = repository + "/releases";
const directDownloadUrl = null;

export default function Home() {
  return (
    <div className="shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <a className="brand" href="#" aria-label="Nativium home"><span className="mark" aria-hidden="true">N</span> nativium</a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#download">Download</a><a href={repository}>GitHub</a>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <a href="https://faceworks.dev" className="byline">A browser by Faceworks</a>
            <h1 id="hero-title">Nativium<span>.</span></h1>
            <p>A degoogled Chromium browser with an interface that feels at home on your desktop.</p>
            <div className="actions">
              <a className="button primary" href="#download">Get Nativium</a>
              <a className="button" href={repository}>View on GitHub</a>
            </div>
          </div>
          <ScreenshotCarousel />
        </section>
        <section id="about" className="section-spacing" aria-labelledby="about-title">
          <h2 id="about-title">About Nativium</h2>
          <div className="project project-details">
            <section><h3>Degoogled Chromium</h3><p>Chromium provides the browser foundation, with reduced integration with Google services.</p></section>
            <section><h3>Native interface styling</h3><p>The interface takes its cues from familiar desktop controls, so it feels consistent with the apps around it.</p></section>
          </div>
        </section>
        <section id="download" className="download section-spacing" aria-labelledby="download-title">
          <div><h2 id="download-title">Get Nativium</h2><p>Check GitHub Releases for available builds and release notes.</p></div>
          <div className="download-actions">
            <div>
              <a className="button primary" href={releases}>View releases</a>
              {directDownloadUrl
                ? <a className="button" href={directDownloadUrl}>Direct Download</a>
                : <button className="button" type="button" disabled>Direct Download</button>}
            </div>
            {!directDownloadUrl && <p>Direct download coming soon.</p>}
          </div>
        </section>
      </main>
      <footer>
        <a className="brand" href="https://faceworks.dev">Built by Faceworks</a>
        <div className="footer-links"><a href={repository}>Browser repository</a></div>
      </footer>
    </div>
  );
}
