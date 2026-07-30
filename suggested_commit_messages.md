# Suggested Professional Commit Messages

Use these as your actual git history when pushing this project to GitHub (in order):

```
git init
git add README.md LICENSE .gitignore requirements.txt
git commit -m "chore: initialize repository structure, license, and dependencies"

git add datasets/telco_raw.csv
git commit -m "data: add raw IBM Telco Customer Churn source dataset (7,043 records)"

git add notebooks/01_data_cleaning_eda.py datasets/telco_clean.csv
git commit -m "feat: add data cleaning, feature engineering, and EDA pipeline"

git add dashboard_images/
git commit -m "docs: add EDA chart exports for dashboard and README"

git add sql/
git commit -m "feat: add SQLite star schema and 40 SQL business analysis queries"

git add powerbi/
git commit -m "feat: add Power BI DAX measures and dashboard design specification"

git add reports/business_insights.md reports/recommendations.md
git commit -m "docs: add business insights and prioritized recommendations report"

git add reports/resume_bullets.md reports/interview_questions_technical.md reports/interview_questions_hr.md
git commit -m "docs: add resume bullet points and interview preparation guides"

git add presentation/
git commit -m "docs: add 12-slide stakeholder presentation deck"

git add README.md
git commit -m "docs: finalize comprehensive project README"

git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```
