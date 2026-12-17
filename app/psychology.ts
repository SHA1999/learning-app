import type { Unit } from "./courses";
const methods = "https://opentextbc.ca/researchmethods/";
const textbook = "https://openstax.org/books/psychology-2e/pages/";
export const mind: Unit[] = [
  {
    title: "Thinking Like a Psychologist",
    minutes: 12,
    goal: "Turn a question about attention into a prediction that evidence could overturn.",
    concept:
      "Psychologists study constructs, ideas such as attention that we infer from behaviour. An operational definition specifies exactly how a study measures or manipulates a construct. Good definitions let a second researcher follow the same procedure. A hypothesis then predicts a pattern in the measurements.",
    example:
      "Imagine that phone alerts interrupt sustained attention. Define the outcome as the number of targets detected out of 20 during a ten-minute task. Predict fewer detections with alerts than in silence. Equal scores would challenge the prediction. Poor eyesight could affect detection too, so the score needs a careful interpretation.",
    reading: [
      "Research Methods in Psychology · Chapter 5, Psychological Measurement",
      methods,
    ],
    choice: [
      "A colleague says ‘measure concentration’. Which instruction makes their plan reproducible?",
      "Count correct target detections out of 20 in ten minutes",
      "Check whether people seem focused",
      "Ask who is usually a good student",
      "The count specifies an observation, a denominator and a time window. The other descriptions leave the scoring rule open.",
    ],
    quiz: [
      [
        "What is the construct in the phone study?",
        "Sustained attention",
        "Twenty targets",
        "Ten minutes",
        "The construct is the idea the measurement is intended to represent.",
      ],
      [
        "Which prediction can the task test?",
        "Alerts lower mean detections versus silence",
        "Attention is always important",
        "People should concentrate harder",
        "The first claim predicts a measurable comparison that could fail.",
      ],
      [
        "Why check visual clarity?",
        "Visibility could change scores independently of attention",
        "It automatically proves the hypothesis",
        "It removes all measurement error",
        "A second influence on performance can weaken the intended interpretation.",
      ],
    ],
    task: [
      "Design a mini experiment",
      "Does background conversation disrupt reading? Write a testable prediction and an operational definition. Specify a comparison, a plausible rival explanation and a result that would change your mind. Design only, using imagined participants.",
      120,
      "Define the outcome and time window.",
      "Specify a comparison condition.",
      "Describe a result against your prediction.",
    ],
  },
  {
    title: "Reliability and Validity",
    minutes: 14,
    goal: "Decide whether consistent scores support their intended interpretation.",
    concept:
      "Reliability concerns consistency across suitable occasions, items or raters. Validity concerns the evidence for interpreting a score in a particular way. A score can be highly repeatable and still miss the intended construct. Choose a check that matches the likely source of error.",
    example:
      "A typing task yields nearly identical scores a week apart. That supports test–retest reliability if the skill is stable. Calling it a creativity test requires more. Compare it with independently judged original work and check whether keyboard experience explains the scores.",
    reading: [
      "Research Methods in Psychology · Chapter 5, Reliability and Validity",
      methods,
    ],
    choice: [
      "Two observers disagree about which classroom gestures count as interruptions. What would you check first?",
      "Inter-rater agreement using a common coding guide",
      "The class average age",
      "The correlation with exam results alone",
      "The immediate uncertainty concerns agreement between observers. Refine the definitions and then compare independent ratings.",
    ],
    quiz: [
      [
        "What does retesting a stable trait assess?",
        "Consistency across time",
        "Sampling coverage",
        "Ethical approval",
        "Test–retest reliability addresses time.",
      ],
      [
        "Can a consistent score measure the wrong idea?",
        "Yes",
        "Only in large samples",
        "Never",
        "Systematic bias can recur reliably.",
      ],
      [
        "What supports a creativity interpretation?",
        "Agreement with another credible creativity assessment",
        "The cost of the keyboard",
        "More decimal places",
        "Converging evidence supports the intended interpretation.",
      ],
    ],
    task: [
      "Audit a study-skills scale",
      "Invent three questionnaire items for planning ahead. Describe one reliability check and test whether the scale mostly captures conscientiousness instead.",
      130,
      "Define planning ahead.",
      "Name the source of measurement error.",
      "Compare two possible interpretations.",
    ],
  },
  {
    title: "Ethics and Sampling",
    minutes: 13,
    goal: "Identify who is missing from a sample and what might compromise voluntary consent.",
    concept:
      "A target population is the group you hope to understand. A sampling frame is the set you can actually reach. Volunteers may differ systematically from other people. Ethical design also requires understandable information, voluntary participation and proportionate safeguards for data and risk.",
    example:
      "A lecturer recruits only from a morning class to study sleep. Late sleepers may be underrepresented. Students may feel obliged to join if the lecturer grades them. Independent recruitment, a genuine choice to decline and accessible time slots address different problems.",
    reading: [
      "Research Methods in Psychology · Chapter 3, Research Ethics",
      methods,
    ],
    choice: [
      "Which change most directly reduces perceived pressure to participate?",
      "An independent recruiter and no effect on marks",
      "An earlier start",
      "A larger questionnaire",
      "Separating recruitment from grading reduces the power imbalance. It leaves sampling coverage to address separately.",
    ],
    quiz: [
      [
        "Who might an early class miss?",
        "Students who avoid morning sessions",
        "Only people with high grades",
        "Nobody by definition",
        "Attendance patterns can bias coverage.",
      ],
      [
        "Does doubling a biased sample guarantee representativeness?",
        "No",
        "Yes, if the study is online",
        "Yes, if everyone consents",
        "Size cannot by itself repair systematic selection.",
      ],
      [
        "Which step reduces privacy risk?",
        "Collect only necessary information",
        "Publish student numbers",
        "Retain names indefinitely",
        "Data minimisation reduces exposure.",
      ],
    ],
    task: [
      "Repair a recruitment message",
      "Rewrite a fictional invitation that says ‘My students must complete this sleep survey for marks.’ Explain how to improve sampling, consent and confidentiality. Do not recruit anyone.",
      140,
      "Make refusal meaningful.",
      "Include an overlooked group.",
      "Specify a data safeguard.",
    ],
  },
  {
    title: "Correlation and Causation",
    minutes: 15,
    goal: "Construct alternative explanations for an observed association.",
    concept:
      "Correlation summarises association between variables. A negative association means higher values of one tend to accompany lower values of the other. Direction of influence and common causes remain open. In an experiment, random assignment helps balance pre-existing differences across conditions in expectation.",
    example:
      "Students who study more report less stress. Study might reduce stress. Lower stress might make study easier. Predictable work hours might enable study and reduce stress. Measuring scheduling constraints could test the last story, though other unmeasured influences may remain.",
    reading: [
      "Research Methods in Psychology · Chapter 7, Correlational Research",
      methods,
    ],
    choice: [
      "Which design best tests the effect of a short study-planning exercise?",
      "Randomly assign a planning task or a matched neutral task",
      "Compare volunteers with everyone else",
      "Survey only organised students",
      "Random assignment helps isolate the intervention. Keep contact time and measurement similar across conditions.",
    ],
    quiz: [
      [
        "What does a negative association imply?",
        "Higher values tend to accompany lower values",
        "There is no pattern",
        "The study was unethical",
        "The sign describes direction.",
      ],
      [
        "Which is a common cause in the example?",
        "Predictable work hours",
        "The title of the paper",
        "The graph colour",
        "Schedules could influence both variables.",
      ],
      [
        "What does random assignment primarily improve?",
        "Comparability of conditions",
        "Population coverage",
        "Questionnaire length",
        "Random sampling addresses a different question about representation.",
      ],
    ],
    task: [
      "Challenge a headline",
      "A headline reads ‘Podcasts make students happier.’ Assume only a one-time survey. Write three causal stories that fit, draw them with arrows in text and propose a fair comparison.",
      150,
      "Include reverse direction.",
      "Name a common cause.",
      "Limit the headline to the evidence.",
    ],
  },
  {
    title: "Reading Data Distributions",
    minutes: 15,
    goal: "Use the distribution to choose a defensible summary of a typical score.",
    concept:
      "The mean is the total divided by the number of observations. The median is the middle of the ordered values, averaging the two middle scores when necessary. Spread describes variability. Check a plot or the raw values before drawing conclusions from a single summary.",
    example:
      "Five reading times in minutes are 4, 5, 5, 6 and 30. The mean is 10 and the median is 5. A long interruption could explain the last value. Without an advance exclusion rule, investigate it and report how sensitive the summary is to that observation.",
    reading: [
      "Research Methods in Psychology · Chapter 12, Descriptive Statistics",
      methods,
    ],
    choice: [
      "The 30-minute time changes to 60. Which summary remains the same?",
      "Median",
      "Mean",
      "Range",
      "The middle remains 5. The new mean is 16 and the range increases to 56.",
    ],
    quiz: [
      ["What is the mean of 2, 4 and 9?", "5", "4", "9", "Divide 15 by 3."],
      [
        "What is the median of 1, 3, 5 and 13?",
        "4",
        "3",
        "5.5",
        "Average 3 and 5.",
      ],
      [
        "What is a sound response to an unusual value?",
        "Investigate and report sensitivity",
        "Delete it because it changes the mean",
        "Hide the data",
        "An extreme observation can be genuine.",
      ],
    ],
    task: [
      "Write a results paragraph",
      "Use fictional response times of 200, 220, 240, 260 and 980 milliseconds. Report the mean, median and range. Give a possible explanation for the longest response and justify your preferred summary.",
      110,
      "Show the arithmetic.",
      "Include the units.",
      "Discuss the influence of 980.",
    ],
  },
  {
    title: "Neurons and Behaviour",
    minutes: 14,
    goal: "Trace a signal across a chemical synapse and connect levels of explanation.",
    concept:
      "Dendrites receive many incoming signals. If integrated input brings the axon’s trigger region to threshold, an action potential travels down the axon. At a chemical synapse, transmitter released from the terminal can bind to receptors on a receiving cell and change its likelihood of firing.",
    example:
      "Pressing a key after seeing a dot involves sensory processing, a decision and movement. A reaction time combines these stages. A longer time alone cannot tell us which neural stage changed. A comparison varying visual contrast could help isolate a sensory contribution.",
    reading: [
      "OpenStax Psychology 2e · 3.2, Cells of the Nervous System",
      textbook + "3-2-cells-of-the-nervous-system",
    ],
    choice: [
      "A dim dot produces slower responses. What claim fits the evidence?",
      "The total response took longer under dim conditions",
      "A specific transmitter must have decreased",
      "Only movement speed changed",
      "Behaviour tells us about elapsed time. A single mechanism needs additional evidence.",
    ],
    quiz: [
      [
        "What travels along the axon?",
        "An action potential",
        "A whole receptor",
        "A dendrite",
        "The electrical signal propagates along the axon.",
      ],
      [
        "What crosses a chemical synaptic gap?",
        "Neurotransmitter molecules",
        "A whole nerve cell",
        "An axon",
        "Transmitter binds to receptors on the receiving side.",
      ],
      [
        "Which manipulation targets the sensory input?",
        "Changing dot contrast",
        "Changing the number of hands used",
        "Changing the reward",
        "Contrast changes the visibility of the stimulus.",
      ],
    ],
    task: [
      "Explain a reaction time",
      "Describe a fictional reaction-time task at behavioural and cellular levels. Propose a comparison to separate visual detection from movement speed and state one inference the experiment cannot support.",
      140,
      "Trace a chemical synapse.",
      "Describe two conditions.",
      "Avoid assigning a mechanism without evidence.",
    ],
  },
  {
    title: "Memory and Retrieval",
    minutes: 14,
    goal: "Distinguish failure to encode information from difficulty retrieving it.",
    concept:
      "Encoding introduces information into memory, storage maintains it and retrieval brings it back into use. A recall test asks you to produce information. A recognition test presents candidates. Differences in test format can change performance even after identical study.",
    example:
      "After studying twelve words you freely recall five. Given a list containing old words and new lures, you identify ten old words but also choose four lures. The extra cues may help. Count false alarms too, since a tendency to answer yes can inflate hits.",
    reading: [
      "OpenStax Psychology 2e · 8.1, How Memory Functions",
      textbook + "8-1-how-memory-functions",
    ],
    choice: [
      "A friend cannot name a film but picks its title from four options. What changed?",
      "The retrieval cues",
      "The original film",
      "The friend’s age at encoding",
      "The recognition prompt supplied candidates. One correct choice might also reflect guessing.",
    ],
    quiz: [
      [
        "Which process introduces information?",
        "Encoding",
        "Retrieval",
        "Scoring",
        "Encoding begins the memory process.",
      ],
      [
        "Which task is free recall?",
        "Write every word you remember",
        "Pick an old word from four",
        "Confirm a displayed title",
        "Free recall supplies no answer list.",
      ],
      [
        "What is a false alarm here?",
        "Calling a new word old",
        "Forgetting an old word",
        "Rejecting a new word",
        "False alarms reveal errors hidden by a hit count.",
      ],
    ],
    task: [
      "Build a memory test",
      "Create a six-word list and six plausible lures. Draft instructions for recall and recognition. Explain how testing the same list twice might change the result.",
      120,
      "Specify both test formats.",
      "Track false alarms.",
      "Address order effects.",
    ],
  },
  {
    title: "Development Across Time",
    minutes: 14,
    goal: "Choose a design for studying change and separate age from cohort.",
    concept:
      "Cross-sectional studies compare age groups at one time. Longitudinal studies revisit the same people, allowing individual trajectories to be estimated. Age groups may have grown up in different circumstances. Repeated testing introduces practice effects and some participants may drop out.",
    example:
      "A survey finds greater map-reading accuracy among older adults than among teenagers. Older participants may have more experience with paper maps. Following teenagers over time addresses within-person change, though a changing world and repeated tests can also influence scores.",
    reading: [
      "OpenStax Psychology 2e · 9.1, Lifespan Development",
      textbook + "9-1-what-is-lifespan-development",
    ],
    choice: [
      "You need to estimate how each person changes over three years. Which design fits?",
      "Retest the same people each year",
      "Survey three age groups once",
      "Compare two newspaper polls",
      "Following individuals links each later score to an earlier one.",
    ],
    quiz: [
      [
        "Which design takes a snapshot of age groups?",
        "Cross-sectional",
        "Longitudinal",
        "A single case report",
        "A snapshot compares groups at one point.",
      ],
      [
        "What is a cohort influence?",
        "Shared historical experience",
        "A random typo",
        "A scoring key",
        "Different generations encounter different environments.",
      ],
      [
        "Why track dropout?",
        "Those who leave may differ systematically",
        "It eliminates all practice effects",
        "It proves causation",
        "Selective attrition changes the retained sample.",
      ],
    ],
    task: [
      "Compare two study designs",
      "Design a snapshot and a follow-up study of navigation skills. Explain a cohort effect and propose a way to check whether dropout changes the interpretation.",
      150,
      "Specify ages and time points.",
      "Name a historical influence.",
      "Compare retained and lost participants.",
    ],
  },
  {
    title: "Conformity and Social Influence",
    minutes: 13,
    goal: "Distinguish the desire for approval from reliance on other people’s information.",
    concept:
      "Normative influence can lead someone to match a group to gain acceptance or avoid disapproval. Informational influence occurs when the group seems to have useful knowledge. Both can yield the same public response. Study the conditions under which agreement changes.",
    example:
      "A trainee agrees with a senior team’s estimate in a meeting. In private the trainee gives a different number. The shift fits a social pressure account. If private estimates also move toward the group on difficult tasks, uncertainty and perceived expertise deserve attention.",
    reading: [
      "OpenStax Psychology 2e · 12.4, Conformity and Compliance",
      textbook + "12-4-conformity-compliance-and-obedience",
    ],
    choice: [
      "How could you isolate the role of visible disagreement?",
      "Compare public and private responses to the same group estimate",
      "Change both task and audience",
      "Remove all estimates and measure height",
      "Varying visibility while holding the information constant tests a pressure-based prediction.",
    ],
    quiz: [
      [
        "Which motive is normative?",
        "Avoiding disapproval",
        "Seeking an accurate expert answer",
        "Improving eyesight",
        "Approval concerns can shape public responses.",
      ],
      [
        "Which motive is informational?",
        "Trusting the group’s knowledge",
        "Avoiding exclusion",
        "Wanting applause",
        "The group is treated as a source of evidence.",
      ],
      [
        "Can one public response establish a motive?",
        "No, multiple explanations fit",
        "Yes, always",
        "Only in a group of four",
        "Use comparisons to discriminate between accounts.",
      ],
    ],
    task: [
      "Explain a jury-room disagreement",
      "In a hypothetical discussion, a member publicly agrees but privately doubts the majority. Develop two explanations and a comparison that might separate them. State one safeguard against pressure.",
      150,
      "Connect each explanation to a motive.",
      "Predict a result for each account.",
      "Protect participants’ freedom to dissent.",
    ],
  },
  {
    title: "Traits and Individual Differences",
    minutes: 14,
    goal: "Explain what a trait score predicts and where that interpretation stops.",
    concept:
      "Trait models describe dimensions along which people vary. The Big Five include openness, conscientiousness, extraversion, agreeableness and neuroticism. A score summarises a tendency across observations. Behaviour also reflects the situation and a single episode can be atypical.",
    example:
      "A person who often starts conversations at work spends a train ride reading quietly. Both observations can coexist. To investigate extraversion, sample several settings and compare self-report with ratings by people who know the individual in different contexts.",
    reading: [
      "OpenStax Psychology 2e · 11.7, Trait Theorists",
      textbook + "11-7-trait-theorists",
    ],
    choice: [
      "Which evidence would improve a claim based on one quiet meeting?",
      "Observations across settings and occasions",
      "A more confident label",
      "The meeting room number",
      "Repeated observations help separate an enduring tendency from the situation.",
    ],
    quiz: [
      [
        "How is a trait typically represented?",
        "A dimension",
        "A single action",
        "A diagnosis",
        "Trait models describe variation along dimensions.",
      ],
      [
        "Which is a Big Five trait?",
        "Openness",
        "Reaction time",
        "Word count",
        "Openness is one of the five broad dimensions.",
      ],
      [
        "Why compare informants?",
        "They may observe different contexts",
        "They always agree",
        "They eliminate every bias",
        "Each informant samples part of a person’s behaviour.",
      ],
    ],
    task: [
      "Interpret a fictional trait score",
      "A fictional student reports high conscientiousness and has recently missed two deadlines. Write a careful interpretation with two situational explanations and a plan to gather better evidence.",
      130,
      "Use dimensional language.",
      "Give rival explanations.",
      "Avoid diagnosis and deterministic claims.",
    ],
  },
  {
    title: "Qualitative Coding",
    minutes: 16,
    goal: "Move from an interview excerpt to a defensible theme without losing context.",
    concept:
      "A code is a short label for a meaningful feature of an excerpt. A theme expresses a broader pattern that answers the research question. Record why you chose each code and check examples that challenge your interpretation. A reflexive note explains how your own expectations may guide what you see.",
    example:
      "One learner says ‘I replay the lecture after my shift.’ Another says ‘Pausing lets me check unfamiliar terms.’ Flexible timing and control of pace are plausible codes. A tentative theme is control over study conditions. A learner who finds recordings distracting could qualify its scope.",
    reading: [
      "Research Methods in Psychology · Chapter 7, Qualitative Research",
      methods,
    ],
    choice: [
      "A learner says ‘I miss the live questions.’ How should you handle it?",
      "Keep the counterexample and refine the theme",
      "Discard it to preserve agreement",
      "Count it as praise for recordings",
      "The excerpt could reveal a trade-off between flexibility and immediate dialogue.",
    ],
    quiz: [
      [
        "Which is a code?",
        "Control of pace",
        "A sample mean",
        "A standard error",
        "A code labels an aspect of the data.",
      ],
      [
        "What makes a theme credible?",
        "An interpretation linked to excerpts",
        "Its length alone",
        "Ignoring disagreement",
        "Readers need to trace the interpretation.",
      ],
      [
        "What belongs in a reflexive note?",
        "Your assumptions as an analyst",
        "Only participant counts",
        "Only timestamps",
        "Analysts influence what receives attention.",
      ],
    ],
    task: [
      "Code three interview excerpts",
      "Use the three fictional statements in the example and practice question. Assign a code to each, propose a theme, qualify it with a counterexample and reflect on your own view of recorded lectures.",
      160,
      "Link each code to an excerpt.",
      "Include contradictory evidence.",
      "State one personal assumption.",
    ],
  },
  {
    title: "A Research Proposal",
    minutes: 20,
    goal: "Join a theory, design, analysis and ethical safeguards in a testable proposal.",
    concept:
      "Before seeing outcomes, specify a question, a directional prediction if justified, the primary measure and a comparison. Explain how observations will be sampled and what counts as missing data. Plan to report effect size and uncertainty. Separate planned tests from later exploratory work.",
    example:
      "Compare a retrieval exercise with rereading for equal time using random assignment. Set the primary outcome to next-day recall out of 20. Report the difference in mean scores and an interval estimate. A wide interval spanning both meaningful benefit and harm would limit a confident conclusion.",
    reading: [
      "Research Methods in Psychology · Chapters 6, 11 and 13",
      methods,
    ],
    choice: [
      "After seeing results, a researcher finds a striking subgroup. What should they do?",
      "Label it exploratory and propose a new test",
      "Call it the original prediction",
      "Hide all other outcomes",
      "Transparency allows others to evaluate discovery separately from planned confirmation.",
    ],
    quiz: [
      [
        "What should be specified before results?",
        "The primary outcome",
        "The exact observed difference",
        "The winning condition",
        "Pre-specification limits outcome switching.",
      ],
      [
        "Why match study time?",
        "To reduce a competing explanation",
        "To guarantee a large effect",
        "To remove all uncertainty",
        "Time spent could otherwise explain the difference.",
      ],
      [
        "What does a wide interval suggest?",
        "Limited precision",
        "Certain benefit",
        "Perfect measurement",
        "Consider the range of effects compatible with the data and model.",
      ],
    ],
    task: [
      "Write your research proposal",
      "Develop your week-one idea into a proposal using fictional data only. Include a hypothesis, sample, procedure, outcome, analysis plan and ethical safeguards. Explain what an inconclusive result would mean.",
      300,
      "Align the hypothesis with a primary measure.",
      "Describe comparison and safeguards.",
      "Address uncertainty and an alternative account.",
    ],
  },
];
