import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

export default function HomeComponent() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  useEffect(() => {
    function onResize() {
      setWindowWidth(window.innerWidth);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const vars = {
    bgTop: "#e0f2fe",
    bgMid: "#eef2ff",
    bgBottom: "#ffffff",
    card: "rgba(255,255,255,0.78)",
    muted: "#6b7280",
    primary: "#2563eb",
    primary600: "#1d4ed8",
    highlight: "#ec4899",
    borderGlass: "rgba(148,163,184,0.55)",
  };

  const root = {
    minHeight: "100vh",
    padding: windowWidth < 480 ? "72px 10px 32px" : windowWidth < 768 ? "88px 14px 40px" : "88px 16px 40px",
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    color: "#0f172a",
    boxSizing: "border-box",
    overflowX: "hidden",
    background:
      "radial-gradient(circle at top left, rgba(59,130,246,0.35) 0, transparent 55%)," +
      "radial-gradient(circle at bottom right, rgba(236,72,153,0.25) 0, transparent 55%)," +
      "linear-gradient(180deg, " +
      vars.bgTop +
      ", " +
      vars.bgMid +
      " 40%, " +
      vars.bgBottom +
      ")",
  };

  const hero = {
    maxWidth: 1100,
    margin: "0 auto 24px",
    textAlign: "center",
    padding: windowWidth < 640 ? "4px 4px 12px" : "8px 0 18px",
  };

  const title = {
    margin: 0,
    fontSize:
      windowWidth < 480
        ? "1.7rem"
        : windowWidth < 1024
        ? "2.1rem"
        : "2.5rem",
    letterSpacing: "-0.02em",
    fontWeight: 800,
    background:
      "linear-gradient(120deg, #0f172a, #1d4ed8, #9333ea, #db2777)",
    WebkitBackgroundClip: "text",
    color: "transparent",
  };

  const subtitle = {
    marginTop: 10,
    color: vars.muted,
    fontSize: windowWidth < 480 ? "0.9rem" : "1rem",
    marginBottom: 0,
    fontWeight: 600,
  };

  const introText = {
    maxWidth: 860,
    margin: "18px auto 0",
    fontSize: windowWidth < 480 ? "0.88rem" : "0.98rem",
    lineHeight: 1.7,
    textAlign: "center",
    color: "#374151",
    padding: windowWidth < 480 ? "12px 10px" : "16px 18px",
    borderRadius: 18,
    background: "rgba(255,255,255,0.85)",
    // ✅ Fixed: Separate border properties
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "rgba(148,163,184,0.5)",
    boxShadow:
      "0 18px 40px rgba(15,23,42,0.12), 0 0 0 1px rgba(255,255,255,0.8)",
    backdropFilter: "blur(18px)",
  };

  const cardsWrap = {
    maxWidth: 1100,
    margin: "28px auto 0",
    display: "flex",
    flexDirection: "column",
    gap: windowWidth < 480 ? 12 : windowWidth < 640 ? 14 : 20,
    alignItems: "stretch",
    padding: windowWidth < 480 ? "0 2px" : "0",
    width: "100%",
    boxSizing: "border-box",
  };

  const cardBase = {
    background: vars.card, // ✅ Added missing background
    borderRadius: 18,
    padding: windowWidth < 480 ? 18 : windowWidth < 768 ? 18 : 20,
    display: "flex",
    flexDirection: "column",
    gap: 12,
    minHeight: "auto",
    width: "100%",
    overflowWrap: "break-word",
    wordBreak: "break-word",
    // ✅ Fixed: Separate border properties (no shorthand)
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: vars.borderGlass,
    boxShadow:
      "0 16px 35px rgba(15,23,42,0.12), 0 0 0 1px rgba(255,255,255,0.9)",
    backdropFilter: "blur(18px)",
    transition:
      "transform .18s ease, box-shadow .18s ease, border-color .18s ease",
  };

  const cardRaised = {
    transform: "translateY(-6px) scale(1.01)",
    boxShadow:
      "0 26px 60px rgba(15,23,42,0.16), 0 0 0 1px rgba(59,130,246,0.5)",
    borderColor: "rgba(59,130,246,0.7)", // ✅ Now works without conflict
  };

  const cardIcon = {
    width: 52,
    height: 52,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
    background:
      "conic-gradient(from 140deg, rgba(59,130,246,0.15), rgba(236,72,153,0.45), rgba(59,130,246,0.1))",
    color: vars.primary600,
    boxShadow:
      "0 10px 24px rgba(59,130,246,0.45), 0 0 0 1px rgba(191,219,254,0.9)",
    flexShrink: 0,
  };

  const cardTitle = {
    margin: "8px 0 0",
    fontSize: 18,
    lineHeight: 1.2,
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontWeight: 800,
    color: "#0f172a",
  };

  const cardDesc = {
    margin: 0,
    color: "#4b5563",
    fontSize: windowWidth < 480 ? 13.5 : 14.5,
    flex: 1,
    fontWeight: 500,
    lineHeight: 1.5,
    overflowWrap: "break-word",
    wordBreak: "break-word",
    width: "100%",
  };

  const cardActions = {
    display: "flex",
    gap: windowWidth < 480 ? 8 : 10,
    alignItems: "center",
    marginTop: 10,
    flexWrap: "wrap",
    justifyContent: "flex-start",
    width: "100%",
  };

  const btnBase = {
    borderWidth: "0", // ✅ Use separate border properties
    borderStyle: "solid",
    padding: windowWidth < 480 ? "8px 14px" : "9px 16px",
    borderRadius: 999,
    fontWeight: 600,
    cursor: "pointer",
    fontSize: windowWidth < 480 ? 13.5 : 14.5,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "transform .14s ease, box-shadow .14s ease, background .14s ease",
    whiteSpace: "nowrap",
    minWidth: "fit-content",
  };

  const btnPrimary = {
    ...btnBase,
    background:
      "linear-gradient(135deg, " +
      vars.primary +
      ", " +
      vars.highlight +
      ")",
    color: "#fff",
    boxShadow:
      "0 12px 25px rgba(59,130,246,0.35), 0 0 0 1px rgba(37,99,235,0.6)",
  };

  const btnGhost = {
    ...btnBase,
    background: "rgba(255,255,255,0.8)",
    color: vars.primary600,
    // ✅ Fixed: Separate border properties
    borderWidth: "1px",
    borderColor: "rgba(148,163,184,0.7)",
    boxShadow: "0 8px 18px rgba(148,163,184,0.45)",
  };

  const smallScreen = windowWidth <= 420;
  const smallCard = smallScreen ? { padding: 14, borderRadius: 16 } : {};

  const MathIcon = (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 12h16M12 4v16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );

  const AlgoIcon = (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 6h6l3 6-3 6H3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 6h6M18 12h3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );

  const EnglishIcon = (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 4h14v3H5zM7 9h10v11H7z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M9 13h6" stroke="currentColor" strokeWidth="2" />
    </svg>
  );

  return (
    <>
      <Navbar />
      <div style={root}>
        <header style={hero}>
          <h1 style={title}>Welcome</h1>
          <p style={subtitle}>Choose a topic to start practicing.</p>
          <p style={introText}>
            Welcome to the Ultimate Practice Portal. Enjoy a clean, light, and
            distraction-free interface while you prepare for competitive exams
            and technical interviews with topic-wise quizzes and solutions.
          </p>
        </header>

        <main style={cardsWrap}>
          {/* Arithmetic & Reasoning */}
          <article
            style={{
              ...cardBase,
              ...(hoveredCard === "arith" ? cardRaised : {}),
              ...smallCard,
            }}
            onMouseEnter={() => setHoveredCard("arith")}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={cardIcon}>{MathIcon}</div>
            <h2 style={cardTitle}>Arithmetic & Reasoning</h2>
            <p style={cardDesc}>
              Timed quizzes, concept notes, and progressive difficulty to sharpen
              your numerical and logical ability.
            </p>
            <p style={cardDesc}>
              Covers percentages, profit & loss, time & work, puzzles,
              coding–decoding, direction sense, and more with hundreds of
              previous year questions from SSC, RRB, Banking, and State PSC.
            </p>
            <div style={cardActions}>
              <Link to="/AR">
                <button
                  style={btnPrimary}
                  onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
                  onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  Start
                </button>
              </Link>
              <button style={btnGhost}>Explore Topics</button>
            </div>
          </article>

          {/* DSA */}
          <article
            style={{
              ...cardBase,
              ...(hoveredCard === "dsa" ? cardRaised : {}),
              ...smallCard,
            }}
            onMouseEnter={() => setHoveredCard("dsa")}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={cardIcon}>{AlgoIcon}</div>
            <h2 style={cardTitle}>Data Structures & Algorithms</h2>
            <p style={cardDesc}>
              Visual explanations, common patterns, curated interview problems,
              and implementation notes for core topics.
            </p>
            <p style={cardDesc}>
              Practice arrays, linked lists, stacks, queues, trees, graphs,
              recursion, searching, and sorting with real coding interview
              questions from top IT companies.
            </p>
            <div style={cardActions}>
              <Link to="/DS">
                <button
                  style={btnPrimary}
                  onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
                  onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  Start
                </button>
              </Link>
              <button style={btnGhost}>View Curriculum</button>
            </div>
          </article>

          {/* English */}
          <article
            style={{
              ...cardBase,
              ...(hoveredCard === "english" ? cardRaised : {}),
              ...smallCard,
            }}
            onMouseEnter={() => setHoveredCard("english")}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={cardIcon}>{EnglishIcon}</div>
            <h2 style={cardTitle}>English</h2>
            <p style={cardDesc}>
              Grammar, vocabulary, comprehension, and practice quizzes designed
              to build accuracy and speed for exams.
            </p>
            <p style={cardDesc}>
              Includes sentence correction, reading comprehension, cloze tests,
              synonyms, antonyms, and previous year questions from major
              competitive exams.
            </p>
            <div style={cardActions}>
              <Link to="/English">
                <button
                  style={btnPrimary}
                  onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
                  onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  Start
                </button>
              </Link>
              <button style={btnGhost}>Explore Topics</button>
            </div>
          </article>
        </main>
      </div>
    </>
  );
}
