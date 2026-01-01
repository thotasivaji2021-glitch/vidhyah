import React from "react";

export default function RatioChapter() {
  const formulas = [
    "If a:b = m:n → a = m×k, b = n×k",
    "If a:b = b:c → b = √(a×c) (Continued proportion)",
    "Sum in ratio a:b → First = Total × a/(a+b), Second = Total × b/(a+b)",
    "Product in ratio a:b → Use cross multiplication for unknowns",
    "Percentage conversion: ratio a:b → a/(a+b)×100%"
  ];

  const shortcuts = [
    "Use k-method: a:b = m:n → a=m×k, b=n×k",
    "For continued proportion → middle term = √(first × last)",
    "When dividing sum → directly use fraction of ratio",
    "For inverse ratio → multiply corresponding terms = constant",
    "Always simplify ratios to smallest integers first"
  ];

  const notes = [
    "Ratio problems often appear in age, profit, mixture, and work problems",
    "Always check if direct or inverse proportion is required",
    "Sum/product/mixture ratios require careful allocation",
    "Practice helps in solving within seconds using shortcuts",
    "Check final answers by cross verifying total sum or product"
  ];

  const problems = [
    { level:"Easy", question:"Divide 100 in ratio 3:2", solution:"Step1: Total parts=3+2=5\nStep2: First=3/5*100=60, Second=2/5*100=40\nAnswer: 60,40" },
    { level:"Easy", question:"a:b=2:3, b=15. Find a", solution:"Step1: a/b=2/3 → a=2/3*15=10\nAnswer: 10" },
    { level:"Easy", question:"a:b=5:7, sum=48. Find a & b", solution:"Step1: Total parts=5+7=12\nStep2: a=5/12*48=20, b=28\nAnswer: 20,28" },
    { level:"Easy", question:"a:b:c=2:3:5, sum=50. Find b", solution:"Step1: Total parts=2+3+5=10\nStep2: b=3/10*50=15\nAnswer: 15" },
    { level:"Easy", question:"a:b=7:3, a=21. Find b", solution:"Step1: a:b=7:3 → b=21*3/7=9\nAnswer: 9" },
    { level:"Medium", question:"x:y=4:5, y:z=2:3. Find x:z", solution:"Step1: x:y:z=4:5*3/2:3 → 4:7.5:3 → Multiply 2 → 8:15:6\nStep2: x:z=8:6=4:3\nAnswer:4:3" },
    { level:"Medium", question:"a:b=3:4, b:c=5:6. Find a:c", solution:"Step1: LCM b=20 → a=15,c=24\nAnswer:15:24" },
    { level:"Medium", question:"Divide 1200 in ratio 3:5:4", solution:"Step1: Total parts=12\nStep2: a=3/12*1200=300, b=5/12*1200=500, c=400\nAnswer: 300,500,400" },
    { level:"Medium", question:"Profit shared in ratio 3:4. Total profit=1400. Find each share", solution:"Step1: Total parts=7\nStep2: First=3/7*1400=600, Second=4/7*1400=800\nAnswer: 600,800" },
    { level:"Medium", question:"a:b=5:8, b=24. Find a", solution:"Step1: a=5/8*24=15\nAnswer: 15" },
    { level:"Medium", question:"a:b=7:3, sum=50. Find a & b", solution:"Step1: Total parts=10\nStep2: a=7/10*50=35, b=15\nAnswer: 35,15" },
    { level:"Medium", question:"x:y:z=2:3:5, sum=100. Find z", solution:"Step1: Total parts=10 → z=5/10*100=50\nAnswer: 50" },
    { level:"Medium", question:"Divide 600 in ratio 4:5:6", solution:"Step1: Total parts=15\nStep2: a=4/15*600=160, b=200, c=240\nAnswer: 160,200,240" },
    { level:"Hard", question:"a:b=2:3, b:c=4:5. Find a:c", solution:"Step1: b common → b=12 → a=8,c=15\nAnswer: 8:15" },
    { level:"Hard", question:"x:y:z=3:4:5, sum=240. Find y", solution:"Step1: Total parts=12 → y=4/12*240=80\nAnswer: 80" },
    { level:"Hard", question:"Divide 1000 in ratio 7:11:12", solution:"Step1: Total parts=30 → a=7/30*1000≈233.33, b=366.67, c=400\nAnswer: 233.33,366.67,400" },
    { level:"Hard", question:"Profit shared a:b:c=2:3:5, total=1000. Find c", solution:"Step1: Total parts=10 → c=5/10*1000=500\nAnswer: 500" },
    { level:"Hard", question:"a:b:c=5:7:8, sum=400. Find a & b", solution:"Step1: Total parts=20 → a=5/20*400=100, b=140\nAnswer: 100,140" },
    { level:"Hard", question:"Divide 360 in ratio 3:4:5. Find each", solution:"Step1: Total parts=12 → a=90, b=120, c=150\nAnswer: 90,120,150" },
    { level:"Hard", question:"x:y=5:6, sum=110. Find x & y", solution:"Step1: Total parts=11 → x=50, y=60\nAnswer:50,60" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Ratio & Proportion Chapter – Complete Guide</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Ratio problems compare two or more quantities. They are widely used in age, profit-loss, mixture, and work problems. Solve using k-method, cross multiplication, and fraction allocation.</p>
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
