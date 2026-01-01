import React from "react";

export default function SimplificationChapter() {
  const formulas = [
    "BODMAS Rule: Brackets → Orders → Division → Multiplication → Addition → Subtraction",
    "Percentage to fraction: x% = x/100",
    "Fraction to percentage: a/b × 100%",
    "Decimal to fraction: 0.ab = ab/100",
    "Square & cube shortcuts: (a+b)^2=a^2+2ab+b^2, (a-b)^2=a^2-2ab+b^2"
  ];

  const shortcuts = [
    "Always solve brackets first",
    "Use LCM for fractions quickly",
    "Convert percentages to decimals for easier calculation",
    "Break complex expressions into smaller parts",
    "Memorize squares up to 30 and cubes up to 20 for quick calculation"
  ];

  const notes = [
    "Simplification problems test speed and accuracy",
    "BODMAS is always applicable",
    "Fractions, decimals, and percentages often appear together",
    "Shortcuts for squares, cubes, and roots save time",
    "Practice using approximations where allowed"
  ];

  const problems = [
    { level:"Easy", question:"25 + 75 ÷ 5", solution:"Step1: Division first: 75 ÷ 5 = 15\nStep2: Addition: 25 + 15 = 40\nAnswer: 40" },
    { level:"Easy", question:"50 × 2 + 30", solution:"Step1: Multiplication first: 50 × 2 = 100\nStep2: Addition: 100 + 30 = 130\nAnswer: 130" },
    { level:"Easy", question:"100 - 20 ÷ 5", solution:"Step1: Division first: 20 ÷ 5 = 4\nStep2: Subtraction: 100 - 4 = 96\nAnswer: 96" },
    { level:"Easy", question:"(25 + 35) × 2", solution:"Step1: Brackets: 25 + 35 = 60\nStep2: Multiply by 2: 60 × 2 = 120\nAnswer: 120" },
    { level:"Easy", question:"36 ÷ 6 + 4", solution:"Step1: Division: 36 ÷ 6 = 6\nStep2: Addition: 6 + 4 = 10\nAnswer: 10" },
    { level:"Medium", question:"50% of 200 + 25% of 400", solution:"Step1: 50% of 200 = 100\nStep2: 25% of 400 = 100\nStep3: Sum=100+100=200\nAnswer: 200" },
    { level:"Medium", question:"12 × (5 + 3) - 10", solution:"Step1: Brackets: 5+3=8\nStep2: Multiply: 12×8=96\nStep3: Subtract: 96-10=86\nAnswer:86" },
    { level:"Medium", question:"(150 ÷ 5) × 2 + 10", solution:"Step1: 150 ÷ 5=30\nStep2: 30×2=60\nStep3: 60+10=70\nAnswer:70" },
    { level:"Medium", question:"(3^2 + 4^2) ÷ 5", solution:"Step1: Squares: 3^2=9, 4^2=16\nStep2: Sum=9+16=25\nStep3: Divide by 5: 25 ÷ 5=5\nAnswer:5" },
    { level:"Medium", question:"(100 - 25) × 4 ÷ 5", solution:"Step1: Brackets:100-25=75\nStep2: Multiply:75×4=300\nStep3: Divide:300 ÷ 5=60\nAnswer:60" },
    { level:"Medium", question:"(2^3 + 3^2) × 2", solution:"Step1: 2^3=8, 3^2=9\nStep2: Sum=8+9=17\nStep3: Multiply by 2:17×2=34\nAnswer:34" },
    { level:"Medium", question:"(500 ÷ 5) + 50% of 200", solution:"Step1: 500 ÷ 5=100\nStep2: 50% of 200=100\nStep3: Sum=100+100=200\nAnswer:200" },
    { level:"Hard", question:"(2/5 of 250) + (3/4 of 120)", solution:"Step1: 2/5 of 250=100\nStep2: 3/4 of 120=90\nStep3: Sum=100+90=190\nAnswer:190" },
    { level:"Hard", question:"(5^2 - 3^2) × 2", solution:"Step1: 5^2=25, 3^2=9\nStep2: Difference=25-9=16\nStep3: Multiply by 2:16×2=32\nAnswer:32" },
    { level:"Hard", question:"(600 ÷ 5) + (15% of 200)", solution:"Step1: 600 ÷ 5=120\nStep2: 15% of 200=30\nStep3: Sum=120+30=150\nAnswer:150" },
    { level:"Hard", question:"(3/8 of 160) + (7/10 of 200)", solution:"Step1: 3/8 of 160=60\nStep2: 7/10 of 200=140\nStep3: Sum=60+140=200\nAnswer:200" },
    { level:"Hard", question:"(50 × 3) - (20 ÷ 2) + 10", solution:"Step1: 50×3=150\nStep2: 20 ÷2=10\nStep3: 150-10+10=150\nAnswer:150" },
    { level:"Hard", question:"(2^3 × 3^2) ÷ 6", solution:"Step1: 2^3=8, 3^2=9\nStep2: Multiply:8×9=72\nStep3: Divide by 6:72 ÷6=12\nAnswer:12" },
    { level:"Hard", question:"(250 × 2 ÷ 5) + (300 ÷ 3)", solution:"Step1: 250×2 ÷5=100\nStep2: 300 ÷3=100\nStep3: Sum=100+100=200\nAnswer:200" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Simplification – Complete Guide</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Simplification problems test your speed and accuracy in basic arithmetic operations. Follow BODMAS and use shortcuts for fractions, decimals, percentages, squares, and cubes.</p>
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
