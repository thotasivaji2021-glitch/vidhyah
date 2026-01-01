import React from "react";

export default function TrigonometryChapter() {
  const formulas = [
    "sin²θ + cos²θ = 1",
    "1 + tan²θ = sec²θ",
    "1 + cot²θ = csc²θ",
    "sin(A ± B) = sinA cosB ± cosA sinB",
    "cos(A ± B) = cosA cosB ∓ sinA sinB",
    "tan(A ± B) = (tanA ± tanB) / (1 ∓ tanA tanB)",
    "sin2A = 2 sinA cosA",
    "cos2A = cos²A − sin²A = 2 cos²A − 1 = 1 − 2 sin²A",
    "tan2A = 2 tanA / (1 − tan²A)",
    "sinA / a = sinB / b = sinC / c (Law of Sines)",
    "a² = b² + c² − 2bc cosA (Law of Cosines)"
  ];

  const shortcuts = [
    "Remember all basic identities (Pythagorean, reciprocal, quotient)",
    "Use formulas for sum, difference, double angles to simplify",
    "For triangles, Law of Sines & Cosines is key",
    "Use complementary angles: sin(90−θ)=cosθ, tan(90−θ)=cotθ",
    "Unit circle values: sin30°=1/2, cos30°=√3/2, etc."
  ];

  const notes = [
    "Trigonometry deals with ratios of sides in right triangles and circular functions",
    "Memorize standard angle values and formulas",
    "Practice identities, equations, and height-distance problems",
    "Pay attention to degrees vs radians",
    "Visualization helps in solving height & distance and angle of elevation/depression problems"
  ];

  const problems = [
    { level:"Easy", question:"Find sin²30° + cos²30°.", solution:"Step1: sin²30 + cos²30 = (1/2)² + (√3/2)² = 1/4 + 3/4 = 1\nAnswer:1" },
    { level:"Easy", question:"Find tan45°.", solution:"Step1: tan45 = 1\nAnswer:1" },
    { level:"Easy", question:"If sinA=3/5, find cosA.", solution:"Step1: cos²A=1−sin²A=1−(9/25)=16/25\nStep2: cosA=4/5\nAnswer:4/5" },
    { level:"Easy", question:"Find sin60° × cos30°.", solution:"Step1: sin60=√3/2, cos30=√3/2\nStep2: Product=3/4\nAnswer:3/4" },
    { level:"Easy", question:"Find sec60°.", solution:"Step1: cos60=1/2\nStep2: sec60=1/cos60=2\nAnswer:2" },
    { level:"Medium", question:"Simplify sin(A+B) when A=30°, B=45°.", solution:"Step1: sin(A+B)=sin30 cos45 + cos30 sin45\nStep2: sin30=1/2, cos30=√3/2, sin45=cos45=√2/2\nStep3: 1/2×√2/2 + √3/2×√2/2 = √2/4 + √6/4 = (√2+√6)/4\nAnswer:(√2+√6)/4" },
    { level:"Medium", question:"Solve for x: sinx=1/2.", solution:"Step1: sinx=1/2 → x=30°,150° (0°–360°)\nAnswer:30°,150°" },
    { level:"Medium", question:"Find cos2θ if cosθ=3/5.", solution:"Step1: cos2θ=2cos²θ−1=2*(9/25)−1=18/25−25/25=−7/25\nAnswer:−7/25" },
    { level:"Medium", question:"If tanθ=3/4, find sinθ and cosθ.", solution:"Step1: tanθ=3/4 → opposite=3, adjacent=4\nStep2: hypotenuse=√(3²+4²)=5\nStep3: sinθ=3/5, cosθ=4/5\nAnswer:sinθ=3/5, cosθ=4/5" },
    { level:"Medium", question:"Simplify 1+tan²45°.", solution:"Step1: tan²45=1²=1\nStep2: 1+1=2=sec²45\nAnswer:2" },
    { level:"Medium", question:"If sinA=0.6, find cosA.", solution:"Step1: cos²A=1−0.36=0.64\nStep2: cosA=0.8\nAnswer:0.8" },
    { level:"Medium", question:"Find height of a tower if angle of elevation=30°, distance=√3 m.", solution:"Step1: tan30°=h/√3\nStep2: 1/√3 = h/√3 → h=1 m\nAnswer:1 m" },
    { level:"Hard", question:"Solve sin2x=√3/2.", solution:"Step1: sin2x=√3/2 → 2x=60°,120° → x=30°,60°\nAnswer:x=30°,60°" },
    { level:"Hard", question:"Find angle A if sinA=3/5 & cosA>0.", solution:"Step1: sinA=3/5 → cos²A=1−9/25=16/25 → cosA=4/5\nStep2: cosA>0 → A in first quadrant\nAnswer:A=36.87°" },
    { level:"Hard", question:"In right triangle, hypotenuse=10, opposite=6. Find angle.", solution:"Step1: sinθ=opposite/hypotenuse=6/10=0.6\nStep2: θ=36.87°\nAnswer:36.87°" },
    { level:"Hard", question:"Simplify cos(A−B) if A=60°, B=45°.", solution:"Step1: cos(A−B)=cos60 cos45 + sin60 sin45=1/2×√2/2 + √3/2×√2/2=(√2+√6)/4\nAnswer:(√2+√6)/4" },
    { level:"Hard", question:"Solve 2sin²x−1=0.", solution:"Step1: 2sin²x−1=0 → sin²x=1/2 → sinx=±1/√2 → x=45°,135°,225°,315°\nAnswer:45°,135°,225°,315°" },
    { level:"Hard", question:"Height-distance: angle elevation=45°, distance=20 m. Find height.", solution:"Step1: tan45=h/20 → h=20 m\nAnswer:20 m" },
    { level:"Hard", question:"Find unknown side using Law of Cosines: a²=b²+c²−2bc cosA, b=5, c=6, A=60°.", solution:"Step1: cos60=0.5 → a²=25+36−2*5*6*0.5=61−30=31\nStep2: a=√31≈5.57\nAnswer:≈5.57" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Trigonometry – Complete Guide</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Trigonometry involves ratios of sides in triangles and circular functions. Key applications include solving heights, distances, angles, and trigonometric equations.</p>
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
