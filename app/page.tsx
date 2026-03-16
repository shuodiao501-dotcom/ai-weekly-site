import { reports } from "@/data/reports";

export default function HomePage() {
  const latest = reports[0];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: 40 }}>
        <h1 style={{ fontSize: 64 }}>AI Weekly</h1>

        <p style={{ fontSize: 22, color: "#94a3b8" }}>
          AI产业研究周报
        </p>

        <div style={{ marginTop: 60 }}>
          <h2>最新一期</h2>

          <a
            href={`/reports/${latest.slug}`}
            style={{
              display: "block",
              marginTop: 20,
              padding: 30,
              borderRadius: 20,
              border: "1px solid #334155",
              textDecoration: "none",
              color: "white",
            }}
          >
            <div style={{ color: "#60a5fa" }}>{latest.weekLabel}</div>

            <h3 style={{ fontSize: 32 }}>{latest.title}</h3>

            <p style={{ color: "#94a3b8" }}>{latest.summary}</p>
          </a>
        </div>

        <div style={{ marginTop: 80 }}>
          <a href="/reports">查看全部周报 →</a>
        </div>
      </div>
    </main>
  );
}