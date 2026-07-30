# SQL Query Outputs — Executed Against Real Data

Database: `sql/telco.db` (SQLite) built from the cleaned, feature-engineered Telco Customer Churn dataset (7,043 real customer records).

## Q1. Overall churn rate

| churn_rate_pct | total_customers | churned_customers |
|---|---|---|
| 26.54 | 7043 | 1869 |

## Q2. Churn count and rate by contract type

| Contract | total_customers | churned | churn_rate_pct |
|---|---|---|---|
| Month-to-month | 3875 | 1655 | 42.71 |
| One year | 1473 | 166 | 11.27 |
| Two year | 1695 | 48 | 2.83 |

## Q3. Average monthly charges by internet service type

| InternetService | avg_monthly_charges | customers |
|---|---|---|
| Fiber optic | 91.5 | 3096 |
| DSL | 58.1 | 2421 |
| No | 21.08 | 1526 |

## Q4. Total revenue (TotalCharges) by payment method

| PaymentMethod | total_revenue | customers | revenue_per_customer |
|---|---|---|---|
| Electronic check | 4944903.25 | 2365 | 2090.87 |
| Bank transfer (automatic) | 4748279.9 | 1544 | 3075.31 |
| Credit card (automatic) | 4671593.35 | 1522 | 3069.38 |
| Mailed check | 1691392.2 | 1612 | 1049.25 |

## Q5. Churn rate by gender and senior citizen status

| gender | SeniorCitizen | customers | churn_rate_pct |
|---|---|---|---|
| Female | 1 | 568 | 42.25 |
| Male | 1 | 574 | 41.11 |
| Female | 0 | 2920 | 23.94 |
| Male | 0 | 2981 | 23.28 |

## Q6. Distribution of customers by tenure group

| TenureGroup | customers | pct_of_base |
|---|---|---|
| 49+ mo | 2239 | 31.79 |
| 25-48 mo | 1594 | 22.63 |
| 0-6 mo | 1481 | 21.03 |
| 13-24 mo | 1024 | 14.54 |
| 7-12 mo | 705 | 10.01 |

## Q7. Segment customers into risk tiers using CASE

| risk_tier | customers | churn_rate_pct |
|---|---|---|
| High Risk | 1850 | 53.73 |
| Medium Risk | 2025 | 32.64 |
| Low-Medium Risk | 1473 | 11.27 |
| Low Risk | 1695 | 2.83 |

## Q8. Flag customers as "High Value" vs "Standard" based on monthly spend

| value_flag | customers | avg_lifetime_revenue | churn_rate_pct |
|---|---|---|---|
| High Value | 3591 | 3442.64 | 35.48 |
| Standard | 3452 | 1070.0 | 17.24 |

## Q9. Categorize tenure into lifecycle stage with CASE (alternative to bucket column)

| lifecycle_stage | customers | churn_rate_pct |
|---|---|---|
| New (0-6mo) | 1481 | 52.94 |
| Growing (7-24mo) | 1729 | 31.64 |
| Established (25-48mo) | 1594 | 20.39 |
| Loyal (49mo+) | 2239 | 9.51 |

## Q10. Churn rate by contract, joined to the contract dimension

| Contract | ContractLengthMonths | customers | churn_rate_pct |
|---|---|---|---|
| Month-to-month | 1 | 3875 | 42.71 |
| One year | 12 | 1473 | 11.27 |
| Two year | 24 | 1695 | 2.83 |

## Q11. Revenue by payment method, joined to payment dimension, flagging automatic payments

| PaymentMethod | IsAutomatic | customers | total_revenue | churn_rate_pct |
|---|---|---|---|---|
| Electronic check | 0 | 2365 | 4944903.25 | 45.29 |
| Mailed check | 0 | 1612 | 1691392.2 | 19.11 |
| Bank transfer (automatic) | 1 | 1544 | 4748279.9 | 16.71 |
| Credit card (automatic) | 1 | 1522 | 4671593.35 | 15.24 |

## Q12. Three-way join: contract x internet service churn matrix

| Contract | InternetService | customers | churn_rate_pct |
|---|---|---|---|
| Month-to-month | Fiber optic | 2128 | 54.61 |
| Month-to-month | DSL | 1223 | 32.22 |
| One year | Fiber optic | 539 | 19.29 |
| Month-to-month | No | 524 | 18.89 |
| One year | DSL | 570 | 9.3 |
| Two year | Fiber optic | 429 | 7.23 |
| One year | No | 364 | 2.47 |
| Two year | DSL | 628 | 1.91 |
| Two year | No | 638 | 0.78 |

## Q13. LEFT JOIN demonstrating no orphaned fact rows (data-quality check)

| unmatched_rows |
|---|
| 0 |

## Q14. Rank customers within each contract type by TotalCharges (top spenders)

*Note: near "spend_rank": syntax error*

## Q14b. Portable version (works on any SQLite) using a subquery instead of QUALIFY

| customerID | Contract | TotalCharges | spend_rank |
|---|---|---|---|
| 9481-IEBZY | Month-to-month | 8061.5 | 1 |
| 2615-YVMYX | Month-to-month | 7713.55 | 2 |
| 5804-HYIEZ | Month-to-month | 7554.05 | 3 |
| 2889-FPWRM | One year | 8684.8 | 1 |
| 0186-CAERR | One year | 8309.55 | 2 |
| 0201-OAMXR | One year | 8127.6 | 3 |
| 7569-NMZYQ | Two year | 8672.45 | 1 |
| 9739-JLPQJ | Two year | 8670.1 | 2 |
| 9788-HNGUT | Two year | 8594.4 | 3 |

## Q15. Running total of revenue ordered by signup date (cumulative revenue growth)

| SignupDate | TotalCharges | running_revenue |
|---|---|---|
| 2018-01-01 | 6369.45 | 2104105.1 |
| 2018-01-01 | 7251.7 | 2104105.1 |
| 2018-01-01 | 7853.7 | 2104105.1 |
| 2018-01-01 | 2962.0 | 2104105.1 |
| 2018-01-01 | 7459.05 | 2104105.1 |
| 2018-01-01 | 7303.05 | 2104105.1 |
| 2018-01-01 | 1363.25 | 2104105.1 |
| 2018-01-01 | 1723.95 | 2104105.1 |
| 2018-01-01 | 6425.65 | 2104105.1 |
| 2018-01-01 | 6254.45 | 2104105.1 |
| 2018-01-01 | 8129.3 | 2104105.1 |
| 2018-01-01 | 8041.65 | 2104105.1 |
| 2018-01-01 | 4179.2 | 2104105.1 |
| 2018-01-01 | 3139.8 | 2104105.1 |
| 2018-01-01 | 1566.9 | 2104105.1 |

*(showing 15 of 20 rows)*

## Q16. Percentile ranking of customers by monthly spend (NTILE quartiles)

| customerID | MonthlyCharges | spend_quartile |
|---|---|---|
| 6823-SIDFQ | 18.25 | 1 |
| 9764-REAFF | 18.4 | 1 |
| 0827-ITJPH | 18.55 | 1 |
| 0621-CXBKL | 18.7 | 1 |
| 9945-PSVIP | 18.7 | 1 |
| 9426-SXNHE | 18.75 | 1 |
| 2967-MXRAV | 18.8 | 1 |
| 7369-TRPFD | 18.8 | 1 |
| 7473-ZBDSN | 18.8 | 1 |
| 3806-YAZOV | 18.8 | 1 |
| 8464-EETCQ | 18.8 | 1 |
| 3387-PLKUI | 18.8 | 1 |
| 6508-NJYRO | 18.8 | 1 |
| 8992-CEUEN | 18.85 | 1 |
| 0620-XEFWH | 18.85 | 1 |

*(showing 15 of 20 rows)*

## Q17. Churn rate compared to the overall average using a window function

| Contract | contract_churn_rate | overall_churn_rate |
|---|---|---|
| Month-to-month | 42.71 | 26.54 |
| One year | 11.27 | 26.54 |
| Two year | 2.83 | 26.54 |

## Q18. Row number to de-duplicate / audit (top customer per payment method by tenure)

| customerID | PaymentMethod | tenure | rn |
|---|---|---|---|
| 6234-RAAPL | Bank transfer (automatic) | 72 | 1 |
| 5248-YGIJN | Credit card (automatic) | 72 | 1 |
| 6728-DKUCO | Electronic check | 72 | 1 |
| 4312-KFRXN | Mailed check | 72 | 1 |

## Q19. Moving average of ARPU ordered by tenure (smoothed revenue-per-customer curve)

| tenure | avg_arpu | moving_avg_3 |
|---|---|---|
| 0 | 41.42 | 41.42 |
| 1 | 50.49 | 45.95 |
| 2 | 57.17 | 49.69 |
| 3 | 58.23 | 55.29 |
| 4 | 57.63 | 57.68 |
| 5 | 60.9 | 58.92 |
| 6 | 56.03 | 58.19 |
| 7 | 59.77 | 58.9 |
| 8 | 57.85 | 57.88 |
| 9 | 62.68 | 60.1 |
| 10 | 59.37 | 59.97 |
| 11 | 58.92 | 60.32 |
| 12 | 55.99 | 58.09 |
| 13 | 59.81 | 58.24 |
| 14 | 62.36 | 59.39 |

*(showing 15 of 73 rows)*

## Q20. CTE: identify high-risk, high-value customers (retention priority list)

| priority_retention_customers | avg_monthly_charges | churn_rate_pct |
|---|---|---|
| 857 | 89.65 | 35.82 |

## Q21. CTE chain: contract-level churn benchmark, then flag above/below benchmark customers

| Contract | customers | contract_benchmark_pct | customers_with_no_addons |
|---|---|---|---|
| Month-to-month | 3875 | 42.71 | 1194 |
| One year | 1473 | 11.27 | 384 |
| Two year | 1695 | 2.83 | 641 |

## Q22. CTE: monthly cohort of signups and their churn rate

| signup_month | cohort_size | churn_rate_pct |
|---|---|---|
| 2018-01 | 362 | 1.66 |
| 2018-02 | 170 | 3.53 |
| 2018-03 | 119 | 9.24 |
| 2018-04 | 95 | 8.42 |
| 2018-05 | 100 | 9.0 |
| 2018-06 | 98 | 10.2 |
| 2018-07 | 89 | 14.61 |
| 2018-08 | 76 | 11.84 |
| 2018-09 | 80 | 5.0 |
| 2018-10 | 72 | 5.56 |
| 2018-11 | 70 | 7.14 |
| 2018-12 | 76 | 10.53 |

## Q23. Customer signup year extraction and yearly cohort sizes

| signup_year | customers | churn_rate_pct |
|---|---|---|
| 2018 | 1407 | 6.61 |
| 2019 | 832 | 14.42 |
| 2020 | 762 | 19.03 |
| 2021 | 832 | 21.63 |
| 2022 | 1024 | 28.71 |
| 2023 | 2175 | 47.68 |
| 2024 | 11 | 0.0 |

## Q24. Days since signup relative to a fixed analysis date

| customerID | SignupDate | days_since_signup |
|---|---|---|
| 5248-YGIJN | 2018-01-01 | 2191 |
| 6234-RAAPL | 2018-01-01 | 2191 |
| 5954-BDFSG | 2018-01-01 | 2191 |
| 0526-SXDJP | 2018-01-01 | 2191 |
| 9848-JQJTX | 2018-01-01 | 2191 |
| 6728-DKUCO | 2018-01-01 | 2191 |
| 2848-YXSMW | 2018-01-01 | 2191 |
| 6734-PSBAW | 2018-01-01 | 2191 |
| 3146-MSEGF | 2018-01-01 | 2191 |
| 5997-OPVFA | 2018-01-01 | 2191 |

## Q25. Quarter-level signup cohort churn

| signup_quarter | customers | churn_rate_pct |
|---|---|---|
| 2018-Q1 | 651 | 3.53 |
| 2018-Q2 | 293 | 9.22 |
| 2018-Q3 | 245 | 10.61 |
| 2018-Q4 | 218 | 7.8 |
| 2019-Q1 | 203 | 12.32 |
| 2019-Q2 | 209 | 12.92 |
| 2019-Q3 | 218 | 16.06 |
| 2019-Q4 | 202 | 16.34 |
| 2020-Q1 | 206 | 16.99 |
| 2020-Q2 | 177 | 15.25 |
| 2020-Q3 | 199 | 20.6 |
| 2020-Q4 | 180 | 23.33 |
| 2021-Q1 | 203 | 18.23 |
| 2021-Q2 | 198 | 24.75 |
| 2021-Q3 | 201 | 21.39 |

*(showing 15 of 25 rows)*

## Q26. Customers whose MonthlyCharges exceed the average for their contract type (correlated subquery)

| customerID | Contract | MonthlyCharges |
|---|---|---|
| 9237-HQITU | Month-to-month | 70.7 |
| 9305-CDSKC | Month-to-month | 99.65 |
| 1452-KIOVK | Month-to-month | 89.1 |
| 7892-POOKP | Month-to-month | 104.8 |
| 8091-TTVAX | One year | 100.35 |
| 0280-XJGEX | Month-to-month | 103.7 |
| 5129-JLPIS | Month-to-month | 105.5 |
| 3655-SNQYZ | Two year | 113.25 |
| 9959-WOFKT | Two year | 106.7 |
| 4183-MYFRB | Month-to-month | 90.05 |
| 6467-CHFZW | Month-to-month | 99.35 |
| 5248-YGIJN | Two year | 90.25 |
| 3841-NFECX | Two year | 96.35 |
| 4929-XIHVW | Month-to-month | 95.5 |
| 6827-IEAUQ | One year | 66.15 |

## Q27. Contracts where churn rate exceeds the company-wide average churn rate

| Contract | churn_rate_pct |
|---|---|
| Month-to-month | 42.71 |

## Q28. Top 5% of customers by lifetime revenue (subquery with percentile cutoff)

| customerID | TotalCharges |
|---|---|
| 2889-FPWRM | 8684.8 |
| 7569-NMZYQ | 8672.45 |
| 9739-JLPQJ | 8670.1 |
| 9788-HNGUT | 8594.4 |
| 8879-XUAHX | 8564.75 |
| 9924-JPRMC | 8547.15 |
| 0675-NCDYU | 8543.25 |
| 6650-BWFRT | 8529.5 |
| 0164-APGRB | 8496.7 |
| 1488-PBLJN | 8477.7 |

## Q29. Customers with zero add-on services but above-median spend (upsell opportunity list)

| customerID | MonthlyCharges | NumAddOnServices |
|---|---|---|
| 5419-JKZNQ | 77.9 | 0 |
| 2609-IAICY | 77.15 | 0 |
| 8258-GSTJK | 77.0 | 0 |
| 5835-BEQEU | 76.95 | 0 |
| 1219-NNDDO | 76.85 | 0 |
| 1689-YQBYY | 76.6 | 0 |
| 4846-WHAFZ | 76.5 | 0 |
| 7625-XCQRH | 76.5 | 0 |
| 0637-KVDLV | 76.5 | 0 |
| 9248-OJYKK | 76.45 | 0 |
| 8696-JKZNU | 76.25 | 0 |
| 5928-QLDHB | 76.25 | 0 |
| 7534-BFESC | 76.1 | 0 |
| 3370-HXOPH | 76.1 | 0 |
| 7576-OYWBN | 76.05 | 0 |

## Q30. Which combination of contract + internet service drives the most churned revenue lost?

| Contract | InternetService | monthly_revenue_at_risk | churned_customers |
|---|---|---|---|
| Month-to-month | Fiber optic | 100482.0 | 1162 |
| Month-to-month | DSL | 18367.25 | 394 |
| One year | Fiber optic | 10571.95 | 104 |
| One year | DSL | 3356.25 | 53 |
| Two year | Fiber optic | 3246.1 | 31 |
| Month-to-month | No | 1997.85 | 99 |
| Two year | DSL | 805.7 | 12 |
| One year | No | 190.25 | 9 |
| Two year | No | 113.5 | 5 |

## Q31. Retention opportunity: high-tenure customers still on month-to-month (should be upsold to annual)

| upsell_candidates | avg_monthly_charges |
|---|---|
| 1202 | 78.57 |

## Q32. Paperless billing vs churn

| PaperlessBilling | customers | churn_rate_pct |
|---|---|---|
| No | 2872 | 16.33 |
| Yes | 4171 | 33.57 |

## Q33. Senior citizens: revenue contribution vs churn risk

| SeniorCitizen | customers | total_revenue | churn_rate_pct |
|---|---|---|---|
| 0 | 5901 | 12846617.45 | 23.61 |
| 1 | 1142 | 3209551.25 | 41.68 |

## Q34. Dependents/Partner household status vs churn (family stickiness)

| Partner | Dependents | customers | churn_rate_pct |
|---|---|---|---|
| No | No | 3280 | 34.24 |
| Yes | No | 1653 | 25.41 |
| No | Yes | 361 | 21.33 |
| Yes | Yes | 1749 | 14.24 |

## Q35. Streaming service adoption vs churn (entertainment bundle stickiness)

| StreamingTV | StreamingMovies | customers | churn_rate_pct |
|---|---|---|---|
| No | No | 2018 | 34.44 |
| Yes | No | 767 | 31.68 |
| No | Yes | 792 | 31.19 |
| Yes | Yes | 1940 | 29.43 |
| No internet service | No internet service | 1526 | 7.4 |

## Q36. Tech support impact on churn (proxy for service reliability issues)

| TechSupport | customers | churn_rate_pct |
|---|---|---|
| No | 3473 | 41.64 |
| Yes | 2044 | 15.17 |
| No internet service | 1526 | 7.4 |

## Q37. Top 10 highest-value customers currently at churn risk (month-to-month, no tech support)

| customerID | MonthlyCharges | TotalCharges | tenure |
|---|---|---|---|
| 2615-YVMYX | 107.5 | 7713.55 | 71 |
| 5804-HYIEZ | 106.05 | 7554.05 | 70 |
| 5287-QWLKY | 105.1 | 7548.1 | 71 |
| 5502-RLUYV | 103.95 | 7446.9 | 69 |
| 9090-SGQXL | 105.3 | 7299.65 | 68 |
| 9052-VKDUW | 109.4 | 7227.45 | 65 |
| 3838-OZURD | 105.0 | 7133.25 | 66 |
| 6067-NGCEU | 111.05 | 7107.0 | 65 |
| 4550-VBOFE | 102.95 | 7101.5 | 70 |
| 3761-FLYZI | 108.8 | 7082.45 | 65 |

## Q38. Average number of add-on services by churn status

| Churn | avg_addons | avg_monthly_charges |
|---|---|---|
| No | 2.14 | 61.27 |
| Yes | 1.77 | 74.44 |

## Q39. Multiple lines vs phone-only customers churn comparison

| PhoneService | MultipleLines | customers | churn_rate_pct |
|---|---|---|---|
| Yes | Yes | 2971 | 28.61 |
| Yes | No | 3390 | 25.04 |
| No | No phone service | 682 | 24.93 |

## Q40. Executive summary query: single-row KPI snapshot for dashboard header cards

| total_customers | churned_customers | churn_rate_pct | total_revenue | avg_monthly_charges | avg_tenure_months |
|---|---|---|---|---|---|
| 7043 | 1869 | 26.54 | 16056168.7 | 64.76 | 32.4 |

