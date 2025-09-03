import { NavLink } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export const Header = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 992; // tablet & mobile breakpoint
      setIsMobile(mobile);
      if (!mobile) {
        setIsMenuOpen(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getNavLinkStyle = ({ isActive }) => {
    return {
      color: isActive ? "green" : "black",
    };
  };

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  const barBase = {
    display: "block",
    width: "22px",
    height: "2px",
    background: isMenuOpen ? "#FFFFFF" : "#111827",
    borderRadius: "2px",
    transition: "transform 200ms ease, opacity 150ms ease, background 150ms ease",
  };

  return (
    <>
      <header className="section-navbar">
        <section className="top_txt">
          <div className="head container">
            <div className="head_txt">
              <p>Get Membership, 30-day return or refund guarantee.</p>
            </div>
            <div className="sing_in_up" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {user ? (
                <>
                  <span style={{ color: "white", fontSize: "16px" }}>Hello, {user.fullName || "User"}</span>
                  <button onClick={handleLogout} style={{ border: "1px solid #E5E7EB", background: "#111827", color: "white", padding: "6px 10px", borderRadius: "8px", cursor: "pointer", height: "45px", width: "90px", fontSize: "16px"}}>Logout</button>
                </>
              ) : (
                <>
                  <NavLink to="/signin" style={{ color: "white", fontSize: "16px", border: "1px solid #E5E7EB", background: "#111827", padding: "11px 10px", borderRadius: "8px", cursor: "pointer", height: "45px", width: "90px"}}>SIGN IN</NavLink>
                </>
              )}
            </div>
          </div>
        </section>

        <div className="container">
          <div className="navbar-brand" style={{ display: "flex", alignItems: "center", width: "100%" }}>
            <NavLink
              to="index"
              style={{ display: "flex", alignItems: "center", marginLeft: "-20px" }}
            >
              <img src="https://png.pngtree.com/png-clipart/20221006/ourmid/pngtree-popcorn-logo-png-image_6287125.png" alt="PopcornShip Logo" className="h-5 w-5 mr-1" style={{ width: "90px", height: "80px" }} />
              <h1 className="font-mono" style={{ color: "rgb(78, 78, 78)" }}><u style={{ textDecorationColor: "rgb(91, 81, 81)" }}>PopcornShip</u></h1>
            </NavLink>

            {isMobile && (
              <button
                aria-label="Toggle navigation"
                onClick={() => setIsMenuOpen((v) => !v)}
                style={{
                  background: isMenuOpen ? "#111827" : "#FFFFFF",
                  border: "1px solid #E5E7EB",
                  cursor: "pointer",
                  padding: "10px",
                  borderRadius: "10px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "5px",
                  boxShadow: isMenuOpen ? "0 6px 16px rgba(0,0,0,0.15)" : "0 1px 4px rgba(0,0,0,0.06)",
                  transition: "background 150ms ease, box-shadow 150ms ease",
                  marginLeft: "auto",
                  marginTop: "100px",
                }}
              >
                <span style={{
                  ...barBase,
                  transform: isMenuOpen ? "translateY(7px) rotate(45deg)" : "translateY(0) rotate(0)",
                }}></span>
                <span style={{
                  ...barBase,
                  opacity: isMenuOpen ? 0 : 1,
                }}></span>
                <span style={{
                  ...barBase,
                  transform: isMenuOpen ? "translateY(-7px) rotate(-45deg)" : "translateY(0) rotate(0)",
                }}></span>
              </button>
            )}
          </div>

          <nav className="navbar">
            <ul
              style={
                isMobile
                  ? {
                      display: isMenuOpen ? "flex" : "none",
                      flexDirection: "column",
                      gap: "6px",
                      padding: "10px",
                      background: "#FFFFFF",
                      border: "1px solid #E5E7EB",
                      borderRadius: "12px",
                      boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
                      marginTop: "10px",
                      alignSelf: "flex-end",
                    }
                  : { display: "flex", alignItems: "center", gap: "12px" }
              }
            >
              <li className="nav-item" style={isMobile ? { padding: "6px 8px", borderRadius: "8px" } : {}}>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                  onClick={() => isMobile && setIsMenuOpen(false)}
                  style={{ padding: isMobile ? "6px 4px" : undefined }}
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item" style={isMobile ? { padding: "6px 8px", borderRadius: "8px" } : {}}>
                <NavLink
                  to="/about"
                  style={({ isActive }) => {
                    return {
                      color: isActive ? "blue" : "black",
                      padding: isMobile ? "6px 4px" : undefined,
                    };
                  }}
                  onClick={() => isMobile && setIsMenuOpen(false)}
                >
                  about
                </NavLink>
              </li>
              <li className="nav-item" style={isMobile ? { padding: "6px 8px", borderRadius: "8px" } : {}}>
                <NavLink
                  to="movie"
                  className="nav-link"
                  style={({ isActive }) => ({
                    color: isActive ? "green" : "black",
                    padding: isMobile ? "6px 4px" : undefined,
                  })}
                  onClick={() => isMobile && setIsMenuOpen(false)}
                >
                  movies
                </NavLink>
              </li>
              <li className="nav-item" style={isMobile ? { padding: "6px 8px", borderRadius: "8px" } : {}}>
                <NavLink
                  to="contact"
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                  style={({ isActive }) => ({
                    color: isActive ? undefined : undefined,
                    padding: isMobile ? "6px 4px" : undefined,
                  })}
                  onClick={() => isMobile && setIsMenuOpen(false)}
                >
                  contact
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};