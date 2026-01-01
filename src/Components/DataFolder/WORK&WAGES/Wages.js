import React from "react";

export default function WorkWagesChapter() {
  const formulas = [
    "Wages ∝ Work done",
    "Wages ∝ Time worked × Efficiency",
    "If total wages=W, share of A = (Work done by A / Total work) × W",
    "Efficiency = Work done / Time taken",
    "If A is x% more efficient than B, time taken by A = Time taken by B × 100 / (100 + x)",
    "Total work = Sum of individual works",
    "Share of wages = (Individual work × Total wages) / Total work"
  ];

  const shortcuts = [
    "Use ratio method for sharing wages",
    "Efficiency = Work/Time simplifies calculations",
    "Convert percentages into fractions for easier calculation",
    "For combined work, sum individual works in same time period",
    "Check if wages are proportional to work or time"
  ];

  const notes = [
    "Work & Wages problems are common in competitive exams",
    "Focus on proportional distribution of wages",
    "Efficiency and time are inversely related",
    "Practice combined work and fractional wage problems",
    "Always write down total work and total wages for clarity"
  ];

  const problems = [
    { level:"Easy", question:"A does a work in 10 days. Wages=1000. Share of A?", solution:"Step1: Only A, so share=1000\nAnswer:1000" },
    { level:"Easy", question:"A and B complete work together in 6 days. Total wages=1200. A alone=10 days. Share of A?", solution:"Step1: 1 day work A=1/10, B together 1/6 → B=1/6−1/10=1/15\nStep2: Ratio A:B=1/10:1/15=3:2\nStep3: Share of A=3/5×1200=720\nAnswer:720" },
    { level:"Easy", question:"A, B, C do work together. Wages=1800. Individual days=12, 15, 20. Find A's share.", solution:"Step1: Efficiency A=1/12, B=1/15, C=1/20 → Sum=1/12+1/15+1/20=(5+4+3)/60=12/60=1/5\nStep2: Share ratio=1/12:1/15:1/20=5:4:3\nStep3: Total parts=12 → A=5/12×1800=750\nAnswer:750" },
    { level:"Easy", question:"A completes work in 8 days, B in 12 days. Total wages=2000. Find A's share.", solution:"Step1: Efficiency A=1/8, B=1/12 → ratio=3:2\nStep2: Total parts=5 → A=3/5×2000=1200\nAnswer:1200" },
    { level:"Easy", question:"A works 4 days, B works 6 days. Efficiency same. Total wages=1000. Share of B?", solution:"Step1: Work A:B=4:6=2:3\nStep2: Total parts=5 → B=3/5×1000=600\nAnswer:600" },
    { level:"Medium", question:"A is 20% more efficient than B. Wages=1000. Share of B?", solution:"Step1: Efficiency ratio A:B=120:100=6:5\nStep2: Total parts=11 → B=5/11×1000≈454.55\nAnswer:≈455" },
    { level:"Medium", question:"A, B together 10 days. A alone 15 days. Total wages=1500. Share of B?", solution:"Step1: 1 day work A=1/15, together=1/10 → B=1/10−1/15=1/30\nStep2: Ratio A:B=1/15:1/30=2:1 → Total parts=3\nStep3: B's share=1/3×1500=500\nAnswer:500" },
    { level:"Medium", question:"A, B, C do work in 12, 15, 20 days. Wages=3000. Share of C?", solution:"Step1: Efficiency A:B:C=1/12:1/15:1/20=5:4:3\nStep2: Total parts=12 → C=3/12×3000=750\nAnswer:750" },
    { level:"Medium", question:"A, B do work for 6 days. A alone 12 days, B alone 15 days. Wages=1800. Find A's share.", solution:"Step1: 1 day work A=1/12, B=1/15 → Together 1 day=1/12+1/15=9/60=3/20\nStep2: Work done A in 6 days=6×1/12=1/2\nStep3: Total work=6×3/20=18/20=9/10\nStep4: Share of A=(1/2)/(9/10)×1800=1000\nAnswer:1000" },
    { level:"Medium", question:"A works 5 days, B 10 days. Total wages=900. Efficiency same. A's share?", solution:"Step1: Work ratio A:B=5:10=1:2 → Total parts=3 → A=1/3×900=300\nAnswer:300" },
    { level:"Medium", question:"A, B efficiency 3:2. Total wages=500. Both work full day. Share of A?", solution:"Step1: Ratio=3:2 → Total parts=5 → A=3/5×500=300\nAnswer:300" },
    { level:"Medium", question:"A, B, C do work. A 5 days, B 10 days, C 15 days. Wages=900. Find C's share.", solution:"Step1: Work done A:B:C=5:10:15=1:2:3 → Total parts=6 → C=3/6×900=450\nAnswer:450" },
    { level:"Hard", question:"A, B, C do a work in 20, 30, 60 days. Wages=1800. A works 10 days, B 15 days, C 30 days. Share of A?", solution:"Step1: Efficiency A:B:C=1/20:1/30:1/60=3:2:1\nStep2: Work done A=3×10=30, B=2×15=30, C=1×30=30 → Total=90\nStep3: Share A=30/90×1800=600\nAnswer:600" },
    { level:"Hard", question:"A is 20% more efficient than B. They work together 6 days. Wages=1200. Find A's share.", solution:"Step1: Efficiency A:B=120:100=6:5\nStep2: Work done in 6 days=A=6×6=36, B=5×6=30 → Total=66\nStep3: Share A=36/66×1200≈654.55\nAnswer:≈655" },
    { level:"Hard", question:"A, B, C complete work. A works 5 days, B 10, C 15. Efficiency ratio=3:2:1. Wages=1200. Share of B?", solution:"Step1: Work done A=3×5=15, B=2×10=20, C=1×15=15 → Total=50\nStep2: Share B=20/50×1200=480\nAnswer:480" },
    { level:"Hard", question:"A, B efficiency 3:2. Work 1 day, total wages=1000. A 1 day, B 2 days. Share of B?", solution:"Step1: Work done A=3×1=3, B=2×2=4 → Total=7\nStep2: Share B=4/7×1000≈571.43\nAnswer:≈571" },
    { level:"Hard", question:"Three men A, B, C work together. Wages=1500. Work ratio=2:3:5. Find share of C.", solution:"Step1: Total parts=2+3+5=10 → C=5/10×1500=750\nAnswer:750" },
    { level:"Hard", question:"A, B complete work. A 10 days, B 15 days. Total wages=1200. Share of B?", solution:"Step1: Efficiency A:B=1/10:1/15=3:2 → Total parts=5 → B=2/5×1200=480\nAnswer:480" },
    { level:"Hard", question:"A, B, C do work in ratio 3:4:5. Total wages=2400. Share of B?", solution:"Step1: Total parts=3+4+5=12 → B=4/12×2400=800\nAnswer:800" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Work & Wages – Complete Guide</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Work & Wages problems involve distributing wages according to work done or efficiency. Efficiency, time, and proportional work are key concepts.</p>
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
