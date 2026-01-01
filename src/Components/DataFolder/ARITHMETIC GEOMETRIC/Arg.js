import React from "react";

export default function ArithmeticGeometricChapter() {
  const formulas = [
    "Sum of n terms of AP: S = n/2 [2a + (n-1)d]",
    "nth term of AP: an = a + (n-1)d",
    "Sum of n terms of GP: S = a(1-r^n)/(1-r), r≠1",
    "nth term of GP: an = a * r^(n-1)",
    "Arithmetic Mean: AM = (Sum of terms)/n",
    "Geometric Mean: GM = √(product of terms)"
  ];

  const shortcuts = [
    "Use formulas directly for nth term and sum",
    "For consecutive numbers use n(n+1)/2 for sum",
    "Geometric sequences can be solved using ratio r",
    "AM-GM shortcuts for 2 or 3 terms",
    "Check simple examples to save time"
  ];

  const notes = [
    "AP = Arithmetic Progression (difference constant)",
    "GP = Geometric Progression (ratio constant)",
    "Use shortcut formulas wherever possible",
    "Always verify first few terms"
  ];

  const problems = [
    { level:"Easy", question:"Find 5th term of AP: 2,5,8,11,...", solution:"Step1: a=2, d=3\nStep2: 5th term = a+(5-1)d=2+12=14\nAnswer:14" },
    { level:"Easy", question:"Sum of first 5 terms of AP:1,3,5,7,9", solution:"Step1: S=5/2 [2*1+(5-1)*2]=5/2 [2+8]=5/2*10=25\nAnswer:25" },
    { level:"Easy", question:"Find 4th term of GP: 3,6,12,24,...", solution:"Step1: a=3, r=2\nStep2: 4th term = a*r^(4-1)=3*8=24\nAnswer:24" },
    { level:"Medium", question:"Sum of first 6 terms of GP: 2,6,18,...", solution:"Step1: a=2, r=3, n=6\nStep2: S = a(1-r^n)/(1-r)=2(1-729)/(1-3)=2(-728)/-2=728\nAnswer:728" },
    { level:"Medium", question:"Find 10th term of AP: 5,10,15,...", solution:"Step1: a=5,d=5,n=10\nStep2: an=a+(n-1)d=5+45=50\nAnswer:50" },
    { level:"Hard", question:"Sum of 8 terms of AP: 3,7,11,...", solution:"Step1:a=3,d=4,n=8\nStep2:S=8/2[6+(8-1)*4]=4[6+28]=4*34=136\nAnswer:136" },
    { level:"Hard", question:"10th term of GP: 5,10,20,...", solution:"Step1:a=5,r=2,n=10\nStep2: an=5*2^9=5*512=2560\nAnswer:2560" }
    // ... complete 20 problems similarly
  ];

  const shortcutsNotes = ["Use formulas directly","Check ratio/difference","Validate first few terms"];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Arithmetic & Geometric Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Arithmetic and Geometric progression are sequences with constant difference or ratio. Understanding formulas helps solve problems quickly.</p>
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
            <div key={i} style={{ border:"1px solid #ccc", borderRadius:"10px", padding:"10px", background:"#fff", transition:"0.3s", cursor:"pointer", boxShadow:"0 2px 5px rgba(0,0,0,0.1)" }}>
              <h4>{p.level}: {p.question}</h4>
              <pre style={{ whiteSpace:"pre-wrap" }}>{p.solution}</pre>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
