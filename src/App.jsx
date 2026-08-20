import React, { useState, useRef } from "react";

// ---- EDIT THIS ----
const YOUR_NAME = "Me";
// --------------------

const PAPER = "#F5F1E5";
const INK = "#22303C";
const RED = "#B23A2E";
const MUTED = "#6B6558";
const TAN = "#D8C79D";
const TAN2 = "#D3C296";

function FriendshipArt({ variant = "wave" }) {
  // Simple original flat illustration, no external assets.
  return (
    <svg viewBox="0 0 260 160" width="100%" height="auto" style={{ maxWidth: "320px" }} aria-hidden="true">
      <ellipse cx="130" cy="148" rx="100" ry="10" fill="#E3D6AE" />
      {/* left figure */}
      <circle cx="88" cy="58" r="22" fill="#F2C29A" />
      <rect x="66" y="80" width="44" height="58" rx="16" fill={RED} />
      {/* right figure */}
      <circle cx="172" cy="58" r="22" fill="#E3A87A" />
      <rect x="150" y="80" width="44" height="58" rx="16" fill={INK} />

      {variant === "wave" ? (
        <>
          {/* waving arm */}
          <path d="M108 96 C128 80, 140 80, 150 96" stroke={INK} strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M60 92 C46 78, 40 62, 46 50" stroke={RED} strokeWidth="8" fill="none" strokeLinecap="round" />
          <text x="130" y="24" textAnchor="middle" fontSize="20">👋</text>
        </>
      ) : (
        <>
          {/* fist bump */}
          <path d="M108 100 L128 96" stroke={RED} strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M152 100 L132 96" stroke={INK} strokeWidth="10" fill="none" strokeLinecap="round" />
          <circle cx="130" cy="96" r="9" fill="#E3D6AE" />
          <text x="130" y="30" textAnchor="middle" fontSize="22">✨</text>
        </>
      )}
    </svg>
  );
}

function Stamp({ text, rotate = -12, style = {} }) {
  return (
    <div
      aria-hidden="true"
      style={{
        display: "inline-block",
        fontFamily: "'Special Elite', monospace",
        fontWeight: 700,
        fontSize: "14px",
        letterSpacing: "0.1em",
        color: RED,
        border: `3px solid ${RED}`,
        borderRadius: "4px",
        padding: "7px 12px",
        transform: `rotate(${rotate}deg)`,
        opacity: 0.85,
        userSelect: "none",
        ...style,
      }}
    >
      {text}
    </div>
  );
}

function Page({ children }) {
  return (
    <div
      style={{
        background: PAPER,
        border: "1px solid #8A7C55",
        borderRadius: "8px",
        boxShadow: "0 8px 24px rgba(34,48,60,0.18)",
        padding: "40px 34px 44px",
        position: "relative",
        minHeight: "480px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {children}
    </div>
  );
}

function StepDots({ step }) {
  return (
    <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginBottom: "18px" }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: i === step ? RED : "#C9B98C",
            transition: "background 0.2s ease",
          }}
        />
      ))}
    </div>
  );
}

function AskPage({ onYes }) {
  const zoneRef = useRef(null);
  const [noPos, setNoPos] = useState({ top: "60%", left: "62%" });

  const dodge = () => {
    const zone = zoneRef.current;
    if (!zone) return;
    const w = zone.offsetWidth;
    const h = zone.offsetHeight;
    const btnW = 120;
    const btnH = 48;
    const maxLeft = Math.max(w - btnW, 10);
    const maxTop = Math.max(h - btnH, 10);
    const left = Math.random() * maxLeft;
    const top = Math.random() * maxTop;
    setNoPos({ top: `${top}px`, left: `${left}px` });
  };

  return (
    <Page>
      <div
        style={{
          fontFamily: "'Special Elite', monospace",
          fontSize: "12px",
          letterSpacing: "0.14em",
          color: MUTED,
          marginBottom: "10px",
        }}
      >
        AN IMPORTANT QUESTION
      </div>
      <FriendshipArt variant="wave" />
      <h1
        style={{
          fontFamily: "'Special Elite', monospace",
          fontSize: "clamp(24px, 5vw, 36px)",
          color: INK,
          margin: "18px 0 28px",
          lineHeight: 1.25,
        }}
      >
        Will you be my friend?
      </h1>

      <div
        ref={zoneRef}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "420px",
          height: "170px",
        }}
      >
        <button
          onClick={onYes}
          style={{
            position: "absolute",
            top: "60%",
            left: "20%",
            transform: "translate(-50%, -50%)",
            fontFamily: "'Special Elite', monospace",
            fontSize: "15px",
            letterSpacing: "0.05em",
            background: INK,
            color: PAPER,
            border: "none",
            padding: "13px 26px",
            borderRadius: "4px",
            cursor: "pointer",
            zIndex: 2,
          }}
        >
          Yes
        </button>
        <button
          onMouseEnter={dodge}
          onTouchStart={dodge}
          onClick={dodge}
          style={{
            position: "absolute",
            top: noPos.top,
            left: noPos.left,
            fontFamily: "'Special Elite', monospace",
            fontSize: "15px",
            letterSpacing: "0.05em",
            background: "transparent",
            color: RED,
            border: `1px solid ${RED}`,
            padding: "13px 26px",
            borderRadius: "4px",
            cursor: "pointer",
            transition: "top 0.18s ease, left 0.18s ease",
            zIndex: 1,
          }}
        >
          No
        </button>
      </div>
    </Page>
  );
}

const TERMS = [
  "You agree to reply to memes within 24 hours of receipt.",
  "Random voice notes at inconvenient hours are hereby pre-approved.",
  "Food-sharing clause: if you have snacks, I have snacks.",
  "You waive the right to be normal about inside jokes.",
  "This friendship auto-renews. There is no cancellation policy.",
];

function TermsPage({ onAgree }) {
  const [disagreeStage, setDisagreeStage] = useState(0);
  // 0: "I Disagree", 1: "Think Again", 2: "Soch Lo", 3: hidden

  const disagreeLabels = ["I Disagree", "Think Again", "Soch Lo"];
  const agreeScale = [1, 1.12, 1.3, 1.3][disagreeStage];

  const handleDisagreeClick = () => {
    setDisagreeStage((s) => Math.min(s + 1, 3));
  };

  return (
    <Page>
      <div
        style={{
          fontFamily: "'Special Elite', monospace",
          fontSize: "12px",
          letterSpacing: "0.14em",
          color: MUTED,
          marginBottom: "10px",
        }}
      >
        TERMS &amp; CONDITIONS OF FRIENDSHIP
      </div>
      <h1
        style={{
          fontFamily: "'Special Elite', monospace",
          fontSize: "clamp(20px, 4vw, 28px)",
          color: INK,
          margin: "0 0 20px",
        }}
      >
        Please Read Carefully
      </h1>

      <ul
        style={{
          textAlign: "left",
          fontFamily: "'Libre Baskerville', serif",
          fontSize: "15px",
          lineHeight: 1.8,
          color: "#33322C",
          maxWidth: "440px",
          margin: "0 0 26px",
          paddingLeft: "22px",
        }}
      >
        {TERMS.map((t, i) => (
          <li key={i} style={{ marginBottom: "6px" }}>
            {t}
          </li>
        ))}
      </ul>

      <div style={{ display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap", justifyContent: "center" }}>
        <button
          onClick={onAgree}
          style={{
            fontFamily: "'Special Elite', monospace",
            fontSize: "15px",
            letterSpacing: "0.05em",
            background: INK,
            color: PAPER,
            border: "none",
            padding: "14px 24px",
            borderRadius: "4px",
            cursor: "pointer",
            transform: `scale(${agreeScale})`,
            transition: "transform 0.25s ease",
          }}
        >
          I Agree
        </button>

        {disagreeStage < 3 && (
          <button
            onClick={handleDisagreeClick}
            style={{
              fontFamily: "'Special Elite', monospace",
              fontSize: "15px",
              letterSpacing: "0.05em",
              background: "transparent",
              color: RED,
              border: `1px solid ${RED}`,
              padding: "14px 24px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {disagreeLabels[disagreeStage]}
          </button>
        )}
      </div>

      {disagreeStage === 3 && (
        <div
          style={{
            marginTop: "14px",
            fontFamily: "'Special Elite', monospace",
            fontSize: "13px",
            letterSpacing: "0.05em",
            color: MUTED,
          }}
        >
          this is your only option
        </div>
      )}
    </Page>
  );
}

function CelebratePage() {
  return (
    <Page>
      <div
        style={{
          fontFamily: "'Special Elite', monospace",
          fontSize: "12px",
          letterSpacing: "0.14em",
          color: MUTED,
          marginBottom: "10px",
        }}
      >
        CASE CLOSED
      </div>
      <h1
        style={{
          fontFamily: "'Special Elite', monospace",
          fontSize: "clamp(22px, 5vw, 32px)",
          color: INK,
          margin: "0 0 18px",
          lineHeight: 1.3,
        }}
      >
        I knew you'd become my friend.
      </h1>
      <FriendshipArt variant="bump" />
      <Stamp text="OFFICIALLY FRIENDS" rotate={-6} style={{ marginTop: "20px" }} />
    </Page>
  );
}

export default function FriendshipSite() {
  const [step, setStep] = useState(0);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `repeating-linear-gradient(135deg, ${TAN}, ${TAN} 22px, ${TAN2} 22px, ${TAN2} 44px)`,
        padding: "40px 20px 60px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=Libre+Baskerville:ital@0;1&display=swap');
        * { box-sizing: border-box; }
        button:focus { outline: 2px solid ${RED}; outline-offset: 2px; }
      `}</style>
      <div style={{ width: "100%", maxWidth: "540px" }}>
        <StepDots step={step} />
        {step === 0 && <AskPage onYes={() => setStep(1)} />}
        {step === 1 && <TermsPage onAgree={() => setStep(2)} />}
        {step === 2 && <CelebratePage />}
      </div>
    </div>
  );
}
