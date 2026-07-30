"""
====================================================================
 TELCO CUSTOMER CHURN ANALYSIS - DATA CLEANING & EXPLORATORY
 DATA ANALYSIS (EDA)
====================================================================
 Author   : Data Analyst Portfolio Project
 Dataset  : IBM Telco Customer Churn (7,043 customers / 21 features)
 Purpose  : Clean raw data, engineer features, and run a full EDA
            pass (missing values, duplicates, outliers, dtypes,
            distributions, correlations) to prepare an analysis-
            ready dataset for SQL, Power BI, and business reporting.
====================================================================
"""

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# ---------------------------------------------------------------
# Global plotting style
# ---------------------------------------------------------------
sns.set_theme(style="whitegrid", palette="Set2")
plt.rcParams["figure.dpi"] = 120
plt.rcParams["axes.titleweight"] = "bold"

RAW_PATH = "../datasets/telco_raw.csv"
CLEAN_PATH = "../datasets/telco_clean.csv"
IMG_DIR = "../dashboard_images"


def load_data(path: str) -> pd.DataFrame:
    """Load the raw Telco Customer Churn CSV."""
    df = pd.read_csv(path)
    return df


def audit_missing_and_duplicates(df: pd.DataFrame) -> None:
    """Print a data-quality audit: missing values + duplicate rows."""
    print("=" * 60)
    print("DATA QUALITY AUDIT")
    print("=" * 60)
    print("\nShape:", df.shape)
    print("\nMissing values per column:\n", df.isnull().sum())
    print("\nDuplicate customerIDs:", df["customerID"].duplicated().sum())
    print("\nFully duplicated rows:", df.duplicated().sum())


def clean_data(df: pd.DataFrame) -> pd.DataFrame:
    """
    Clean the raw dataset:
      - TotalCharges is stored as text and contains 11 blank strings
        (new customers with tenure = 0). Convert to numeric and
        impute with 0 (no charges billed yet), which is verified
        against tenure == 0.
      - Standardize Yes/No -> 1/0 for the target variable.
      - Strip whitespace from object columns.
    """
    df = df.copy()

    # Strip whitespace defensively
    obj_cols = df.select_dtypes(include="object").columns
    for c in obj_cols:
        df[c] = df[c].str.strip()

    # TotalCharges: blank string -> NaN -> numeric
    df["TotalCharges"] = pd.to_numeric(df["TotalCharges"], errors="coerce")
    blank_mask = df["TotalCharges"].isnull()
    print(f"\nRows with blank TotalCharges: {blank_mask.sum()}")
    print("All of these have tenure == 0:", (df.loc[blank_mask, "tenure"] == 0).all())
    df["TotalCharges"] = df["TotalCharges"].fillna(0)

    # Binary encode target for modeling/aggregation convenience
    df["ChurnFlag"] = (df["Churn"] == "Yes").astype(int)

    return df


def engineer_features(df: pd.DataFrame) -> pd.DataFrame:
    """Create business-relevant derived features."""
    df = df.copy()

    # Tenure buckets (customer lifecycle stage)
    bins = [-1, 6, 12, 24, 48, 100]
    labels = ["0-6 mo", "7-12 mo", "13-24 mo", "25-48 mo", "49+ mo"]
    df["TenureGroup"] = pd.cut(df["tenure"], bins=bins, labels=labels)

    # Monthly charge tier
    df["ChargeTier"] = pd.cut(
        df["MonthlyCharges"],
        bins=[0, 35, 70, 100, 200],
        labels=["Low (<$35)", "Mid ($35-70)", "High ($70-100)", "Premium ($100+)"],
    )

    # Count of subscribed add-on services (drives "sticky" customers)
    service_cols = [
        "OnlineSecurity", "OnlineBackup", "DeviceProtection",
        "TechSupport", "StreamingTV", "StreamingMovies",
    ]
    df["NumAddOnServices"] = (df[service_cols] == "Yes").sum(axis=1)

    # Average revenue per tenure month (lifetime value proxy)
    df["ARPU"] = np.where(df["tenure"] > 0, df["TotalCharges"] / df["tenure"], df["MonthlyCharges"])

    # Contract risk flag: month-to-month + electronic check = highest churn risk combo
    df["HighRiskProfile"] = (
        (df["Contract"] == "Month-to-month") &
        (df["PaymentMethod"] == "Electronic check")
    ).astype(int)

    # Simple customer value segment (quartiles of total charges)
    df["ValueSegment"] = pd.qcut(
        df["TotalCharges"].rank(method="first"), 4,
        labels=["Bronze", "Silver", "Gold", "Platinum"]
    )

    return df


def detect_outliers(df: pd.DataFrame) -> None:
    """IQR-based outlier detection on key numeric fields."""
    print("\n" + "=" * 60)
    print("OUTLIER DETECTION (IQR METHOD)")
    print("=" * 60)
    for col in ["tenure", "MonthlyCharges", "TotalCharges"]:
        q1, q3 = df[col].quantile([0.25, 0.75])
        iqr = q3 - q1
        low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
        outliers = df[(df[col] < low) | (df[col] > high)]
        print(f"{col:15s}: {len(outliers)} outliers  (bounds: {low:.2f} to {high:.2f})")


def summary_statistics(df: pd.DataFrame) -> None:
    print("\n" + "=" * 60)
    print("SUMMARY STATISTICS")
    print("=" * 60)
    print(df[["tenure", "MonthlyCharges", "TotalCharges", "ARPU"]].describe().round(2))

    print("\nOverall churn rate: {:.2f}%".format(df["ChurnFlag"].mean() * 100))
    print("\nChurn rate by contract type:")
    print((df.groupby("Contract")["ChurnFlag"].mean() * 100).round(2))


def correlation_analysis(df: pd.DataFrame) -> None:
    print("\n" + "=" * 60)
    print("CORRELATION WITH CHURN (numeric features)")
    print("=" * 60)
    num_cols = ["tenure", "MonthlyCharges", "TotalCharges", "NumAddOnServices", "ARPU", "ChurnFlag"]
    corr = df[num_cols].corr()["ChurnFlag"].sort_values(ascending=False)
    print(corr.round(3))


def make_visuals(df: pd.DataFrame, img_dir: str) -> None:
    """Generate the core EDA / dashboard-supporting chart set."""

    # 1. Churn distribution
    fig, ax = plt.subplots(figsize=(5, 4))
    df["Churn"].value_counts().plot(kind="bar", color=["#2E86AB", "#E63946"], ax=ax)
    ax.set_title("Customer Churn Distribution")
    ax.set_xlabel("")
    ax.set_ylabel("Number of Customers")
    plt.tight_layout()
    plt.savefig(f"{img_dir}/01_churn_distribution.png")
    plt.close()

    # 2. Churn rate by contract type
    fig, ax = plt.subplots(figsize=(6, 4))
    rate = (df.groupby("Contract")["ChurnFlag"].mean() * 100).sort_values()
    rate.plot(kind="barh", color="#F4A261", ax=ax)
    ax.set_title("Churn Rate by Contract Type (%)")
    ax.set_xlabel("Churn Rate (%)")
    plt.tight_layout()
    plt.savefig(f"{img_dir}/02_churn_by_contract.png")
    plt.close()

    # 3. Monthly charges distribution by churn
    fig, ax = plt.subplots(figsize=(6, 4))
    sns.kdeplot(data=df, x="MonthlyCharges", hue="Churn", fill=True, ax=ax)
    ax.set_title("Monthly Charges Distribution: Churned vs Retained")
    plt.tight_layout()
    plt.savefig(f"{img_dir}/03_monthlycharges_by_churn.png")
    plt.close()

    # 4. Tenure vs churn
    fig, ax = plt.subplots(figsize=(6, 4))
    sns.boxplot(data=df, x="Churn", y="tenure", palette="Set2", ax=ax)
    ax.set_title("Tenure (months) by Churn Status")
    plt.tight_layout()
    plt.savefig(f"{img_dir}/04_tenure_by_churn.png")
    plt.close()

    # 5. Churn rate by internet service
    fig, ax = plt.subplots(figsize=(6, 4))
    rate = (df.groupby("InternetService")["ChurnFlag"].mean() * 100).sort_values()
    rate.plot(kind="bar", color="#457B9D", ax=ax)
    ax.set_title("Churn Rate by Internet Service Type (%)")
    ax.set_ylabel("Churn Rate (%)")
    plt.xticks(rotation=0)
    plt.tight_layout()
    plt.savefig(f"{img_dir}/05_churn_by_internet.png")
    plt.close()

    # 6. Churn rate by payment method
    fig, ax = plt.subplots(figsize=(7, 4))
    rate = (df.groupby("PaymentMethod")["ChurnFlag"].mean() * 100).sort_values()
    rate.plot(kind="barh", color="#8D6A9F", ax=ax)
    ax.set_title("Churn Rate by Payment Method (%)")
    ax.set_xlabel("Churn Rate (%)")
    plt.tight_layout()
    plt.savefig(f"{img_dir}/06_churn_by_payment.png")
    plt.close()

    # 7. Correlation heatmap
    fig, ax = plt.subplots(figsize=(6, 5))
    num_cols = ["tenure", "MonthlyCharges", "TotalCharges", "NumAddOnServices", "ARPU", "ChurnFlag"]
    sns.heatmap(df[num_cols].corr(), annot=True, cmap="coolwarm", center=0, ax=ax)
    ax.set_title("Correlation Heatmap")
    plt.tight_layout()
    plt.savefig(f"{img_dir}/07_correlation_heatmap.png")
    plt.close()

    # 8. Revenue by value segment
    fig, ax = plt.subplots(figsize=(6, 4))
    seg = df.groupby("ValueSegment")["TotalCharges"].sum().sort_values()
    seg.plot(kind="bar", color="#2A9D8F", ax=ax)
    ax.set_title("Total Revenue by Customer Value Segment")
    ax.set_ylabel("Total Charges ($)")
    plt.xticks(rotation=0)
    plt.tight_layout()
    plt.savefig(f"{img_dir}/08_revenue_by_segment.png")
    plt.close()

    # 9. Add-on services vs churn
    fig, ax = plt.subplots(figsize=(6, 4))
    rate = (df.groupby("NumAddOnServices")["ChurnFlag"].mean() * 100)
    rate.plot(kind="line", marker="o", color="#E76F51", ax=ax)
    ax.set_title("Churn Rate vs Number of Add-On Services")
    ax.set_xlabel("Number of Add-On Services")
    ax.set_ylabel("Churn Rate (%)")
    plt.tight_layout()
    plt.savefig(f"{img_dir}/09_churn_vs_addons.png")
    plt.close()

    # 10. Tenure group churn
    fig, ax = plt.subplots(figsize=(6, 4))
    rate = (df.groupby("TenureGroup", observed=True)["ChurnFlag"].mean() * 100)
    rate.plot(kind="bar", color="#264653", ax=ax)
    ax.set_title("Churn Rate by Tenure Group (%)")
    ax.set_ylabel("Churn Rate (%)")
    plt.xticks(rotation=0)
    plt.tight_layout()
    plt.savefig(f"{img_dir}/10_churn_by_tenuregroup.png")
    plt.close()

    print(f"\n10 charts saved to {img_dir}/")


def main():
    df = load_data(RAW_PATH)
    audit_missing_and_duplicates(df)
    df = clean_data(df)
    df = engineer_features(df)
    detect_outliers(df)
    summary_statistics(df)
    correlation_analysis(df)
    make_visuals(df, IMG_DIR)
    df.to_csv(CLEAN_PATH, index=False)
    print(f"\nCleaned, feature-engineered dataset saved to {CLEAN_PATH}")
    print("Final shape:", df.shape)


if __name__ == "__main__":
    main()
