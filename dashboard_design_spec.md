# Power BI Dashboard Design Specification

> **Note:** This environment cannot compile a binary `.pbix` file (Power BI requires the desktop application/engine). This document is a build-ready spec: import `datasets/telco_clean.csv`, paste in the measures from `dax_measures.txt`, and follow the layouts below exactly to reproduce the dashboard suite in Power BI Desktop. Static preview charts equivalent to the visuals described are provided in `dashboard_images/`.

## Data Model
- **Table:** `Telco` (from `telco_clean.csv`, 7,043 rows, 28 columns)
- **Calendar table:** create a disconnected date table off derived `SignupDate` for time intelligence (`CALENDAR(MIN(Telco[SignupDate]), MAX(Telco[SignupDate]))`)
- **Relationships:** single `Telco` table is sufficient for this dashboard suite (star schema optional if splitting into fact/dim as done in `sql/telco.db`)

---

## Page 1 — Executive Dashboard
**Layout:** 4 KPI cards across the top, 2 charts below

| Element | Type | Measure/Field |
|---|---|---|
| Card | KPI Card | Total Customers |
| Card | KPI Card | Churn Rate % (conditional color via KPI Card Color) |
| Card | KPI Card | Total Revenue |
| Card | KPI Card | Monthly Revenue at Risk |
| Chart | Line chart | Churn Rate % by SignupDate (month) |
| Chart | Donut chart | Customers by Contract type |
| Slicer (top bar) | Dropdown | Contract, InternetService, TenureGroup |

## Page 2 — Sales / Revenue Dashboard
| Element | Type | Measure/Field |
|---|---|---|
| Card | KPI Card | Total Revenue, Avg Monthly Charges |
| Chart | Bar chart | Total Revenue by ValueSegment |
| Chart | Bar chart | Total Revenue by PaymentMethod |
| Chart | Map (filled/bubble)* | *Optional — dataset has no geography field; substitute with a treemap of Revenue by Contract × InternetService* |
| Chart | Stacked column | Revenue at Risk (churned MonthlyCharges) by Contract |

## Page 3 — Customer Dashboard
| Element | Type | Measure/Field |
|---|---|---|
| Card | KPI Card | Avg Tenure, Avg Add-On Services |
| Chart | Bar chart | Churn Rate % by TenureGroup |
| Chart | Clustered bar | Churn Rate % by Partner × Dependents |
| Chart | Line chart | Churn Rate % vs NumAddOnServices |
| Table | Drill-through target | Customer-level detail table (customerID, Contract, MonthlyCharges, TotalCharges, tenure, Churn) |

## Page 4 — KPI Dashboard
| Element | Type | Measure/Field |
|---|---|---|
| Gauge | Gauge visual | Churn Rate % against 20% target line |
| Card | KPI Card | High Risk Customers, High Risk Churn Rate % |
| Card | KPI Card | Upsell Candidates (Loyal M2M) |
| Chart | Bullet-style bar | Churn Rate Status (Critical/Warning/Healthy) by segment |

## Page 5 — Trend Dashboard
| Element | Type | Measure/Field |
|---|---|---|
| Chart | Area chart | Running revenue over SignupDate (cumulative) |
| Chart | Line chart | Churn Rate Trend (MoM) |
| Chart | Column chart | Signups by cohort quarter |

---

## Interactivity
- **Slicers:** Contract, InternetService, PaymentMethod, TenureGroup, SeniorCitizen (synced across all pages via Sync Slicers pane)
- **Bookmarks:** "Executive View" (default filters cleared) vs "High-Risk View" (RiskTier = "High Risk" pre-applied) — set up under the View > Bookmarks pane, toggle via two buttons on Page 1
- **Drill-through:** Right-click any bar on Page 3 (Customer Dashboard) → Drill through → "Customer Detail" page, passing Contract/TenureGroup as filter context
- **Tooltips:** Custom tooltip page showing churn rate, revenue, and add-on count for the hovered segment

## Color & Formatting Standards
- Healthy: `#2A9D8F` (teal-green) · Warning: `#F4A261` (amber) · Critical: `#E63946` (red) — matches `KPI Card Color` measure
- Font: Segoe UI, KPI card titles 12pt bold, values 28pt
- All currency formatted as `$#,##0` ; all percentages as `0.00%`
