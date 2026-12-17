# Social — three weeks, every working day (Fri 18 Sep – Thu 8 Oct 2026)

LinkedIn (founder account) + X. Post 8:30–9:30am IST. LinkedIn link goes in the first comment.
Each post is written and claim-checked the day before it runs. Articles follow the priority list (1–15).

| Date | # | Article | Status |
|---|---|---|---|
| Fri 18 Sep | 1 | The Automation Gap | **Ready** (article fix awaiting deploy) |
| Mon 21 Sep | 2 | The Model Nobody Can Validate | Blocked: RBI filing question |
| Tue 22 Sep | 3 | Audit After the Fact Is a Confession | Article needs fixes |
| Wed 23 Sep | 4 | Your Compliance Team Is Right to Say No | Check |
| Thu 24 Sep | 5 | Collections Is a Sequence Problem | Check |
| Fri 25 Sep | 6 | The Agent Isn't the Hard Part | Remove "one-click pause" |
| Mon 28 Sep | 7 | Five Questions for Your Automation Vendor | Drafted, fix |
| Tue 29 Sep | 8 | Test It on Your Own Borrowers First | New |
| Wed 30 Sep | 9 | Explain the Decision, Not the Model | Check |
| Thu 1 Oct | 10 | Anatomy of a Validated Message | Drafted, rework |
| Fri 2 Oct | 11 | Who Validates the Validator? | New |
| Mon 5 Oct | 12 | Collections Under RBI's Recovery Rules | New |
| Tue 6 Oct | 13 | Sovereignty Is Not Optional | Check |
| Wed 7 Oct | 14 | Meaningful Human Oversight, Meant Literally | Drafted, fix |
| Thu 8 Oct | 15 | What Epistemic AI Means | Check |

---

## Fri 18 Sep — The Automation Gap

### LinkedIn

```
Building an AI agent that can act on a loan book is now the easy half. The hard half is getting a risk team to let it act.

Most demos solve the first problem. The model drafts the message, schedules the call, updates the record. It looks finished.

Then someone from compliance asks: before that went out, what checked that it was allowed?

That question is where lending pilots stall. It's also the right question, and it's the one we built Krim around.

In KrimOS, every call, SMS, WhatsApp message and money-moving instruction clears a check before it goes out. Pass proceeds. Fail is blocked, and the reason is recorded. Four of the checks can't be skipped, and a check that is skipped scores as unverified, never as a pass.

So here's what I'd ask any vendor, us included: what stands between the model and the borrower?

#Lending #RiskManagement #AIGovernance
```

First comment:
```
The longer argument, on why AI keeps stopping at the compliance ceiling:
https://www.krim.ai/insights/the-automation-gap
```

### X (268/280)

```
Building an AI agent that can act on a loan book is now the easy half. The hard half is getting a risk team to let it act.

The question that stalls lending pilots: before that went out, what checked that it was allowed?

https://www.krim.ai/insights/the-automation-gap

#AI #Lending #FinTech
```

---

## Mon 21 Sep — The Model Nobody Can Validate

### LinkedIn

```
RBI's draft rules want lenders to independently check every model they rely on. Including the ones they buy.

That sounds reasonable until you think about the credit bureau score.

Lenders across India use it every day. None of them can see how it works. The scorecard isn't shared with the lenders who rely on it, so there's no way to test it at the source.

Nobody has done anything wrong here. The rule and the reality just don't meet.

The fix doesn't need anyone to give away their secrets. Let lenders run their own past loans through the score and see how well it predicted what actually happened. That tells you whether to trust it, without opening the box.

I wrote up the full argument. Link in the comments.

If you run risk at a lender: how are you planning to handle models you didn't build?

#Lending #RiskManagement #RBI
```

First comment:
```
https://www.krim.ai/insights/the-model-nobody-can-validate
```

### X (267/280)

```
RBI's draft rules want lenders to independently check every model they rely on, even ones they buy.

Then there's the bureau score. Lenders use it every day. None of them can see inside it.

The rule and the reality don't meet.

https://www.krim.ai/insights/the-model-nobody-can-validate

#RBI #Lending
```

---

## Tue 29 Sep — RBI: the rules describe what we already built

```
Last year RBI asked lenders already using AI whether they keep audit logs of what it does.

About 18% said yes.

In June, RBI published draft rules on how banks and NBFCs should manage the risk of the models they run, AI included. Comments closed in July. A final version is coming.

None of what it asks for is unreasonable:

Validate every model you rely on, including the ones you bought from a vendor.
Explain the decision, not the model.
Keep a person in command.
Keep a record an examiner can read.

For a lot of lenders, that list is a year of work.

We read it differently. Krim was built on the same idea the draft describes: in regulated lending, a system should prove an action is allowed before it takes it. The draft didn't change our direction. It confirmed it.

So KrimOS already works this way. Every policy is dated and kept, so you can show which rule applied on the day. The checks run before an action, not after it. And every check writes down what it decided and why, as it happens.

Look again at that 18%. Most lenders running AI today couldn't show an examiner what it did last month. Anyone who waits for the final wording before they start building will be a year behind it.

#Lending #RBI
```

First comment:
```
https://www.krim.ai/insights/rbi-model-risk-management-2026-ai-lending
```
