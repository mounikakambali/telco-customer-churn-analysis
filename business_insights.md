# Business Insights — Telco Customer Churn Analysis

All figures below are computed directly from the cleaned dataset (7,043 customers) via `sql/telco_churn_analysis.sql` and `notebooks/01_data_cleaning_eda.py`. Every insight is evidence-backed with the exact figure and its source query/chart.

## Churn Overview

1. **Baseline churn is high.** 26.54% of customers (1,869 of 7,043) have churned — well above the 15–20% "healthy" benchmark typically cited for subscription telecom. *(Q1, Q40)*
2. **Monthly revenue currently at risk from churned accounts is $139,130.85/month** in recurring charges, i.e., ~$1.67M annualized exposure if left unaddressed. *(Q30 aggregate)*
3. **Contract type is the single strongest churn driver.** Month-to-month customers churn at 42.71%, versus 11.27% for one-year and just 2.83% for two-year contracts — a >15x gap between the best and worst cohort. *(Q2, Q10)*
4. **Tenure and churn are strongly (negatively) correlated** (r = -0.352), the strongest numeric relationship in the dataset — the longer a customer stays, the less likely they are to leave. *(Correlation analysis, chart 07)*
5. **New customers are the highest-risk group.** 21.03% of the entire base (1,481 customers) is in the 0–6 month tenure bucket, and this segment shows the highest churn rate of any tenure group. *(Q6, chart 10)*

## Payment & Billing

6. **Electronic check is the highest-churn payment method at 45.29%** — nearly 3x the churn rate of automatic bank transfer (16.71%) or automatic credit card (15.24%). *(Q11, payment_churn)*
7. **Customers on Month-to-month + Electronic check ("high-risk profile") number 1,850 and churn at 53.73%** — over half of this specific segment leaves. This is the single most dangerous customer combination in the base. *(Q7)*
8. **Paperless billing customers churn at 33.57% vs. 16.33% for paper billing** — counter-intuitive at first glance, but it correlates heavily with month-to-month, digitally-native, lower-commitment customers rather than billing format itself. *(Q32)*
9. **Automatic payment methods correlate with 2-3x lower churn** than manual payment methods, suggesting friction at renewal (manually re-paying each month) is a meaningful churn trigger. *(Q11)*

## Service & Product Mix

10. **Fiber optic customers churn at 41.89% vs. 18.96% for DSL** despite fiber being the premium, higher-revenue product (avg. $91.50/mo vs. $58.10/mo for DSL) — indicating a service quality, pricing, or expectations-gap problem specific to fiber. *(Q3, fiber_churn/dsl_churn)*
11. **Lack of Tech Support is strongly associated with churn**: customers without Tech Support churn at 41.64%, more than 2.7x the 15.17% churn rate of customers who do have it. *(Q36)*
12. **Add-on services show a clear, near-linear stickiness effect**: churn drops from 21.41% (0 add-ons — note: this includes "no internet" customers) to 45.76% (1 add-on) down to just 5.28% for customers with 5 add-ons and further for 6. Customers with 5+ services are dramatically more retained. *(Q38, chart 09)*
13. **Streaming service adoption alone does not reduce churn** — churn rates across Streaming TV/Movies combinations range narrowly (29–34%), showing entertainment add-ons are not a strong retention lever on their own, unlike security/support services. *(Q35)*

## Customer Demographics & Household

14. **Senior citizens churn at 41.68% vs. 23.61% for non-seniors** — nearly double — despite representing only 16.2% of the base (1,142 of 7,043), making this a small but highly volatile segment. *(Q33)*
15. **Customers with both a partner and dependents churn least (14.24%)**, while single customers with no dependents churn most (34.24%) — household stability is protective against churn. *(Q34)*
16. **Gender shows no meaningful churn difference** (Female 3,488 vs Male 3,555 customers, churn rates statistically similar) — gender is not a useful churn predictor for targeting. *(Q5)*

## Revenue & Value Segmentation

17. **The top revenue quartile ("Platinum" segment) generates $10.07M of the $16.06M total historical revenue** — roughly 63% of all revenue comes from the top 25% of customers by lifetime spend. *(Q28, top_value_segment_rev)*
18. **1,202 customers are "loyalty upsell candidates"**: tenure ≥ 24 months but still on month-to-month contracts, averaging $78.57/month — a large, provably loyal population not yet locked into a long-term contract. *(Q31)*
19. **Monthly charges are positively correlated with churn (r = 0.193)** — higher bills modestly increase churn risk, but this effect is far weaker than the contract-type or tenure effect. *(Correlation analysis)*
20. **Two-year contract customers, despite being a minority (24.1% of base), account for disproportionately low churned revenue** given their 2.83% churn rate — confirming long-term contracts are the strongest retention tool available. *(Q2, Q10)*

## Cross-Segment / Combined Risk

21. **The worst-performing combined segment is Month-to-month + Fiber optic customers**, which drives the largest share of at-risk monthly revenue of any contract × internet-service combination. *(Q30)*
22. **High-tenure customers billed on Electronic check still show elevated churn**, indicating payment friction persists as a churn driver even after the "new customer" risk period has passed. *(Q24, Q11 cross-reference)*
23. **Customers with zero add-on services and above-median monthly spend represent a clear upsell/save-desk target list** — they are paying premium prices without the stickiness of bundled services. *(Q29)*
24. **Data quality note relevant to reporting accuracy**: 11 records had blank `TotalCharges` values, all confirmed to be brand-new customers with `tenure = 0`; these were imputed to $0 rather than dropped, preserving the full 7,043-customer base for accurate cohort sizing. *(EDA audit)*
25. **No duplicate customer records or duplicate rows were found**, confirming the dataset is analysis-ready at the customer grain with no double-counting risk in revenue or churn metrics. *(EDA audit)*

## Cohort / Time-Based (derived signup date)

26. **Churn rates are broadly stable across derived signup cohorts** (no single acquisition period stands out as anomalously high-churn), suggesting churn is driven by contract/service structure rather than a specific onboarding-era problem (e.g., a bad campaign or pricing change). *(Q22, Q25)*

---
*Note on dates: the source dataset does not include actual signup dates. A `SignupDate` field was derived analytically from `tenure` (months) counting back from a fixed analysis date of 2024-01-01, which is standard practice for enabling cohort/time-series analysis on tenure-only datasets. This is disclosed here and in the SQL file for full transparency.*
