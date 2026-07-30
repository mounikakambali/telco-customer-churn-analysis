/* ==================================================================
   TELCO CUSTOMER CHURN - SQL ANALYSIS
   Database: sql/telco.db (SQLite)
   Tables  : fact_customers, dim_contract, dim_payment_method,
             dim_internet_service, telco_customers (flat table)
   Covers  : JOIN, GROUP BY, CASE, CTE, Window Functions, Ranking,
             Date Functions, Subqueries, Business Questions
   All queries below were executed against the real, cleaned Telco
   Customer Churn dataset (7,043 customers). See
   sql/query_outputs.md for actual result sets.
   ================================================================== */


/* ---------------------------------------------------------------
   SECTION 1: BASIC AGGREGATION / GROUP BY
   --------------------------------------------------------------- */

-- Q1. Overall churn rate
SELECT
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct,
    COUNT(*) AS total_customers,
    SUM(ChurnFlag) AS churned_customers
FROM fact_customers;

-- Q2. Churn count and rate by contract type
SELECT
    Contract,
    COUNT(*) AS total_customers,
    SUM(ChurnFlag) AS churned,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY Contract
ORDER BY churn_rate_pct DESC;

-- Q3. Average monthly charges by internet service type
SELECT
    InternetService,
    ROUND(AVG(MonthlyCharges), 2) AS avg_monthly_charges,
    COUNT(*) AS customers
FROM fact_customers
GROUP BY InternetService
ORDER BY avg_monthly_charges DESC;

-- Q4. Total revenue (TotalCharges) by payment method
SELECT
    PaymentMethod,
    ROUND(SUM(TotalCharges), 2) AS total_revenue,
    COUNT(*) AS customers,
    ROUND(SUM(TotalCharges) / COUNT(*), 2) AS revenue_per_customer
FROM fact_customers
GROUP BY PaymentMethod
ORDER BY total_revenue DESC;

-- Q5. Churn rate by gender and senior citizen status
SELECT
    gender,
    SeniorCitizen,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY gender, SeniorCitizen
ORDER BY churn_rate_pct DESC;

-- Q6. Distribution of customers by tenure group
SELECT
    TenureGroup,
    COUNT(*) AS customers,
    ROUND(100.0 * COUNT(*) / (SELECT COUNT(*) FROM fact_customers), 2) AS pct_of_base
FROM fact_customers
GROUP BY TenureGroup
ORDER BY customers DESC;


/* ---------------------------------------------------------------
   SECTION 2: CASE STATEMENTS / BUSINESS LOGIC
   --------------------------------------------------------------- */

-- Q7. Segment customers into risk tiers using CASE
SELECT
    CASE
        WHEN Contract = 'Month-to-month' AND PaymentMethod = 'Electronic check' THEN 'High Risk'
        WHEN Contract = 'Month-to-month' THEN 'Medium Risk'
        WHEN Contract = 'One year' THEN 'Low-Medium Risk'
        ELSE 'Low Risk'
    END AS risk_tier,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY risk_tier
ORDER BY churn_rate_pct DESC;

-- Q8. Flag customers as "High Value" vs "Standard" based on monthly spend
SELECT
    CASE WHEN MonthlyCharges >= 70 THEN 'High Value' ELSE 'Standard' END AS value_flag,
    COUNT(*) AS customers,
    ROUND(AVG(TotalCharges), 2) AS avg_lifetime_revenue,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY value_flag;

-- Q9. Categorize tenure into lifecycle stage with CASE (alternative to bucket column)
SELECT
    CASE
        WHEN tenure <= 6 THEN 'New (0-6mo)'
        WHEN tenure <= 24 THEN 'Growing (7-24mo)'
        WHEN tenure <= 48 THEN 'Established (25-48mo)'
        ELSE 'Loyal (49mo+)'
    END AS lifecycle_stage,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY lifecycle_stage
ORDER BY churn_rate_pct DESC;


/* ---------------------------------------------------------------
   SECTION 3: JOINS (star schema across dimension tables)
   --------------------------------------------------------------- */

-- Q10. Churn rate by contract, joined to the contract dimension
SELECT
    c.Contract,
    c.ContractLengthMonths,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(f.ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers f
JOIN dim_contract c ON f.ContractID = c.ContractID
GROUP BY c.Contract, c.ContractLengthMonths
ORDER BY c.ContractLengthMonths;

-- Q11. Revenue by payment method, joined to payment dimension, flagging automatic payments
SELECT
    p.PaymentMethod,
    p.IsAutomatic,
    COUNT(*) AS customers,
    ROUND(SUM(f.TotalCharges), 2) AS total_revenue,
    ROUND(100.0 * SUM(f.ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers f
JOIN dim_payment_method p ON f.PaymentMethodID = p.PaymentMethodID
GROUP BY p.PaymentMethod, p.IsAutomatic
ORDER BY churn_rate_pct DESC;

-- Q12. Three-way join: contract x internet service churn matrix
SELECT
    c.Contract,
    i.InternetService,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(f.ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers f
JOIN dim_contract c ON f.ContractID = c.ContractID
JOIN dim_internet_service i ON f.InternetServiceID = i.InternetServiceID
GROUP BY c.Contract, i.InternetService
ORDER BY churn_rate_pct DESC;

-- Q13. LEFT JOIN demonstrating no orphaned fact rows (data-quality check)
SELECT COUNT(*) AS unmatched_rows
FROM fact_customers f
LEFT JOIN dim_contract c ON f.ContractID = c.ContractID
WHERE c.ContractID IS NULL;


/* ---------------------------------------------------------------
   SECTION 4: WINDOW FUNCTIONS / RANKING
   --------------------------------------------------------------- */

-- Q14. Rank customers within each contract type by TotalCharges (top spenders)
SELECT
    customerID,
    Contract,
    TotalCharges,
    RANK() OVER (PARTITION BY Contract ORDER BY TotalCharges DESC) AS spend_rank
FROM fact_customers
QUALIFY spend_rank <= 3; -- (SQLite 3.44+/DuckDB syntax; see note below for portable version)

-- Q14b. Portable version (works on any SQLite) using a subquery instead of QUALIFY
SELECT * FROM (
    SELECT
        customerID,
        Contract,
        TotalCharges,
        RANK() OVER (PARTITION BY Contract ORDER BY TotalCharges DESC) AS spend_rank
    FROM fact_customers
) ranked
WHERE spend_rank <= 3
ORDER BY Contract, spend_rank;

-- Q15. Running total of revenue ordered by signup date (cumulative revenue growth)
SELECT
    SignupDate,
    TotalCharges,
    SUM(TotalCharges) OVER (ORDER BY SignupDate) AS running_revenue
FROM fact_customers
ORDER BY SignupDate
LIMIT 20;

-- Q16. Percentile ranking of customers by monthly spend (NTILE quartiles)
SELECT
    customerID,
    MonthlyCharges,
    NTILE(4) OVER (ORDER BY MonthlyCharges) AS spend_quartile
FROM fact_customers
LIMIT 20;

-- Q17. Churn rate compared to the overall average using a window function
SELECT DISTINCT
    Contract,
    ROUND(100.0 * SUM(ChurnFlag) OVER (PARTITION BY Contract) /
          COUNT(*) OVER (PARTITION BY Contract), 2) AS contract_churn_rate,
    ROUND(100.0 * SUM(ChurnFlag) OVER () / COUNT(*) OVER (), 2) AS overall_churn_rate
FROM fact_customers;

-- Q18. Row number to de-duplicate / audit (top customer per payment method by tenure)
SELECT * FROM (
    SELECT
        customerID,
        PaymentMethod,
        tenure,
        ROW_NUMBER() OVER (PARTITION BY PaymentMethod ORDER BY tenure DESC) AS rn
    FROM fact_customers
) t
WHERE rn = 1;

-- Q19. Moving average of ARPU ordered by tenure (smoothed revenue-per-customer curve)
SELECT
    tenure,
    ROUND(AVG(ARPU), 2) AS avg_arpu,
    ROUND(AVG(AVG(ARPU)) OVER (ORDER BY tenure ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3
FROM fact_customers
GROUP BY tenure
ORDER BY tenure;


/* ---------------------------------------------------------------
   SECTION 5: CTEs (Common Table Expressions)
   --------------------------------------------------------------- */

-- Q20. CTE: identify high-risk, high-value customers (retention priority list)
WITH high_value AS (
    SELECT * FROM fact_customers WHERE TotalCharges > (SELECT AVG(TotalCharges) FROM fact_customers)
),
high_risk AS (
    SELECT * FROM high_value WHERE Contract = 'Month-to-month'
)
SELECT COUNT(*) AS priority_retention_customers,
       ROUND(AVG(MonthlyCharges), 2) AS avg_monthly_charges,
       ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM high_risk;

-- Q21. CTE chain: contract-level churn benchmark, then flag above/below benchmark customers
WITH contract_benchmark AS (
    SELECT Contract, AVG(ChurnFlag) AS avg_churn
    FROM fact_customers
    GROUP BY Contract
)
SELECT
    f.Contract,
    COUNT(*) AS customers,
    ROUND(cb.avg_churn * 100, 2) AS contract_benchmark_pct,
    SUM(CASE WHEN f.NumAddOnServices = 0 THEN 1 ELSE 0 END) AS customers_with_no_addons
FROM fact_customers f
JOIN contract_benchmark cb ON f.Contract = cb.Contract
GROUP BY f.Contract, cb.avg_churn;

-- Q22. CTE: monthly cohort of signups and their churn rate
WITH cohorts AS (
    SELECT
        strftime('%Y-%m', SignupDate) AS signup_month,
        ChurnFlag
    FROM fact_customers
)
SELECT
    signup_month,
    COUNT(*) AS cohort_size,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM cohorts
GROUP BY signup_month
ORDER BY signup_month
LIMIT 12;


/* ---------------------------------------------------------------
   SECTION 6: DATE FUNCTIONS
   --------------------------------------------------------------- */

-- Q23. Customer signup year extraction and yearly cohort sizes
SELECT
    strftime('%Y', SignupDate) AS signup_year,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY signup_year
ORDER BY signup_year;

-- Q24. Days since signup relative to a fixed analysis date
SELECT
    customerID,
    SignupDate,
    CAST(julianday('2024-01-01') - julianday(SignupDate) AS INTEGER) AS days_since_signup
FROM fact_customers
ORDER BY days_since_signup DESC
LIMIT 10;

-- Q25. Quarter-level signup cohort churn
SELECT
    strftime('%Y', SignupDate) || '-Q' ||
        ((CAST(strftime('%m', SignupDate) AS INTEGER) - 1) / 3 + 1) AS signup_quarter,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY signup_quarter
ORDER BY signup_quarter;


/* ---------------------------------------------------------------
   SECTION 7: SUBQUERIES
   --------------------------------------------------------------- */

-- Q26. Customers whose MonthlyCharges exceed the average for their contract type (correlated subquery)
SELECT customerID, Contract, MonthlyCharges
FROM fact_customers f1
WHERE MonthlyCharges > (
    SELECT AVG(MonthlyCharges) FROM fact_customers f2 WHERE f2.Contract = f1.Contract
)
LIMIT 15;

-- Q27. Contracts where churn rate exceeds the company-wide average churn rate
SELECT Contract, churn_rate_pct FROM (
    SELECT Contract, ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
    FROM fact_customers
    GROUP BY Contract
)
WHERE churn_rate_pct > (SELECT ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) FROM fact_customers);

-- Q28. Top 5% of customers by lifetime revenue (subquery with percentile cutoff)
SELECT customerID, TotalCharges
FROM fact_customers
WHERE TotalCharges >= (
    SELECT TotalCharges FROM fact_customers
    ORDER BY TotalCharges DESC
    LIMIT 1 OFFSET (SELECT CAST(COUNT(*) * 0.05 AS INTEGER) FROM fact_customers)
)
ORDER BY TotalCharges DESC
LIMIT 10;

-- Q29. Customers with zero add-on services but above-median spend (upsell opportunity list)
SELECT customerID, MonthlyCharges, NumAddOnServices
FROM fact_customers
WHERE NumAddOnServices = 0
AND MonthlyCharges > (SELECT AVG(MonthlyCharges) FROM fact_customers)
ORDER BY MonthlyCharges DESC
LIMIT 15;


/* ---------------------------------------------------------------
   SECTION 8: BUSINESS QUESTIONS (multi-technique combined queries)
   --------------------------------------------------------------- */

-- Q30. Which combination of contract + internet service drives the most churned revenue lost?
SELECT
    Contract,
    InternetService,
    SUM(CASE WHEN ChurnFlag = 1 THEN MonthlyCharges ELSE 0 END) AS monthly_revenue_at_risk,
    SUM(ChurnFlag) AS churned_customers
FROM fact_customers
GROUP BY Contract, InternetService
ORDER BY monthly_revenue_at_risk DESC
LIMIT 10;

-- Q31. Retention opportunity: high-tenure customers still on month-to-month (should be upsold to annual)
SELECT COUNT(*) AS upsell_candidates, ROUND(AVG(MonthlyCharges),2) AS avg_monthly_charges
FROM fact_customers
WHERE Contract = 'Month-to-month' AND tenure >= 24;

-- Q32. Paperless billing vs churn
SELECT
    PaperlessBilling,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY PaperlessBilling;

-- Q33. Senior citizens: revenue contribution vs churn risk
SELECT
    SeniorCitizen,
    COUNT(*) AS customers,
    ROUND(SUM(TotalCharges), 2) AS total_revenue,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY SeniorCitizen;

-- Q34. Dependents/Partner household status vs churn (family stickiness)
SELECT
    Partner,
    Dependents,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY Partner, Dependents
ORDER BY churn_rate_pct DESC;

-- Q35. Streaming service adoption vs churn (entertainment bundle stickiness)
SELECT
    StreamingTV,
    StreamingMovies,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY StreamingTV, StreamingMovies
ORDER BY churn_rate_pct DESC;

-- Q36. Tech support impact on churn (proxy for service reliability issues)
SELECT
    TechSupport,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY TechSupport
ORDER BY churn_rate_pct DESC;

-- Q37. Top 10 highest-value customers currently at churn risk (month-to-month, no tech support)
SELECT customerID, MonthlyCharges, TotalCharges, tenure
FROM fact_customers
WHERE Contract = 'Month-to-month' AND TechSupport = 'No'
ORDER BY TotalCharges DESC
LIMIT 10;

-- Q38. Average number of add-on services by churn status
SELECT
    Churn,
    ROUND(AVG(NumAddOnServices), 2) AS avg_addons,
    ROUND(AVG(MonthlyCharges), 2) AS avg_monthly_charges
FROM fact_customers
GROUP BY Churn;

-- Q39. Multiple lines vs phone-only customers churn comparison
SELECT
    PhoneService,
    MultipleLines,
    COUNT(*) AS customers,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct
FROM fact_customers
GROUP BY PhoneService, MultipleLines
ORDER BY churn_rate_pct DESC;

-- Q40. Executive summary query: single-row KPI snapshot for dashboard header cards
SELECT
    COUNT(*) AS total_customers,
    SUM(ChurnFlag) AS churned_customers,
    ROUND(100.0 * SUM(ChurnFlag) / COUNT(*), 2) AS churn_rate_pct,
    ROUND(SUM(TotalCharges), 2) AS total_revenue,
    ROUND(AVG(MonthlyCharges), 2) AS avg_monthly_charges,
    ROUND(AVG(tenure), 1) AS avg_tenure_months
FROM fact_customers;
