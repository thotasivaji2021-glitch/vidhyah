import React from "react";

export default function StatisticsChapter() {
  const formulas = [
    "Mean (Average) = Sum of observations / Number of observations",
    "Median = Middle value in ordered data (or average of two middle values)",
    "Mode = Observation with highest frequency",
    "Range = Maximum value − Minimum value",
    "Weighted Mean = (Σ w_i × x_i) / Σ w_i",
    "Mean from frequency table: Mean = Σ(f × x)/Σf"
  ];

  const shortcuts = [
    "For odd number of observations, median = middle value",
    "For even number, median = average of two middle values",
    "Mode can be approximated using: Mode ≈ 3×Median − 2×Mean (for roughly symmetric data)",
    "Use cumulative frequency for finding median in grouped data",
    "Weighted mean is useful for unequal importance of observations"
  ];

  const notes = [
    "Statistics deals with data collection, analysis, and interpretation",
    "Always organize data in ascending order for median",
    "Frequency distribution tables simplify calculations",
    "Check calculations of sum and frequency to avoid mistakes",
    "Practice mean, median, mode, range, and weighted mean problems for speed"
  ];

  const problems = [
    { level:"Easy", question:"Find mean of 2, 4, 6, 8, 10", solution:"Step1: Sum=2+4+6+8+10=30\nStep2: Number of observations=5\nStep3: Mean=30/5=6\nAnswer:6" },
    { level:"Easy", question:"Median of 3, 7, 5, 9, 1", solution:"Step1: Arrange:1,3,5,7,9\nStep2: Middle=5\nAnswer:5" },
    { level:"Easy", question:"Mode of 2, 3, 4, 4, 5", solution:"Step1: Frequency:4 appears twice\nAnswer:4" },
    { level:"Easy", question:"Range of 5, 8, 12, 20", solution:"Step1: Max=20, Min=5\nStep2: Range=20-5=15\nAnswer:15" },
    { level:"Easy", question:"Mean of 10, 20, 30, 40, 50", solution:"Step1: Sum=150, n=5\nStep2: Mean=150/5=30\nAnswer:30" },
    { level:"Medium", question:"Weighted mean: Scores 80,90,70; weights 2,3,5", solution:"Step1: Σwx=80×2+90×3+70×5=160+270+350=780\nStep2: Σw=2+3+5=10\nStep3: Weighted mean=780/10=78\nAnswer:78" },
    { level:"Medium", question:"Median of 2, 4, 6, 8, 10, 12", solution:"Step1: Arrange:2,4,6,8,10,12\nStep2: Median=(6+8)/2=7\nAnswer:7" },
    { level:"Medium", question:"Mode of 1,1,2,2,2,3,3", solution:"Step1: 2 appears most frequently=3 times\nAnswer:2" },
    { level:"Medium", question:"Range of 15, 22, 30, 18, 25", solution:"Step1: Max=30, Min=15\nStep2: Range=15\nAnswer:15" },
    { level:"Medium", question:"Mean from frequency: x:1,2,3; f:2,3,5", solution:"Step1: Σ(fx)=1×2+2×3+3×5=2+6+15=23\nStep2: Σf=2+3+5=10\nStep3: Mean=23/10=2.3\nAnswer:2.3" },
    { level:"Medium", question:"Find median of 10,15,20,25,30,35,40", solution:"Step1: n=7 odd, middle=4th value=25\nAnswer:25" },
    { level:"Medium", question:"Find mode of 5,5,6,6,6,7,8", solution:"Step1: 6 appears 3 times\nAnswer:6" },
    { level:"Medium", question:"Weighted mean: marks 50,60,70; weights 1,2,1", solution:"Step1: Σwx=50×1+60×2+70×1=50+120+70=240\nStep2: Σw=1+2+1=4\nStep3: Mean=240/4=60\nAnswer:60" },
    { level:"Hard", question:"Median from frequency table: x:10,20,30; f:3,4,3", solution:"Step1: n=10, median position=5.5\nStep2: Cumulative freq: 3,7,10 → median in 2nd group=20\nAnswer:20" },
    { level:"Hard", question:"Mode from grouped: x:10-20,20-30,30-40; f:5,8,7", solution:"Step1: Highest freq=8 → Mode=20-30\nAnswer:20-30" },
    { level:"Hard", question:"Weighted mean: x:2,4,6, weights 1,3,6", solution:"Step1: Σwx=2×1+4×3+6×6=2+12+36=50\nStep2: Σw=1+3+6=10\nStep3: Weighted mean=50/10=5\nAnswer:5" },
    { level:"Hard", question:"Find median of 1,2,2,3,3,3,4,4,4,4", solution:"Step1: n=10, median pos=5.5 → median=(3+3)/2=3\nAnswer:3" },
    { level:"Hard", question:"Range of 5,7,9,15,20,25,30", solution:"Step1: Max=30, Min=5\nStep2: Range=25\nAnswer:25" },
    { level:"Hard", question:"Mode of 10,10,10,20,20,30,40", solution:"Step1: 10 appears most=3 times\nAnswer:10" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Statistics – Complete Guide</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Statistics deals with collection, analysis, and interpretation of data. Important measures include mean, median, mode, range, and weighted mean.</p>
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
