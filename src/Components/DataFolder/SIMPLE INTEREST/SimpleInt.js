import React from "react";

export default function SimpleInterestChapter() {
  const formulas = [
    "Simple Interest (SI) = (P × R × T) / 100",
    "Total Amount (A) = P + SI",
    "Principal (P) = (SI × 100) / (R × T)",
    "Rate (R) = (SI × 100) / (P × T)",
    "Time (T) = (SI × 100) / (P × R)"
  ];

  const shortcuts = [
    "Always keep units consistent (years vs months)",
    "If rate per annum is given in months → adjust T accordingly",
    "For quick calculation, use SI ≈ P × R × T / 100",
    "For multiple periods, add SI of each period separately",
    "Check answer by computing Total Amount = P + SI"
  ];

  const notes = [
    "SI is used in banking, loans, and investment problems",
    "Unlike compound interest, interest is calculated only on principal",
    "Time should always be in years unless rate is adjusted",
    "Always cross verify with Total Amount to avoid mistakes",
    "Practice fractional years and rates for accuracy"
  ];

  const problems = [
    { level:"Easy", question:"Find SI on 1000 at 5% for 2 years.", solution:"Step1: SI=(1000×5×2)/100=100\nAnswer:100" },
    { level:"Easy", question:"SI on 5000 at 10% for 1 year.", solution:"Step1: SI=(5000×10×1)/100=500\nAnswer:500" },
    { level:"Easy", question:"SI on 2000 at 6% for 3 years.", solution:"Step1: SI=(2000×6×3)/100=360\nAnswer:360" },
    { level:"Easy", question:"Principal 1500, SI=180, Rate=6%. Find Time.", solution:"Step1: T=(SI×100)/(P×R)=(180×100)/(1500×6)=2 yrs\nAnswer:2 yrs" },
    { level:"Easy", question:"Principal=2500, SI=200, Time=2 yrs. Find Rate.", solution:"Step1: R=(SI×100)/(P×T)=(200×100)/(2500×2)=4%\nAnswer:4%" },
    { level:"Medium", question:"P=1200, R=8%, T=2.5 yrs. Find SI.", solution:"Step1: SI=(1200×8×2.5)/100=240\nAnswer:240" },
    { level:"Medium", question:"SI=150, P=1000, T=3 yrs. Find Rate.", solution:"Step1: R=(150×100)/(1000×3)=5%\nAnswer:5%" },
    { level:"Medium", question:"P=5000, SI=750, R=5%. Find Time.", solution:"Step1: T=(750×100)/(5000×5)=3 yrs\nAnswer:3 yrs" },
    { level:"Medium", question:"SI on 3000 at 6% for 2 yrs.", solution:"Step1: SI=(3000×6×2)/100=360\nAnswer:360" },
    { level:"Medium", question:"P=1800, SI=162, R=9%. Find Time.", solution:"Step1: T=(162×100)/(1800×9)=1 yr\nAnswer:1 yr" },
    { level:"Medium", question:"P=2500, R=8%, T=3.5 yrs. Find SI.", solution:"Step1: SI=(2500×8×3.5)/100=700\nAnswer:700" },
    { level:"Medium", question:"SI=360, P=1200, T=2 yrs. Find Rate.", solution:"Step1: R=(360×100)/(1200×2)=15%\nAnswer:15%" },
    { level:"Medium", question:"Principal 4000, SI=600, Rate=10%. Find Time.", solution:"Step1: T=(600×100)/(4000×10)=1.5 yrs\nAnswer:1.5 yrs" },
    { level:"Hard", question:"SI on 5000 for 3 yrs at 6% per annum.", solution:"Step1: SI=(5000×6×3)/100=900\nAnswer:900" },
    { level:"Hard", question:"SI=480, R=8%, T=1.5 yrs. Find Principal.", solution:"Step1: P=(480×100)/(8×1.5)=4000\nAnswer:4000" },
    { level:"Hard", question:"P=1200, SI=180, T=2 yrs. Find Rate.", solution:"Step1: R=(180×100)/(1200×2)=7.5%\nAnswer:7.5%" },
    { level:"Hard", question:"SI=360, P=2000, R=6%. Find Time.", solution:"Step1: T=(360×100)/(2000×6)=3 yrs\nAnswer:3 yrs" },
    { level:"Hard", question:"P=4500, R=4%, T=3.5 yrs. Find SI.", solution:"Step1: SI=(4500×4×3.5)/100=630\nAnswer:630" },
    { level:"Hard", question:"SI=210, P=1400, T=2 yrs. Find Rate.", solution:"Step1: R=(210×100)/(1400×2)=7.5%\nAnswer:7.5%" },
    { level:"Hard", question:"P=3200, SI=384, R=8%. Find Time.", solution:"Step1: T=(384×100)/(3200×8)=1.5 yrs\nAnswer:1.5 yrs" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Simple Interest – Complete Guide</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Simple Interest is calculated only on the principal amount for a fixed period at a fixed rate. It is widely used in banking, loans, and investment problems.</p>
      </section><br/>

      <h2>📌 Formulas </h2>
      <ul>{formulas.map((f,i)=><li key={i}>{f}</li>)}</ul><br/>

      <h2>⚡ Shortcuts</h2>
      <ul>{shortcuts.map((s,i)=><li key={i}>{s}</li>)}</ul><br/>

      <h2>🔎 Important Notes</h2>
      <ul>{notes.map((n,i)=><li key={i}>{n}</li>)}</ul><br/>

      <h2>📝 20 Solved Problems</h2>
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(300px,1fr))",
        gap:"18px",
        marginTop:"15px"
      }}>
        {problems.map((p,i)=>(
          <div key={i} style={{
            border:"1px solid #ddd",
            padding:"12px",
            borderRadius:"12px",
            background:"#fff",
            boxShadow:"0 3px 6px rgba(0,0,0,0.1)",
            transition:"transform .3s"
          }}
          onMouseEnter={(e)=>e.currentTarget.style.transform="scale(1.02)"}
          onMouseLeave={(e)=>e.currentTarget.style.transform="scale(1)"}>
            <h4 style={{marginBottom:"8px"}}><b>{p.level}:</b> {p.question}</h4>
            <pre style={{ whiteSpace:"pre-wrap", fontSize:"14px" }}>{p.solution}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}
