# 📉 Telco Customer Churn Analysis — End-to-End Data Analyst Portfolio Project

[![Python](https://img.shields.io/badge/Python-3.11-blue)](.)
[![SQL](https://img.shields.io/badge/SQL-SQLite-lightgrey)](.)
[![Power BI](https://img.shields.io/badge/Dashboard-Power%20BI-yellow)](.)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

> A complete, real-world data analytics project — from raw data to executive dashboard to business recommendations — built on the industry-standard **IBM Telco Customer Churn dataset** (7,043 real customer records).

---

## 📌 Project Overview

A telecom provider is losing **26.5% of its customer base** to churn, putting an estimated **$139K/month** in recurring revenue at risk. This project answers: *which customers are leaving, why, and what should the business do about it?*

The analysis pipeline covers data cleaning, EDA, SQL analysis, dashboard design, and prioritized business recommendations — the same workflow used by analytics teams at telecom, subscription, and SaaS companies.

## 🏗️ Architecture

```
Raw CSV (IBM Telco Churn, 7,043 rows)
        │
        ▼
Python Cleaning & Feature Engineering  (notebooks/01_data_cleaning_eda.py)
        │
        ▼
   ┌────┴────┐
   ▼         ▼
SQLite Star Schema        Cleaned CSV (telco_clean.csv)
(sql/telco.db)                   │
   │                             ▼
   ▼                      Power BI Dashboard
40 SQL Business Queries    (powerbi/ spec + DAX)
(sql/telco_churn_analysis.sql)
   │
   ▼
Business Insights → Recommendations → Executive Reporting
(reports/)
```

## 💼 Business Problem

**Company Background:** A telecommunications provider offering phone, internet (DSL/Fiber), and streaming/security add-on services on month-to-month, one-year, and two-year contracts.

**Business Problem:** Customer churn is eroding recurring revenue faster than new acquisition can offset it, but the company lacks a clear, quantified understanding of *which* customer segments are driving churn and *why*.

**Objectives:**
1. Quantify the scale and revenue impact of churn.
2. Identify the strongest churn drivers across contract, billing, service, and demographic dimensions.
3. Translate findings into a prioritized, actionable retention roadmap.

**KPIs:** Overall Churn Rate · Monthly Revenue at Risk · Churn Rate by Contract/Payment/Service segment · Customer Lifetime Value (ARPU) · High-Risk Customer Count

**Expected Business Impact:** A 5-10 percentage-point churn reduction in the highest-risk segment (Month-to-month + Electronic check, 1,850 customers, 53.7% churn) alone would protect **tens of thousands of dollars in monthly recurring revenue** — see `reports/recommendations.md` for the full ROI-ranked plan.

## 🛠️ Tech Stack

| Layer | Tools |
|---|---|
| Data Cleaning & EDA | Python, Pandas, NumPy |
| Visualization | Matplotlib, Seaborn |
| Database / SQL | SQLite (star schema: fact + dimension tables) |
| BI Dashboard | Power BI (DAX measures + build spec) |
| Reporting | Markdown, PowerPoint |

## 📂 Dataset

- **Source:** [IBM Sample Data Sets — Telco Customer Churn](https://github.com/IBM/telco-customer-churn-on-icp4d) (also mirrored on Kaggle as `blastchar/telco-customer-churn`), a well-known industry-standard churn benchmark dataset.
- **Size:** 7,043 customers × 21 raw features → 28 features after engineering.
- **Target variable:** `Churn` (Yes/No).

## 🔄 Workflow

1. **Data Quality Audit** — checked missing values, duplicates, dtypes.
2. **Cleaning** — converted `TotalCharges` from text to numeric; the 11 blank values were verified to belong exclusively to `tenure = 0` customers and imputed to 0.
3. **Feature Engineering** — `TenureGroup`, `ChargeTier`, `NumAddOnServices`, `ARPU`, `HighRiskProfile`, `ValueSegment` (quartile-based).
4. **EDA** — outlier detection (IQR), summary statistics, correlation analysis, 10 charts.
5. **SQL Analysis** — loaded cleaned data into a SQLite star schema; ran 40 business-question queries (see below).
6. **Dashboard Design** — Power BI-ready DAX measures + 5-page dashboard layout spec.
7. **Business Reporting** — 26 evidence-backed insights → 15 prioritized recommendations.

## 📊 Dashboard

Power BI dashboard suite (build spec in `powerbi/dashboard_design_spec.md`, DAX in `powerbi/dax_measures.txt`):

- **Executive Dashboard** — KPI cards, churn trend, contract mix
- **Sales / Revenue Dashboard** — revenue by segment/payment method
- **Customer Dashboard** — tenure, household, add-on service drill-through
- **KPI Dashboard** — gauges, risk-tier bullet chart
- **Trend Dashboard** — cumulative revenue, MoM churn trend

Includes slicers, synced cross-page filtering, bookmarks (Executive vs. High-Risk view), and drill-through to customer-level detail.

> ⚠️ A binary `.pbix` file cannot be generated outside Power BI Desktop. Import `datasets/telco_clean.csv`, paste in the DAX from `powerbi/dax_measures.txt`, and follow the layout spec to reproduce it exactly. Static chart equivalents live in `dashboard_images/`.

### Screenshots (static EDA/dashboard-supporting charts)

| | |
|---|---|
| ![Churn Distribution](dashboard_images/01_churn_distribution.png) | ![Churn by Contract](dashboard_images/02_churn_by_contract.png) |
| ![Correlation Heatmap](dashboard_images/07_correlation_heatmap.png) | ![Churn vs Add-ons](dashboard_images/09_churn_vs_addons.png) |

*(10 total charts in `dashboard_images/`)*

## 🗃️ SQL

`sql/telco_churn_analysis.sql` — 40 queries across JOINs (star schema), GROUP BY, CASE, CTEs, window functions (RANK, NTILE, running totals), date functions (derived signup cohorts), and subqueries (correlated + percentile). Real executed outputs for every query are captured in `sql/query_outputs.md`.

**Sample finding:**
```sql
SELECT Contract, COUNT(*) AS total_customers, SUM(ChurnFlag) AS churned,
       ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers GROUP BY Contract ORDER BY churn_rate_pct DESC;
```
| Contract | Customers | Churned | Churn Rate |
|---|---|---|---|
| Month-to-month | 3,875 | 1,655 | **42.71%** |
| One year | 1,473 | 166 | 11.27% |
| Two year | 1,695 | 48 | **2.83%** |

## 🐍 Python

`notebooks/01_data_cleaning_eda.py` — modular, PEP-8, fully commented functions for loading, auditing, cleaning, feature engineering, outlier detection, statistics, correlation, and chart generation. Run with:
```bash
cd notebooks && python 01_data_cleaning_eda.py
```

## 💡 Business Insights

26 evidence-backed insights in `reports/business_insights.md`. Highlights:
- **Contract type is the #1 churn driver**: 42.71% (month-to-month) vs. 2.83% (two-year).
- **Electronic check payers churn at 45.29%**, ~3x automatic payment methods.
- **Fiber optic customers churn at 41.89%** despite being the premium product.
- **Add-on services show a near-linear retention effect**: churn falls from ~30-45% (0-2 services) to 5.28% (5+ services).
- **Top revenue quartile drives ~63% of total historical revenue** ($10.07M of $16.06M).

## ✅ Recommendations

15 prioritized recommendations in `reports/recommendations.md`, each with expected impact, business value, priority, and implementation difficulty — e.g., targeted contract-conversion campaigns for 1,202 loyal month-to-month customers, autopay migration incentives, and a real-time churn-propensity scoring model.

## 📁 Folder Structure

```
Data-Analyst-Portfolio-Project/
│
├── datasets/
│   ├── telco_raw.csv          # original source data
│   └── telco_clean.csv        # cleaned + feature-engineered
├── notebooks/
│   └── 01_data_cleaning_eda.py
├── sql/
│   ├── telco.db                # SQLite star schema DB
│   ├── telco_churn_analysis.sql # 40 queries
│   └── query_outputs.md        # real executed results
├── powerbi/
│   ├── dax_measures.txt
│   └── dashboard_design_spec.md
├── dashboard_images/            # 10 exported charts
├── reports/
│   ├── business_insights.md
│   ├── recommendations.md
│   ├── resume_bullets.md
│   ├── interview_questions_technical.md
│   └── interview_questions_hr.md
├── presentation/
│   └── Telco_Churn_Analysis_Presentation.pptx
├── README.md
├── requirements.txt
└── LICENSE
```

## 🚀 Future Improvements

- Build and evaluate a churn-prediction model (logistic regression / XGBoost) using scikit-learn, with SHAP-based explainability.
- Replace the derived `SignupDate` with real event-level timestamped signup data if/when available.
- Automate the pipeline (scheduled ETL → live database → live Power BI refresh) instead of a static CSV snapshot.
- A/B test the top recommendation (contract-conversion campaign) and feed real outcome data back into the dashboard.

## 📄 License

MIT — see [LICENSE](LICENSE).

---
**Repository description:** *End-to-end data analyst portfolio project: Python EDA, 40 SQL business queries, and a Power BI dashboard build on the IBM Telco Customer Churn dataset — 26 insights, 15 ranked recommendations.*

**Suggested topics/tags:** `data-analysis` `python` `sql` `power-bi` `churn-analysis` `pandas` `data-visualization` `portfolio-project` `eda` `dax` `sqlite` `business-analytics`
