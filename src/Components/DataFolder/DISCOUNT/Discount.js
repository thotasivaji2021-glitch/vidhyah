import React from "react";

export default function DiscountChapter() {
  const formulas = [
    "Discount = Marked Price - Selling Price",
    "Selling Price = Marked Price - Discount",
    "Discount% = (Discount / Marked Price) × 100",
    "SP = MP × (1 - D%)"
  ];

  const shortcuts = [
    "SP = MP × (1 - D/100)",
    "D% = ((MP-SP)/MP)*100",
    "Directly subtract discount to get SP",
    "Quick check: SP + Discount = MP"
  ];

  const notes = [
    "Discount problems are widely used in shops and sales",
    "Always note whether discount is given in % or value",
    "Check calculations for successive discounts"
  ];

  const problems = [
    { level:"Easy", question:"MP=1000, D=10%. Find SP.", solution:"Step1: SP=1000*(1-10/100)=1000*0.9=900\nAnswer:900" },
    { level:"Medium", question:"SP=450, D=10%. Find MP.", solution:"Step1: SP=MP*(1-D/100) → 450=MP*0.9 ⇒ MP=500\nAnswer:500" },
    { level:"Hard", question:"MP=1200, successive discounts 10% & 5%. Find SP.", solution:"Step1: After 1st: 1200*0.9=1080\nStep2: After 2nd:1080*0.95=1026\nAnswer:1026" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Discount Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Discount refers to reduction in the marked price to sell goods at a lower price. Problems often involve percentages or successive discounts.</p>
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
