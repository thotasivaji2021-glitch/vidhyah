import React from "react";

export default function ProbabilityChapter() {
  const formulas = [
    "Probability = Favorable outcomes / Total outcomes",
    "P(A') = 1 - P(A)",
    "For independent events: P(A and B) = P(A)*P(B)",
    "For mutually exclusive: P(A or B) = P(A)+P(B)"
  ];

  const shortcuts = [
    "Count total outcomes carefully",
    "Use complementary probability if easier",
    "Use multiplication rule for independent events",
    "Use addition rule for mutually exclusive events"
  ];

  const notes = [
    "Probability ranges between 0 and 1",
    "Complementary probability is often quicker",
    "Carefully identify independent and mutually exclusive events"
  ];

  const problems = [
    { level:"Easy", question:"Toss a coin. P(Head)?", solution:"Step1: Favorable=1, Total=2\nStep2: 1/2=0.5\nAnswer:0.5" },
    { level:"Medium", question:"Toss 2 coins. P(2 heads)?", solution:"Step1: Total=4, Favorable=1\nStep2: 1/4=0.25\nAnswer:0.25" },
    { level:"Hard", question:"Draw 2 cards. P(Both aces)?", solution:"Step1: 4/52 * 3/51 ≈0.0045\nAnswer:0.0045" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Probability Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Probability measures the likelihood of an event happening based on favorable and total outcomes.</p>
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
