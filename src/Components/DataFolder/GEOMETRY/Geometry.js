import React from "react";

export default function GeometricProgressionChapter() {
  const formulas = [
    "nth Term (Tₙ) = a · rⁿ⁻¹",
    "Sum of n terms (Sₙ) = a( rⁿ – 1 ) / (r – 1),  r ≠ 1",
    "Sum of n terms (Sₙ) = n·a,  when r = 1",
    "Infinite GP Sum = a / (1 – r),  when |r| < 1",
    "Common Ratio r = T₂ / T₁"
  ];

  const shortcuts = [
    "Check if terms are multiplying by a fixed number → GP",
    "To find ‘r’, divide any term by its previous term",
    "Use infinite GP formula only when |r| < 1",
    "For large n, rⁿ grows very fast if r > 1",
    "Memorize the GP sum formula carefully"
  ];

  const notes = [
    "A Geometric Progression has a constant ratio between consecutive terms.",
    "Terms look like: a, ar, ar², ar³, …",
    "If ratio is fractional, GP decreases.",
    "If ratio is >1, GP grows very fast.",
    "Infinite GP works only if ratio is less than 1."
  ];

  const problems = [
    // EASY
    { level:"Easy", question:"Find the 4th term: a=2, r=3", solution:"T₄ = a·r³ = 2·27 = 54" },
    { level:"Easy", question:"Find common ratio: 5, 15, 45", solution:"r = 15/5 = 3" },
    { level:"Easy", question:"Find T₃: a=7, r=2", solution:"T₃ = 7·2² = 28" },
    { level:"Easy", question:"GP: 3,6,12... find T₄", solution:"T₄ = 3·2³ = 24" },
    { level:"Easy", question:"Sum of first 2 terms: a=4,r=2", solution:"S₂ = 4(2²–1)/(2–1) = 4(3)=12" },

    // MEDIUM
    { level:"Medium", question:"Sum of first 5 terms: a=2, r=3", solution:"S₅ = 2(3⁵–1)/(3–1) = 2(243–1)/2 = 242" },
    { level:"Medium", question:"Find T₆: a=1, r=4", solution:"T₆ = 1·4⁵ = 1024" },
    { level:"Medium", question:"GP: 9,3,1… find r", solution:"r = 3/9 = 1/3" },
    { level:"Medium", question:"Infinite sum: a=5, r=1/2", solution:"S∞ = 5/(1–1/2)=10" },
    { level:"Medium", question:"Find S₄: a=3, r=1/2", solution:"S₄ = 3[(1/2)⁴–1]/(1/2–1)=3(1/16–1)/(-1/2)=3(15/16)/(1/2)=45/8" },

    // HARD
    { level:"Hard", question:"If T₁=8, T₄=1, find r", solution:"ar³ = 1 → 8r³ =1 → r³=1/8 → r=1/2" },
    { level:"Hard", question:"Find n if Tₙ=729, a=1, r=3", solution:"1·3ⁿ⁻¹ = 729 → 3⁶=729 → n–1=6 → n=7" },
    { level:"Hard", question:"If Sₙ = 121, a=1, r=10, find n", solution:"1(10ⁿ–1)/9 =121→10ⁿ–1=1089→10ⁿ=1090→n≈3" },
    { level:"Hard", question:"Infinite GP sum = 20. a=5. Find r.", solution:"5/(1–r)=20 → 1–r=1/4 → r=3/4" },
    { level:"Hard", question:"GP: a, ar, ar² = 4,12,36 find T₆", solution:"a=4,r=3 →T₆ = 4·3⁵ = 972" },

    // VERY HARD
    { level:"Hard", question:"a=2, r=3. Find smallest n such that Tₙ > 1000", solution:"2·3ⁿ⁻¹ >1000→3ⁿ⁻¹>500→n–1≈6→n≈7" },
    { level:"Hard", question:"Sum of first n terms = 364, a=4,r=3 find n", solution:"4(3ⁿ–1)/2 =364→3ⁿ–1=182→3ⁿ=183→n≈5" },
    { level:"Hard", question:"If T₂=12, T₅=96, find a and r", solution:"ar=12 & ar⁴=96 → divide→r³=8→r=2→a=6" },
    { level:"Hard", question:"If S∞ = 30, r = 3/5 find a", solution:"a/(1–3/5)=30→a/(2/5)=30→a=12" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Geometric Progression (GP) – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>
          A Geometric Progression (GP) is a sequence where each term is obtained 
          by multiplying the previous term by a constant ratio.  
          Example: 2, 6, 18, 54...
        </p>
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
        <h2>Solved Problems (20)</h2>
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
