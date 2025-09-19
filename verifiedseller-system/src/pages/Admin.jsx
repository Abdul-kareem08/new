import React, { useState, useEffect } from "react";
import { loginAdmin, getAllSellersForAdmin, verifySeller, getSellerReviews, logout } from "../services/api";

function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [sellers, setSellers] = useState([]);
  const [reviews, setReviews] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (isLoggedIn) fetchAllSellers();
  }, [isLoggedIn]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Username and password are required.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await loginAdmin(username, password);
      if (res?.admin) {
        setAdmin(res.admin);
        setIsLoggedIn(true);
        setUsername("");
        setPassword("");
      } else if (res?.error) {
        setError(res.error);
      }
    } catch (err) {
      console.error(err);
      setError(err?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    setIsLoggedIn(false);
    setAdmin(null);
    setSellers([]);
    setReviews({});
  };

  const fetchAllSellers = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllSellersForAdmin();
      if (Array.isArray(data)) {
        setSellers(
          data.map((s) => ({
            ...s,
            status: s.is_verified ? "approved" : "pending",
            products: Array.isArray(s.products) ? s.products : [],
          }))
        );
      }
    } catch (err) {
      console.error(err);
      setError(err?.message || "Failed to fetch sellers.");
    } finally {
      setLoading(false);
    }
  };

  const handleApproveReject = async (id, action) => {
    setLoading(true);
    setError("");
    try {
      await verifySeller(id, action);
      setSellers((prev) =>
        prev.map((s) =>
          s.id === id ? { ...s, status: action === "approve" ? "approved" : "rejected" } : s
        )
      );
    } catch (err) {
      console.error(err);
      setError(err?.message || "Failed to update seller status.");
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async (id) => {
    try {
      const data = await getSellerReviews(id);
      setReviews((prev) => ({ ...prev, [id]: Array.isArray(data) ? data : [] }));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredSellers = sellers.filter(
    (s) =>
      (filter === "all" || s.status === filter) &&
      (s.business_name?.toLowerCase().includes(search.toLowerCase()) ||
        s.owner_name?.toLowerCase().includes(search.toLowerCase()) ||
        s.email?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ maxWidth: 800, margin: "auto", padding: 20 }}>
      {!isLoggedIn ? (
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <h2>Admin Login</h2>
          <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit">{loading ? "Logging in..." : "Login"}</button>
          {error && <p style={{ color: "red" }}>{typeof error === "string" ? error : JSON.stringify(error)}</p>}
        </form>
      ) : (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2>Admin Dashboard</h2>
            <button onClick={handleLogout}>Logout</button>
          </div>

          {/* Search and Filter */}
          <div style={{ marginBottom: 20 }}>
            <input
              placeholder="Search sellers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ padding: 5, width: "60%" }}
            />
            <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ marginLeft: 10, padding: 5 }}>
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {loading && <p>Loading...</p>}
          {filteredSellers.length === 0 && !loading && <p>No sellers found.</p>}

          {filteredSellers.map((s) => (
            <div key={s.id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
              <p><strong>Business:</strong> {s.business_name || "N/A"}</p>
              <p><strong>Owner:</strong> {s.owner_name || "N/A"}</p>
              <p><strong>Email:</strong> {s.email || "N/A"}</p>
              <p>
                <strong>Status:</strong>{" "}
                <span style={{ color: s.status === "approved" ? "green" : s.status === "rejected" ? "red" : "orange" }}>
                  {s.status}
                </span>
              </p>

              {s.status === "pending" && (
                <div style={{ display: "flex", gap: 10 }}>
                  <button onClick={() => handleApproveReject(s.id, "approve")}>Approve</button>
                  <button onClick={() => handleApproveReject(s.id, "reject")}>Reject</button>
                </div>
              )}

              {s.products.length > 0 && (
                <div style={{ marginTop: 10 }}>
                  <strong>Products:</strong>
                  {s.products.map((p) => (
                    <div key={p.id} style={{ marginLeft: 10 }}>
                      - {p.name || "Unnamed"} (${p.price ?? "N/A"})
                    </div>
                  ))}
                </div>
              )}

              <div style={{ marginTop: 10 }}>
                <button onClick={() => fetchReviews(s.id)}>
                  {reviews[s.id] ? "Refresh Reviews" : "View Reviews"}
                </button>
                {reviews[s.id] &&
                  (reviews[s.id].length > 0 ? (
                    <ul>
                      {reviews[s.id].map((r, idx) => (
                        <li key={idx}>
                          <strong>{r.buyer_name || "Anonymous"}:</strong> {r.comment || ""} - <em>{r.rating ?? "★★★★★"}</em>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No reviews yet.</p>
                  ))}
              </div>
            </div>
          ))}
          {error && <p style={{ color: "red" }}>{typeof error === "string" ? error : JSON.stringify(error)}</p>}
        </div>
      )}
    </div>
  );
}

export default Admin;
