// Question bank and checklists for PM Interview Practice.
// Every question and key point here is written new for this app.
// Each type has a 5-point checklist. "words" are simple hints used to pre-tick
// a point; the user always has the final say.

window.PMP_TYPES = [
  {
    id: "design",
    name: "Product design",
    blurb: "Design or improve a product for a user",
    checklist: [
      { id: "goal", label: "Clarified the goal and stated assumptions",
        tip: "Open by asking what success looks like and who it's for. Say your assumptions out loud before you design anything.",
        words: ["goal", "objective", "clarif", "assum", "scope", "success looks"] },
      { id: "users", label: "Picked a user group and their pain points",
        tip: "Name 2 or 3 user groups, pick one, and say why. Then list that group's biggest pain points.",
        words: ["user", "segment", "persona", "customer", "pain", "need"] },
      { id: "ideas", label: "Listed a few ideas, then chose one",
        tip: "Give at least three ideas before choosing. Pick one with a reason, such as impact against effort.",
        words: ["idea", "option", "solution", "feature", "prioriti", "impact"] },
      { id: "metrics", label: "Said how you'd measure success",
        tip: "End with one main metric for the idea you chose, plus one or two supporting metrics.",
        words: ["metric", "measure", "kpi", "retention", "conversion", "%", "engagement"] },
      { id: "risks", label: "Named risks or trade-offs",
        tip: "Mention what could go wrong or what you are giving up, and how you'd reduce it.",
        words: ["risk", "trade", "downside", "cost", "constraint", "however", "but"] }
    ]
  },
  {
    id: "metrics",
    name: "Metrics",
    blurb: "Choose and explain the right numbers",
    checklist: [
      { id: "goal", label: "Tied the metrics to the product's goal",
        tip: "Start with what the product or feature is for. Metrics only make sense against a goal.",
        words: ["goal", "mission", "objective", "purpose", "why"] },
      { id: "main", label: "Chose one main metric and said why",
        tip: "Pick a single main metric (a 'north star') and explain why it best shows real value to users.",
        words: ["north star", "primary", "main metric", "key metric", "one metric"] },
      { id: "journey", label: "Covered the user journey",
        tip: "Add metrics for each stage: getting users, first use, coming back, paying and recommending.",
        words: ["funnel", "acquisition", "activation", "retention", "referral", "revenue", "journey"] },
      { id: "guard", label: "Added a guardrail metric",
        tip: "Name a metric that must not get worse while you push the main one, such as complaints or cancellations.",
        words: ["guardrail", "counter", "cannibal", "side effect", "must not", "watch out"] },
      { id: "action", label: "Said what you'd do if a number moved",
        tip: "Explain what a rise or fall would tell you, and what you'd check or change next.",
        words: ["if it drop", "if it fall", "if it rise", "action", "investigate", "threshold", "target"] }
    ]
  },
  {
    id: "rca",
    name: "Root cause analysis",
    blurb: "Find out why a number changed",
    checklist: [
      { id: "confirm", label: "Confirmed the problem first",
        tip: "Ask how big the change is, since when, and whether the data itself is right before guessing causes.",
        words: ["since", "when did", "how much", "how big", "%", "clarif", "confirm"] },
      { id: "outside", label: "Checked outside causes",
        tip: "Rule out season, holidays, competitor moves, news and outages before blaming your own product.",
        words: ["season", "competit", "holiday", "festival", "external", "market", "news", "weather"] },
      { id: "inside", label: "Checked inside causes",
        tip: "Look at recent releases, bugs, pricing changes, marketing changes and tracking errors.",
        words: ["release", "bug", "deploy", "update", "change", "tracking", "pricing", "logging"] },
      { id: "segment", label: "Broke it down by segment",
        tip: "Split the drop by platform, city, new against returning users and app version to find where it lives.",
        words: ["segment", "platform", "android", "ios", "region", "city", "new user", "cohort", "version"] },
      { id: "next", label: "Named the likely cause and next step",
        tip: "Finish with your best guess at the cause and the first thing you'd do to prove or fix it.",
        words: ["likely", "hypothes", "root cause", "next step", "fix", "test", "verify"] }
    ]
  },
  {
    id: "guess",
    name: "Guesstimate",
    blurb: "Estimate a number step by step",
    checklist: [
      { id: "define", label: "Defined exactly what's being estimated",
        tip: "Pin down the unit, place and time period first, for example 'cups per day in the city'.",
        words: ["define", "clarif", "assum", "per day", "per year", "per month", "scope"] },
      { id: "approach", label: "Chose an approach",
        tip: "Say whether you'll go top-down (from population) or bottom-up (from one shop or one user), and why.",
        words: ["top-down", "top down", "bottom-up", "bottom up", "approach", "population", "supply", "demand"] },
      { id: "steps", label: "Broke it into small steps",
        tip: "Split the problem into groups, such as age or income, and estimate each one separately.",
        words: ["segment", "split", "break", "step", "multiply", "group", " x ", "*"] },
      { id: "numbers", label: "Used round, stated numbers",
        tip: "Write each number you assume, and round it so the maths stays easy to follow.",
        words: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "lakh", "crore", "million"] },
      { id: "check", label: "Sanity-checked the final number",
        tip: "Compare your answer with something you know, and say whether it feels too high or too low.",
        words: ["sanity", "check", "reasonable", "compare", "cross", "feels"] }
    ]
  },
  {
    id: "strategy",
    name: "Strategy",
    blurb: "Decide where a company should go next",
    checklist: [
      { id: "context", label: "Described the market and the company's position",
        tip: "Start with who the competitors are, what the company is good at, and how the market is changing.",
        words: ["market", "competit", "position", "share", "landscape", "strength"] },
      { id: "goal", label: "Stated the goal",
        tip: "Say what the company wants from this move: growth, profit, defending users or something else.",
        words: ["goal", "objective", "growth", "revenue", "profit", "win", "aim"] },
      { id: "options", label: "Compared at least two options",
        tip: "Lay out two or three paths, such as build, buy or partner, and weigh them against each other.",
        words: ["option", "alternativ", "either", "versus", " vs", "build", "buy", "partner"] },
      { id: "risks", label: "Named risks and how to reduce them",
        tip: "For your chosen path, list the biggest risks and one way to limit each.",
        words: ["risk", "mitigat", "downside", "threat", "reduce"] },
      { id: "plan", label: "Gave a recommendation and first steps",
        tip: "End with a clear 'I'd recommend…' and what you'd do in the first 3 months.",
        words: ["recommend", "i would", "i'd", "first step", "phase", "roadmap", "plan", "pilot"] }
    ]
  },
  {
    id: "behaviour",
    name: "Behavioural",
    blurb: "Tell a story about your own work",
    checklist: [
      { id: "situation", label: "Set the scene briefly",
        tip: "Give the situation in one or two lines: where you were, the team and what was at stake.",
        words: ["situation", "context", "when i", "at my", "team", "project", "company"] },
      { id: "task", label: "Said what you were responsible for",
        tip: "Make your own role clear: what were you asked to do, or what did you take on?",
        words: ["task", "responsib", "my role", "i was asked", "i owned", "i had to"] },
      { id: "action", label: "Explained what you did, step by step",
        tip: "Talk about 'I', not 'we'. Walk through the two or three things you did yourself.",
        words: ["i led", "i decided", "i built", "i spoke", "i ran", "i created", "i proposed", "i set up", "i talked", "i worked"] },
      { id: "result", label: "Shared the result, with a number if you can",
        tip: "Say how it ended. A number helps: time saved, users gained, a % change.",
        words: ["result", "outcome", "%", "improv", "increas", "reduc", "saved", "grew"] },
      { id: "learn", label: "Said what you learned",
        tip: "Close with what you'd do the same or differently next time.",
        words: ["learn", "lesson", "next time", "differently", "takeaway", "realised", "realized"] }
    ]
  }
];

window.PMP_QUESTIONS = [
  // Product design
  { id: "d1", type: "design", text: "Design an app that helps college students moving to a new city find a safe, affordable PG or hostel.",
    keys: ["Pick a segment, such as first-year students or girls moving alone, and say why.", "Pain points: trust, hidden costs, not seeing the place in person.", "Ideas: verified listings, video tours, reviews from current residents, deposit protection.", "Metric: share of searches that end in a booking, and how many stay past 3 months."] },
  { id: "d2", type: "design", text: "Improve how a family member books a doctor's appointment for elderly parents using their own phone.",
    keys: ["Two users: the person booking and the parent who attends.", "Pain points: managing several family profiles, reminders, sharing reports.", "Ideas: family profiles, reminders sent to the parent, one place for prescriptions.", "Metric: repeat bookings per family and missed appointments."] },
  { id: "d3", type: "design", text: "Design a feature for a food delivery app that lets an office team order lunch together.",
    keys: ["Users: the organiser and the people adding their own items.", "Pain points: collecting orders, splitting the bill, one delivery time.", "Ideas: shared cart link, cut-off time, split payment, one delivery.", "Metric: group orders a week and average order value against solo orders."] },
  { id: "d4", type: "design", text: "Design a product that helps small kirana store owners keep track of credit (udhaar) given to customers.",
    keys: ["User: the shop owner, often busy and not keen on typing.", "Pain points: forgotten amounts, awkward reminders, a paper book that gets lost.", "Ideas: quick voice or tap entry, polite reminder messages, pay by UPI link.", "Metric: share of credit repaid on time and active shops each week."] },
  { id: "d5", type: "design", text: "Improve a metro rail app for daily commuters.",
    keys: ["Segment: daily office commuters against occasional riders.", "Pain points: queues for tickets, crowding, last-mile travel.", "Ideas: monthly pass in the app, live crowd levels, linked feeder buses or bikes.", "Metric: share of trips paid in the app and weekly active riders."] },
  { id: "d6", type: "design", text: "Design a feature that keeps working professionals practising a new skill for 15 minutes a day.",
    keys: ["User: busy professionals with little free time and low energy after work.", "Pain points: forgetting, losing motivation, sessions that feel too long.", "Ideas: tiny daily lessons, a chosen reminder time, streaks, practice with a friend.", "Metric: share of users still practising after 30 days."] },

  // Metrics
  { id: "m1", type: "metrics", text: "You're the PM for a UPI payments app. What metrics would you track to judge the app's success?",
    keys: ["Goal: people trust the app enough to use it for everyday payments.", "Main metric idea: monthly users who make at least one payment.", "Journey: sign-ups, bank linked, first payment, repeat payments, merchant use.", "Guardrails: failed payments, fraud reports and complaint rate."] },
  { id: "m2", type: "metrics", text: "How would you measure the success of a 'Save for later' feature in a shopping app?",
    keys: ["Goal: help people come back and buy things they weren't ready to buy yet.", "Main metric idea: share of saved items bought within 30 days.", "Supporting: users who use the feature, and how many come back to their saved list.", "Guardrail: make sure it doesn't just delay purchases that would have happened anyway."] },
  { id: "m3", type: "metrics", text: "What's the main metric for the driver side of a ride-hailing app, and why?",
    keys: ["Goal: drivers earn well enough to stay and accept rides.", "Main metric idea: earnings per online hour.", "Supporting: ride acceptance rate, hours online, drivers still active after 3 months.", "Guardrail: rider wait times and cancellations."] },
  { id: "m4", type: "metrics", text: "A video streaming app launched 'Download to watch offline'. How do you know if it worked?",
    keys: ["Goal: let people watch where the internet is poor, such as while travelling.", "Main metric idea: hours watched offline by users who downloaded.", "Compare: total watch time of users who download against similar users who don't.", "Guardrail: phone storage complaints and downloads that are never watched."] },
  { id: "m5", type: "metrics", text: "Define success metrics for an online grocery app's 10-minute delivery promise.",
    keys: ["Goal: be the first app people open for a quick top-up.", "Main metric idea: share of orders delivered within 10 minutes.", "Supporting: orders per user per week and average basket size.", "Guardrails: delivery partner safety, items missing and cost per order."] },
  { id: "m6", type: "metrics", text: "Pick a main metric for a job portal for freshers, and explain your choice.",
    keys: ["Goal: freshers get interviews and jobs, not just applications.", "Main metric idea: users who get at least one interview call a month.", "Journey: profile complete, applications sent, replies, interviews, offers.", "Guardrail: spam applications that annoy employers."] },

  // Root cause analysis
  { id: "r1", type: "rca", text: "Daily orders on a food delivery app fell 15% last week. How would you find out why?",
    keys: ["Confirm: is it all cities, all days, all meals? Is the tracking right?", "Outside: festivals, weather, a competitor's offer.", "Inside: a new release, a price or fee change, payment failures.", "Segment by city, platform and new against returning users."] },
  { id: "r2", type: "rca", text: "Sign-ups on an edtech app dropped 30% right after a new onboarding flow was released.",
    keys: ["Check where in the new flow people leave.", "Compare app versions and platforms: is it one phone type?", "Look for bugs, slow screens or a new required step, such as phone number checks.", "Next step: roll back for some users and compare."] },
  { id: "r3", type: "rca", text: "Driver cancellations on a cab app rose sharply in one city. What might be causing it?",
    keys: ["Confirm the size and timing, and whether it's one area or the whole city.", "Outside: fuel prices, traffic, a local event, a rival paying drivers more.", "Inside: a fare change, longer pickup distances, a map or app bug.", "Talk to drivers: they will often say exactly why."] },
  { id: "r4", type: "rca", text: "A bank app's successful login rate fell from 98% to 90% overnight. What would you check?",
    keys: ["Overnight suggests a release, an outage or a change at a partner, such as SMS codes.", "Split by platform, app version and login method.", "Check one-time password delivery and server errors.", "Next step: fix or roll back, and tell affected users."] },
  { id: "r5", type: "rca", text: "Average time spent per session on a news app has been falling slowly for a month.",
    keys: ["A slow fall points to content, habits or competitors more than a bug.", "Is it fewer long reads, or are new users behaving differently?", "Check recent changes to the feed, notifications or article length.", "Compare with other apps and the news cycle."] },
  { id: "r6", type: "rca", text: "Refund requests on a shopping site doubled during the festive week.",
    keys: ["Confirm: more refunds per order, or just more orders?", "Look at the reasons people chose: damaged, late, wrong item.", "Split by seller, category and delivery partner.", "Check stock errors and delivery delays caused by the rush."] },

  // Guesstimate
  { id: "g1", type: "guess", text: "Estimate how many cups of tea are sold in Bengaluru in one day.",
    keys: ["Define: cups sold (not made at home), in one day.", "Approach: from population, then the share who buy tea outside.", "Split by groups, such as office workers, students and drivers, with cups per day each.", "Sanity check against the number of tea stalls you'd expect."] },
  { id: "g2", type: "guess", text: "Estimate the number of two-wheelers sold in India in a year.",
    keys: ["Define: new two-wheelers sold, including scooters and bikes.", "Approach: households that own one, and how often they replace it.", "Add first-time buyers in towns and villages.", "Sanity check: does the number per day feel right for showrooms?"] },
  { id: "g3", type: "guess", text: "Estimate how many people pass through one busy railway station in a big city on a weekday.",
    keys: ["Define: people entering or leaving, on one weekday.", "Approach: trains per hour, people per train, share who get on or off here.", "Split peak hours from off-peak hours.", "Sanity check against the size of the station."] },
  { id: "g4", type: "guess", text: "Estimate the monthly revenue of a busy tea stall next to an IT park.",
    keys: ["Approach: bottom-up, from one stall.", "Customers per hour, split into rush and quiet hours.", "Average spend per customer: tea, snacks, cigarettes.", "Multiply by days open in a month, then sanity check."] },
  { id: "g5", type: "guess", text: "Estimate how many smartphones are sold in India each month.",
    keys: ["Define: new phones, not second-hand.", "Approach: people who own a smartphone, and how many years they keep one.", "Add first-time buyers moving from basic phones.", "Divide the yearly total by 12 and sanity check."] },
  { id: "g6", type: "guess", text: "Estimate the number of weddings that take place in India in a year.",
    keys: ["Approach: population, then people reaching marriage age each year.", "Share of them who marry, and two people per wedding.", "Remember some years have more wedding dates than others.", "Sanity check with what you see in a typical wedding season."] },

  // Strategy
  { id: "s1", type: "strategy", text: "Should a food delivery company launch its own grocery delivery service?",
    keys: ["Strengths: delivery fleet, app users, payment data.", "Goal: more orders per user, or a new revenue line?", "Options: build its own stores, partner with shops, or buy a grocery startup.", "Risks: low profit on groceries, stock losses, strong rivals."] },
  { id: "s2", type: "strategy", text: "A regional bank wants to win young customers back from fintech apps. What should it do?",
    keys: ["Why young people choose fintech apps: speed, design, rewards.", "The bank's strengths: trust, branches, loans.", "Options: rebuild its own app, partner with a fintech, or launch a separate youth brand.", "First steps: a small pilot with clear numbers to beat."] },
  { id: "s3", type: "strategy", text: "Should a ride-hailing app start selling intercity bus tickets?",
    keys: ["Fit: same users, travel habits and payment flow.", "Goal: more trips per user and a bigger share of travel spend.", "Options: partner with bus operators, or aggregate existing booking sites.", "Risks: thin margins, bus delays hurting the brand."] },
  { id: "s4", type: "strategy", text: "An online learning company's growth has stalled. What would you suggest?",
    keys: ["Find out first: fewer new learners, or more people leaving?", "Options: new subjects, a cheaper plan, selling to companies, offline centres.", "Pick one with a clear reason, such as courses linked to jobs.", "Risks and a 3-month plan to test it."] },
  { id: "s5", type: "strategy", text: "Should a streaming app add a cheaper plan with ads?",
    keys: ["Goal: reach price-sensitive users without losing paying ones.", "Options: a plan with ads, a mobile-only plan, or no change.", "Risks: paying users switching down, viewers annoyed by ads.", "Test in one market first and watch revenue per user."] },
  { id: "s6", type: "strategy", text: "How would you take an app that works well in big cities into smaller towns?",
    keys: ["What's different: language, prices, internet speed, trust.", "Goal: new users at a cost that still makes sense.", "Options: local languages, a lighter app, cash or UPI on delivery, local partners.", "Start with a few towns, measure, then grow."] },

  // Behavioural
  { id: "b1", type: "behaviour", text: "Tell me about a time you disagreed with your manager or a senior teammate.",
    keys: ["Pick a real disagreement about work, not about a person.", "Show how you listened and brought data, not just opinion.", "Say how it ended, even if you didn't get your way.", "Finish with what you learned about working with others."] },
  { id: "b2", type: "behaviour", text: "Describe a project that didn't go as planned. What did you learn?",
    keys: ["Own your part; don't blame others.", "Explain what went wrong and when you noticed.", "Say what you did to recover or limit the damage.", "Share a lesson you've used since."] },
  { id: "b3", type: "behaviour", text: "Tell me about a time you made a decision without enough data.",
    keys: ["Explain why waiting for more data wasn't possible.", "Show how you reduced the risk, such as a small test or a way to undo it.", "Say what happened afterwards.", "Say what you'd do differently."] },
  { id: "b4", type: "behaviour", text: "Give an example of convincing people when you had no authority over them.",
    keys: ["Set up who you needed and why they had no reason to help.", "Show how you understood what they cared about.", "Explain how you made the case: data, a demo, a small win.", "End with the result and how the relationship stayed good."] },
  { id: "b5", type: "behaviour", text: "Tell me about a time you had to say no to a request.",
    keys: ["Who asked, and why it mattered to them.", "How you decided: impact against other priorities.", "How you said no kindly, perhaps offering something else.", "What happened next."] },
  { id: "b6", type: "behaviour", text: "Describe a time you used data to change a plan.",
    keys: ["What the plan was and why people believed in it.", "What data you looked at and what it showed.", "How you brought others round.", "The result, with a number if you can."] }
];
