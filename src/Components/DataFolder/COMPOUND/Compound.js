import React from "react";

export default function CompoundChapter() {
  const formulas = [
    "Compound Interest: A = P(1 + r/100)^n",
    "CI = A - P",
    "If compounded half-yearly: r/2, n*2",
    "If compounded quarterly: r/4, n*4"
  ];

  const shortcuts = [
    "Use formula directly for powers",
    "Check compounding frequency (monthly, yearly, etc.)",
    "Approximate using simple interest for small r and n",
    "Use factor method for consecutive years"
  ];

  const notes = [
    "Compound interest grows faster than simple interest",
    "Always check whether rate is annual or per period",
    "n is number of periods, not years",
    "Practice rounding to avoid mistakes"
  ];

  const problems = [
    { level:"Easy", question:"P=1000, r=10%, n=1yr. Find CI.", solution:"Step1: A=1000*(1+10/100)=1000*1.1=1100\nCI=1100-1000=100\nAnswer:100" },
    { level:"Medium", question:"P=2000, r=5%, n=2yr. CI?", solution:"Step1: A=2000*(1.05)^2=2000*1.1025=2205\nCI=2205-2000=205\nAnswer:205" },
    { level:"Hard", question:"P=1500, r=8%, n=3yrs, quarterly?", solution:"Step1: r=2%, n=12 quarters\nStep2: A=1500*(1.02)^12≈1500*1.2682≈1902\nCI=1902-1500=402\nAnswer:402" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Compound Interest Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Compound interest is interest calculated on principal plus previous interest. It is widely used in finance and banking problems.</p>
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
