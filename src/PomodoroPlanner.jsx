/**
 * ============================================================
 * STUDIO PLANNER CON TIMER POMODORO
 * ============================================================
 * Versione: 1.0.0
 * Licenza: MIT License
 *
 * MIT License
 * Copyright (c) 2025 - Progetto Open Source
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * ============================================================
 * ESCLUSIONE DI RESPONSABILITÀ / DISCLAIMER
 * ============================================================
 * IL SOFTWARE VIENE FORNITO "COSÌ COM'È", SENZA GARANZIE DI
 * ALCUN TIPO, ESPLICITE O IMPLICITE. GLI AUTORI NON SONO
 * RESPONSABILI PER DANNI DERIVANTI DALL'UTILIZZO DEL SOFTWARE.
 * LA TECNICA POMODORO® È UN MARCHIO REGISTRATO DI FRANCESCO
 * CIRILLO. QUESTO SOFTWARE NE È UN'IMPLEMENTAZIONE ISPIRATA.
 *
 * ============================================================
 * PRIVACY
 * ============================================================
 * Nessun dato raccolto, trasmesso o condiviso con server remoti.
 * Sessioni salvate in localStorage del dispositivo dell'utente.
 * Nessun login, cookie di tracciamento o analytics. GDPR-safe.
 * ============================================================
 */

import { useState, useEffect, useRef, useCallback } from "react";

const LS_SESSIONS = "pomodoro_v1_sessions";
const LS_SUBJECTS = "pomodoro_v1_subjects";

// ─── Preset Timer (secondi) ──────────────────────────────────
const MODES = {
  focus:      { label: "Focus",       duration: 25 * 60, color: "#e8735a", bg: "#1f0e0a" },
  shortBreak: { label: "Pausa Breve", duration:  5 * 60, color: "#6bb5a0", bg: "#0a1f1b" },
  longBreak:  { label: "Pausa Lunga", duration: 15 * 60, color: "#7b9dce", bg: "#0a0f1f" },
};

function pad(n) { return String(n).padStart(2, "0"); }
function secToStr(s) { return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; }

function loadLS(key, def) {
  try { return JSON.parse(localStorage.getItem(key)) ?? def; } catch { return def; }
}
function saveLS(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

// Suono beep sintetico via Web Audio API
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 1.2);
  } catch {}
}

// ─── Ring SVG ───────────────────────────────────────────────
function Ring({ pct, color, children }) {
  const r = 90, cx = 100, cy = 100;
  const circ = 2 * Math.PI * r;
  const dash = circ * (1 - pct);
  return (
    <svg viewBox="0 0 200 200" style={{ width: "100%", maxWidth: 240 }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1a1a1a" strokeWidth={10} />
      <circle
        cx={cx} cy={cy} r={r} fill="none"
        stroke={color} strokeWidth={10}
        strokeDasharray={circ}
        strokeDashoffset={dash}
        strokeLinecap="round"
        transform="rotate(-90 100 100)"
        style={{ transition: "stroke-dashoffset 1s linear, stroke .5s" }}
      />
      <foreignObject x={30} y={30} width={140} height={140}>
        <div style={{
          width: 140, height: 140, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
        }}>
          {children}
        </div>
      </foreignObject>
    </svg>
  );
}

// ─── Componente Materie ──────────────────────────────────────
function SubjectManager({ subjects, setSubjects, active, setActive }) {
  const [input, setInput] = useState("");
  const addSubject = () => {
    const s = input.trim();
    if (!s || subjects.includes(s)) return;
    setSubjects(prev => [...prev, s]);
    if (!active) setActive(s);
    setInput("");
  };
  return (
    <div style={{
      background: "#111", border: "1px solid #1e1e1e", borderRadius: 10, padding: 16,
    }}>
      <p style={{ fontSize: 11, color: "#6bb5a0", letterSpacing: 2, marginBottom: 10, fontWeight: 700 }}>
        MATERIE
      </p>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addSubject()}
          placeholder="Aggiungi materia..."
          style={{
            flex: 1, background: "#1a1a1a", border: "1px solid #2a2a2a",
            borderRadius: 6, color: "#e0e0e0", padding: "7px 12px",
            fontSize: 13, fontFamily: "inherit", outline: "none",
          }}
        />
        <button onClick={addSubject} style={{
          background: "#6bb5a0", color: "#000", border: "none", borderRadius: 6,
          padding: "7px 14px", fontWeight: 700, cursor: "pointer", fontSize: 13,
        }}>+</button>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {subjects.map(s => (
          <button key={s} onClick={() => setActive(s)} style={{
            background: active === s ? "#6bb5a0" : "#1a1a1a",
            color: active === s ? "#000" : "#888",
            border: `1px solid ${active === s ? "#6bb5a0" : "#2a2a2a"}`,
            borderRadius: 20, padding: "4px 12px", cursor: "pointer",
            fontSize: 12, fontWeight: active === s ? 700 : 400, transition: "all .15s",
          }}>{s}</button>
        ))}
      </div>
    </div>
  );
}

// ─── Storico Sessioni ────────────────────────────────────────
function SessionLog({ sessions }) {
  const today = sessions.filter(s => {
    const d = new Date(s.ts);
    const n = new Date();
    return d.toDateString() === n.toDateString();
  });
  const totalFocus = today.filter(s => s.mode === "focus").reduce((a, b) => a + b.duration, 0);
  const bySubject = {};
  today.forEach(s => {
    if (s.mode === "focus") bySubject[s.subject] = (bySubject[s.subject] || 0) + s.duration;
  });

  return (
    <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 10, padding: 16 }}>
      <p style={{ fontSize: 11, color: "#6bb5a0", letterSpacing: 2, marginBottom: 12, fontWeight: 700 }}>
        SESSIONE ODIERNA
      </p>
      {today.length === 0 ? (
        <p style={{ color: "#444", fontSize: 13, textAlign: "center", padding: "12px 0" }}>
          Nessuna sessione oggi. Inizia a studiare! 📖
        </p>
      ) : (
        <>
          <div style={{ fontSize: 13, color: "#888", marginBottom: 8 }}>
            Focus totale: <strong style={{ color: "#e8735a" }}>
              {Math.floor(totalFocus / 60)} min {totalFocus % 60} sec
            </strong>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {Object.entries(bySubject).map(([sub, dur]) => (
              <div key={sub} style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                <span style={{ color: "#ccc" }}>{sub}</span>
                <span style={{ color: "#e8735a" }}>{Math.floor(dur / 60)}m {dur % 60}s</span>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: 12, borderTop: "1px solid #1a1a1a", paddingTop: 10,
            maxHeight: 160, overflowY: "auto",
          }}>
            {[...today].reverse().map((s, i) => (
              <div key={i} style={{
                display: "flex", gap: 8, fontSize: 11, color: "#444",
                padding: "2px 0", alignItems: "center",
              }}>
                <span style={{ color: MODES[s.mode].color, minWidth: 20 }}>●</span>
                <span>{MODES[s.mode].label}</span>
                <span style={{ color: "#555" }}>— {s.subject || "—"}</span>
                <span style={{ marginLeft: "auto" }}>
                  {new Date(s.ts).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ─── App Principale ──────────────────────────────────────────
export default function PomodoroPlanner() {
  const [mode, setMode] = useState("focus");
  const [timeLeft, setTimeLeft] = useState(MODES.focus.duration);
  const [running, setRunning] = useState(false);
  const [pomCount, setPomCount] = useState(0);
  const [subjects, setSubjectsRaw] = useState(() => loadLS(LS_SUBJECTS, ["Matematica", "Italiano"]));
  const [activeSubject, setActiveSubject] = useState(() => loadLS(LS_SUBJECTS, ["Matematica"])[0] || "");
  const [sessions, setSessions] = useState(() => loadLS(LS_SESSIONS, []));
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);

  const setSubjects = (fn) => {
    setSubjectsRaw(prev => {
      const next = typeof fn === "function" ? fn(prev) : fn;
      saveLS(LS_SUBJECTS, next);
      return next;
    });
  };

  useEffect(() => { saveLS(LS_SESSIONS, sessions.slice(-200)); }, [sessions]);

  // Cambio modalità → reset timer
  const switchMode = useCallback((m) => {
    setMode(m);
    setTimeLeft(MODES[m].duration);
    setRunning(false);
    clearInterval(intervalRef.current);
  }, []);

  // Timer
  useEffect(() => {
    if (!running) { clearInterval(intervalRef.current); return; }
    startTimeRef.current = Date.now();
    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          beep();
          // Registra sessione
          const elapsed = MODES[mode].duration;
          setSessions(s => [...s, {
            ts: Date.now(), mode, subject: activeSubject, duration: elapsed,
          }]);
          if (mode === "focus") {
            setPomCount(c => c + 1);
            // Auto-switch alla pausa
            const next = (pomCount + 1) % 4 === 0 ? "longBreak" : "shortBreak";
            setTimeout(() => switchMode(next), 500);
          } else {
            setTimeout(() => switchMode("focus"), 500);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running, mode, activeSubject, pomCount, switchMode]);

  const toggle = () => setRunning(r => !r);
  const reset = () => { setTimeLeft(MODES[mode].duration); setRunning(false); };

  const pct = timeLeft / MODES[mode].duration;
  const col = MODES[mode].color;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Fira+Code:wght@300;400;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0c0c0c; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; }
      `}</style>

      <div style={{
        minHeight: "100vh", background: "#0c0c0c", color: "#e0e0e0",
        fontFamily: "'Fira Code', monospace", padding: "0 0 60px",
      }}>
        {/* Header */}
        <div style={{
          background: "#0f0f0f", borderBottom: "1px solid #1a1a1a",
          padding: "18px 24px", textAlign: "center",
        }}>
          <h1 style={{
            fontFamily: "'Libre Baskerville', serif", fontSize: 26,
            color: col, letterSpacing: -1, transition: "color .5s",
          }}>Studio Planner 🍅</h1>
          <p style={{ fontSize: 11, color: "#444", letterSpacing: 2, marginTop: 3 }}>
            TECNICA POMODORO • FOCUS • PROGRESSI
          </p>
        </div>

        <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 20px", display: "flex", gap: 20, flexWrap: "wrap" }}>
          {/* Colonna sinistra: Timer */}
          <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Mode switcher */}
            <div style={{
              display: "flex", gap: 6, background: "#111",
              borderRadius: 8, padding: 6,
            }}>
              {Object.entries(MODES).map(([k, v]) => (
                <button key={k} onClick={() => switchMode(k)} style={{
                  flex: 1, padding: "7px 0", borderRadius: 6, border: "none",
                  background: mode === k ? v.color : "transparent",
                  color: mode === k ? "#000" : "#555",
                  cursor: "pointer", fontSize: 11, fontFamily: "inherit", fontWeight: 700,
                  transition: "all .2s",
                }}>{v.label}</button>
              ))}
            </div>

            {/* Ring Timer */}
            <div style={{
              background: MODES[mode].bg, borderRadius: 12, padding: "20px 0 16px",
              textAlign: "center", border: `1px solid ${col}22`,
              transition: "background .5s, border-color .5s",
            }}>
              <div style={{ width: "70%", margin: "0 auto" }}>
                <Ring pct={pct} color={col}>
                  <div style={{
                    fontSize: 40, fontWeight: 600, color: col,
                    fontFamily: "'Fira Code', monospace", letterSpacing: -2,
                    transition: "color .5s",
                  }}>{secToStr(timeLeft)}</div>
                  <div style={{ fontSize: 12, color: "#555", marginTop: 4 }}>
                    {MODES[mode].label.toUpperCase()}
                  </div>
                </Ring>
              </div>

              {/* Pomodori */}
              <div style={{ display: "flex", justifyContent: "center", gap: 6, margin: "10px 0 16px" }}>
                {Array.from({ length: 4 }).map((_, i) => (
                  <span key={i} style={{
                    fontSize: 20, opacity: i < (pomCount % 4) ? 1 : 0.2,
                    filter: i < (pomCount % 4) ? "none" : "grayscale(1)",
                  }}>🍅</span>
                ))}
              </div>

              {/* Controlli */}
              <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
                <button onClick={toggle} style={{
                  background: col, color: "#000", border: "none",
                  borderRadius: 50, width: 56, height: 56,
                  fontSize: 22, cursor: "pointer", fontWeight: 900, transition: "background .5s",
                }}>
                  {running ? "⏸" : "▶"}
                </button>
                <button onClick={reset} style={{
                  background: "#1a1a1a", color: "#666", border: "1px solid #2a2a2a",
                  borderRadius: 50, width: 44, height: 44, fontSize: 18,
                  cursor: "pointer", alignSelf: "center",
                }}>↺</button>
              </div>

              <p style={{ fontSize: 11, color: "#444", marginTop: 14 }}>
                Pomodori totali oggi: <strong style={{ color: "#888" }}>{pomCount}</strong>
              </p>
            </div>

            {/* Materia attiva */}
            <div style={{
              background: "#111", border: "1px solid #1e1e1e", borderRadius: 8, padding: "10px 14px",
              fontSize: 13, display: "flex", alignItems: "center", gap: 8,
            }}>
              <span style={{ color: "#555" }}>Studio:</span>
              <strong style={{ color: col }}>{activeSubject || "—"}</strong>
            </div>
          </div>

          {/* Colonna destra */}
          <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: 16 }}>
            <SubjectManager
              subjects={subjects} setSubjects={setSubjects}
              active={activeSubject} setActive={setActiveSubject}
            />
            <SessionLog sessions={sessions} />
          </div>
        </div>

        {/* Tips */}
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 20px" }}>
          <div style={{
            background: "#0f0f0f", border: "1px solid #1a1a1a", borderRadius: 8, padding: 14,
            fontSize: 11, color: "#444", lineHeight: 1.9,
          }}>
            💡 <strong style={{ color: "#666" }}>Come funziona:</strong> Lavora 25 min, poi pausa breve 5 min.
            Ogni 4 pomodori prendi una pausa lunga di 15 min.
            Il timer si auto-alterna. Suona al completamento.
          </div>
        </div>

        {/* Privacy Footer */}
        <div style={{
          maxWidth: 760, margin: "24px auto 0", padding: "12px 20px",
          borderTop: "1px solid #111", fontSize: 10, color: "#252525", textAlign: "center", lineHeight: 1.8,
        }}>
          🔒 PRIVACY: Sessioni salvate solo in locale (localStorage). Nessun server. Nessun tracking.
          <br />MIT License • Open Source • Disclaimer: Pomodoro® è un marchio registrato di Francesco Cirillo.
        </div>
      </div>
    </>
  );
}
