import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../components/layout/AuthContext";

export const SignIn = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isSubmitHover, setIsSubmitHover] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const inferredName = formData.email?.split("@")[0] || "User";
    setUser({ fullName: inferredName, email: formData.email });
    navigate("/");
  };

  const inputStyle = {
    padding: "12px 14px",
    border: "1px solid #E5E7EB",
    borderRadius: "10px",
    outline: 0,
    background: "#FFFFFF",
  };

  const labelStyle = { color: "#374151", fontSize: "14px" };

  return (
    <section className="section-signin" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(180deg, #F8FAFC 0%, #EEF2F7 100%)", padding: "24px" }}>
      <div className="container" style={{ width: "100%", maxWidth: "720px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "0" }}>
          <div style={{ background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "16px", boxShadow: "0 12px 28px rgba(0,0,0,0.18), 0 8px 16px rgba(0,0,0,0.10)", overflow: "hidden" }}>
            <div style={{ padding: "28px 24px 8px", textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                <img src="https://png.pngtree.com/png-clipart/20221006/ourmid/pngtree-popcorn-logo-png-image_6287125.png" alt="PopcornShip Logo" style={{ width: "56px", height: "50px" }} />
                <h1 style={{ margin: "10px 0 4px", color: "#111827", fontSize: "28px" }}>Welcome back</h1>
              </div>
              <p style={{ margin: 0, marginBottom: "12px", color: "#6B7280", fontSize: "14px" }}>Sign in to continue to PopcornShip.</p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "14px", padding: "8px 24px 24px" }}>
              <div style={{ display: "grid", gap: "8px" }}>
                <label htmlFor="email" style={labelStyle}>Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your Email"
                  required
                  style={inputStyle}
                />
              </div>

              <div style={{ display: "grid", gap: "8px" }}>
                <label htmlFor="password" style={labelStyle}>Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  style={inputStyle}
                />
              </div>

              <button
                type="submit"
                onMouseEnter={() => setIsSubmitHover(true)}
                onMouseLeave={() => setIsSubmitHover(false)}
                style={{
                  background: isSubmitHover ? "#0B1220" : "#111827",
                  color: "white",
                  padding: "12px 16px",
                  borderRadius: "10px",
                  border: 0,
                  cursor: "pointer",
                  marginTop: "6px",
                  fontWeight: 600,
                  fontSize: "16px",
                  transform: isSubmitHover ? "translateY(-1px)" : "translateY(0)",
                  boxShadow: isSubmitHover ? "0 8px 16px rgba(0,0,0,0.15)" : "0 2px 6px rgba(0,0,0,0.06)",
                  transition: "background 150ms ease, transform 150ms ease, box-shadow 150ms ease",
                }}
              >
                Sign in
              </button>

              <p style={{ color: "#6B7280", marginTop: "4px", fontSize: "14px", textAlign: "center" }}>
                Don't have an account? <NavLink to="/signup" style={{ color: "#3F51B5" }}>Create one</NavLink>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}; 