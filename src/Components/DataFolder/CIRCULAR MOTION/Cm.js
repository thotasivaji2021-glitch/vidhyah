import React from "react";

export default function CircularMotionChapter() {
  const formulas = [
    "v = 2πr / T → Linear speed",
    "ω = 2π / T → Angular speed",
    "Centripetal acceleration a_c = v² / r",
    "Centripetal force F = m*v² / r"
  ];

  const shortcuts = [
    "Convert rpm to rad/s: ω = 2π * n / 60",
    "Linear speed = radius * angular speed",
    "Centripetal force always towards center",
    "Use a=v²/r for acceleration quickly"
  ];

  const notes = [
    "Circular motion involves rotation along a circle",
    "Centripetal acceleration and force point to the center",
    "Angular speed ω is uniform for uniform circular motion",
    "Check units: radius in meters, speed in m/s"
  ];

  const problems = [
    { level:"Easy", question:"Radius=2m, T=4s. Find linear speed.", solution:"Step1: v=2πr/T=2*3.14*2/4=3.14 m/s\nAnswer:3.14 m/s" },
    { level:"Easy", question:"Angular speed ω=π rad/s. Find T.", solution:"Step1: T=2π/ω=2π/π=2s\nAnswer:2s" },
    { level:"Medium", question:"v=10 m/s, r=5 m. Find centripetal acceleration.", solution:"Step1: a=v²/r=100/5=20 m/s²\nAnswer:20 m/s²" },
    { level:"Medium", question:"m=2kg, v=6 m/s, r=3m. Find centripetal force.", solution:"Step1: F=mv²/r=2*36/3=24 N\nAnswer:24 N" },
    { level:"Hard", question:"Wheel radius=0.5m, ω=10 rad/s. Find linear speed.", solution:"Step1: v=r*ω=0.5*10=5 m/s\nAnswer:5 m/s" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Circular Motion Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Circular motion involves motion of an object along a circular path. Linear and angular speeds are key concepts, along with centripetal acceleration and force.</p>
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
