import { reports } from "@/data/reports";
import { notFound } from "next/navigation";

export default function ReportPage({ params }: any) {
  const report = reports.find((r) => r.slug === params.slug);

  if (!report) return notFound();

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: 40,
          display: "grid",
          gridTemplateColumns: "250px 1fr",
          gap: 60,
        }}
      >
        {/* 左侧目录 */}
        <div style={{ position: "sticky", top: 40, height: "fit-content" }}>
          <h3 style={{ fontSize: 16, color: "#60a5fa" }}>目录</h3>

          {report.sections.map((section) => (
            <div key={section.name} style={{ marginTop: 12 }}>
              <a
                href={`#${section.name}`}
                style={{
                  textDecoration: "none",
                  color: "#94a3b8",
                  fontSize: 14,
                }}
              >
                {section.name}
              </a>
            </div>
          ))}
        </div>

        {/* 右侧正文 */}
        <div>
          <div style={{ color: "#60a5fa" }}>{report.weekLabel}</div>

          <h1 style={{ fontSize: 48 }}>{report.title}</h1>

          <p style={{ fontSize: 20, color: "#94a3b8" }}>
            {report.subtitle}
          </p>

          {/* 标签 */}
          <div style={{ marginTop: 20 }}>
            {report.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  marginRight: 10,
                  padding: "6px 12px",
                  borderRadius: 20,
                  background: "#1e293b",
                  fontSize: 12,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* summary */}
          <p style={{ marginTop: 30, fontSize: 18 }}>{report.summary}</p>

          {/* 核心观点 */}
          <div style={{ marginTop: 40 }}>
            <h2>核心观点</h2>

            <ul>
              {report.keyTakeaways.map((item) => (
                <li key={item} style={{ marginBottom: 10 }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* sections */}
          {report.sections.map((section) => (
            <div
              key={section.name}
              id={section.name}
              style={{ marginTop: 50 }}
            >
              <h2 style={{ fontSize: 30 }}>{section.name}</h2>

              {section.intro && (
                <p style={{ color: "#94a3b8" }}>{section.intro}</p>
              )}

              {section.items.map((item) => (
                <div key={item.title} style={{ marginTop: 25 }}>
                  <h3>{item.title}</h3>

                  <p style={{ color: "#cbd5f5" }}>{item.content}</p>

                  {item.note && (
                    <p style={{ color: "#94a3b8" }}>解读：{item.note}</p>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}