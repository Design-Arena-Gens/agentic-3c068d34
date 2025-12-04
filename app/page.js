import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";
import FeatureCard from "../components/FeatureCard";
import Testimonial from "../components/Testimonial";

export default function Home() {
  return (
    <main>
      <div className="bg">
        <div className="bg-blur" />
        <div className="bg-grid" />
      </div>

      <Navbar />

      <section className="hero">
        <div className="hero-inner">
          <span className="badge">New</span>
          <h1>
            Minimal design.
            <span className="accent"> Maximum clarity.</span>
          </h1>
          <p>
            Launch faster with a focused landing page that highlights your value,
            looks beautiful on every device, and converts.
          </p>
          <div className="cta">
            <Button href="#contact" ariaLabel="Get Started">Get Started</Button>
            <Button href="#features" variant="ghost" ariaLabel="See features">See Features</Button>
          </div>
          <div className="hero-preview">
            <div className="card shadow">
              <div className="card-header">
                <div className="dot" />
                <div className="dot" />
                <div className="dot" />
              </div>
              <div className="card-body">
                <div className="stat">
                  <span>Uptime</span>
                  <strong>99.99%</strong>
                </div>
                <div className="divider" />
                <div className="stat">
                  <span>Customers</span>
                  <strong>12,431</strong>
                </div>
                <div className="divider" />
                <div className="stat">
                  <span>NPS</span>
                  <strong>72</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="section">
        <div className="section-head">
          <h2>Designed to feel effortless</h2>
          <p>Delightful details. Thoughtful defaults. Everything you need, nothing you don't.</p>
        </div>
        <div className="grid">
          <FeatureCard title="Elegant" desc="Polished visuals with subtle motion and balance." icon="spark" />
          <FeatureCard title="Fast" desc="Instant loads, optimized assets, responsive by default." icon="bolt" />
          <FeatureCard title="Accessible" desc="Color contrast, keyboard nav, semantic HTML." icon="eye" />
          <FeatureCard title="Deploy-ready" desc="Built for Vercel. Zero-config production deploys." icon="rocket" />
        </div>
      </section>

      <section className="section alt">
        <div className="section-head">
          <h2>What people say</h2>
          <p>Teams ship more confidently with a clear, minimal interface.</p>
        </div>
        <div className="grid testimonials">
          <Testimonial quote="A masterclass in restraint. Everything has purpose." author="Maya, Product Lead" />
          <Testimonial quote="It just feels fast, everywhere." author="Ken, Founder" />
          <Testimonial quote="Our conversion jumped 24% after switching." author="Isha, Growth" />
        </div>
      </section>

      <section id="contact" className="cta-band">
        <h3>Ready to launch?</h3>
        <p>Get your minimal landing page live today.</p>
        <div className="cta">
          <Button href="mailto:hello@example.com" ariaLabel="Contact us">Contact Us</Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
