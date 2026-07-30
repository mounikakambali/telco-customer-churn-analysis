const pptxgen = require("pptxgenjs");

// ---------------------------------------------------------------
// Palette: "Ocean Gradient" — deep blue / teal / midnight
// ---------------------------------------------------------------
const NAVY = "21295C";
const DEEP = "065A82";
const TEAL = "1C7293";
const ICE = "EAF4F4";
const WHITE = "FFFFFF";
const CORAL = "E63946";
const AMBER = "F4A261";
const GREEN = "2A9D8F";
const DARK_TEXT = "1B1B1B";
const MUTED = "5C6B73";

let pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.3 x 7.5

const FONT = "Calibri";
const FONT_HEAD = "Cambria";

function titleSlide() {
  const s = pres.addSlide();
  s.background = { color: NAVY };
  s.addShape("rect", { x: 0, y: 4.55, w: 13.33, h: 2.95, fill: { color: DEEP, transparency: 40 } });
  s.addText("TELCO CUSTOMER CHURN ANALYSIS", {
    x: 0.8, y: 2.1, w: 11.7, h: 1.1, fontFace: FONT_HEAD, fontSize: 40, bold: true, color: WHITE, align: "left",
  });
  s.addText("An End-to-End Data Analyst Portfolio Project", {
    x: 0.8, y: 3.05, w: 11, h: 0.6, fontFace: FONT, fontSize: 20, color: ICE, align: "left",
  });
  s.addText([
    { text: "7,043 Real Customers   ", options: { bold: true, color: GREEN } },
    { text: "|   ", options: { color: MUTED } },
    { text: "40 SQL Queries   ", options: { bold: true, color: AMBER } },
    { text: "|   ", options: { color: MUTED } },
    { text: "26 Insights   ", options: { bold: true, color: CORAL } },
    { text: "|   ", options: { color: MUTED } },
    { text: "15 Recommendations", options: { bold: true, color: WHITE } },
  ], { x: 0.8, y: 5.1, w: 11.5, h: 0.5, fontFace: FONT, fontSize: 15, align: "left" });
  s.addText("Python  •  SQL  •  Power BI  |  Dataset: IBM Telco Customer Churn", {
    x: 0.8, y: 6.85, w: 10, h: 0.4, fontFace: FONT, fontSize: 12, color: ICE, italic: true,
  });
}

function sectionHeader(s, kicker, title) {
  s.addText(kicker.toUpperCase(), { x: 0.6, y: 0.4, w: 8, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: TEAL, charSpacing: 2 });
  s.addText(title, { x: 0.6, y: 0.7, w: 12, h: 0.7, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: NAVY });
}

function statCard(s, x, y, w, h, value, label, color) {
  s.addShape("roundRect", { x, y, w, h, rectRadius: 0.08, fill: { color: ICE }, line: { color: color, width: 1.25 }, shadow: { type: "outer", color: "888888", opacity: 0.25, blur: 4, offset: 2, angle: 90 } });
  s.addText(value, { x, y: y + 0.12, w, h: h - 0.55, align: "center", fontFace: FONT_HEAD, fontSize: 30, bold: true, color });
  s.addText(label, { x: x + 0.1, y: y + h - 0.42, w: w - 0.2, h: 0.35, align: "center", fontFace: FONT, fontSize: 11, color: MUTED });
}

// ================= SLIDE 2: Business Problem =================
function slideProblem() {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  sectionHeader(s, "01 — Business Problem", "A Telecom Provider Is Losing 1 in 4 Customers");
  s.addText(
    "A telecommunications provider offering phone, internet (DSL/Fiber), and add-on services on month-to-month, one-year, and two-year contracts is experiencing sustained customer churn that is eroding recurring revenue faster than new acquisition can offset.",
    { x: 0.6, y: 1.65, w: 7.1, h: 1.3, fontFace: FONT, fontSize: 14, color: DARK_TEXT, valign: "top" }
  );
  s.addText("Objectives", { x: 0.6, y: 3.05, w: 5, h: 0.4, fontFace: FONT_HEAD, fontSize: 16, bold: true, color: NAVY });
  const objs = [
    "Quantify the scale and revenue impact of churn",
    "Identify the strongest churn drivers across contract, billing, and service dimensions",
    "Translate findings into a prioritized, ROI-ranked retention roadmap",
  ];
  s.addText(objs.map((t, i) => ({ text: t, options: { bullet: { code: "25CF" }, color: DARK_TEXT, fontSize: 13, breakLine: i < objs.length - 1, paraSpaceAfter: 8 } })),
    { x: 0.6, y: 3.5, w: 7.1, h: 2.0, fontFace: FONT });

  statCard(s, 8.15, 1.65, 2.3, 1.5, "26.5%", "Overall Churn Rate", CORAL);
  statCard(s, 10.6, 1.65, 2.3, 1.5, "$139K", "Monthly Revenue at Risk", AMBER);
  statCard(s, 8.15, 3.35, 2.3, 1.5, "7,043", "Customers Analyzed", TEAL);
  statCard(s, 10.6, 3.35, 2.3, 1.5, "15", "Ranked Recommendations", GREEN);

  s.addShape("roundRect", { x: 8.15, y: 5.1, w: 4.75, h: 1.65, rectRadius: 0.08, fill: { color: NAVY } });
  s.addText("Expected Business Impact", { x: 8.4, y: 5.25, w: 4.3, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: GREEN });
  s.addText("A 5-10 point churn reduction in the highest-risk segment alone protects tens of thousands in monthly recurring revenue.", { x: 8.4, y: 5.6, w: 4.3, h: 1.05, fontFace: FONT, fontSize: 11.5, color: ICE });
}

// ================= SLIDE 3: Dataset =================
function slideDataset() {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  sectionHeader(s, "02 — Dataset", "IBM Telco Customer Churn (Industry Benchmark)");

  const rows = [
    [{ text: "Attribute", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Detail", options: { bold: true, color: WHITE, fill: { color: NAVY } } }],
    ["Source", "IBM Sample Data Sets (Kaggle mirror: blastchar/telco-customer-churn)"],
    ["Records", "7,043 customers"],
    ["Raw Features", "21 columns → 28 after feature engineering"],
    ["Target Variable", "Churn (Yes/No)"],
    ["Data Quality", "0 duplicates · 11 imputed blanks (verified tenure=0) · 0 IQR outliers"],
  ];
  s.addTable(rows, {
    x: 0.6, y: 1.7, w: 7.0, colW: [2.2, 4.8],
    fontFace: FONT, fontSize: 12.5, color: DARK_TEXT,
    border: { type: "solid", color: "D9E2E5", pt: 1 },
    autoPage: false, valign: "middle", rowH: 0.55,
  });

  s.addText("Engineered Features", { x: 0.6, y: 5.15, w: 6, h: 0.35, fontFace: FONT_HEAD, fontSize: 15, bold: true, color: NAVY });
  const feats = ["TenureGroup", "ChargeTier", "NumAddOnServices", "ARPU", "HighRiskProfile", "ValueSegment (quartile)"];
  s.addText(feats.map((t, i) => ({ text: t, options: { bullet: { code: "25B8" }, breakLine: i < feats.length - 1, paraSpaceAfter: 4 } })),
    { x: 0.6, y: 5.55, w: 6.5, h: 1.6, fontFace: FONT, fontSize: 12, color: DARK_TEXT });

  s.addShape("roundRect", { x: 8.0, y: 1.7, w: 4.9, h: 5.3, rectRadius: 0.08, fill: { color: ICE } });
  s.addText("Cleaning Decision", { x: 8.25, y: 1.9, w: 4.4, h: 0.35, fontFace: FONT, fontSize: 13, bold: true, color: TEAL });
  s.addText("TotalCharges was stored as text with 11 blank values. Verified all 11 belonged to customers with tenure = 0 (brand-new accounts) — imputed to $0 rather than dropped, preserving the full 7,043-customer base.",
    { x: 8.25, y: 2.3, w: 4.4, h: 1.7, fontFace: FONT, fontSize: 12.5, color: DARK_TEXT });
  s.addShape("line", { x: 8.25, y: 4.15, w: 4.4, h: 0, line: { color: "C9D6D9", width: 1 } });
  s.addText("Why This Dataset", { x: 8.25, y: 4.35, w: 4.4, h: 0.35, fontFace: FONT, fontSize: 13, bold: true, color: TEAL });
  s.addText("A well-known, industry-standard churn benchmark — realistic enough for genuine insight, clean enough to demonstrate rigorous, real methodology rather than synthetic data.",
    { x: 8.25, y: 4.75, w: 4.4, h: 2.0, fontFace: FONT, fontSize: 12.5, color: DARK_TEXT });
}

// ================= SLIDE 4: EDA =================
function slideEDA() {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  sectionHeader(s, "03 — Exploratory Data Analysis", "Correlation & Distribution Findings");

  s.addImage({ path: "../dashboard_images/07_correlation_heatmap.png", x: 0.6, y: 1.65, w: 5.6, h: 4.9 });

  s.addText("Numeric correlation with churn", { x: 6.5, y: 1.7, w: 6.2, h: 0.35, fontFace: FONT_HEAD, fontSize: 15, bold: true, color: NAVY });
  const corrRows = [
    [{ text: "Feature", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Correlation (r)", options: { bold: true, color: WHITE, fill: { color: NAVY } } }],
    ["tenure", "-0.352  (strongest)"],
    ["TotalCharges", "-0.198"],
    ["NumAddOnServices", "-0.088"],
    ["MonthlyCharges", "+0.193"],
  ];
  s.addTable(corrRows, { x: 6.5, y: 2.15, w: 6.2, colW: [3.4, 2.8], fontFace: FONT, fontSize: 12.5, border: { type: "solid", color: "D9E2E5", pt: 1 }, rowH: 0.5 });

  s.addText("Key EDA takeaway: tenure is the strongest single numeric predictor of churn — new customers are consistently at highest risk, while long-tenured customers rarely leave.",
    { x: 6.5, y: 4.65, w: 6.2, h: 1.0, fontFace: FONT, fontSize: 13, italic: true, color: MUTED });
  s.addText("0 duplicate rows · 0 statistical outliers (IQR) · 11 imputed nulls, fully verified", { x: 6.5, y: 5.75, w: 6.2, h: 0.5, fontFace: FONT, fontSize: 11.5, color: TEAL, bold: true });
}

// ================= SLIDE 5: Python Analysis =================
function slidePython() {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  sectionHeader(s, "04 — Python Analysis", "Cleaning, Feature Engineering & Visualization");

  const cols = [
    { h: "Cleaning", items: ["Missing value audit", "Type coercion (TotalCharges)", "Duplicate detection", "IQR outlier detection"], color: DEEP },
    { h: "Feature Engineering", items: ["TenureGroup buckets", "NumAddOnServices count", "ARPU (revenue/tenure)", "ValueSegment quartiles"], color: TEAL },
    { h: "Visualization", items: ["10 charts generated", "Churn distributions", "Correlation heatmap", "Segment comparisons"], color: GREEN },
  ];
  const colW = 3.95;
  cols.forEach((c, i) => {
    const x = 0.6 + i * (colW + 0.25);
    s.addShape("roundRect", { x, y: 1.7, w: colW, h: 3.1, rectRadius: 0.08, fill: { color: ICE } });
    s.addShape("roundRect", { x: x + 0.25, y: 1.95, w: 0.5, h: 0.5, rectRadius: 0.25, fill: { color: c.color } });
    s.addText(String(i + 1), { x: x + 0.25, y: 1.95, w: 0.5, h: 0.5, align: "center", valign: "middle", fontFace: FONT_HEAD, bold: true, color: WHITE, fontSize: 16 });
    s.addText(c.h, { x: x + 0.9, y: 2.0, w: colW - 1.1, h: 0.45, fontFace: FONT_HEAD, fontSize: 15, bold: true, color: NAVY, valign: "middle" });
    s.addText(c.items.map((t, j) => ({ text: t, options: { bullet: { code: "2022" }, breakLine: j < c.items.length - 1, paraSpaceAfter: 6, fontSize: 12 } })),
      { x: x + 0.3, y: 2.65, w: colW - 0.6, h: 2.0, fontFace: FONT, color: DARK_TEXT });
  });

  s.addShape("roundRect", { x: 0.6, y: 5.05, w: 12.1, h: 1.9, rectRadius: 0.08, fill: { color: NAVY } });
  s.addText("Production-Quality Standard", { x: 0.9, y: 5.25, w: 5, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: GREEN });
  s.addText("notebooks/01_data_cleaning_eda.py — PEP-8 compliant, fully modular (load / clean / engineer / audit / visualize functions), every function documented with a docstring, every step commented.",
    { x: 0.9, y: 5.6, w: 11.5, h: 1.2, fontFace: FONT, fontSize: 13, color: ICE });
}

// ================= SLIDE 6: SQL Analysis =================
function slideSQL() {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  sectionHeader(s, "05 — SQL Analysis", "40 Business Queries on a Star Schema");

  s.addText("fact_customers  +  dim_contract, dim_payment_method, dim_internet_service", {
    x: 0.6, y: 1.6, w: 8, h: 0.35, fontFace: FONT, fontSize: 12.5, italic: true, color: MUTED,
  });

  const techs = ["JOIN", "GROUP BY", "CASE", "CTE", "Window Fn", "Ranking", "Date Fn", "Subquery"];
  techs.forEach((t, i) => {
    const x = 0.6 + (i % 4) * 3.0;
    const y = 2.1 + Math.floor(i / 4) * 0.7;
    s.addShape("roundRect", { x, y, w: 2.75, h: 0.5, rectRadius: 0.25, fill: { color: TEAL } });
    s.addText(t, { x, y, w: 2.75, h: 0.5, align: "center", valign: "middle", fontFace: FONT, fontSize: 12.5, bold: true, color: WHITE });
  });

  s.addText("Headline finding", { x: 0.6, y: 3.75, w: 5, h: 0.35, fontFace: FONT_HEAD, fontSize: 15, bold: true, color: NAVY });
  const rows = [
    [{ text: "Contract", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Customers", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Churn Rate", options: { bold: true, color: WHITE, fill: { color: NAVY } } }],
    ["Month-to-month", "3,875", { text: "42.71%", options: { color: CORAL, bold: true } }],
    ["One year", "1,473", "11.27%"],
    ["Two year", "1,695", { text: "2.83%", options: { color: GREEN, bold: true } }],
  ];
  s.addTable(rows, { x: 0.6, y: 4.15, w: 6.6, colW: [2.6, 2.0, 2.0], fontFace: FONT, fontSize: 12.5, border: { type: "solid", color: "D9E2E5", pt: 1 }, rowH: 0.5 });

  s.addShape("roundRect", { x: 7.6, y: 1.6, w: 5.15, h: 5.4, rectRadius: 0.08, fill: { color: ICE } });
  s.addText("Sample Query", { x: 7.85, y: 1.8, w: 4.6, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: TEAL });
  s.addText(
`SELECT Contract, COUNT(*) AS customers,
  SUM(ChurnFlag) AS churned,
  ROUND(100.0*SUM(ChurnFlag)
    /COUNT(*),2) AS churn_rate_pct
FROM fact_customers
GROUP BY Contract
ORDER BY churn_rate_pct DESC;`,
    { x: 7.85, y: 2.2, w: 4.65, h: 1.8, fontFace: "Courier New", fontSize: 11, color: DARK_TEXT }
  );
  s.addText("All 40 queries + real executed outputs are in sql/telco_churn_analysis.sql and sql/query_outputs.md.",
    { x: 7.85, y: 4.15, w: 4.65, h: 1.4, fontFace: FONT, fontSize: 12, italic: true, color: MUTED });
}

// ================= SLIDE 7: Dashboard =================
function slideDashboard() {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  sectionHeader(s, "06 — Power BI Dashboard", "Five-Page Executive Reporting Suite");

  const pages = [
    ["Executive", "KPI cards, churn trend, contract mix"],
    ["Revenue", "Revenue by segment & payment method"],
    ["Customer", "Tenure, household, add-on drill-through"],
    ["KPI", "Gauges & risk-tier bullet chart"],
    ["Trend", "Cumulative revenue, MoM churn trend"],
  ];
  const w = 2.35;
  pages.forEach((p, i) => {
    const x = 0.6 + i * (w + 0.15);
    s.addShape("roundRect", { x, y: 1.65, w, h: 1.5, rectRadius: 0.08, fill: { color: i === 0 ? NAVY : DEEP } });
    s.addText(p[0], { x, y: 1.75, w, h: 0.4, align: "center", fontFace: FONT_HEAD, bold: true, fontSize: 14, color: WHITE });
    s.addText(p[1], { x: x + 0.12, y: 2.15, w: w - 0.24, h: 0.95, align: "center", fontFace: FONT, fontSize: 10, color: ICE });
  });

  s.addImage({ path: "../dashboard_images/02_churn_by_contract.png", x: 0.6, y: 3.4, w: 5.6, h: 3.65 });
  s.addImage({ path: "../dashboard_images/09_churn_vs_addons.png", x: 6.5, y: 3.4, w: 6.2, h: 3.65 });

  s.addText("Interactivity: synced slicers · Executive vs. High-Risk bookmarks · drill-through to customer detail",
    { x: 0.6, y: 3.15, w: 12, h: 0.3, fontFace: FONT, fontSize: 11, italic: true, color: MUTED });
}

// ================= SLIDE 8: Insights I =================
function slideInsights1() {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  sectionHeader(s, "07 — Business Insights", "What's Actually Driving Churn");

  const insights = [
    ["Contract Type", "Month-to-month churns at 42.71% vs. 2.83% for two-year — a 15x gap.", CORAL],
    ["Payment Method", "Electronic check payers churn at 45.29%, ~3x automatic payment methods.", AMBER],
    ["Service Quality", "Fiber optic customers churn at 41.89% despite being the premium product.", DEEP],
    ["Add-On Services", "Churn falls from ~45% (1 add-on) to 5.28% (5 add-ons) — near-linear stickiness.", GREEN],
  ];
  insights.forEach((row, i) => {
    const y = 1.65 + i * 1.28;
    s.addShape("roundRect", { x: 0.6, y, w: 12.1, h: 1.08, rectRadius: 0.08, fill: { color: ICE } });
    s.addShape("rect", { x: 0.6, y, w: 0.12, h: 1.08, fill: { color: row[2] } });
    s.addText(row[0], { x: 0.95, y: y + 0.1, w: 2.7, h: 0.85, valign: "middle", fontFace: FONT_HEAD, fontSize: 15, bold: true, color: NAVY });
    s.addText(row[1], { x: 3.75, y: y + 0.1, w: 8.7, h: 0.85, valign: "middle", fontFace: FONT, fontSize: 13, color: DARK_TEXT });
  });
}

// ================= SLIDE 9: Insights II =================
function slideInsights2() {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  sectionHeader(s, "07 — Business Insights (cont.)", "Who's Most at Risk & Who's Most Valuable");

  statCard(s, 0.6, 1.7, 2.9, 1.6, "53.7%", "Churn: Month-to-month + E-check (1,850 customers)", CORAL);
  statCard(s, 3.65, 1.7, 2.9, 1.6, "41.7%", "Senior citizen churn vs. 23.6% non-senior", AMBER);
  statCard(s, 6.7, 1.7, 2.9, 1.6, "14.2%", "Lowest churn: partner + dependents households", GREEN);
  statCard(s, 9.75, 1.7, 2.9, 1.6, "63%", "Of all revenue from top 25% of customers", TEAL);

  s.addImage({ path: "../dashboard_images/10_churn_by_tenuregroup.png", x: 0.6, y: 3.55, w: 5.9, h: 3.55 });
  s.addImage({ path: "../dashboard_images/06_churn_by_payment.png", x: 6.75, y: 3.55, w: 5.9, h: 3.55 });
}

// ================= SLIDE 10: Recommendations =================
function slideRecs() {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  sectionHeader(s, "08 — Recommendations", "Top 5 Priority Actions (of 15 Ranked)");

  const recs = [
    ["1", "Contract-conversion campaign for 1,202 loyal month-to-month customers (24+ mo tenure)", "Critical"],
    ["2", "Incentivize migration off Electronic check to autopay with a small bill credit", "Critical"],
    ["3", "Bundle free Tech Support for 3 months on new Fiber optic sign-ups", "Critical"],
    ["4", "Build a Save Desk outreach for the 1,850 high-risk segment (53.7% churn)", "Critical"],
    ["5", "Deploy a churn-propensity score into CRM using tenure, contract & add-ons", "High"],
  ];
  recs.forEach((r, i) => {
    const y = 1.65 + i * 0.98;
    s.addShape("roundRect", { x: 0.6, y, w: 0.55, h: 0.8, rectRadius: 0.1, fill: { color: NAVY } });
    s.addText(r[0], { x: 0.6, y, w: 0.55, h: 0.8, align: "center", valign: "middle", fontFace: FONT_HEAD, fontSize: 18, bold: true, color: WHITE });
    s.addText(r[1], { x: 1.35, y: y + 0.05, w: 9.7, h: 0.7, valign: "middle", fontFace: FONT, fontSize: 13, color: DARK_TEXT });
    const badgeColor = r[2] === "Critical" ? CORAL : AMBER;
    s.addShape("roundRect", { x: 11.25, y: y + 0.18, w: 1.45, h: 0.42, rectRadius: 0.2, fill: { color: badgeColor } });
    s.addText(r[2], { x: 11.25, y: y + 0.18, w: 1.45, h: 0.42, align: "center", valign: "middle", fontFace: FONT, fontSize: 11, bold: true, color: WHITE });
  });
}

// ================= SLIDE 11: Business Impact =================
function slideImpact() {
  const s = pres.addSlide();
  s.background = { color: NAVY };
  s.addText("09 — BUSINESS IMPACT".toUpperCase(), { x: 0.6, y: 0.5, w: 8, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: GREEN, charSpacing: 2 });
  s.addText("From Analysis to Revenue Protection", { x: 0.6, y: 0.8, w: 12, h: 0.7, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: WHITE });

  const impacts = [
    ["$139K", "Monthly revenue currently at risk from active churners"],
    ["$1.67M", "Annualized exposure if churn trend is left unaddressed"],
    ["~185", "Customers/quarter protected by a 10pt reduction in the top risk segment"],
    ["4x", "Churn reduction achievable by moving 1-year customers to 2-year contracts"],
  ];
  impacts.forEach((im, i) => {
    const x = 0.6 + (i % 2) * 6.2;
    const y = 1.9 + Math.floor(i / 2) * 2.3;
    s.addShape("roundRect", { x, y, w: 5.9, h: 1.95, rectRadius: 0.1, fill: { color: DEEP } });
    s.addText(im[0], { x: x + 0.35, y: y + 0.2, w: 2.2, h: 1.5, valign: "middle", fontFace: FONT_HEAD, fontSize: 34, bold: true, color: GREEN });
    s.addText(im[1], { x: x + 2.6, y: y + 0.2, w: 3.05, h: 1.5, valign: "middle", fontFace: FONT, fontSize: 13, color: ICE });
  });
}

// ================= SLIDE 12: Future Scope / Close =================
function slideFuture() {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  sectionHeader(s, "10 — Future Scope", "Where This Project Goes Next");

  const items = [
    ["Predictive Modeling", "Logistic Regression / XGBoost churn-propensity model with SHAP explainability"],
    ["Live Data Pipeline", "Automated ETL replacing the static CSV snapshot, feeding a live Power BI refresh"],
    ["Real Signup Dates", "Replace the derived SignupDate with true event-level timestamped data"],
    ["A/B Test Recommendations", "Measure the top recommendation's real impact and feed outcomes back into the dashboard"],
  ];
  items.forEach((it, i) => {
    const x = 0.6 + (i % 2) * 6.15;
    const y = 1.7 + Math.floor(i / 2) * 1.85;
    s.addShape("roundRect", { x, y, w: 5.85, h: 1.6, rectRadius: 0.08, fill: { color: ICE } });
    s.addText(it[0], { x: x + 0.25, y: y + 0.15, w: 5.35, h: 0.4, fontFace: FONT_HEAD, fontSize: 15, bold: true, color: TEAL });
    s.addText(it[1], { x: x + 0.25, y: y + 0.55, w: 5.35, h: 0.95, fontFace: FONT, fontSize: 12.5, color: DARK_TEXT });
  });

  s.addShape("roundRect", { x: 0.6, y: 5.5, w: 12.1, h: 1.4, rectRadius: 0.08, fill: { color: NAVY } });
  s.addText("Full project — code, SQL, dashboard spec, and reports — is GitHub-ready and available in this repository.",
    { x: 0.9, y: 5.5, w: 11.5, h: 1.4, valign: "middle", fontFace: FONT, fontSize: 14, bold: true, color: WHITE });
}

titleSlide();
slideProblem();
slideDataset();
slideEDA();
slidePython();
slideSQL();
slideDashboard();
slideInsights1();
slideInsights2();
slideRecs();
slideImpact();
slideFuture();

pres.writeFile({ fileName: "Telco_Churn_Analysis_Presentation.pptx" }).then(() => {
  console.log("Deck written.");
});
