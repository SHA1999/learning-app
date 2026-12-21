// Animated explainers for weeks 2–12. Week 1 keeps its rendered videos.
// Each scene pairs one narration line with one diagram. Diagram text stays
// short so it reads on a phone; the narration carries the full sentence.

export type Visual =
  | { kind: "title"; kicker: string; big: string; sub?: string }
  | { kind: "flow"; steps: string[]; note?: string }
  | { kind: "stack"; levels: [string, string][] }
  | {
      kind: "split";
      left: [string, string[]];
      right: [string, string[]];
      tone?: "good-bad" | "even";
    }
  | { kind: "chat"; messages: ["a" | "b", string][]; verdict?: string }
  | { kind: "checks"; items: [string, boolean | null][]; verdict: string }
  | { kind: "bars"; bars: [string, number][]; unit: string; note?: string }
  | { kind: "scatter"; trend: "down" | "up"; x: string; y: string }
  | { kind: "dots"; values: number[]; marks: [string, number][]; unit: string }
  | { kind: "scale"; left: string; right: string; tilt: -1 | 0 | 1 }
  | { kind: "cards"; items: [string, string][] }
  | { kind: "target"; hits: [number, number][]; caption: string }
  | {
      kind: "interval";
      rows: [label: string, low: number, mid: number, high: number][];
      unit: string;
    };

export type Scene = { say: string; visual: Visual };

export const explainers: Record<string, Scene[]> = {
  "law-2": [
    {
      say: "A judgment can run to many pages, but only part of it binds later courts. Let’s find that part.",
      visual: {
        kind: "title",
        kicker: "Reading a judgment",
        big: "What did the case actually decide?",
      },
    },
    {
      say: "Read every judgment in four moves: the facts that mattered, the question the court answered, its reasons and the order it made.",
      visual: {
        kind: "flow",
        steps: ["Material facts", "Issue", "Reasons", "Order"],
      },
    },
    {
      say: "A college expels a student after only a phone call, though its rule requires written notice. The court sets the expulsion aside, and also praises student mentoring.",
      visual: {
        kind: "split",
        left: [
          "Ratio decidendi",
          ["Written notice was required", "No notice, so the expulsion fails"],
        ],
        right: [
          "Passing remark",
          ["Praise for mentoring", "Helps explain, decides nothing"],
        ],
        tone: "even",
      },
    },
    {
      say: "Here’s a quick test. Remove a statement and ask whether the outcome would change. Changing the mentoring policy leaves the reasoning intact.",
      visual: {
        kind: "title",
        kicker: "The removal test",
        big: "Delete it. Does the result change?",
        sub: "If it does, it belongs to the ratio.",
      },
    },
    {
      say: "Under Article 141, the law declared by the Supreme Court binds every court in India. That’s why finding the ratio matters.",
      visual: {
        kind: "stack",
        levels: [
          ["Supreme Court", "Declares the law"],
          ["High Courts", "Bound by it"],
          ["Every other court", "Bound by it"],
        ],
      },
    },
  ],
  "law-3": [
    {
      say: "Contracts often form in a few short messages. One of them turns a negotiation into an agreement.",
      visual: {
        kind: "title",
        kicker: "Offer and acceptance",
        big: "When does a reply seal the deal?",
      },
    },
    {
      say: "Under the Indian Contract Act, a proposal seeks assent. An absolute and unqualified acceptance turns it into a promise.",
      visual: {
        kind: "flow",
        steps: ["Proposal", "Absolute acceptance", "Promise"],
        note: "Sections 2 and 7",
      },
    },
    {
      say: "A printer offers 200 copies for four thousand rupees, to be collected on Friday. The customer replies: agreed, if you deliver on Thursday.",
      visual: {
        kind: "chat",
        messages: [
          ["a", "200 copies for ₹4,000. Collect on Friday."],
          ["b", "Agreed if you deliver on Thursday."],
        ],
        verdict: "New time and delivery terms: a counter-proposal",
      },
    },
    {
      say: "The roles have flipped. The customer’s reply is now the proposal, so the deal forms only when the printer assents to it.",
      visual: {
        kind: "chat",
        messages: [
          ["b", "Agreed if you deliver on Thursday."],
          ["a", "Done. Thursday delivery it is."],
        ],
        verdict: "Now there is acceptance",
      },
    },
    {
      say: "Matching messages are only the start. Section 10 also asks about capacity, free consent, and lawful consideration and object.",
      visual: {
        kind: "cards",
        items: [
          ["Capacity", "Can each party contract?"],
          ["Free consent", "No coercion or fraud"],
          ["Consideration", "Lawful price or promise"],
          ["Object", "A lawful purpose"],
        ],
      },
    },
  ],
  "law-4": [
    {
      say: "A supplier misses a delivery. Some losses follow naturally. Others are too remote to recover.",
      visual: {
        kind: "title",
        kicker: "Damages for breach",
        big: "Which losses can you claim?",
      },
    },
    {
      say: "Section 73 covers loss that arises naturally in the usual course, or loss both parties knew at the start would likely follow a breach.",
      visual: {
        kind: "flow",
        steps: ["Breach", "Natural or foreseen loss", "Compensation"],
        note: "Section 73",
      },
    },
    {
      say: "A bakery pays a thousand rupees extra for replacement flour, and has receipts. Its owner also blames the delay for a lost television deal.",
      visual: {
        kind: "split",
        left: [
          "Likely recoverable",
          ["₹1,000 for replacement flour", "Receipts prove it"],
        ],
        right: ["Doubtful", ["A secret TV deal", "Supplier never knew"]],
        tone: "good-bad",
      },
    },
    {
      say: "For the TV deal, ask three questions. What did the supplier know when the contract was made? Was the loss likely? Did the delay really cause it?",
      visual: {
        kind: "checks",
        items: [
          ["Supplier knew of the deal", false],
          ["Loss was a likely result", null],
          ["Delay actually caused it", null],
        ],
        verdict: "Remote or unproven losses fall outside section 73",
      },
    },
    {
      say: "A claimant should also take reasonable steps to reduce the harm. Buying replacement flour quickly did exactly that.",
      visual: {
        kind: "title",
        kicker: "Reduce the harm",
        big: "Show the cause, the amount, and what you did to limit it.",
      },
    },
  ],
  "law-5": [
    {
      say: "Someone slips in a shop. The injury alone doesn’t prove negligence. Three links have to hold.",
      visual: {
        kind: "title",
        kicker: "Negligence",
        big: "An injury isn’t the whole story",
      },
    },
    {
      say: "First, a duty to take reasonable care. Second, conduct that falls short of reasonable precautions. Third, damage caused by that breach.",
      visual: { kind: "flow", steps: ["Duty of care", "Breach", "Damage"] },
    },
    {
      say: "A shop learns of a spill but leaves the aisle open for an hour. A customer falls and damages a phone. Every link looks present.",
      visual: {
        kind: "checks",
        items: [
          ["The shop owed customers care", true],
          ["Spill left an hour, no sign", true],
          ["A fall damaged the phone", true],
        ],
        verdict: "The chain seems to connect",
      },
    },
    {
      say: "Then the footage shows the customer tripped on a loose shoelace, away from the spill. The link between the spill and the damage weakens.",
      visual: {
        kind: "checks",
        items: [
          ["Duty", true],
          ["Breach", true],
          ["Damage caused by the spill", false],
        ],
        verdict: "The chain breaks at causation",
      },
    },
    {
      say: "Always ask what a reasonable person would have done. Here, a warning sign or a barrier might have prevented the fall.",
      visual: {
        kind: "title",
        kicker: "Reasonable precautions",
        big: "A sign or a barrier might have been enough.",
      },
    },
  ],
  "law-6": [
    {
      say: "Someone walks off with the wrong bag. Theft under section 303 of the Bharatiya Nyaya Sanhita breaks into separate questions.",
      visual: {
        kind: "title",
        kicker: "The elements of theft",
        big: "Wrong bag. Is it theft?",
      },
    },
    {
      say: "Is there movable property in someone’s possession? Was it moved without consent, express or implied? Was there dishonest intention at that moment?",
      visual: {
        kind: "cards",
        items: [
          ["Movable property", "In someone’s possession"],
          ["No consent", "Express or implied"],
          ["Moved", "In order to take it"],
          ["Dishonest intention", "At the time of taking"],
        ],
      },
    },
    {
      say: "At a library, two identical bags stand together. A reader carries one away, believing it’s theirs. Video proves the movement, but not dishonesty.",
      visual: {
        kind: "checks",
        items: [
          ["Movable bag in another’s possession", true],
          ["Moved without consent (on video)", true],
          ["Dishonest intention", false],
        ],
        verdict: "An honest mistake undermines intention",
      },
    },
    {
      say: "Evidence can shift the inference. A readable name tag, or messages before the taking, could point the other way.",
      visual: {
        kind: "split",
        left: ["Fits a mistake", ["Identical bags", "Taken openly"]],
        right: [
          "Could suggest dishonesty",
          ["A readable name tag", "Messages before the taking"],
        ],
        tone: "even",
      },
    },
    {
      say: "Keep possession and legal ownership as separate inquiries. One doesn’t answer the other.",
      visual: {
        kind: "title",
        kicker: "Remember",
        big: "Possession and ownership are different questions.",
      },
    },
  ],
  "law-7": [
    {
      say: "Imagine neither side brings any evidence. Who loses? That question points to who must prove a fact first.",
      visual: {
        kind: "title",
        kicker: "Burden of proof",
        big: "If nobody proves anything, who loses?",
        sub: "Bharatiya Sakshya Adhiniyam, sections 104 and 105",
      },
    },
    {
      say: "A lender sues for repayment. With no evidence of a loan, the claim fails. So the lender carries the first burden.",
      visual: {
        kind: "scale",
        left: "Lender: no proof of a loan",
        right: "Borrower",
        tilt: 1,
      },
    },
    {
      say: "Now the borrower admits the loan but says it was repaid in cash. That’s a new allegation, and a separate question.",
      visual: {
        kind: "flow",
        steps: ["Loan claimed", "Loan admitted", "Repaid in cash?"],
      },
    },
    {
      say: "Each side generally proves the facts its case depends on. Presumptions and special rules can change this.",
      visual: {
        kind: "split",
        left: ["Lender must show", ["A loan was made"]],
        right: ["Borrower must show", ["It was repaid in cash"]],
        tone: "even",
      },
    },
    {
      say: "Evidence has limits too. A bank transfer proves money moved. It doesn’t tell you whether it was a loan or a gift.",
      visual: {
        kind: "title",
        kicker: "Read evidence carefully",
        big: "A transfer shows money moved. Not why.",
      },
    },
  ],
  "law-8": [
    {
      say: "A buyer pays a deposit on a flat. Does the flat now belong to them? Not yet.",
      visual: {
        kind: "title",
        kicker: "Promises and property",
        big: "A deposit doesn’t make the flat yours.",
      },
    },
    {
      say: "Section 54 of the Transfer of Property Act separates a contract for sale from a sale. Only the sale transfers ownership.",
      visual: {
        kind: "split",
        left: [
          "Contract for sale",
          ["Terms of a future sale", "No interest in the property"],
        ],
        right: [
          "Sale",
          [
            "Ownership passes for a price",
            "Registered instrument at ₹100 or more",
          ],
        ],
        tone: "even",
      },
    },
    {
      say: "The buyer signs an agreement with a later completion date. Ownership moves only when a registered conveyance completes the sale.",
      visual: {
        kind: "flow",
        steps: [
          "Deposit and agreement",
          "Completion date",
          "Registered conveyance",
          "Ownership passes",
        ],
      },
    },
    {
      say: "Each document proves something different. Match the paper to the question you’re asking.",
      visual: {
        kind: "cards",
        items: [
          ["Receipt", "Payment was made"],
          ["Agreement", "Contractual rights"],
          ["Conveyance", "Transfer of title"],
          ["Seller’s authority", "Right to sell"],
        ],
      },
    },
    {
      say: "Before advising on title, examine the conveyance, its registration and the seller’s authority. Local rules and special regimes can matter too.",
      visual: {
        kind: "title",
        kicker: "Before you advise",
        big: "Check registration, authority and local rules.",
      },
    },
  ],
  "law-9": [
    {
      say: "Article 14 promises equality before the law and equal protection of the laws. Yet laws sort people into groups all the time.",
      visual: {
        kind: "title",
        kicker: "Equality before the law",
        big: "When may the State draw a line?",
      },
    },
    {
      say: "For a classification, ask two questions. Is there an intelligible distinction? Does it connect rationally to the policy’s purpose?",
      visual: {
        kind: "flow",
        steps: ["Intelligible distinction", "Rational connection to purpose"],
        note: "One part of equality analysis",
      },
    },
    {
      say: "A state scholarship aims to help students with long commutes. A distance threshold fits that aim. A surname rule doesn’t.",
      visual: {
        kind: "split",
        left: ["Distance threshold", ["Tracks commuting", "Fits the purpose"]],
        right: ["Surname rule", ["Unrelated to commuting", "No rational link"]],
        tone: "good-bad",
      },
    },
    {
      say: "Hard boundaries still raise questions. A student just below the line may travel twice as long as a student just above it.",
      visual: {
        kind: "bars",
        bars: [
          ["Just below the line: no scholarship", 80],
          ["Just above the line: scholarship", 40],
        ],
        unit: "min",
        note: "Illustrative daily travel time",
      },
    },
    {
      say: "Passing the classification test isn’t the end. It covers one part of equality analysis.",
      visual: {
        kind: "title",
        kicker: "Keep in mind",
        big: "A rational line can still be challenged.",
      },
    },
  ],
  "law-10": [
    {
      say: "The Supreme Court and the High Courts can both issue writs, but their powers are not the same.",
      visual: {
        kind: "title",
        kicker: "Constitutional remedies",
        big: "Which court, which Article?",
      },
    },
    {
      say: "Article 32 guarantees the right to approach the Supreme Court to enforce fundamental rights. Article 226 lets High Courts issue writs for those rights and for other purposes.",
      visual: {
        kind: "split",
        left: ["Article 32", ["Supreme Court", "Enforces Part III rights"]],
        right: [
          "Article 226",
          ["High Courts", "Rights and other public law duties"],
        ],
        tone: "even",
      },
    },
    {
      say: "A statutory board refuses to perform a clear public duty, and no fundamental right is in play. Article 226 deserves a close look.",
      visual: {
        kind: "flow",
        steps: [
          "Board refuses a public duty",
          "No fundamental right named",
          "Article 226",
          "Mandamus",
        ],
      },
    },
    {
      say: "Before choosing, weigh territory, the nature of the duty, other available remedies and whether the facts support the relief.",
      visual: {
        kind: "checks",
        items: [
          ["Territory", null],
          ["Nature of the duty", null],
          ["Alternative remedies", null],
          ["Facts support the relief", null],
        ],
        verdict: "The court still decides if relief is appropriate",
      },
    },
    {
      say: "Mandamus directs a public authority to perform its public duty. A court still decides whether that relief is appropriate.",
      visual: {
        kind: "title",
        kicker: "Mandamus",
        big: "“Perform your public duty.”",
      },
    },
  ],
  "law-11": [
    {
      say: "A precedent is a reason, not just a result. Its reach depends on how you state it.",
      visual: {
        kind: "title",
        kicker: "Arguing from precedent",
        big: "How far does a case reach?",
      },
    },
    {
      say: "State the rule narrowly to capture what was decided. Then propose a broader reading and test it against the court’s reasons.",
      visual: {
        kind: "flow",
        steps: [
          "State it narrowly",
          "Propose a broader reading",
          "Test against the reasons",
        ],
      },
    },
    {
      say: "In a first case, an authority ignored a mandatory hearing rule, and the penalty was set aside. In a second, a hearing is offered, but only by video.",
      visual: {
        kind: "split",
        left: ["Earlier case", ["No hearing at all", "Penalty set aside"]],
        right: [
          "New case",
          ["Hearing offered by video", "Applicant objects to format"],
        ],
        tone: "even",
      },
    },
    {
      say: "The first case answered the total absence of a hearing. The second turns on access and what the rule actually requires.",
      visual: {
        kind: "checks",
        items: [
          ["Earlier case decided the format question", false],
          ["Can the applicant take part?", null],
          ["What does the rule require?", null],
        ],
        verdict: "A material difference: a hearing was offered",
      },
    },
    {
      say: "Under Article 141, the law declared by the Supreme Court binds courts in India. Whether a principle applies depends on its scope and the facts.",
      visual: {
        kind: "title",
        kicker: "The sweet spot",
        big: "Narrow enough to be accurate. Broad enough to be useful.",
      },
    },
  ],
  "law-12": [
    {
      say: "In the final week, you bring it all together: a constitutional argument, an evidence plan and a request for relief.",
      visual: {
        kind: "title",
        kicker: "The scholarship moot",
        big: "Build a complete argument",
      },
    },
    {
      say: "Use IRAC. Frame the issue, state the rule, apply it to the contested facts and give a qualified conclusion.",
      visual: {
        kind: "flow",
        steps: ["Issue", "Rule", "Application", "Conclusion"],
        note: "IRAC",
      },
    },
    {
      say: "A public scholarship accepts only online applications. A documented outage hit one district on the final day.",
      visual: {
        kind: "split",
        left: [
          "Affected district",
          ["Outage on the final day", "Applications blocked"],
        ],
        right: ["Other districts", ["Normal access", "Applied on time"]],
        tone: "even",
      },
    },
    {
      say: "Weigh how a uniform deadline supports orderly administration against whether a short reopening would protect the same aim.",
      visual: {
        kind: "scale",
        left: "Uniform deadline",
        right: "Short reopening",
        tilt: 0,
      },
    },
    {
      say: "Separate the legal test from the evidence. Ask what the outage logs cannot show, meet the best counterargument, then choose a remedy.",
      visual: {
        kind: "cards",
        items: [
          ["Legal test", "Separate from the evidence"],
          ["Outage logs", "What can’t they show?"],
          ["Counterargument", "Answer the strongest one"],
          ["Remedy", "Choose it last"],
        ],
      },
    },
  ],
  "mind-2": [
    {
      say: "A test can give the same score every time and still measure the wrong thing.",
      visual: {
        kind: "title",
        kicker: "Reliability and validity",
        big: "Consistent isn’t the same as correct",
      },
    },
    {
      say: "Reliability is about consistency. Validity is about whether the evidence supports interpreting a score the way you want.",
      visual: {
        kind: "split",
        left: [
          "Reliability",
          ["Consistency", "Across occasions, items or raters"],
        ],
        right: ["Validity", ["Meaning", "Evidence for an interpretation"]],
        tone: "even",
      },
    },
    {
      say: "Picture darts grouped tightly, but far from the bullseye. That’s reliable, yet it misses the target.",
      visual: {
        kind: "target",
        hits: [
          [64, 30],
          [67, 33],
          [62, 34],
          [66, 28],
          [69, 31],
          [63, 27],
        ],
        caption: "Reliable, not valid",
      },
    },
    {
      say: "A typing task gives nearly identical scores a week apart. That supports test–retest reliability, if the skill is stable.",
      visual: {
        kind: "bars",
        bars: [
          ["First session", 62],
          ["One week later", 63],
        ],
        unit: "wpm",
        note: "Illustrative typing scores",
      },
    },
    {
      say: "Calling it a creativity test needs more. Compare it with independently judged original work, and check whether keyboard experience explains the scores.",
      visual: {
        kind: "checks",
        items: [
          ["Repeatable scores", true],
          ["Matches judged original work", null],
          ["Not just keyboard experience", null],
        ],
        verdict: "Validity needs its own evidence",
      },
    },
  ],
  "mind-3": [
    {
      say: "Every sample leaves someone out. The question is whether that changes your answer.",
      visual: {
        kind: "title",
        kicker: "Ethics and sampling",
        big: "Who’s missing from your study?",
      },
    },
    {
      say: "The target population is who you hope to understand. The sampling frame is who you can reach. The sample is who actually took part.",
      visual: {
        kind: "stack",
        levels: [
          ["Target population", "Who you hope to understand"],
          ["Sampling frame", "Who you can reach"],
          ["Sample", "Who took part"],
        ],
      },
    },
    {
      say: "A lecturer studies sleep by recruiting from a morning class. Late sleepers may be underrepresented.",
      visual: {
        kind: "split",
        left: ["Recruited", ["Morning-class students"]],
        right: [
          "Likely missing",
          ["Late sleepers", "People with other schedules"],
        ],
        tone: "even",
      },
    },
    {
      say: "Students may feel obliged to join if the lecturer grades them. Each fix targets a different problem.",
      visual: {
        kind: "cards",
        items: [
          ["Feels obligatory", "Independent recruitment"],
          ["Hard to say no", "A genuine choice to decline"],
          ["Morning only", "Accessible time slots"],
        ],
      },
    },
    {
      say: "Ethical design needs understandable information, voluntary participation and safeguards in proportion to the data and the risk.",
      visual: {
        kind: "title",
        kicker: "Ethical design",
        big: "Clear information. Free choice. Proportionate safeguards.",
      },
    },
  ],
  "mind-4": [
    {
      say: "Students who study more report less stress. It’s tempting to conclude that studying reduces stress. Slow down.",
      visual: {
        kind: "title",
        kicker: "Correlation and causation",
        big: "More study, less stress. Why?",
      },
    },
    {
      say: "This is a negative correlation. Higher values of one variable tend to go with lower values of the other.",
      visual: {
        kind: "scatter",
        trend: "down",
        x: "Hours of study",
        y: "Stress",
      },
    },
    {
      say: "Three stories fit the same pattern. Study lowers stress. Low stress makes study easier. Or predictable work hours drive both.",
      visual: {
        kind: "cards",
        items: [
          ["Study → calm", "Studying reduces stress"],
          ["Calm → study", "Low stress makes study easier"],
          ["Schedule → both", "Predictable hours drive both"],
        ],
      },
    },
    {
      say: "To test the third story, measure scheduling constraints. Even then, unmeasured influences may remain.",
      visual: {
        kind: "title",
        kicker: "Test a story",
        big: "Measure the common cause",
        sub: "Other unmeasured influences may remain.",
      },
    },
    {
      say: "Experiments help. Random assignment balances pre-existing differences across conditions, in expectation.",
      visual: {
        kind: "flow",
        steps: [
          "Random assignment",
          "Groups balanced in expectation",
          "Compare outcomes",
        ],
      },
    },
  ],
  "mind-5": [
    {
      say: "One summary number can mislead. Look at the whole distribution first.",
      visual: {
        kind: "title",
        kicker: "Reading data distributions",
        big: "What’s a typical score?",
      },
    },
    {
      say: "Five reading times: four, five, five, six and thirty minutes. The mean is ten. The median is five.",
      visual: {
        kind: "dots",
        values: [4, 5, 5, 6, 30],
        marks: [
          ["Median 5", 5],
          ["Mean 10", 10],
        ],
        unit: "min",
      },
    },
    {
      say: "The single thirty-minute time drags the mean upward. The median stays with the middle of the data.",
      visual: {
        kind: "title",
        kicker: "One value moved the mean",
        big: "Four of five readers took six minutes or less.",
      },
    },
    {
      say: "A long interruption might explain the thirty. Without an exclusion rule set in advance, investigate it and report how sensitive your summary is.",
      visual: {
        kind: "checks",
        items: [
          ["An interruption explains it?", null],
          ["Exclusion rule set in advance", false],
          ["Report with and without it", true],
        ],
        verdict: "Investigate. Don’t quietly delete.",
      },
    },
    {
      say: "Mean, median and spread each answer a different question. Plot the raw values before trusting a single summary.",
      visual: {
        kind: "cards",
        items: [
          ["Mean", "Total ÷ count"],
          ["Median", "Middle of the ordered values"],
          ["Spread", "How much scores vary"],
          ["Plot", "Look before you summarise"],
        ],
      },
    },
  ],
  "mind-6": [
    {
      say: "Seeing a dot and pressing a key feels instant. Underneath, neurons pass signals in a chain.",
      visual: {
        kind: "title",
        kicker: "Neurons and behaviour",
        big: "From a dot on screen to a key press",
      },
    },
    {
      say: "Dendrites receive many signals. If the combined input brings the axon’s trigger region to threshold, an action potential travels down the axon.",
      visual: {
        kind: "flow",
        steps: [
          "Dendrites receive input",
          "Threshold reached",
          "Action potential",
        ],
      },
    },
    {
      say: "At a chemical synapse, transmitter released from the terminal binds to receptors and changes how likely the next cell is to fire.",
      visual: {
        kind: "flow",
        steps: [
          "Transmitter released",
          "Binds to receptors",
          "Firing more or less likely",
        ],
      },
    },
    {
      say: "A reaction time bundles sensory processing, a decision and a movement into one number.",
      visual: {
        kind: "bars",
        bars: [
          ["See the dot", 120],
          ["Decide", 150],
          ["Move the finger", 100],
        ],
        unit: "ms",
        note: "Illustrative stages inside one reaction time",
      },
    },
    {
      say: "A longer time alone can’t say which stage slowed. Varying visual contrast helps isolate the sensory part.",
      visual: {
        kind: "title",
        kicker: "Isolate a stage",
        big: "Change the contrast. Watch the time.",
      },
    },
  ],
  "mind-7": [
    {
      say: "Forgetting can mean two things. The information never got in, or you can’t get it back out.",
      visual: {
        kind: "title",
        kicker: "Memory and retrieval",
        big: "Forgotten, or just hard to find?",
      },
    },
    {
      say: "Encoding brings information into memory, storage keeps it, and retrieval brings it back into use.",
      visual: {
        kind: "flow",
        steps: ["Encoding", "Storage", "Retrieval"],
      },
    },
    {
      say: "After studying twelve words, you freely recall five. On a recognition list, you pick out ten of the old words.",
      visual: {
        kind: "bars",
        bars: [
          ["Free recall", 5],
          ["Recognised", 10],
        ],
        unit: "of 12",
      },
    },
    {
      say: "But you also chose four new lures. A habit of saying yes inflates hits, so count false alarms too.",
      visual: {
        kind: "bars",
        bars: [
          ["Hits: old words chosen", 10],
          ["False alarms: lures chosen", 4],
        ],
        unit: "words",
      },
    },
    {
      say: "Test format changes performance, even after identical study. Recall asks you to produce. Recognition gives you cues.",
      visual: {
        kind: "split",
        left: ["Recall", ["You produce the answer", "Few cues"]],
        right: [
          "Recognition",
          ["You choose from options", "More cues, more guessing"],
        ],
        tone: "even",
      },
    },
  ],
  "mind-8": [
    {
      say: "Older adults read maps more accurately than teenagers. Is that age, or the world they grew up in?",
      visual: {
        kind: "title",
        kicker: "Development across time",
        big: "Age, or the era you grew up in?",
      },
    },
    {
      say: "Cross-sectional studies compare age groups at one time. Longitudinal studies revisit the same people.",
      visual: {
        kind: "split",
        left: ["Cross-sectional", ["Different age groups", "Measured once"]],
        right: ["Longitudinal", ["The same people", "Measured repeatedly"]],
        tone: "even",
      },
    },
    {
      say: "Older participants may simply have more experience with paper maps. That’s a cohort difference, and it can look like an age effect.",
      visual: {
        kind: "split",
        left: ["Older adults", ["Grew up with paper maps"]],
        right: ["Teenagers", ["Grew up with phone navigation"]],
        tone: "even",
      },
    },
    {
      say: "Following the same teenagers over time shows within-person change, so you can estimate each person’s trajectory.",
      visual: {
        kind: "flow",
        steps: ["Age 15", "Age 20", "Age 25"],
        note: "The same group, followed over time",
      },
    },
    {
      say: "Longitudinal designs have costs: practice from repeated tests, people dropping out, and a world that changes as you watch.",
      visual: {
        kind: "cards",
        items: [
          ["Practice effects", "Repeated tests lift scores"],
          ["Dropout", "Some people leave"],
          ["A changing world", "Tools and habits shift"],
        ],
      },
    },
  ],
  "mind-9": [
    {
      say: "Agreeing with a group in public can come from two very different motives.",
      visual: {
        kind: "title",
        kicker: "Conformity and social influence",
        big: "Why do we go along?",
      },
    },
    {
      say: "Normative influence is about acceptance and avoiding disapproval. Informational influence is about believing the group knows something you don’t.",
      visual: {
        kind: "split",
        left: ["Normative", ["Gain acceptance", "Avoid disapproval"]],
        right: [
          "Informational",
          ["The group seems to know", "Useful knowledge"],
        ],
        tone: "even",
      },
    },
    {
      say: "A trainee agrees with the senior team’s estimate in a meeting, then gives a different number in private.",
      visual: {
        kind: "chat",
        messages: [
          ["a", "Senior team: about twelve weeks."],
          ["b", "In the meeting: agreed, twelve."],
          ["b", "In private: honestly, eight."],
        ],
        verdict: "Only the public answer moved",
      },
    },
    {
      say: "That shift fits social pressure. If private estimates also move toward the group on hard tasks, uncertainty and perceived expertise deserve attention.",
      visual: {
        kind: "split",
        left: ["Private answer stays", ["Points to normative influence"]],
        right: [
          "Private answer moves too",
          ["Points to informational influence"],
        ],
        tone: "even",
      },
    },
    {
      say: "Both can produce the same public response. Study the conditions under which agreement changes.",
      visual: {
        kind: "title",
        kicker: "The lesson",
        big: "Same answer. Different reasons.",
      },
    },
  ],
  "mind-10": [
    {
      say: "Someone who chats all day at work reads silently on the train. Are they an extravert?",
      visual: {
        kind: "title",
        kicker: "Traits and individual differences",
        big: "Is a talker always talkative?",
      },
    },
    {
      say: "Trait models describe dimensions along which people vary. The Big Five are openness, conscientiousness, extraversion, agreeableness and neuroticism.",
      visual: {
        kind: "cards",
        items: [
          ["Openness", "Curiosity, new ideas"],
          ["Conscientiousness", "Organised, dependable"],
          ["Extraversion", "Sociable, energetic"],
          ["Agreeableness", "Cooperative, warm"],
          ["Neuroticism", "Prone to worry"],
        ],
      },
    },
    {
      say: "A trait score summarises a tendency across many observations. Behaviour also reflects the situation.",
      visual: {
        kind: "split",
        left: ["At work", ["Often starts conversations"]],
        right: ["On the train", ["Reads quietly"]],
        tone: "even",
      },
    },
    {
      say: "To study extraversion, sample several settings, and compare self-reports with ratings from people who know the person in different contexts.",
      visual: {
        kind: "flow",
        steps: ["Sample many settings", "Self-report", "Ratings by others"],
      },
    },
    {
      say: "A trait predicts tendencies, not single moments. One episode can be atypical.",
      visual: {
        kind: "title",
        kicker: "Where the score stops",
        big: "Tendencies, not single moments.",
      },
    },
  ],
  "mind-11": [
    {
      say: "Interviews give you words. Coding turns them into patterns without losing the context.",
      visual: {
        kind: "title",
        kicker: "Qualitative coding",
        big: "From quotes to themes",
      },
    },
    {
      say: "Two learners describe how they use recorded lectures.",
      visual: {
        kind: "chat",
        messages: [
          ["a", "“I replay the lecture after my shift.”"],
          ["b", "“Pausing lets me check unfamiliar terms.”"],
        ],
      },
    },
    {
      say: "A code is a short label for a meaningful feature. Here, flexible timing and control of pace.",
      visual: {
        kind: "cards",
        items: [
          ["“After my shift”", "Code: flexible timing"],
          ["“Pausing lets me check”", "Code: control of pace"],
        ],
      },
    },
    {
      say: "Together, the codes suggest a broader pattern that answers the research question. Keep the theme tentative.",
      visual: {
        kind: "flow",
        steps: ["Excerpts", "Codes", "Theme: control over study conditions"],
      },
    },
    {
      say: "Check cases that challenge you, like a learner who finds recordings distracting. Record why you chose each code, and how your expectations may guide you.",
      visual: {
        kind: "cards",
        items: [
          ["Challenging case", "Recordings feel distracting"],
          ["Code rationale", "Why each label fits"],
          ["Reflexive note", "How your view shapes it"],
        ],
      },
    },
  ],
  "mind-12": [
    {
      say: "A strong proposal fixes the key decisions before anyone sees the outcomes.",
      visual: {
        kind: "title",
        kicker: "A research proposal",
        big: "Plan before you peek",
      },
    },
    {
      say: "Specify the question, a directional prediction if justified, the primary measure and the comparison.",
      visual: {
        kind: "flow",
        steps: ["Question", "Prediction", "Primary measure", "Comparison"],
      },
    },
    {
      say: "Compare a retrieval exercise with rereading, for equal time, using random assignment. The primary outcome is next-day recall out of twenty.",
      visual: {
        kind: "split",
        left: ["Retrieval practice", ["Equal time", "Random assignment"]],
        right: ["Rereading", ["Equal time", "Random assignment"]],
        tone: "even",
      },
    },
    {
      say: "Report the difference in mean scores with an interval estimate. A wide interval spanning both benefit and harm limits a confident conclusion.",
      visual: {
        kind: "interval",
        rows: [
          ["Narrow interval", 1, 2.5, 4],
          ["Wide interval", -2, 1.5, 5],
        ],
        unit: "Difference in recall, points",
      },
    },
    {
      say: "Explain sampling and missing data, separate planned tests from later exploration, and build in ethical safeguards.",
      visual: {
        kind: "cards",
        items: [
          ["Sampling", "How people are recruited"],
          ["Missing data", "Defined in advance"],
          ["Planned tests", "Kept apart from exploration"],
          ["Ethics", "Safeguards built in"],
        ],
      },
    },
  ],
};
