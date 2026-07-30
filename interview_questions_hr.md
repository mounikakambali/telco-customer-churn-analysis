# 30 HR / Behavioral Interview Questions & Answers
*(Framed around this portfolio project — adapt the specifics to your own voice)*

1. **Walk me through this project in two minutes.**
   I analyzed a real 7,000+ customer telecom churn dataset end-to-end — cleaned and engineered features in Python, wrote 40 SQL queries against a proper schema, translated the findings into a Power BI dashboard design, and delivered 15 prioritized, ROI-ranked business recommendations, the same workflow I'd use on the job.

2. **Why did you choose churn analysis as your project topic?**
   Churn is one of the highest-stakes, most universally applicable analytics problems across subscription and telecom businesses — it directly ties data work to revenue, which makes the business impact easy to demonstrate and defend.

3. **What was the hardest part of this project?**
   Deciding how to handle the 11 blank `TotalCharges` values responsibly — it would have been easy to just drop them, but I wanted a defensible, business-logical justification (verifying they were all zero-tenure customers) before choosing an imputation approach.

4. **How do you prioritize when you have a large, open-ended task like this?**
   I sequence by dependency and value: data quality first (nothing downstream is trustworthy otherwise), then exploratory analysis to find the real signal, then only build dashboards/reports around findings that are actually significant — not just anything that's easy to chart.

5. **Tell me about a time you had to explain a technical finding to a non-technical audience.**
   In the recommendations report, I translated correlation coefficients and churn-rate percentages into concrete dollar figures ("$139K/month at risk") and ranked action items by priority and difficulty — the format a VP would actually act on, not a stats readout.

6. **How do you handle disagreement about your analysis or conclusions?**
   I go back to the data. If someone disputes a conclusion, I re-run or show the exact query/chart supporting it — every insight in this project traces back to a labeled SQL query, so the conversation becomes about the evidence, not opinions.

7. **Describe a time you made an assumption in your analysis. How did you handle it?**
   The `SignupDate` field doesn't exist in the raw data — I derived it from tenure and explicitly documented the method and its limitations rather than presenting it as verified fact.

8. **What do you do when you realize partway through an analysis that your initial approach was wrong?**
   I initially planned to drop the missing TotalCharges rows, but investigating further showed a clear, provable data pattern (zero tenure) that a better fix. I treat findings mid-analysis as normal, not a sign to abandon rigor.

9. **How do you stay organized across a multi-step project like this one?**
   I structure by pipeline stage — data first, then SQL, then visualization, then reporting — mirroring the actual folder structure of this repository, so each artifact has one clear owner and purpose.

10. **What's a limitation of this project you'd flag to a hiring manager yourself?**
    The dataset has no real dates, so cohort/time-trend analysis relies on a derived field — I'd want real event-level timestamped data in a production setting to trust seasonal or time-series conclusions fully.

11. **Why should we hire you as a Data Analyst over other candidates?**
    This project demonstrates the full lifecycle — cleaning, SQL, Python, dashboarding, and business storytelling — done to a standard where every number is traceable and every recommendation has an owner and a priority, which is what actually matters day-to-day.

12. **How do you handle tight deadlines with imperfect data?**
    I triage: fix what materially changes the conclusions (like the TotalCharges nulls, which affected 100% of new customers' revenue figures) and document, rather than silently ignore, anything I don't have time to fully resolve.

13. **Tell me about a time you used data to change a decision.**
    In this project, the data reprioritized my own working theory — I expected streaming services to be a strong retention lever, but the analysis showed add-on *security/support* services mattered far more, which reshaped my top recommendations.

14. **How do you make sure your analysis doesn't just confirm what stakeholders already believe?**
    I let the correlation and segment analysis run before forming conclusions — for example, I didn't assume gender would matter and confirmed with data that it doesn't, rather than including it as a targeting variable by default.

15. **Describe your ideal working relationship with a business stakeholder.**
    Iterative — I'd rather share early, rough findings (like the initial churn-by-contract breakdown) and get direction than build a polished 5-page dashboard nobody asked for.

16. **How do you keep your SQL/Python skills current?**
    Building real, complete projects like this one against real datasets rather than tutorials — it forces me to solve for actual data-quality problems (like the TotalCharges blanks) that clean textbook datasets don't have.

17. **What does "data-driven" mean to you, practically?**
    Every recommendation ties back to a specific, cited number — not vibes. In this project, all 15 recommendations reference the exact insight and figure that justifies them.

18. **How do you handle being asked for a fast answer before you're fully confident in it?**
    I'd give the directional answer I'm confident in immediately (e.g., "month-to-month customers churn far more") and flag what's still being verified, rather than withhold everything until it's perfect.

19. **Tell me about a time you had to learn a new tool or technique quickly.**
    Structuring a proper star schema (fact/dimension tables) in SQLite for this project to demonstrate real JOIN patterns, rather than just querying one flat table, which required thinking through referential integrity, not just syntax.

20. **How do you balance thoroughness with delivering on time?**
    I scoped this project in stages with clear deliverables per stage (cleaning → SQL → insights → dashboard spec → reporting) so partial progress was always presentable, not an all-or-nothing deliverable.

21. **What's a piece of feedback you've received that changed how you work?**
    Being told to always connect a finding to a dollar figure, not just a percentage — which is why every churn-rate insight in this project also states its revenue implication.

22. **How do you handle a stakeholder who wants a chart that doesn't actually reflect the data well?**
    I'd show them the recommended alternative and why (e.g., a box plot vs. a bar chart for tenure) — pushing back respectfully with the reasoning, then defer to their call if they still prefer their original request for a specific audience reason.

23. **What motivates you to work in data analytics specifically?**
    Turning ambiguous business questions into specific, defensible numbers — this project's arc, from "why are we losing customers" to "here are 15 ranked actions with dollar impact," is exactly that.

24. **Tell me about a time you had to say "the data doesn't support that."**
    I'd expected streaming add-ons to meaningfully reduce churn given how "sticky" entertainment subscriptions usually are — the data showed a narrow 5-point spread, so I didn't oversell it as a churn lever in the recommendations.

25. **How do you approach working with data you didn't collect yourself?**
    Treat the source and collection method as part of due diligence — I verified this dataset's provenance (IBM sample data, a well-known industry benchmark) before building conclusions on top of it.

26. **What's your process for catching your own mistakes before submitting work?**
    I re-run every reported number against its source query before writing it into a report — every figure in the insights document was pulled directly from an executed SQL query output, not typed from memory.

27. **How would you handle a manager asking you to make the data "look better" than it is?**
    I'd present the real numbers and offer to also show the most favorable accurate framing (e.g., "72% of customers are retained" alongside the 26.5% churn figure) — accuracy isn't negotiable, framing has some flexibility.

28. **Describe a time you had to manage multiple deliverables at once.**
    This project itself — Python analysis, SQL, dashboard spec, and five separate reports were all built to be internally consistent, requiring me to track which numbers fed into which downstream document.

29. **What are you looking for in your next role?**
    A team where analysis is expected to drive real decisions — where a churn analysis like this one would actually inform a retention campaign, not sit in a slide deck.

30. **Do you have any questions for us?**
    Yes — I'd ask about how the analytics team's recommendations typically get actioned (e.g., is there a retention/CRM team that owns follow-through), since that's the part of this project (Steps 6-7) I find most energizing to work on in a real setting.
