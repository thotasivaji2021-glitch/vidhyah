import React from "react";

export default function NumberSystemChapter() {
  const formulas = [
    "Sum of n natural numbers = n(n+1)/2",
    "Sum of squares = n(n+1)(2n+1)/6",
    "Sum of cubes = (n(n+1)/2)²",
    "Divisibility rules: 2,3,5,9,11, etc."
  ];

  const shortcuts = [
    "Use formulas for sum, square sum, cube sum",
    "Check divisibility by rules",
    "Prime factorization helps quickly",
    "Use remainders for large powers"
  ];

  const notes = [
    "Number system includes natural numbers, integers, primes, factors, multiples",
    "Check for divisibility and remainders",
    "Practice speed calculations"
  ];

  const problems = [
    { level:"Easy", question:"Sum of first 10 natural numbers?", solution:"Step1: 10*11/2=55\nAnswer:55" },
    { level:"Medium", question:"Sum of squares first 5 numbers?", solution:"Step1: 5*6*11/6=55\nAnswer:55" },
    { level:"Hard", question:"Sum of cubes first 4 numbers?", solution:"Step1: (4*5/2)²=100\nAnswer:100" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Number System Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Number system includes natural numbers, integers, prime numbers, factors, multiples, and their properties.</p>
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
