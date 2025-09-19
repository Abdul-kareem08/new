import React, { useState, useEffect } from "react";
import { getVerifiedSellers, getSellerByBusiness } from "../services/api";

function Buyer() {
  const [searchName, setSearchName] = useState("");
  const [verifyResult, setVerifyResult] = useState(null);
  const [verifiedSellers, setVerifiedSellers] = useState([]);
  const [foundSeller, setFoundSeller] = useState(null);

  // Fetch all verified sellers for browsing
  useEffect(() => {
    (async () => {
      const res = await getVerifiedSellers();
      setVerifiedSellers(Array.isArray(res) ? res : []);
    })();
  }, []);

  // Search seller by business name
  const handleSearchSeller = async (e) => {
    e.preventDefault();
    const res = await getSellerByBusiness(searchName);
    if (res.error) {
      setVerifyResult({ text: "Seller Not Found ❌", color: "red" });
      setFoundSeller(null);
    } else {
      setVerifyResult({ text: "Seller Verified ✅", color: "green" });
      setFoundSeller(res);
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "auto", padding: 20 }}>
      <h2>Buyer Dashboard</h2>

      <div style={{ marginBottom: 20 }}>
        <h3>Search Seller by Business Name</h3>
        <form onSubmit={handleSearchSeller} style={{ display: "flex", gap: 10 }}>
          <input
            type="text"
            placeholder="Enter business name e.g. BrunoCashPoint"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            required
          />
          <button type="submit">Search</button>
        </form>

        {verifyResult && (
          <p style={{ color: verifyResult.color, marginTop: 8 }}>{verifyResult.text}</p>
        )}

        {foundSeller && (
          <div style={{ border: "1px solid #ccc", marginTop: 15, padding: 15 }}>
            <h4>{foundSeller.business_name}</h4>
            <p><strong>Owner:</strong> {foundSeller.owner_name}</p>
            <p><strong>Phone:</strong> {foundSeller.phone_number}</p>
            <p><strong>Address:</strong> {foundSeller.address}</p>
            <p><strong>Products:</strong> {foundSeller.products || "Not specified"}</p>
          </div>
        )}
      </div>

      <hr />

<div className="section-box">
        <h3>2. Explore Verified Sellers</h3>
        {verifiedSellers.length > 0 ? (
          verifiedSellers.map((seller, idx) => (
            <div
              key={idx}
              style={{
                border: "1px solid #ccc",
                padding: 10,
                marginBottom: 10,
                borderRadius: 5,
              }}
            >
              <span
                style={{
                  background: "green",
                  color: "#fff",
                  padding: "2px 6px",
                  borderRadius: 3,
                  fontSize: 12,
                  marginBottom: 5,
                  display: "inline-block",
                }}
              >
                Verified
              </span>
              <div>
                <strong>{seller.business_name}</strong>{" "}
                <span style={{ float: "right" }}>{seller.rating || "★★★★★"}</span>
              </div>
              <p>Products: {seller.products || "Not specified"}</p>
              <p>Location: {seller.address || "Not specified"}</p>
              <button onClick={() => payNow(seller.business_name)}>Pay Now</button>
            </div>
          ))
        ) : (
          <p>No verified sellers available.</p>
        )}
      </div>
    </div>
  );
}

export default Buyer;
     