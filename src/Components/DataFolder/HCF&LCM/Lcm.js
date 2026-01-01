import React from "react";

export default function HCFLCMChapter() {
  const formulas = [
    "HCF × LCM = Product of numbers",
    "HCF = Highest common factor of numbers",
    "LCM = Least common multiple of numbers",
    "LCM of two numbers = (a*b)/HCF(a,b)"
  ];

  const shortcuts = [
    "Use prime factorization for HCF & LCM quickly",
    "Check multiplication relation: HCF*LCM=a*b",
    "For more than two numbers, multiply and divide by HCF sequentially",
    "Use Euclidean method for fast HCF"
  ];

  const notes = [
    "HCF & LCM problems involve divisibility and multiples",
    "Prime factorization is often fastest",
    "Always check calculations",
    "Use HCF*LCM formula to verify"
  ];

  const problems = [
    { level:"Easy", question:"HCF & LCM of 12,18?", solution:"Step1: HCF=6, LCM=36\nAnswer: HCF=6, LCM=36" },
    { level:"Medium", question:"Find HCF of 60 & 84.", solution:"Step1: 60=2²*3*5,84=2²*3*7 → HCF=2²*3=12\nAnswer:12" },
    { level:"Hard", question:"Numbers 24,36,60. Find LCM.", solution:"Step1: LCM=(24*36*60)/(HCFs sequentially)=360\nAnswer:360" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>HCF & LCM Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>HCF (Highest Common Factor) and LCM (Least Common Multiple) are fundamental concepts in number theory and used in many problems.</p>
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
