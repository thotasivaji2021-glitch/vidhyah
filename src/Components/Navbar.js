import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="logo">Vidhyah</div>

        {/* Desktop Menu */}
        <div className="nav-links">
          <button>Home</button>
          <button>About Us</button>
          <button>Contact</button>
        </div>

        {/* Mobile Toggle */}
        <div className="menu-toggle" onClick={() => setOpen(!open)}>
          ☰
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${open ? "open" : ""}`}>
          <button onClick={() => setOpen(false)}>Home</button>
          <button onClick={() => setOpen(false)}>About Us</button>
          <button onClick={() => setOpen(false)}>Contact</button>
        </div>
      </nav>

      <style>{`
        /* ================= NAVBAR ================= */
        .navbar {
          width: 100%;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 1000;
          height:100px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 0 clamp(12px, 5vw, 96px);

          /* ✅ Enhanced transparent glass effect */
          background: rgba(37, 110, 226, 0.88);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);

          color: #ffffff;
          box-shadow: 0 4px 20px rgba(0,0,0,0.22);
        }

        /* ================= LOGO ================= */
        .logo {
          font-size: clamp(18px, 2.5vw, 28px);
          font-weight: 900;
          cursor: pointer;
          white-space: nowrap;
        }

        /* ================= DESKTOP MENU ================= */
        .nav-links {
          display: flex;
          align-items: center;
          gap: clamp(10px, 2vw, 20px);
        }

        .nav-links button {
          min-width: 85px;
          padding: 8px 14px;
          font-size: clamp(12px, 1.1vw, 14px);
          font-weight: 700;

          /* ✅ More refined transparent buttons */
          background: rgba(255, 255, 255, 0.95);
          color: #1e293b;
          border: none;
          border-radius: 12px;
          cursor: pointer;

          transition: all 0.25s ease;
        }

        .nav-links button:hover {
          background: rgba(119, 150, 236, 0.98);
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(57, 103, 231, 0.4);
        }

        /* ================= MOBILE TOGGLE ================= */
        .menu-toggle {
          display: none;
          font-size: 26px;
          cursor: pointer;
          user-select: none;
          padding: 4px;
          border-radius: 6px;
          transition: background 0.2s ease;
        }

        .menu-toggle:hover {
          background: rgba(255, 255, 255, 0.15);
        }

        /* ================= MOBILE MENU ================= */
        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;

          display: flex;
          flex-direction: column;
          align-items: center;

          /* ✅ Stronger transparent bg */
          background: rgba(16, 83, 182, 0.96);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-top: 1px solid rgba(255, 255, 255, 0.1);

          max-height: 0;
          overflow: hidden;
          padding: 0;
          transition: max-height 0.35s ease, padding 0.35s ease;
        }

        .mobile-menu.open {
          max-height: 280px;
          padding: 12px 0;
        }

        .mobile-menu button {
          width: 90%;
          max-width: 400px;
          margin: 6px 0;
          padding: 12px 16px;

          font-size: 16px;
          font-weight: 600;

          background: rgba(255, 255, 255, 0.97);
          color: #1e293b;
          border: none;
          border-radius: 12px;
          cursor: pointer;

          transition: all 0.2s ease;
        }

        .mobile-menu button:hover {
          background: #ffffff;
          transform: translateX(4px);
        }

        /* ================= RESPONSIVE ================= */
        @media (max-width: 900px) {
          .nav-links {
            display: none;
          }
          .menu-toggle {
            display: block;
          }
        }

        @media (max-width: 480px) {
          .navbar {
            padding: 0 14px;
          }
          .logo {
            font-size: 20px;
          }
          .menu-toggle {
            font-size: 24px;
          }
        }
      `}</style>
    </>
  );
}
