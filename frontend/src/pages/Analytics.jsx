
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function Analytics() {
  const { shortCode } = useParams();

  const [url, setUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/urls"
        );

        const selectedUrl = response.data.urls.find(
          (item) => item.shortCode === shortCode
        );

        if (!selectedUrl) {
          setError("URL not found");
        } else {
          setUrl(selectedUrl);
        }
      } catch (error) {
        console.log(error);
        setError("Unable to load analytics");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [shortCode]);

  if (loading) return <h2>Loading Analytics...</h2>;
  if (error) return <p>{error}</p>;

  return (
    <div className="analytics-page">
      <h1>Link Analytics</h1>
      <p>Detailed performance of your shortened URL.</p>

      <div className="analytics-stats">
        <div className="analytics-stat-card">
          <h3>Total Clicks</h3>
          <h2>{url.clicks}</h2>
        </div>

        <div className="analytics-stat-card">
          <h3>Short Code</h3>
          <h2>{url.shortCode}</h2>
        </div>
      </div>

      <div className="analytics-details">
        <p><strong>Original URL:</strong> {url.originalUrl}</p>

        <p>
          <strong>Short URL:</strong>{" "}
          <a
            href={`http://localhost:5000/api/${url.shortCode}`}
            target="_blank"
            rel="noreferrer"
          >
            {`http://localhost:5000/api/${url.shortCode}`}
          </a>
        </p>

        <p>
          <strong>Created:</strong>{" "}
          {new Date(url.createdAt).toLocaleDateString()}
        </p>

        <p>
          <strong>Expires:</strong>{" "}
          {url.expiresAt
            ? new Date(url.expiresAt).toLocaleDateString()
            : "Never"}
        </p>
      </div>

      <Link to="/dashboard" className="back-link">
        ← Back to Dashboard
      </Link>
    </div>
  );
}

export default Analytics;
