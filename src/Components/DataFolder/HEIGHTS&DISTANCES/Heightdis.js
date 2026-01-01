import React from "react";

export default function HeightsDistancesChapter() {
  const formulas = [
    "Tan θ = Opposite / Adjacent",
    "Height = Distance * Tan θ",
    "Distance = Height / Tan θ"
  ];

  const shortcuts = [
    "Use tan ratio for right-angled triangles",
    "Check angle of elevation or depression carefully",
    "Draw diagram to avoid confusion",
    "Use trigonometric tables for exact values"
  ];

  const notes = [
    "Heights and distances involve right triangles and trigonometry",
    "Always label angles, heights, and distances",
    "Angle of elevation = from ground to top",
    "Angle of depression = from top to object below"
  ];

  const problems = [
    { level:"Easy", question:"Height of pole = ?, distance=10m, θ=45°.", solution:"Step1: tanθ=1 → height=distance*tanθ=10*1=10m\nAnswer:10m" },
    { level:"Medium", question:"Angle of elevation 30°, distance=20m. Find height.", solution:"Step1: height=20*tan30≈20*0.577≈11.54m\nAnswer:11.54m" },
    { level:"Hard", question:"Height unknown, distance=50m, θ=60°.", solution:"Step1: height=50*tan60≈50*1.732=86.6m\nAnswer:86.6m" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Heights & Distances Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Problems on heights and distances are solved using trigonometry. Right triangles, angles of elevation, and depression are key.</p>
      </section>

      <section style={{ margin:"20px 0" }}>
        <h2>Formulas</h2>
        <ul>{formulas.map((f,i)=><li key={i}>{f}</li>)}</ul>
      </section>

      <section style={{ margin:"20px 0" }}>
        <h2>Shortcuts</h2>
        <ul>{shortcuts.map((s,i)=><li key={i}>{s}</li>)}</ul>
      </section>

      <section style={{ margin:"20px 0" }}>
        <h2>Important Notes</h2>
        <ul>{notes.map((n,i)=><li key={i}>{n}</li>)}</ul>
      </section>

      <section style={{ margin:"20px 0" }}>
        <h2>Solved Problems</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:"15px" }}>
          {problems.map((p,i)=>(
            <div key={i} style={{ border:"1px solid #ccc", borderRadius:"10px", padding:"10px", background:"#fff", boxShadow:"0 2px 5px rgba(0,0,0,0.1)" }}>
              <h4>{p.level}: {p.question}</h4>
              <pre style={{ whiteSpace:"pre-wrap" }}>{p.solution}</pre>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
