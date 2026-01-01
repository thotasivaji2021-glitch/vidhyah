import React from "react";

export default function Mensuration3DChapter() {
  const formulas = [
    "Cube: Volume=a³, Surface Area=6a²",
    "Cuboid: Volume=l*b*h, SA=2(lb+bh+hl)",
    "Sphere: Volume=4/3πr³, SA=4πr²",
    "Cylinder: Volume=πr²h, SA=2πr(h+r)",
    "Cone: Volume=1/3πr²h, SA=πr(l+r), l=slant height"
  ];

  const shortcuts = [
    "Use formula directly",
    "Check units",
    "Surface area includes all faces",
    "Volume is always in cubic units"
  ];

  const notes = [
    "3D mensuration involves solids",
    "SA = Surface area, V = Volume",
    "Always identify dimensions carefully",
    "Use π ≈ 3.14 if not specified"
  ];

  const problems = [
    { level:"Easy", question:"Cube a=3. Volume?", solution:"Step1: V=3³=27\nAnswer:27" },
    { level:"Medium", question:"Sphere r=7. SA?", solution:"Step1: SA=4*3.14*7² ≈615.44\nAnswer:615.44" },
    { level:"Hard", question:"Cuboid l=5,b=4,h=3. V & SA?", solution:"Step1: V=5*4*3=60\nStep2: SA=2(20+12+15)=94\nAnswer: V=60, SA=94" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Mensuration 3D Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>3D Mensuration involves solids like cubes, cuboids, spheres, cylinders, and cones, calculating volume and surface area.</p>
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
