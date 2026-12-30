
import { useState } from "react";
import axios from "axios";

function Home() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleShorten = async () => {
    try {
      setError("");
      setShortUrl("");

      if (!url.trim()) {
        setError("Please enter a URL");
        return;
      }

      try {
        const parsedUrl = new URL(url);

        if (
          parsedUrl.protocol !== "http:" &&
          parsedUrl.protocol !== "https:"
        ) {
          setError("Only HTTP and HTTPS URLs are allowed");
          return;
        }
      } catch {
        setError("Please enter a valid URL");
        return;
      }

      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/shorten",
        { originalUrl: url }
      );

      setShortUrl(response.data.shortUrl);
    } catch (error) {
      console.log(error);
      setError(
        error.response?.data?.message || "Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      alert("Short URL copied!");
    } catch {
      setError("Unable to copy URL");
    }
  };

  const features = [
    {
      icon: "🔗",
      title: "Easy Link Shortening",
      description:
        "Convert long URLs into short, clean and shareable links.",
    },
    {
      icon: "📊",
      title: "Click Analytics",
      description:
        "Track clicks and understand how your shortened links perform.",
    },
    {
      icon: "⏳",
      title: "Link Expiration",
      description:
        "Set expiry dates and manage the availability of your links.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Paste Your URL",
      description: "Enter the long URL you want to shorten.",
    },
    {
      number: "02",
      title: "Create Your Link",
      description: "Let Linkora generate a short link for you.",
    },
    {
      number: "03",
      title: "Share Anywhere",
      description: "Copy your new link and share it with anyone.",
    },
  ];

  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-content">

          <div className="hero-badge">
            ✨ Smart Links. Simple Sharing.
          </div>

          <h1>
            Shorten Links.
            <br />
            <span>Simplify Sharing.</span>
          </h1>

          <p className="hero-description">
            Make every link count with Linkora.
            Create shorter URLs, track clicks and manage
            all your links in one place.
          </p>

          <div className="shortener-wrapper" id="shortener">
            <div className="shortener-input">
              <span className="link-icon">🔗</span>

              <input
                type="text"
                placeholder="Paste your long URL here..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleShorten();
                }}
              />

              <button
                onClick={handleShorten}
                disabled={loading}
              >
                {loading ? "Creating..." : "Shorten URL →"}
              </button>
            </div>

            {error && <p className="home-error">{error}</p>}

            {shortUrl && (
              <div className="home-result">
                <div>
                  <span>Your shortened link is ready!</span>
                  <a
                    href={shortUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {shortUrl}
                  </a>
                </div>

                <button onClick={handleCopy}>
                  Copy Link
                </button>
              </div>
            )}
          </div>

          <p className="hero-note">
            Free to use · Simple to manage · Easy to share
          </p>

        </div>

        <div className="hero-decoration decoration-one"></div>
        <div className="hero-decoration decoration-two"></div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">

        <div className="section-heading">
          <span>WHY LINKORA?</span>
          <h2>Everything You Need for Better Links</h2>
          <p>
            Powerful tools to create, manage and track your
            shortened URLs.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>

      </section>

      {/* How It Works */}
      <section className="how-section">

        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Three Steps. One Simple Solution.</h2>
          <p>Getting your shortened link is easier than ever.</p>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <div className="step-card" key={index}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>

      </section>

      {/* Call To Action */}
      <section className="home-cta">
        <div>
          <span>READY TO GET STARTED?</span>
          <h2>Make Your Links Work Smarter.</h2>
          <p>
            Start creating short, manageable links with Linkora.
          </p>
        </div>

        <a href="#shortener">
          Create Your First Link →
        </a>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h2>Linkora<span>.</span></h2>
        <p>Simplifying links, one click at a time.</p>
        <span className="footer-copy">
          © 2026 Linkora. All rights reserved.
        </span>
      </footer>

    </main>
  );
}

export default Home;
