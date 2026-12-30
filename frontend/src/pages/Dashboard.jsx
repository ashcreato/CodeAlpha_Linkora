
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Dashboard() {
  const [urls, setUrls] = useState([]);
  const [totalLinks, setTotalLinks] = useState(0);
  const [totalClicks, setTotalClicks] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchUrls = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/urls");

      setUrls(response.data.urls);
      setTotalLinks(response.data.totalLinks);
      setTotalClicks(response.data.totalClicks);
      setError("");
    } catch (error) {
      console.log(error);
      setError("Unable to load URLs. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const handleCopy = async (shortCode) => {
    try {
      const link = `http://localhost:5000/api/${shortCode}`;
      await navigator.clipboard.writeText(link);
      alert("Short URL copied!");
    } catch {
      alert("Unable to copy URL");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this URL?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/urls/${id}`);
      await fetchUrls();
    } catch (error) {
      console.log(error);
      alert("Unable to delete URL");
    }
  };

  const filteredUrls = urls
    .filter((url) =>
      url.originalUrl.toLowerCase().includes(search.toLowerCase()) ||
      url.shortCode.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (filter === "most-clicks") return b.clicks - a.clicks;
      if (filter === "least-clicks") return a.clicks - b.clicks;
      return 0;
    });

  if (loading) {
    return <div className="dashboard"><h2>Loading Dashboard...</h2></div>;
  }

  if (error) {
    return <div className="dashboard"><p className="error">{error}</p></div>;
  }

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-badge">LINKORA WORKSPACE</span>
          <h1>Dashboard</h1>
          <p>Track, manage and organize all your shortened links.</p>
        </div>

        <Link to="/" className="create-link-btn">
          + Create New Link
        </Link>
      </div>

      <div className="stats">
        <div className="stat-card">
          <div className="stat-icon">🔗</div>
          <p>Total Links</p>
          <h2>{totalLinks}</h2>
          <span>Links created on Linkora</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <p>Total Clicks</p>
          <h2>{totalClicks}</h2>
          <span>Total link visits</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <p>Average Clicks</p>
          <h2>
            {totalLinks > 0
              ? (totalClicks / totalLinks).toFixed(1)
              : "0"}
          </h2>
          <span>Clicks per shortened link</span>
        </div>
      </div>

      <div className="links-section">
        <div className="links-heading">
          <div>
            <h2>Your Links</h2>
            <p>Manage and monitor your shortened URLs.</p>
          </div>
          <span className="link-count">{filteredUrls.length} Links</span>
        </div>

        <div className="filter-container">
          <input
            type="text"
            placeholder="Search your links..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Links</option>
            <option value="most-clicks">Most Clicks</option>
            <option value="least-clicks">Least Clicks</option>
          </select>
        </div>

        {filteredUrls.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔗</div>
            <h3>No links found</h3>
            <p>
              {search
                ? "Try searching with a different keyword."
                : "You haven't created any shortened links yet."}
            </p>
            {!search && (
              <Link to="/" className="create-link-btn">
                Create Your First Link
              </Link>
            )}
          </div>
        ) : (
          <div className="links-list">
            {filteredUrls.map((url) => (
              <div className="link-card" key={url._id}>

                <div className="link-card-top">
                  <div className="link-card-icon">🔗</div>

                  <div className="link-card-info">
                    <span className="link-label">ORIGINAL URL</span>
                    <p className="original-url">{url.originalUrl}</p>
                  </div>

                  <span className="click-count">
                    {url.clicks} clicks
                  </span>
                </div>

                <div className="short-link-area">
                  <div>
                    <span className="link-label">SHORT LINK</span>
                    <a
                      href={`http://localhost:5000/api/${url.shortCode}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {`http://localhost:5000/api/${url.shortCode}`}
                    </a>
                  </div>

                  <button
                    className="copy-btn"
                    onClick={() => handleCopy(url.shortCode)}
                  >
                    Copy
                  </button>
                </div>

                <div className="link-card-bottom">
                  <div className="link-dates">
                    <span>
                      Created: {new Date(url.createdAt).toLocaleDateString()}
                    </span>
                    <span>
                      Expires: {url.expiresAt
                        ? new Date(url.expiresAt).toLocaleDateString()
                        : "Never"}
                    </span>
                  </div>

                  <div className="link-actions">
                    <Link
                      to={`/analytics/${url.shortCode}`}
                      className="analytics-btn"
                    >
                      View Analytics
                    </Link>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(url._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
