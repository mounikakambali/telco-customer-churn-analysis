# 30 Technical Interview Questions & Answers
*(Grounded in this project — reference it directly in interviews)*

1. **How did you handle the blank `TotalCharges` values in the dataset?**
   They appeared as blank strings, not NaN, in 11 rows. I coerced the column to numeric with `pd.to_numeric(errors='coerce')`, verified all 11 belonged to customers with `tenure = 0` (i.e., brand-new accounts with no billing history yet), and imputed them to 0 rather than dropping rows — preserving the full 7,043-customer base.

2. **Why impute instead of drop those 11 rows?**
   Dropping would silently bias the "new customer" cohort downward and skew tenure-group and churn-rate calculations for that segment. Since the missingness had a clear, verifiable business explanation (zero billing history), 0 was the correct, defensible value — not a guess.

3. **Walk me through your EDA process.**
   Missing values and duplicates first (data quality), then dtype fixes, then outlier detection (IQR method) on numeric fields, then univariate distributions, then bivariate/correlation analysis against the churn target, and finally feature engineering informed by what the EDA revealed (e.g., building `NumAddOnServices` after seeing services mattered).

4. **What outlier detection method did you use, and what did you find?**
   IQR (1.5x interquartile range) on tenure, MonthlyCharges, and TotalCharges. Zero statistical outliers were found — the distributions are naturally bounded (tenure capped at 72 months, charges within a normal subscription pricing range), which is itself a useful EDA finding.

5. **How did you engineer the `NumAddOnServices` feature and why?**
   Summed boolean "Yes" flags across six service columns (OnlineSecurity, OnlineBackup, DeviceProtection, TechSupport, StreamingTV, StreamingMovies) into a single 0-6 count. It turned out to be one of the clearest churn predictors — churn drops from >30% to ~5% as add-on count rises.

6. **What is `ARPU` in your dataset and why compute it?**
   Average Revenue Per User per month of tenure — `TotalCharges / tenure` (falling back to `MonthlyCharges` for tenure=0). It normalizes lifetime value by how long someone's been a customer, useful for comparing new vs. long-tenured customers fairly.

7. **Explain a window function you used and why, not just GROUP BY.**
   `RANK() OVER (PARTITION BY Contract ORDER BY TotalCharges DESC)` to find top spenders per contract type. GROUP BY collapses rows into aggregates; a window function keeps row-level detail while adding a per-partition ranking — needed here because I wanted the actual top customers, not just the max value.

8. **What's the difference between RANK, DENSE_RANK, and ROW_NUMBER?**
   RANK leaves gaps after ties (1,1,3); DENSE_RANK doesn't (1,1,2); ROW_NUMBER assigns unique sequential numbers even for ties, breaking ties arbitrarily by row order.

9. **Why did you build a star schema (fact/dim tables) instead of just querying the flat CSV table?**
   To demonstrate real JOIN patterns as used in production data warehouses, and because dimension tables (Contract, PaymentMethod, InternetService) let me attach descriptive attributes (like `IsAutomatic` or `ContractLengthMonths`) without repeating them on every fact row.

10. **How did you derive `SignupDate` when the raw data has no date field?**
    I calculated it analytically from `tenure` (months), counting backward from a fixed analysis date. This is a documented, disclosed assumption — necessary to demonstrate date functions and cohort analysis on a tenure-only dataset, and I'm transparent about it in both the SQL comments and the README.

11. **What's a correlated subquery, and where did you use one?**
    A subquery that references a column from the outer query, re-evaluated per row. I used one to find customers whose MonthlyCharges exceed the average for their *own* contract type — the inner query depends on the outer row's Contract value.

12. **How would you improve query performance on a much larger version of this dataset?**
    Add indexes on frequently filtered/joined columns (Contract, PaymentMethod, InternetService, customerID), pre-aggregate common rollups into summary tables, and consider partitioning by signup cohort if it grows to millions of rows.

13. **What does a CTE give you that a subquery doesn't?**
    Readability and reusability within a single query — a CTE can be referenced multiple times without re-writing logic, and CTE chains (CTE referencing a prior CTE) make multi-step logic easy to follow versus deeply nested subqueries.

14. **How did you validate there were no orphaned records after your fact/dim JOINs?**
    A LEFT JOIN from fact_customers to dim_contract checking for NULL ContractID matches — zero unmatched rows confirmed referential integrity.

15. **What's the strongest correlate of churn in your numeric analysis, and is correlation causation here?**
    Tenure (r = -0.352), the strongest numeric relationship. It's not proof of causation — tenure could be a proxy for satisfaction, or simply that survivorship means unhappy customers leave early — but combined with the categorical findings (contract type, payment method), it's a consistent, actionable signal.

16. **Why did you use quartiles (`qcut`) instead of fixed thresholds for `ValueSegment`?**
    Quartiles guarantee evenly sized customer segments (25% each) regardless of the underlying distribution shape, which is more useful for balanced segment-based reporting than arbitrary dollar cutoffs that could leave one segment nearly empty.

17. **How would you build a churn-prediction model from this data, beyond descriptive analysis?**
    Logistic regression or gradient boosting (e.g., XGBoost) using tenure, Contract, PaymentMethod, MonthlyCharges, and NumAddOnServices as features, with the categorical fields one-hot encoded; evaluate with ROC-AUC and precision/recall given the ~26.5% class imbalance, and use SHAP values for feature-importance explainability for the business.

18. **What visualization did you choose to show the tenure-churn relationship, and why?**
    A box plot of tenure by churn status — it shows the median, spread, and skew in one view, making the "churned customers cluster at low tenure" pattern immediately visible versus a bar chart that would just show one summary number.

19. **How do you decide when a bar chart vs. a line chart vs. a heatmap is appropriate?**
    Bar/column for comparing discrete categories (churn rate by contract type); line for a trend over an ordered variable (churn rate vs. number of add-ons, or over time); heatmap for showing many pairwise relationships at once (the correlation matrix).

20. **What would you do differently if this were a live production pipeline instead of a portfolio project?**
    Automate the ETL (scheduled ingestion instead of a one-time CSV), version the SQLite/warehouse schema, add data quality tests (e.g., Great Expectations) on each load, and connect Power BI directly to a live database instead of a static CSV import.

21. **How did you decide which SQL techniques to demonstrate?**
    I mapped each SQL category (JOIN, CTE, window function, subquery, date function) to a real business question rather than writing syntax demos — e.g., window functions for ranking top spenders, CTEs for multi-step risk segmentation.

22. **Explain the difference between `WHERE` and `HAVING` and give an example from your queries.**
    WHERE filters rows before aggregation; HAVING filters after. My contract-churn-rate query with a subquery filtering `churn_rate_pct > company average` is functionally a HAVING-style filter, implemented as a subquery for portability across SQL engines.

23. **What's a risk of using derived/synthetic fields like `SignupDate` in a real analysis?**
    Stakeholders could mistake a derived field for ground truth. I mitigate this by explicitly documenting the derivation method and calling it out in the README, insights report, and SQL comments so it's never presented as verified fact.

24. **How did you pick which chart types to put in "dashboard_images"?**
    I mirrored the exact chart set the Power BI dashboard spec calls for (churn distribution, churn by contract, correlation heatmap, etc.) so the static images and the interactive dashboard tell the same story consistently.

25. **What Python libraries did you use and why each one?**
    Pandas/NumPy for data manipulation and vectorized computation; Matplotlib/Seaborn for statistical visualization (Seaborn specifically for its built-in categorical/statistical plot types like KDE and boxplots); scikit-learn is included for future predictive modeling extensions.

26. **How do you handle categorical variables with many levels, like PaymentMethod, in analysis?**
    Group-by aggregation for descriptive analysis (as done here); for modeling, one-hot or target encoding, watching out for high-cardinality issues — PaymentMethod only has 4 levels here so it's straightforward.

27. **What's the business risk of only reporting churn RATE without revenue context?**
    A high churn rate among low-value customers matters less than a lower churn rate among high-value customers. That's why I paired churn rate with `Monthly Revenue at Risk` and value-segment revenue — rate alone can mislead prioritization.

28. **How would you test whether your recommendations actually worked after implementation?**
    Set up a pre/post or A/B comparison on the targeted segment (e.g., the 1,850 high-risk customers), track their churn rate over the following 1-2 billing cycles against a control group, and monitor the same KPIs already defined in the Power BI Executive Dashboard.

29. **What assumptions did you make explicit versus leave implicit in this project, and why does that matter?**
    Explicit: the SignupDate derivation, the TotalCharges imputation logic, and the analysis-date anchor (2024-01-01). Making assumptions explicit is a core data-analyst responsibility — undocumented assumptions erode stakeholder trust when discovered later.

30. **If a stakeholder disagreed with your top recommendation, how would you respond?**
    Walk them through the underlying evidence chain — the specific SQL query and figure, not just the conclusion — and ask what data would change their view; recommendations should be defensible back to the raw numbers, not just asserted.
