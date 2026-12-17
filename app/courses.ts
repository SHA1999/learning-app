export type Subject = "law" | "mind";
export const subjects: Subject[] = ["law", "mind"];
export const names = { law: "Indian Law", mind: "MS Psychology" };
export const programs = {
  law: [
    [
      "National Law School of India University",
      "Legal methods, contracts, torts, criminal law, property and constitutional law inform the sequence.",
      "https://www.nls.ac.in/programme/3-year-llb-hons/",
    ],
    [
      "University of Delhi",
      "The LL.B. syllabus pairs core subjects with tutorials and moot work. Here you’ll draft briefs and argue both sides.",
      "https://www.du.ac.in/uploads/RevisedSyllabi1/Annexure-73.%20LLB_1.pdf",
    ],
  ],
  mind: [
    [
      "University College London",
      "The Psychological Sciences MSc connects research design and statistics with cognition, development and social psychology.",
      "https://www.ucl.ac.uk/prospective-students/graduate/taught-degrees/psychological-sciences-msc-2026",
    ],
    [
      "CHRIST University",
      "The MSc Psychology (Clinical) syllabus informs the qualitative methods strand. This course does not include clinical training.",
      "https://ncr.christuniversity.in/uploads/cmsmenu/MSc%20Psychology%20%28Clinical%29%20%281%29_20231229010023.pdf",
    ],
  ],
};
export type Question = [
  prompt: string,
  correct: string,
  alternate: string,
  distractor: string,
  feedback: string,
];
export type Unit = {
  title: string;
  minutes: number;
  goal: string;
  concept: string;
  example: string;
  reading: [string, string];
  choice: Question;
  quiz: [Question, Question, Question];
  task: [
    title: string,
    prompt: string,
    minimum: number,
    criteria1: string,
    criteria2: string,
    criteria3: string,
  ];
};
const constitution =
  "https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf";
const contract =
  "https://www.indiacode.nic.in/bitstream/123456789/2187/2/A187209.pdf";
export const law: Unit[] = [
  {
    title: "The Indian Legal System",
    minutes: 12,
    goal: "Trace a dispute through India’s courts and decide where a legal question belongs.",
    concept:
      "A court needs jurisdiction, the legal authority to hear a dispute. Start with the subject matter, location and value of the claim. In the ordinary court system, district and other subordinate courts handle much of the fact-finding. A High Court supervises the courts in its territory. The Supreme Court sits at the apex.",
    example:
      "A supplier says a shop owes ₹80,000. They disagree over whether the goods arrived. A trial court might hear witnesses and examine delivery receipts. A later appeal could challenge how the trial court interpreted the agreement. Each appeal needs a legal route. The hierarchy alone never guarantees another hearing.",
    reading: [
      "Supreme Court of India · Constitution and court structure",
      "https://www.sci.gov.in/constitution/",
    ],
    choice: [
      "A neighbour disputes the boundary of a garden. There is no special tribunal or constitutional issue. Where would you start your research?",
      "The local civil court’s territorial and subject jurisdiction",
      "The Supreme Court’s original jurisdiction",
      "The nearest criminal appellate court",
      "The parties need a forum that can hear the civil claim and examine evidence. Check local rules, valuation and any statutory exceptions before choosing a specific court.",
    ],
    quiz: [
      [
        "What does jurisdiction describe?",
        "Legal authority to hear a matter",
        "The result of a trial",
        "How persuasive a witness is",
        "Authority can depend on the subject, value and location of a claim.",
      ],
      [
        "Which court supervises subordinate courts in its territory?",
        "The High Court",
        "A sessions court in a different state",
        "A village court",
        "A High Court oversees the subordinate judiciary in its territory.",
      ],
      [
        "Does losing a civil claim guarantee a Supreme Court hearing?",
        "No, a legal route must exist",
        "Yes, for every money claim",
        "Yes, after two requests",
        "The existence of a higher court does not create an automatic right of appeal.",
      ],
    ],
    task: [
      "Map a case through the courts",
      "A Pune bookseller denies receiving a shipment. Write a client note explaining where a claim might begin, what evidence matters and why an appeal is uncertain. Finish with a question you would ask the supplier.",
      120,
      "Identify two jurisdictional facts to check.",
      "Explain what a delivery record could prove.",
      "Distinguish trial from appeal.",
    ],
  },
  {
    title: "Reading a Judgment",
    minutes: 15,
    goal: "Separate material facts and the legal principle from the result of a case.",
    concept:
      "A judgment answers a question in a factual setting. Write down the facts that made a difference, the issue the court resolved, its reasons and the order it made. The ratio decidendi is the principle necessary to decide the case. A passing observation may illuminate the reasoning without deciding that issue.",
    example:
      "Suppose a rule requires written notice. A court invalidates an expulsion because the student only received a phone call. It also praises student mentoring. The notice requirement explains the outcome. Changing the college’s mentoring policy would leave that reasoning intact. Under Article 141, the law declared by the Supreme Court binds courts across India.",
    reading: [
      "Supreme Court · Judgment of 17 August 2023, pp. 53–55",
      "https://api.sci.gov.in/supremecourt/2011/38510/38510_2011_12_1501_46128_Judgement_17-Aug-2023.pdf#page=54",
    ],
    choice: [
      "Another student received a signed letter. What should a lawyer do with the phone-call decision?",
      "Distinguish it on the notice fact",
      "Assume every expulsion is invalid",
      "Rely only on the mentoring comment",
      "Written notice changes the fact that drove the earlier outcome. Other defects could still matter.",
    ],
    quiz: [
      [
        "What is the ratio?",
        "The principle necessary for the decision",
        "Every sentence of the judgment",
        "The date of the order",
        "Trace the link between the issue, the facts and the reasoning.",
      ],
      [
        "What does Article 141 address?",
        "Law declared by the Supreme Court",
        "District court fees",
        "Rules for admitting students",
        "The law declared binds courts throughout India.",
      ],
      [
        "Which fact matters most under a written notice rule?",
        "How notice was delivered",
        "The student’s surname",
        "The length of the judgment",
        "A change in the method of delivery could change the result.",
      ],
    ],
    task: [
      "Brief the notice decision",
      "Write a case brief for the fictional expulsion. Add a second paragraph arguing whether a timestamped email changes the outcome. State what the rule leaves unresolved.",
      150,
      "Separate facts, issue, reasoning and order.",
      "Quote the fictional requirement accurately.",
      "Give one argument against your position.",
    ],
  },
  {
    title: "Offer and Acceptance",
    minutes: 13,
    goal: "Identify which message changes a negotiation into an agreement.",
    concept:
      "Under section 2 of the Indian Contract Act, a proposal expresses willingness to act or abstain with a view to getting assent. Acceptance turns the proposal into a promise. Section 7 requires an absolute and unqualified acceptance. Ask whether a reply accepts the actual terms or proposes different ones.",
    example:
      "A printer offers 200 copies for ₹4,000 with Friday collection. The customer replies, ‘Agreed if you deliver on Thursday.’ Both time and delivery terms change. The printer still needs to assent. Even matching messages leave other questions, including capacity, free consent and lawful consideration and object under section 10.",
    reading: ["Indian Contract Act, 1872 · Sections 2, 7 and 10", contract],
    choice: [
      "The printer offers Thursday delivery for ₹4,500. Which response is an unqualified acceptance?",
      "I accept Thursday delivery at ₹4,500.",
      "I accept if you include binding.",
      "I could manage ₹4,300.",
      "The first response accepts every proposed term. A condition or a lower price reopens negotiation.",
    ],
    quiz: [
      [
        "What does an accepted proposal become?",
        "A promise",
        "An invitation to negotiate",
        "A court order",
        "Section 2(b) connects acceptance with a promise.",
      ],
      [
        "What does section 7 require?",
        "Unqualified acceptance",
        "An increase in price",
        "Two witnesses in every case",
        "Adding a condition can change the proposed exchange.",
      ],
      [
        "Beyond agreement, what is relevant under section 10?",
        "Capacity and free consent",
        "The parties’ popularity",
        "The length of the conversation",
        "Check the remaining conditions of enforceability.",
      ],
    ],
    task: [
      "Redraft the negotiation",
      "Draft a four-message exchange between a caterer and an organiser. Include a conditional reply, a revised offer and a clear acceptance. Annotate the effect of each message.",
      120,
      "Specify price and performance dates.",
      "Identify the changed term.",
      "Flag one section 10 issue.",
    ],
  },
  {
    title: "Damages for Breach",
    minutes: 15,
    goal: "Build a defensible claim for compensation and identify remote losses.",
    concept:
      "Section 73 asks what loss naturally arose in the usual course, or what the parties knew at formation would likely result from breach. Remote and indirect losses fall outside that measure. Show the causal connection and evidence of the amount. Account for reasonable opportunities to reduce the harm.",
    example:
      "A bakery pays ₹1,000 extra to replace a missed flour delivery. Its owner also says the delay cost a secret television deal. Receipts support the replacement cost. For the deal, ask what the supplier knew when the contract was made, whether it was likely and whether the delay actually caused the loss.",
    reading: [
      "Indian Contract Act, 1872 · Section 73 and illustrations",
      contract + "#page=29",
    ],
    choice: [
      "The supplier received a written description of the TV deal before signing. What changes?",
      "Special loss may have been within both parties’ knowledge",
      "All claimed profits are automatically due",
      "The replacement receipts no longer matter",
      "Advance knowledge strengthens one element. Causation, likelihood and proof of amount remain open.",
    ],
    quiz: [
      [
        "When is knowledge of special circumstances assessed?",
        "When contracting",
        "Only during trial",
        "Only after breach",
        "Section 73 looks at what the parties knew when they made the contract.",
      ],
      [
        "Which evidence best supports extra cost?",
        "Original and replacement invoices",
        "A social media complaint",
        "A competitor’s unrelated bill",
        "The difference measures additional spending.",
      ],
      [
        "Why consider a substitute supplier?",
        "It could reduce avoidable loss",
        "It cancels every claim",
        "It changes the original contract price",
        "Available ways to remedy the inconvenience affect assessment of damages.",
      ],
    ],
    task: [
      "Calculate a damages claim",
      "A florist promised roses for ₹8,000. A replacement costs ₹9,500. The buyer claims ₹40,000 in lost referrals. Write a demand and then challenge its weakest item as opposing counsel.",
      150,
      "Calculate the extra cost.",
      "Apply both routes under section 73.",
      "Name missing evidence and mitigation options.",
    ],
  },
  {
    title: "Negligence in Everyday Life",
    minutes: 14,
    goal: "Test each link between a duty of care and a claimed injury.",
    concept:
      "A civil negligence argument starts with a duty to take reasonable care. Next, compare the conduct with the precautions a reasonable person would take in those circumstances. Then connect the breach to the damage. An injury by itself leaves all three questions open.",
    example:
      "A shop learns of a spill but leaves the aisle open for an hour. A customer falls and damages a phone. A warning sign or barrier might have prevented the fall. If camera footage shows the customer tripped over a loose shoelace away from the spill, the link between spill and damage weakens.",
    reading: [
      "Supreme Court · Civil negligence, paragraph 11",
      "https://api.sci.gov.in/jonew/judis/34847.pdf#page=7",
    ],
    choice: [
      "Which investigation best tests whether a precaution was feasible?",
      "Check the spill report time and available barriers",
      "Check the customer’s phone brand",
      "Count the shop’s social media reviews",
      "Notice, time and available precautions help assess reasonable care.",
    ],
    quiz: [
      [
        "What is breach here?",
        "Falling short of reasonable care",
        "Any expensive injury",
        "Owning a shop",
        "Breach compares conduct with a relevant standard.",
      ],
      [
        "Which fact most directly challenges causation?",
        "The fall happened elsewhere",
        "The shop has insurance",
        "The phone was new",
        "An alternative mechanism can break the proposed connection.",
      ],
      [
        "What should follow proof of breach?",
        "Connect it to actual harm",
        "Assume all claimed loss",
        "Ignore the event sequence",
        "A breach alone does not establish the damage it caused.",
      ],
    ],
    task: [
      "Argue both sides of a fall",
      "Prepare opposing opening statements for the shop and the customer. Make both accounts consistent with a missing five minutes of camera footage.",
      160,
      "Discuss duty and reasonable precautions.",
      "Explain competing causes.",
      "Name evidence that could change your view.",
    ],
  },
  {
    title: "The Elements of Theft",
    minutes: 14,
    goal: "Apply section 303 of the Bharatiya Nyaya Sanhita to a disputed taking.",
    concept:
      "Break theft into questions. Is there movable property in someone’s possession? Did a person move it to take it without consent? Did they intend to take it dishonestly at that point? Consider both express and implied consent. Possession and legal ownership are distinct inquiries.",
    example:
      "At a library, two identical bags stand together. A reader carries one away believing it is theirs. Video establishes movement, but the honest mistake would undermine dishonest intention. A readable name tag or messages before the taking could change that inference.",
    reading: [
      "Bharatiya Nyaya Sanhita, 2023 · Section 303",
      "https://www.indiacode.nic.in/bitstream/123456789/20062/1/a2023-45.pdf#page=86",
    ],
    choice: [
      "The reader had permission to take that bag to the desk. Which element is directly affected?",
      "Absence of consent",
      "Whether a bag is movable",
      "Whether a camera was present",
      "Permission within its scope changes the consent analysis. Ask who gave it and what they authorised.",
    ],
    quiz: [
      [
        "What action does section 303 require?",
        "Movement to effect the taking",
        "A later sale",
        "A written demand",
        "Movement in order to take the property matters.",
      ],
      [
        "When is dishonest intention central?",
        "At the taking",
        "Only at trial",
        "Only after resale",
        "Examine intent at the relevant act.",
      ],
      [
        "What can consent include?",
        "Implied permission",
        "Only a signed deed",
        "Only permission recorded on video",
        "Consent can be express or implied in context.",
      ],
    ],
    task: [
      "Test the missing-bag story",
      "Draft a short defence memo for the library incident. Give the strongest prosecution inference before answering it. Separate the video evidence from your assumptions.",
      150,
      "List the statutory elements.",
      "Explain why timing matters.",
      "Ask for one additional piece of evidence.",
    ],
  },
  {
    title: "Who Must Prove What?",
    minutes: 13,
    goal: "Translate a claim into facts and assign the initial burden of proof.",
    concept:
      "Section 104 of the Bharatiya Sakshya Adhiniyam links a request for judgment to the facts on which the asserted right or liability depends. Section 105 asks who would fail if neither side produced evidence. Particular facts, presumptions and special rules can affect the analysis.",
    example:
      "A lender sues for repayment. Without evidence of a loan the claim may fail. If the borrower admits the loan but says it was repaid in cash, the repayment allegation poses a separate question. A bank transfer may establish movement of money without revealing whether it was a gift or loan.",
    reading: [
      "Bharatiya Sakshya Adhiniyam, 2023 · Sections 104–106",
      "https://www.indiacode.nic.in/bitstream/123456789/20063/1/a2023-47.pdf#page=36",
    ],
    choice: [
      "Which fact does a signed repayment receipt address most directly?",
      "Whether a payment was acknowledged",
      "Whether the original loan was wise",
      "Whether interest rates are fair",
      "Connect each exhibit to the specific proposition it supports, then test its authenticity.",
    ],
    quiz: [
      [
        "What is the section 105 thought experiment?",
        "Who fails with no evidence?",
        "Who speaks first?",
        "Who has more documents?",
        "Removing evidence helps identify the burden.",
      ],
      [
        "A transfer record alone usually shows what?",
        "Money moved",
        "Why money moved",
        "All terms of the loan",
        "Purpose needs context.",
      ],
      [
        "Which is a separate factual assertion?",
        "I paid it back on Friday.",
        "The law is unfair.",
        "I dislike litigation.",
        "Repayment is a fact that can be tested against records.",
      ],
    ],
    task: [
      "Build an evidence table",
      "For a disputed ₹20,000 transfer, write three rows linking a factual claim, the party relying on it and a document. Explain one alternative interpretation of the strongest record.",
      120,
      "Include the purpose of the transfer.",
      "Address alleged repayment.",
      "Identify an evidential gap.",
    ],
  },
  {
    title: "Promises and Property",
    minutes: 12,
    goal: "Distinguish an agreement to sell land from a transfer of ownership.",
    concept:
      "Section 54 of the Transfer of Property Act defines sale as a transfer of ownership for a price. For tangible immovable property worth ₹100 or more it specifies a registered instrument. A contract for sale sets the terms of a future sale and by itself creates no interest in or charge on the property.",
    example:
      "A buyer pays a deposit on a flat and signs an agreement fixing a later completion date. The receipt helps prove payment. The agreement may support contractual rights. To assess title, examine the conveyance, registration and the seller’s authority. Local rules and special regimes can also matter.",
    reading: [
      "Transfer of Property Act, 1882 · Section 54",
      "https://www.indiacode.nic.in/bitstream/123456789/14648/1/tpa.pdf#page=20",
    ],
    choice: [
      "The buyer produces only a deposit receipt. What should you request next to test transfer of title?",
      "The registered sale instrument and title records",
      "The furniture catalogue",
      "A verbal estimate of market value",
      "Payment and conveyance address different issues. A record still requires verification.",
    ],
    quiz: [
      [
        "What passes in a sale?",
        "Ownership",
        "Only a promise to negotiate",
        "Only a valuation",
        "Section 54 links transfer of ownership with price.",
      ],
      [
        "Can the price be partly promised?",
        "Yes",
        "Only if paid in cash",
        "Never",
        "The definition permits paid and promised components.",
      ],
      [
        "What does the contract for sale alone establish?",
        "Agreed terms for a future sale",
        "Automatic ownership",
        "An automatic charge on the flat",
        "The agreement alone creates no such proprietary interest.",
      ],
    ],
    task: [
      "Explain a flat purchase",
      "Write a plain-language email to a fictional buyer who thinks a deposit makes them the owner. Explain what each document can establish and where uncertainty remains.",
      130,
      "Distinguish payment from title.",
      "Apply section 54.",
      "List two verification steps.",
    ],
  },
  {
    title: "Equality Before the Law",
    minutes: 15,
    goal: "Examine the dividing line in a public policy under Article 14.",
    concept:
      "Article 14 protects persons against denial of equality before the law or equal protection of the laws by the State. For a classification challenge, identify an intelligible distinction between those included and excluded. Then ask whether it has a rational connection to the policy’s purpose. This test covers one part of equality analysis.",
    example:
      "A state scholarship aims to help students with long commutes. A distance threshold fits that aim more readily than a surname rule. A hard boundary still raises questions. A student just below the threshold may spend twice as long travelling as a student just above it.",
    reading: [
      "Supreme Court · Article 14 and reasonable classification, p. 19",
      "https://api.sci.gov.in/jonew/judis/41952.pdf#page=19",
    ],
    choice: [
      "The scheme instead uses the colour of a student’s backpack. What is the clearest objection?",
      "No evident connection to commuting hardship",
      "All classifications are prohibited",
      "Scholarships cannot have a stated purpose",
      "Even an easily observed distinction needs a rational connection to the aim.",
    ],
    quiz: [
      [
        "Who is protected by Article 14?",
        "Any person within India’s territory",
        "Only taxpayers",
        "Only citizens over 18",
        "Article 14 uses the term person.",
      ],
      [
        "What is a rational nexus?",
        "A logical relation to the object",
        "An exact headcount",
        "A unanimous vote",
        "Connect the grouping to its purpose.",
      ],
      [
        "Which fact tests the distance proxy?",
        "Travel time on different routes",
        "The font on the form",
        "The applicant’s favourite subject",
        "Real travel conditions can expose a poor fit.",
      ],
    ],
    task: [
      "Challenge a scholarship rule",
      "A state reimburses travel only for students living over 15 km away. Write an Article 14 argument and the state’s strongest reply. Suggest a workable revision.",
      180,
      "Identify both comparison groups.",
      "Test the link to the objective.",
      "Answer one administrative difficulty.",
    ],
  },
  {
    title: "Constitutional Remedies",
    minutes: 15,
    goal: "Compare the scope of Articles 32 and 226 before choosing a remedy.",
    concept:
      "Article 32 guarantees the right to move the Supreme Court to enforce Part III rights. Article 226 gives High Courts writ powers for fundamental rights and other purposes, including appropriate public law claims. Consider territory, the nature of the duty, available alternatives and whether the facts support the requested relief.",
    example:
      "A statutory board refuses to perform a clear public duty. The claimant identifies no fundamental right. Article 226 deserves investigation because the issue may involve a legal duty outside Part III. Mandamus can direct performance of a public duty. A court still considers whether relief is appropriate.",
    reading: ["Constitution of India · Articles 32 and 226", constitution],
    choice: [
      "A petition relies only on a statutory public duty. What is missing from an Article 32 argument?",
      "A connection to a fundamental right",
      "A second lawyer",
      "A newspaper story",
      "The scope of Article 32 turns on enforcement of Part III rights.",
    ],
    quiz: [
      [
        "Which court exercises Article 226 powers?",
        "A High Court",
        "A district court",
        "A consumer commission",
        "Article 226 confers powers on High Courts.",
      ],
      [
        "Which remedy might compel public duty?",
        "Mandamus",
        "A price quotation",
        "A private invoice",
        "Mandamus concerns a duty enforceable through public law.",
      ],
      [
        "Does a possible route guarantee relief?",
        "No, the court assesses the claim",
        "Yes, upon filing",
        "Yes, if requested twice",
        "A jurisdictional route and a successful remedy are different questions.",
      ],
    ],
    task: [
      "Draft a prayer for relief",
      "A fictional board ignores an application it must consider. Identify the duty, evaluate two constitutional routes and draft a precise request for the court.",
      160,
      "Identify the responsible authority.",
      "Compare Articles 32 and 226.",
      "Distinguish consideration from a guaranteed outcome.",
    ],
  },
  {
    title: "Arguing from Precedent",
    minutes: 16,
    goal: "Test a proposed rule against a materially different set of facts.",
    concept:
      "State a precedent narrowly enough to capture the issue actually decided. Then propose a broader reading and test it against the reasons. Under Article 141 the law declared by the Supreme Court binds courts in India. Whether a particular principle applies depends on its scope and the relevant facts.",
    example:
      "A fictional judgment sets aside a penalty because an authority ignored a mandatory hearing rule. Later, an authority offers a hearing by video. The applicant objects to the format. The first case answers the total absence of a hearing. The later case also turns on access and what the rule requires.",
    reading: ["Constitution of India · Article 141", constitution],
    choice: [
      "Which new fact most strengthens the analogy to no hearing?",
      "The authority never provided a working link",
      "The hearing began at noon",
      "The authority changed its logo",
      "An inaccessible hearing could undermine the very opportunity protected by the rule.",
    ],
    quiz: [
      [
        "What is distinguishing a case?",
        "Explaining a material difference",
        "Erasing a judgment",
        "Repeating its order",
        "A material difference can limit the reach of the earlier principle.",
      ],
      [
        "Which detail helps define the ratio?",
        "The issue actually decided",
        "The page margins",
        "The advocate’s age",
        "Read the reasoning in light of the question before the court.",
      ],
      [
        "What is a useful test of a broad reading?",
        "Try a counterexample",
        "Count the citations",
        "Repeat it louder",
        "A counterexample reveals what the reasons can support.",
      ],
    ],
    task: [
      "Prepare a two-minute moot",
      "Write oral submissions for the video-hearing applicant. Anticipate a judge asking whether an online invitation counts as a hearing. Prepare a concise answer for each side.",
      180,
      "State a narrow rule.",
      "Apply the strongest factual analogy.",
      "Answer the strongest distinction.",
    ],
  },
  {
    title: "The Scholarship Moot",
    minutes: 20,
    goal: "Combine a constitutional argument, an evidence plan and a request for relief.",
    concept:
      "Use IRAC to organise a submission. Frame a specific issue, state the relevant rule, apply it to contested facts and give a qualified conclusion. Separate the legal test from the evidence that might satisfy it. Include the best counterargument before choosing a remedy.",
    example:
      "A public scholarship accepts online applications only. A documented outage affected one district on the final day. Compare affected and unaffected applicants. Ask how a uniform deadline supports orderly administration and whether a short reopening would protect the same aim. Identify what the outage logs cannot establish.",
    reading: ["Constitution of India · Articles 14 and 226", constitution],
    choice: [
      "Which evidence would most directly connect an applicant to the outage?",
      "A failed submission timestamp matched to service logs",
      "A general article on internet access",
      "The scholarship’s logo",
      "Matching records connect the general event to a particular attempted application.",
    ],
    quiz: [
      [
        "Which part of IRAC connects facts and rules?",
        "Application",
        "Issue",
        "Conclusion",
        "Show how each significant fact affects the test.",
      ],
      [
        "What is the strongest administrative reply?",
        "A fixed date enables timely processing",
        "The applicant dislikes forms",
        "The website uses blue text",
        "An identified purpose permits a serious assessment of the policy.",
      ],
      [
        "Which relief most directly addresses lost access?",
        "A limited opportunity to submit",
        "Automatic admission for everyone",
        "A change of logo",
        "A targeted opportunity addresses access while leaving merits open.",
      ],
    ],
    task: [
      "Submit your final written argument",
      "Draft an IRAC brief for the outage case. Include an Article 14 analysis, a possible Article 226 route, a response for the authority and a narrow remedy. Record the fact most likely to change your conclusion.",
      300,
      "Apply authority to disputed facts.",
      "Present a credible opposing argument.",
      "Justify relief and identify uncertainty.",
    ],
  },
];
