import React, { useState } from "react";

const TOPICS = [
  "AGES", "ALGEBRA", "ARITHMETIC PROGRESSION", "AVERAGE", "BOAT AND STREAM",
  "CIRCULAR MOTION", "CO-ORDINATE GEOMETRY", "COMPOUND", "DISCOUNT",
  "GEOMETRIC PROGRESSION", "HCF & LCM", "HEIGHTS & DISTANCES", "MAXIMA & MINIMA", "MENSURATION 2D",
  "MENSURATION 3D", "MIXTURE", "NUMBER SYSTEM", "PARTNERSHIP", "PERCENTAGE",
  "PIPES & CISTERN", "PROBABILITY", "PROFIT & LOSS", "PROPORTION", "QUADRATIC EQUATION",
  "RACE", "RATIO", "SIMPLE INTEREST", "SIMPLIFICATION", "STATISTICS",
  "TIME, SPEED & DISTANCE", "TIME & WORK", "TRAIN",
  "TRIGONOMETRY", "WORK & WAGES"
];

function toId(topic) {
  return topic.toLowerCase()
    .replace(/&/g, "and").replace(/,/g, "")
    .replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")
    .replace(/--+/g, "-").replace(/(^-|-$)/g, "");
}

export default function ArithmeticComponent() {
  const [search, setSearch] = useState("");

  const filteredTopics = TOPICS.filter(t =>
    t.toLowerCase().includes(search.toLowerCase()) // live search
  );

  const styles = {
    container: { padding: "20px", maxWidth: "900px", margin: "0 auto" },
    title: { fontSize: "25px", fontWeight: "800", marginBottom: "18px", textAlign: "center" },

    searchBox: {
      width: "100%",
      maxWidth: "450px",
      margin: "0 auto 22px",
      display: "block",
      padding: "10px 14px",
      fontSize: "16px",
      borderRadius: "8px",
      border: "1px solid #103c7fff",
      boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      outline: "none",
      transition: "0.2s",
      boxShadow: "3px 5px #888888"

    },


    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "16px" },
    item: { padding: "14px", border: "1px solid #103c7fff", borderRadius: "8px", boxShadow: "3px 5px #888888", background: "#fff", transition: "0.3s" },
    heading: { fontSize: "16px", fontWeight: "800", marginBottom: "10px" },

    links: { display: "flex", flexDirection: "column", gap: "6px", marginTop: "6px" },

    link: { textDecoration: "none", padding: "6px", borderRadius: "6px", display: "block", background: "#03498fff", color: "white", fontSize: "14px", transition: "0.2s", fontWeight: "800" }
  };

  return (
    <section style={styles.container}>
      <h2 style={styles.title}>ARITHMETIC TOPICS</h2>

      {/* 🔍 Search Input */}
      <input
        type="text"
        placeholder="Search Topic..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.searchBox}
      />
      <div style={styles.grid}>
        {filteredTopics.map(topic => {
          const id = toId(topic);
          return (
            <div key={topic} style={styles.item}>
              <div style={styles.heading}>{topic}</div>

              <div style={styles.links}>
                <a href={`/${id}/introduction`} style={styles.link}>📘 Introduction</a>
                <a href={`/${id}/preparation`} style={styles.link}>📚 Preparation</a>
                <a href={`/${id}/previous`} style={styles.link}>📝 Previous Questions</a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
