"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { SYSTEM_PROMPT } from "./prompt";

export default function Home() {
  const [priorities, setPriorities] = useState("");
  const [application, setApplication] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit() {
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priorities, application }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed.");
      setOutput(data.output);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  const canSubmit = priorities.trim() && application.trim() && !loading;

  return (
    <main
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "64px 24px 96px",
      }}
    >
      <header style={{ marginBottom: 40 }}>
        <h1
          style={{
            fontSize: 36,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            margin: 0,
            marginBottom: 12,
          }}
        >
          First Read
        </h1>
        <p style={{ margin: 0, color: "#4a4a45", maxWidth: 560 }}>
          A small prototype exploring what trust-aware AI assistance could look
          like inside grant management software. This tool reads a grant
          application against a funder's stated priorities and produces a
          structured pre-read for a human reviewer. Every claim cites a source
          sentence. The model declares its own uncertainty. It does not score,
          rank, or recommend a funding decision. That stays with the reviewer,
          where it belongs.
        </p>
      </header>

      <section style={{ marginBottom: 28 }}>
        <label style={labelStyle}>Funder priorities</label>
        <p style={hintStyle}>
          The funder's mission, focus areas, and what they want to fund.
        </p>
        <textarea
          value={priorities}
          onChange={(e) => setPriorities(e.target.value)}
          placeholder="e.g. We support early-stage food security programs in rural Montana..."
          rows={5}
          style={textareaStyle}
        />
      </section>

      <section style={{ marginBottom: 28 }}>
        <label style={labelStyle}>Grant application</label>
        <p style={hintStyle}>The application text.</p>
        <textarea
          value={application}
          onChange={(e) => setApplication(e.target.value)}
          placeholder="Paste the application here."
          rows={14}
          style={textareaStyle}
        />
      </section>

      <button
        onClick={handleSubmit}
        disabled={!canSubmit}
        style={{
          padding: "12px 24px",
          background: canSubmit ? "#1a1a1a" : "#bcbcb6",
          color: "white",
          border: "none",
          borderRadius: 2,
          fontSize: 16,
          cursor: canSubmit ? "pointer" : "not-allowed",
          letterSpacing: "0.01em",
        }}
      >
        {loading ? "Reading…" : "Generate pre-read"}
      </button>

      {error && (
        <p style={{ color: "#a02020", marginTop: 20, fontSize: 15 }}>
          {error}
        </p>
      )}

      {output && (
        <section
          style={{
            marginTop: 48,
            padding: "32px 40px",
            background: "white",
            border: "1px solid #e5e5dc",
            borderRadius: 4,
            fontSize: 16,
            lineHeight: 1.65,
            color: "#1a1a1a",
          }}
        >
          <ReactMarkdown components={markdownComponents}>{output}</ReactMarkdown>
        </section>
      )}

      <details style={{ marginTop: 64, color: "#5a5a55" }}>
        <summary
          style={{
            cursor: "pointer",
            fontWeight: 500,
            fontSize: 15,
            userSelect: "none",
          }}
        >
          System prompt (visible by design)
        </summary>
        <pre
          style={{
            whiteSpace: "pre-wrap",
            fontFamily:
              "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            fontSize: 13,
            marginTop: 16,
            padding: 20,
            background: "#f0f0e8",
            border: "1px solid #e5e5dc",
            borderRadius: 4,
            lineHeight: 1.5,
          }}
        >
          {SYSTEM_PROMPT}
        </pre>
      </details>

      <footer
        style={{
          marginTop: 64,
          paddingTop: 24,
          borderTop: "1px solid #e5e5dc",
          fontSize: 14,
          color: "#7a7a72",
        }}
      >
        Built with the Claude API. Not affiliated with any grantmaking
        organization. — Leela
      </footer>
    </main>
  );
}

const labelStyle = {
  display: "block",
  fontWeight: 500,
  fontSize: 15,
  letterSpacing: "0.02em",
  textTransform: "uppercase",
  color: "#3a3a35",
  marginBottom: 4,
};

const hintStyle = {
  margin: 0,
  marginBottom: 10,
  fontSize: 14,
  color: "#7a7a72",
  fontStyle: "italic",
};

const textareaStyle = {
  width: "100%",
  padding: "14px 16px",
  border: "1px solid #d5d5cc",
  borderRadius: 2,
  background: "white",
  resize: "vertical",
  outline: "none",
};

const markdownComponents = {
  h1: ({ children }) => (
    <h2 style={{ fontSize: 22, fontWeight: 600, margin: "32px 0 12px", letterSpacing: "-0.005em" }}>
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h3
      style={{
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color: "#5a5a55",
        margin: "28px 0 10px",
        paddingBottom: 6,
        borderBottom: "1px solid #ececdf",
      }}
    >
      {children}
    </h3>
  ),
  h3: ({ children }) => (
    <h4 style={{ fontSize: 15, fontWeight: 600, margin: "20px 0 6px" }}>{children}</h4>
  ),
  p: ({ children }) => (
    <p style={{ margin: "0 0 14px" }}>{children}</p>
  ),
  ul: ({ children }) => (
    <ul style={{ margin: "0 0 14px", paddingLeft: 22 }}>{children}</ul>
  ),
  ol: ({ children }) => (
    <ol style={{ margin: "0 0 14px", paddingLeft: 22 }}>{children}</ol>
  ),
  li: ({ children }) => (
    <li style={{ margin: "4px 0" }}>{children}</li>
  ),
  blockquote: ({ children }) => (
    <blockquote
      style={{
        margin: "10px 0 14px",
        padding: "8px 16px",
        borderLeft: "3px solid #c8c8bc",
        background: "#faf9f3",
        color: "#3a3a35",
        fontStyle: "italic",
      }}
    >
      {children}
    </blockquote>
  ),
  strong: ({ children }) => (
    <strong style={{ fontWeight: 600, color: "#1a1a1a" }}>{children}</strong>
  ),
  em: ({ children }) => <em style={{ fontStyle: "italic" }}>{children}</em>,
  code: ({ children }) => (
    <code
      style={{
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        fontSize: "0.92em",
        background: "#f0f0e8",
        padding: "1px 5px",
        borderRadius: 3,
      }}
    >
      {children}
    </code>
  ),
  hr: () => (
    <hr style={{ border: "none", borderTop: "1px solid #ececdf", margin: "24px 0" }} />
  ),
};
