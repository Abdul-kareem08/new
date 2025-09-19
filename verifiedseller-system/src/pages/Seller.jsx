import React, { useState } from "react";
import { registerSeller, loginSeller, uploadProduct, setAuthToken } from "../services/api";

function Seller() {
  const [view, setView] = useState("choose"); // choose, register, login, waiting, products
  const [loading, setLoading] = useState(false);

  // -----------------------------
  // Registration State
  // -----------------------------
  const [registerData, setRegisterData] = useState({
    business_name: "",
    owner_name: "",
    email: "",
    phone_number: "",
    business_id: "",
    address: "",
    password: "",
    confirm_password: ""
  });

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirm_password) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await registerSeller(registerData);
      console.log("Registration response:", res);

    if (res?.seller) {
       alert("Registration successful! Wait for admin approval.");
      setView("login");
      setRegisterData({
      business_name: "",
      owner_name: "",
      email: "",
      phone_number: "",
      business_id: "",
      address: "",
      password: "",
      confirm_password: ""
    });
} else if (res?.error) {
  const messages =
    typeof res.error === "object"
      ? Object.entries(res.error)
          .map(([field, msg]) => `${field}: ${Array.isArray(msg) ? msg.join(" ") : msg}`)
          .join("\n")
      : res.error;
  alert(messages);
} else {
  alert("Registration failed. Please check your inputs.");
}

    } catch (err) {
      console.error("Registration error:", err);
      alert("Something went wrong during registration.");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // Login State
  // -----------------------------
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await loginSeller(loginData.email, loginData.password);
      console.log("Login response:", res);

      if (res?.seller) {
        localStorage.setItem("sellerData", JSON.stringify(res.seller));
        if (res?.token) setAuthToken(res.token);

        if (res.seller.is_verified) {
          setView("products");
        } else {
          setView("waiting");
        }
      } else {
        alert(res?.error ? JSON.stringify(res.error) : "Invalid login response from server");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong during login.");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // Product Upload State
  // -----------------------------
  const [productData, setProductData] = useState({
    name: "",
    price: "",
    description: "",
    image: null
  });

  const handleProductChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setProductData((prev) => ({ ...prev, image: files[0] }));
    } else {
      setProductData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleProductUpload = async (e) => {
    e.preventDefault();
    const sellerData = JSON.parse(localStorage.getItem("sellerData"));
    if (!sellerData || !sellerData.is_verified) {
      alert("You are not approved yet.");
      setView("waiting");
      return;
    }

    const formData = new FormData();
    formData.append("name", productData.name);
    formData.append("price", productData.price);
    formData.append("description", productData.description);
    formData.append("image", productData.image);

    setLoading(true);
    try {
      const res = await uploadProduct(formData);
      console.log("Product upload response:", res);

      if (res?.success) {
        alert("Product uploaded successfully!");
        setProductData({ name: "", price: "", description: "", image: null });
      } else {
        alert(res?.error || "Failed to upload product.");
      }
    } catch (err) {
      console.error("Product upload error:", err);
      alert("Something went wrong while uploading product.");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // Logout
  // -----------------------------
  const handleLogout = () => {
    localStorage.removeItem("sellerData");
    setAuthToken(null);
    setView("login");
  };

  // -----------------------------
  // Render
  // -----------------------------
  return (
    <div className="container" style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Seller Section</h2>

      {view === "choose" && (
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
          <button onClick={() => setView("register")}>Register</button>
          <button onClick={() => setView("login")}>Login</button>
        </div>
      )}

      {view === "register" && (
        <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <h3>Seller Registration</h3>
          <input type="text" name="business_name" placeholder="Business Name" value={registerData.business_name} onChange={handleRegisterChange} required />
          <input type="text" name="owner_name" placeholder="Owner Name" value={registerData.owner_name} onChange={handleRegisterChange} required />
          <input type="email" name="email" placeholder="Email" value={registerData.email} onChange={handleRegisterChange} required />
          <input type="tel" name="phone_number" placeholder="Phone Number" value={registerData.phone_number} onChange={handleRegisterChange} required />
          <input type="text" name="business_id" placeholder="Business ID" value={registerData.business_id} onChange={handleRegisterChange} required />
          <textarea name="address" placeholder="Business Address" rows="2" value={registerData.address} onChange={handleRegisterChange} required />
          <input type="password" name="password" placeholder="Password" value={registerData.password} onChange={handleRegisterChange} required minLength={6} />
          <input type="password" name="confirm_password" placeholder="Confirm Password" value={registerData.confirm_password} onChange={handleRegisterChange} required minLength={6} />
          <button type="submit" disabled={loading}>{loading ? "Processing..." : "Register"}</button>
          <button type="button" onClick={() => setView("login")}>Login</button>
        </form>
      )}

      {view === "login" && (
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <h3>Seller Login</h3>
          <input type="email" name="email" placeholder="Email" value={loginData.email} onChange={handleLoginChange} required />
          <input type="password" name="password" placeholder="Password" value={loginData.password} onChange={handleLoginChange} required />
          <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
          <button type="button" onClick={() => setView("register")}>Register</button>
        </form>
      )}

      {view === "waiting" && (
        <div className="info">
          <h3>Account Pending Approval</h3>
          <p>Your account is awaiting admin approval.</p>
          <button onClick={handleLogout}>Log out</button>
        </div>
      )}

      {view === "products" && (
        <form onSubmit={handleProductUpload} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <h3>Upload Product</h3>
          <input type="text" name="name" placeholder="Product Name" value={productData.name} onChange={handleProductChange} required />
          <input type="number" name="price" placeholder="Price" value={productData.price} onChange={handleProductChange} required />
          <textarea name="description" placeholder="Description" rows="3" value={productData.description} onChange={handleProductChange} required />
          <input type="file" name="image" accept="image/*" onChange={handleProductChange} required />
          <button type="submit" disabled={loading}>{loading ? "Uploading..." : "Upload"}</button>
          <button type="button" onClick={handleLogout}>Log out</button>
        </form>
      )}
    </div>
  );
}

export default Seller;
