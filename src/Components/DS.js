import React, { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { okaidia } from "react-syntax-highlighter/dist/esm/styles/prism";
import { patternsData } from "./pattern";
import { basicSumsData } from "./basic";
import { sumsData } from "./data";

export default function QuestionBankComponent() {
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [lang, setLang] = useState("java");
  const [searchCompany, setSearchCompany] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [expandedSection, setExpandedSection] = useState(null);
  const [showOutput, setShowOutput] = useState(false);
  const [copiedPattern, setCopiedPattern] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Simulated runner state
  const [runtimeOutput, setRuntimeOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const renderOutput = () => {
    if (!(selectedProblem?.output || runtimeOutput) || !showOutput) return null;

    const out = runtimeOutput ?? selectedProblem.output;
    let outputText = '';

    if (Array.isArray(out)) {
      // Render the whole array as JSON (keeps [0,1] visible intact)
      outputText = JSON.stringify(out, null, 2);
    } else if (typeof out === 'object') {
      outputText = JSON.stringify(out, null, 2);
    } else {
      outputText = String(out);
    }

    return (
      <div style={styles.patternOutputContainer}>
        <h4 style={styles.patternOutputTitle}>
          {expandedSection === "patterns" ? "Expected Output (n=4)" : "Expected Output"}
        </h4>
        <div style={styles.patternOutput}>
          <pre style={styles.patternPre}>{outputText}</pre>
        </div>
      </div>
    );
  };

  const dataSources = {
    patterns: patternsData,
    basic: basicSumsData,
    thousand: sumsData,
  };

  const currentData = dataSources[expandedSection] || [];

  const filteredProblems = currentData.filter((p) => {
    const companyMatch =
      searchCompany.trim() === "" ||
      p.companies.some((c) =>
        c.toLowerCase().includes(searchCompany.toLowerCase())
      );
    const levelMatch = selectedLevel === "all" || p.difficulty === selectedLevel;
    return companyMatch && levelMatch;
  });

  const levelCounts = {
    easy: currentData.filter((p) => p.difficulty === "easy").length,
    medium: currentData.filter((p) => p.difficulty === "medium").length,
    hard: currentData.filter((p) => p.difficulty === "hard").length,
  };

  const getImageUrl = (problem) => {
    if (problem.image) return problem.image;
    const colors = {
      easy: '10b981',
      medium: 'f59e0b',
      hard: 'ef4444'
    };
    const color = colors[problem.difficulty] || '6b7280';
    return `https://via.placeholder.com/300x120/${color}/ffffff?text=${encodeURIComponent(problem.title.slice(0,15))}`;
  };

  const copyPattern = async () => {
    if (!selectedProblem?.description) return;
    try {
      await navigator.clipboard.writeText(selectedProblem.description);
      setCopiedPattern(true);
      setTimeout(() => setCopiedPattern(false), 2000);
    } catch (e) {
      console.error('Copy failed', e);
    }
  };

  const copyCode = async () => {
    const codeText = selectedProblem?.code?.[lang] || '';
    if (!codeText) return;
    try {
      await navigator.clipboard.writeText(codeText);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch (e) {
      console.error('Copy failed', e);
    }
  };

  // Try to get a full answer from explanation/description (not truncated)
  const getFullAnswer = (text) => {
    if (text === null || text === undefined) return '';
    // Ensure we operate on a string to avoid calling match on non-strings
    const s = typeof text === 'string' ? text : JSON.stringify(text);
    const m = s.match(/Answer:\s*([^\n\.]+)/i);
    if (m && m[1]) return m[1].trim();
    // fallback: first number-like token
    const num = s.match(/(-?\d[\d,]*\.?\d*)/);
    if (num) return num[1];
    return '';
  };

  const runCode = () => {
    if (!selectedProblem) return;
    setIsRunning(true);
    setRuntimeOutput(null);

    // Simulate running (could be replaced with real execution backend later)
    setTimeout(() => {
      let out = selectedProblem.output;
      if (!out) {
        const ans = getFullAnswer(selectedProblem.explanation || selectedProblem.description || "");
        out = ans || 'No output available';
      }
      setRuntimeOutput(out);
      setShowOutput(true);
      setIsRunning(false);
    }, 400);
  };

  const renderQuestionSection = () => (
    <div style={styles.sectionContent}>
      {!selectedProblem ? (
        <>
          <h2 style={styles.sectionTitle}>
            {expandedSection === "patterns"
              ? "🎨 Patterns"
              : expandedSection === "basic"
              ? "➕ 30 Basic Sums"
              : "🔢 1000 Sums"}
          </h2>

          <div style={styles.filterRow}>
            <input
              style={styles.search}
              placeholder="Search by company..."
              value={searchCompany}
              onChange={(e) => setSearchCompany(e.target.value)}
            />

            <div style={styles.toggleContainer}>
              <button
                style={{
                  ...styles.toggleBtn,
                  background: selectedLevel === "all" ? "#3b82f6" : "#f1f5f9",
                  borderColor: selectedLevel === "all" ? "#3b82f6" : "#e2e8f0",
                  color: selectedLevel === "all" ? "#fff" : "#64748b",
                  fontWeight: 700,
                }}
                onClick={() => setSelectedLevel("all")}
              >
                All
              </button>
              <button
                style={{
                  ...styles.toggleBtn,
                  background: selectedLevel === "easy" ? "#10b981" : "#f1f5f9",
                  borderColor: selectedLevel === "easy" ? "#10b981" : "#e2e8f0",
                  color: selectedLevel === "easy" ? "#fff" : "#64748b",
                  fontWeight: 700,
                }}
                onClick={() => setSelectedLevel("easy")}
              >
                E
              </button>
              <button
                style={{
                  ...styles.toggleBtn,
                  background: selectedLevel === "medium" ? "#f59e0b" : "#f1f5f9",
                  borderColor: selectedLevel === "medium" ? "#f59e0b" : "#e2e8f0",
                  color: selectedLevel === "medium" ? "#fff" : "#64748b",
                  fontWeight: 700,
                }}
                onClick={() => setSelectedLevel("medium")}
              >
                M
              </button>
              <button
                style={{
                  ...styles.toggleBtn,
                  background: selectedLevel === "hard" ? "#ef4444" : "#f1f5f9",
                  borderColor: selectedLevel === "hard" ? "#ef4444" : "#e2e8f0",
                  color: selectedLevel === "hard" ? "#fff" : "#64748b",
                  fontWeight: 700,
                }}
                onClick={() => setSelectedLevel("hard")}
              >
                H
              </button>
            </div>
          </div>

          <p style={styles.count}>
            Showing {filteredProblems.length} of {currentData.length} | E:
            {levelCounts.easy} M:{levelCounts.medium} H:{levelCounts.hard}
          </p>

          <div style={styles.grid}>
            {filteredProblems.map((p) => (
              <div
                key={p.id}
                style={styles.card}
                onClick={() => {
                  setSelectedProblem(p);
                  setLang("java");
                  setShowOutput(false);
                  setRuntimeOutput(null);
                  setIsRunning(false);
                }}
              >
                <div style={styles.cardContent}>
                  <h3 style={styles.cardTitle}>{p.title}</h3>
                  <div
                    style={{
                      ...styles.levelBadge,
                      background:
                        p.difficulty === "easy"
                          ? "#10b981"
                          : p.difficulty === "medium"
                          ? "#f59e0b"
                          : "#ef4444",
                    }}
                  >
                    {p.level}
                  </div>
                  <div style={styles.companyPreview}>
                    {p.companies.slice(0, 2).map((c) => (
                      <span key={c} style={styles.companyChip}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <button 
            style={styles.backBtn} 
            onClick={() => {
              setSelectedProblem(null);
              setShowOutput(false);
            }}
          >
            ⬅ Back
          </button>

          <h2 style={styles.detailTitle}>{selectedProblem.title}</h2>

          <div style={styles.detailHeader}>
            <div
              style={{
                ...styles.levelBadgeBig,
                background:
                  selectedProblem.difficulty === "easy"
                    ? "#10b981"
                    : selectedProblem.difficulty === "medium"
                    ? "#f59e0b"
                    : "#ef4444",
              }}
            >
              {selectedProblem.level}
            </div>
            <div style={styles.companyList}>
              {selectedProblem.companies.slice(0, 8).map((c) => (
                <span key={c} style={styles.companyChipBig}>
                  {c}
                </span>
              ))}
              {selectedProblem.companies.length > 8 && (
                <span style={styles.companyChipBig}>+{selectedProblem.companies.length - 8}</span>
              )}
            </div>
          </div>

          <h3 style={styles.problemTitle}>Problem</h3>
          {expandedSection === "patterns" ? (
            <div style={styles.patternDescription}>
              <div style={styles.patternPreviewHeader}>
                <h4 style={styles.patternPreviewTitle}>Pattern Preview</h4>
                <button style={styles.smallCopyBtn} onClick={copyPattern}>
                  {copiedPattern ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre style={styles.patternPre}>{selectedProblem.description}</pre>
            </div>
          ) : (
            <p style={styles.description}>{selectedProblem.description}</p>
          )}

          <h3 style={styles.explanationTitle}>Explanation</h3>
          {typeof selectedProblem.explanation === 'object' ? (
            <div style={styles.structuredExplanation}>
              <div style={styles.explanationApproach}>
                <strong>Approach:</strong> {selectedProblem.explanation.approach}
              </div>
              <div style={styles.explanationComplexity}>
                <strong>Time:</strong> {selectedProblem.explanation.timeComplexity} | 
                <strong>Space:</strong> {selectedProblem.explanation.spaceComplexity}
              </div>
              <div style={styles.explanationSteps}>
                <strong>Steps:</strong>
                <ul>
                  {selectedProblem.explanation.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>
              {selectedProblem.explanation.example && (
                <div style={styles.explanationExample}>
                  <strong>Example{Array.isArray(selectedProblem.explanation.example) ? 's' : ''}:</strong>
                  {(Array.isArray(selectedProblem.explanation.example) ? selectedProblem.explanation.example : [selectedProblem.explanation.example]).map((ex, idx) => (
                    <div key={idx} style={{ marginTop: idx === 0 ? 8 : 16, paddingTop: idx === 0 ? 0 : 12, borderTop: idx === 0 ? 'none' : '1px solid #e6eef8' }}>
                      <div style={{ fontWeight: 800, marginBottom: 8 }}>Example {idx + 1}</div>
                      <div><strong>Input:</strong> {ex.input}</div>
                      {ex.trace && (
                        <>
                          <div style={{ marginTop: 6 }}><strong>Trace:</strong></div>
                          <ul style={{ marginTop: 6 }}>
                            {ex.trace.map((trace, i) => (
                              <li key={i}>{trace}</li>
                            ))}
                          </ul>
                        </>
                      )}
                      <div style={{ marginTop: 6 }}><strong>Output:</strong> {ex.output}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p style={styles.description}>{selectedProblem.explanation}</p>
          )}

          {expandedSection !== "patterns" && (
            <div style={styles.detailImageContainer}>
              <img 
                src={getImageUrl(selectedProblem)} 
                alt={selectedProblem.title}
                style={styles.detailImage}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div style={styles.detailImagePlaceholder}>
                📈 {selectedProblem.title}
              </div>
            </div>
          )}

          <h3 style={styles.codeTitle}>Solution Code</h3>

          <div style={styles.codeHeader}>
            <div style={styles.tabs}>
              {["java", "python", "cpp"].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  style={{
                    ...styles.tabBtn,
                    background: lang === l ? "#0a6cf1" : "#f3f4f6",
                    color: lang === l ? "#fff" : "#374151",
                    fontWeight: 600,
                  }}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button style={styles.smallCopyBtn} onClick={copyCode}>
              {copiedCode ? 'Copied!' : 'Copy Code'}
            </button>
          </div> 

          <div style={styles.codeContainer}>
            <SyntaxHighlighter language={lang} style={okaidia}>
              {selectedProblem.code[lang] || "// Select a language"}
            </SyntaxHighlighter>
          </div>

          <button 
            style={{...styles.runBtn, opacity: (!selectedProblem || isRunning) ? 0.7 : 1}}
            onClick={runCode}
            disabled={!selectedProblem || isRunning}
          >
            {isRunning ? 'Running...' : '▶ Run Code'}
          </button>

          {renderOutput()}
        </>
      )}
    </div>
  );

  return (
    <div style={styles.app}>
      <div style={styles.mainButtons}>
        <button
          style={{
            ...styles.mainBtn,
            background:
              expandedSection === "patterns"
                ? "linear-gradient(135deg, #8b5cf6, #7c3aed)"
                : "#f8fafc",
            color:
              expandedSection === "patterns" ? "#fff" : "#1e293b",
            boxShadow:
              expandedSection === "patterns"
                ? "0 4px 20px rgba(139,92,246,0.4)"
                : "0 2px 8px rgba(0,0,0,0.1)",
          }}
          onClick={() => {
            setExpandedSection(
              expandedSection === "patterns" ? null : "patterns"
            );
            if (expandedSection !== "patterns") {
              setSelectedProblem(null);
              setSearchCompany("");
              setSelectedLevel("all");
            }
          }}
        >
          {expandedSection === "patterns"
            ? "🎨 Patterns ▼"
            : "🎨 Patterns"}
        </button>

        <button
          style={{
            ...styles.mainBtn,
            background:
              expandedSection === "basic"
                ? "linear-gradient(135deg, #10b981, #059669)"
                : "#f8fafc",
            color:
              expandedSection === "basic" ? "#fff" : "#1e293b",
            boxShadow:
              expandedSection === "basic"
                ? "0 4px 20px rgba(16,185,129,0.4)"
                : "0 2px 8px rgba(0,0,0,0.1)",
          }}
          onClick={() => {
            setExpandedSection(
              expandedSection === "basic" ? null : "basic"
            );
            if (expandedSection !== "basic") {
              setSelectedProblem(null);
              setSearchCompany("");
              setSelectedLevel("all");
            }
          }}
        >
          {expandedSection === "basic" ? "➕ 30 Basic ▼" : "➕ 30 Basic"}
        </button>

        <button
          style={{
            ...styles.mainBtn,
            background:
              expandedSection === "thousand"
                ? "linear-gradient(135deg, #f97316, #ea580c)"
                : "#f8fafc",
            color:
              expandedSection === "thousand" ? "#fff" : "#1e293b",
            boxShadow:
              expandedSection === "thousand"
                ? "0 4px 20px rgba(249,115,22,0.4)"
                : "0 2px 8px rgba(0,0,0,0.1)",
          }}
          onClick={() => {
            setExpandedSection(
              expandedSection === "thousand" ? null : "thousand"
            );
            if (expandedSection !== "thousand") {
              setSelectedProblem(null);
              setSearchCompany("");
              setSelectedLevel("all");
            }
          }}
        >
          {expandedSection === "thousand"
            ? "🔢 1000 Sums ▼"
            : "🔢 1000 Sums"}
        </button>
      </div>

      {expandedSection && renderQuestionSection()}
    </div>
  );
}

const styles = {
  app: {
    padding: "2px",
    fontFamily: "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif",
    fontSize: "12px",
    fontWeight: 500,
    maxWidth: 1400,
    margin: "0 auto",
    width: "100%",
  },

  mainButtons: {
    display: "flex",
    gap: 12,
    marginBottom: 30,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  mainBtn: {
    padding: "12px 20px",
    borderRadius: 12,
    border: "none",
    fontWeight: 700,
    fontSize: "14px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    minWidth: 160,
  },

  sectionContent: {
    marginBottom: 40,
    padding: "20px",
    background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
    borderRadius: 16,
    boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
    border: "1px solid rgba(148, 163, 184, 0.2)",
  },
  sectionTitle: {
    marginTop: 0,
    marginBottom: 16,
    fontSize: "20px",
    fontWeight: 800,
  },

  filterRow: {
    display: "flex",
    gap: 12,
    alignItems: "center",
    flexWrap: "wrap",
    marginBottom: 16,
  },
  search: {
    flex: 1,
    minWidth: 250,
    padding: "10px 14px",
    borderRadius: 8,
    border: "1px solid #ccc",
    fontSize: "13px",
    fontWeight: 500,
  },
  toggleContainer: {
    display: "flex",
    background: "#f1f5f9",
    borderRadius: 25,
    padding: 4,
    gap: 2,
  },
  toggleBtn: {
    padding: "6px 10px",
    borderRadius: 20,
    border: "2px solid transparent",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.2s",
    minWidth: 36,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 16,
  },
  card: {
    padding: "14px",
    background: "#f4f6ff",
    borderRadius: 12,
    cursor: "pointer",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    transition: "transform 0.2s, box-shadow 0.2s",
  },

  patternOutputContainer: {
    background: "#f8fafc",
    border: "2px solid #e2e8f0",
    borderRadius: 12,
    padding: "16px",
    margin: "20px 0",
  },
  patternOutputTitle: {
    color: "#1e293b",
    margin: "0 0 12px 0",
    fontSize: "13px",
    fontWeight: 700,
  },
  patternOutput: {
    background: "#ffffff",
    color: "#0f172a",
    padding: "16px",
    borderRadius: 8,
    fontFamily: "'Courier New', Consolas, monospace",
    fontSize: "13px",
    lineHeight: 1.4,
    maxHeight: 200,
    overflowY: "auto",
    textAlign: "left",
    border: "1px solid #e6eef8",
    boxShadow: "0 4px 12px rgba(2,6,23,0.04)",
  },
  patternPre: {
    margin: 0,
    fontFamily: "'Courier New', Consolas, monospace",
    whiteSpace: "pre",
    fontSize: 14,
    color: '#0f172a',
    lineHeight: 1.3,
    paddingLeft: 6,
  },

  cardContent: {
    flex: 1,
  },
  cardTitle: {
    margin: "0 0 8px 0",
    fontSize: "14px",
    fontWeight: 700,
    lineHeight: 1.3,
  },
  levelBadge: {
    color: "white",
    padding: "4px 10px",
    borderRadius: 20,
    fontSize: "11px",
    fontWeight: 700,
    display: "inline-block",
    marginBottom: 8,
  },
  companyPreview: {
    display: "flex",
    gap: 6,
    flexWrap: "wrap",
  },
  companyChip: {
    background: "#e0e7ff",
    padding: "3px 8px",
    borderRadius: 12,
    fontSize: "11px",
    fontWeight: 600,
  },

  backBtn: {
    marginBottom: 10,
    padding: "8px 14px",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    background: "#f0f0f0",
    fontWeight: 600,
    fontSize: "13px",
  },

  detailImageContainer: {
    margin: '40px 0',
    position: 'relative',
    maxWidth: '100%',
    width: '100%',
  },
  detailImage: {
    width: "100%",
    maxWidth: '600px',
    height: 'auto',
    objectFit: "cover",
    borderRadius: 10,
    display: "block",
    margin: '0 auto',
  },
  detailImagePlaceholder: {
    width: "100%",
    maxWidth: '600px',
    height: 200,
    background: "linear-gradient(135deg, #e0e7ff, #c7d2fe)",
    borderRadius: 10,
    display: "none",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    margin: '0 auto',
  },
  detailHeader: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    flexWrap: "wrap",
    marginBottom: 16,
  },
  detailTitle: {
    fontSize: "20px",
    fontWeight: 800,
    margin: "16px 0 12px 0",
  },
  levelBadgeBig: {
    color: "#fff",
    padding: "5px 12px",
    borderRadius: 999,
    fontSize: "12px",
    fontWeight: 700,
  },
  companyList: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
  },
  companyChipBig: {
    background: "#e0e7ff",
    padding: "5px 10px",
    borderRadius: 999,
    fontSize: "12px",
    fontWeight: 600,
  },

  problemTitle: {
    fontSize: "14px",
    fontWeight: 700,
    margin: "20px 0 8px 0",
    color: "#374151",
  },
  explanationTitle: {
    fontSize: "14px",
    fontWeight: 700,
    margin: "20px 0 8px 0",
    color: "#374151",
  },
  codeTitle: {
    fontSize: "14px",
    fontWeight: 700,
    margin: "20px 0 12px 0",
    color: "#374151",
  },
  description: {
    fontSize: "13px",
    lineHeight: 1.5,
    color: "#4b5563",
    marginBottom: 16,
    fontWeight: 500,
    whiteSpace: "pre-wrap",
  },

  structuredExplanation: {
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: 10,
    padding: "16px",
    marginBottom: 16,
  },
  explanationApproach: {
    fontSize: "13px",
    fontWeight: 700,
    color: "#1e293b",
    marginBottom: 8,
  },
  explanationComplexity: {
    fontSize: "13px",
    color: "#64748b",
    marginBottom: 12,
  },
  explanationSteps: {
    marginBottom: 12,
  },
  explanationSteps: {
    fontSize: "13px",
    color: "#374151",
    marginBottom: 8,
  },
  explanationExample: {
    fontSize: "13px",
    color: "#374151",
  },

  patternDescription: {
    background: "#ffffff",
    border: "1px solid #e6eef8",
    borderRadius: 10,
    padding: "16px",
    marginBottom: 12,
    boxShadow: "0 6px 20px rgba(2,6,23,0.04)",
  },
  patternPreviewHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  patternPreviewTitle: {
    margin: 0,
    fontSize: 13,
    fontWeight: 700,
    color: '#0f172a',
  },
  smallCopyBtn: {
    padding: '6px 10px',
    borderRadius: 6,
    border: 'none',
    background: '#0ea5e9',
    color: '#fff',
    cursor: 'pointer',
    fontSize: 12,
    fontWeight: 700,
  },

  codeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    margin: '12px 0',
  },
  tabs: { 
    display: "flex", 
    gap: 10, 
    flexWrap: "wrap" 
  },
  tabBtn: {
    padding: "8px 12px",
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "13px",
  },

  codeContainer: {
    background: "#282c34",
    borderRadius: 12,
    padding: "2px",
    marginTop: 12,
    overflow: "auto",
  },

  count: {
    color: "#6b7280",
    marginBottom: 16,
    fontSize: "12px",
    fontWeight: 500,
  },

  runBtn: {
    padding: "10px 18px",
    background: "linear-gradient(135deg, #10b981, #059669)",
    color: "white",
    border: "none",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: "13px",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
    transition: "all 0.2s",
    marginTop: "12px",
  },
};
