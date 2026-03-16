import { reports } from "@/data/reports";

export default function ReportsPage() {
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
        <h1 style={{ fontSize: 56 }}>AI行业周报</h1>

        <p style={{ color: "#94a3b8", marginTop: 10 }}>
          每周跟踪AI产业趋势
        </p>

        <div
          style={{
            marginTop: 40,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 30,
          }}
        >
          {reports.map((report) => (
            <a
              key={report.slug}
              href={`/reports/${report.slug}`}
              style={{
                padding: 30,
                borderRadius: 20,
                border: "1px solid #334155",
                textDecoration: "none",
                color: "white",
              }}
            >
              <div style={{ color: "#60a5fa" }}>{report.weekLabel}</div>

              <h2 style={{ marginTop: 10 }}>{report.title}</h2>

              <p style={{ marginTop: 10, color: "#94a3b8" }}>
                {report.summary}
              </p>

              <div style={{ marginTop: 15 }}>
                {report.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      marginRight: 10,
                      padding: "5px 10px",
                      borderRadius: 20,
                      background: "#1e293b",
                      fontSize: 12,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}