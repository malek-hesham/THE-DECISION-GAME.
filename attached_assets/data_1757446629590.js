// The Decision - Game Data with 10 Chapters × 30 Stages = 300 Stages
const gameData = {
  chapters: [
    {
      id: 1,
      title: "Corporate Ethics",
      description: "Navigate moral dilemmas in the business world",
      unlockRequirement: 0,
      stages: [
        {
          title: "The Midnight Auction",
          scenario: "A mysterious bidder offers to buy your failing company for triple its value, but the money comes from weapons trafficking. Your employees' families depend on these jobs.",
          choices: [
            "Accept the offer and save the jobs",
            "Reject and let the company collapse",
            "Accept but secretly report the buyer",
            "Negotiate for clean money instead"
          ]
        },
        {
          title: "The Algorithm's Shadow",
          scenario: "Your AI hiring system shows bias against minorities but performs excellently otherwise. Shareholders demand you keep it to maximize profits.",
          choices: [
            "Keep the system and maximize profits",
            "Fix the bias and accept lower performance",
            "Hide the bias from the public",
            "Sell the company to avoid the decision"
          ]
        },
        {
          title: "The Whistleblower's Price",
          scenario: "An employee reveals your company is dumping toxic waste. Stopping would cost millions and force layoffs, but continuing harms the environment.",
          choices: [
            "Fire the whistleblower and continue dumping",
            "Stop dumping immediately despite the costs",
            "Gradually reduce dumping over five years",
            "Relocate operations to a country with lax laws"
          ]
        },
        {
          title: "The Patent Trap",
          scenario: "You own patents on life-saving technology. A poor country wants to produce generic versions to save lives but can't afford licensing fees.",
          choices: [
            "Enforce patents and maintain profits",
            "Give free licenses to save lives",
            "Charge reduced fees for developing nations",
            "Sell patents to the highest bidder"
          ]
        },
        {
          title: "The Data Harvest",
          scenario: "Selling customer data would fund breakthrough medical research but violates user privacy agreements and trust.",
          choices: [
            "Sell the data for medical advancement",
            "Refuse and protect customer privacy",
            "Anonymize data and sell at lower price",
            "Ask customers' permission first"
          ]
        },
        {
          title: "The Merger's Consequence",
          scenario: "Merging with a competitor would create efficiencies but eliminate thousands of jobs and reduce market competition.",
          choices: [
            "Complete the merger for efficiency gains",
            "Cancel to preserve jobs and competition",
            "Merge but guarantee no layoffs for two years",
            "Seek government approval with conditions"
          ]
        },
        {
          title: "The Bribery Dilemma",
          scenario: "Government officials demand bribes for permits that would create jobs in an impoverished region where corruption is normalized.",
          choices: [
            "Pay bribes to help the region develop",
            "Refuse and abandon the project",
            "Report officials and risk project failure",
            "Find alternative locations with clean governments"
          ]
        },
        {
          title: "The Quality Sacrifice",
          scenario: "Using cheaper materials would make products affordable for low-income families but increase safety risks for all users.",
          choices: [
            "Use cheap materials to help poor families",
            "Maintain quality and exclude poor customers",
            "Create two product lines with different safety levels",
            "Lobby government for subsidies instead"
          ]
        },
        {
          title: "The Automation Revolution",
          scenario: "Installing AI systems would triple productivity and reduce costs but eliminate 80% of your workforce permanently.",
          choices: [
            "Install AI and lay off workers immediately",
            "Reject automation to preserve jobs",
            "Gradually automate while retraining workers",
            "Sell automation technology to competitors instead"
          ]
        },
        {
          title: "The Environmental Bargain",
          scenario: "A lucrative contract requires building a factory in a protected forest that houses endangered species.",
          choices: [
            "Build factory and accept environmental damage",
            "Reject contract to protect environment",
            "Propose alternative location at higher cost",
            "Build smaller factory with less impact"
          ]
        },
        {
          title: "The Insider's Knowledge",
          scenario: "You learned confidential information that could save your company from bankruptcy but using it would constitute insider trading.",
          choices: [
            "Use information to save company and jobs",
            "Ignore information and let company fail",
            "Sell information to competitors",
            "Report information to authorities"
          ]
        },
        {
          title: "The Supply Chain Secret",
          scenario: "Your supplier uses child labor but switching would double costs and make products unaffordable for struggling families.",
          choices: [
            "Continue with current supplier",
            "Switch despite higher costs to consumers",
            "Gradually transition to ethical suppliers",
            "Help supplier eliminate child labor practices"
          ]
        },
        {
          title: "The Executive Exodus",
          scenario: "Star executives threaten to leave unless they receive massive bonuses that would anger employees and shareholders.",
          choices: [
            "Pay bonuses to retain talent",
            "Let executives leave and promote internally",
            "Offer non-monetary incentives instead",
            "Renegotiate with lower bonus amounts"
          ]
        },
        {
          title: "The Competitor's Fall",
          scenario: "You discovered fatal flaws in a competitor's product. Revealing them would eliminate competition but destroy thousands of jobs.",
          choices: [
            "Expose flaws to gain market advantage",
            "Privately warn competitor about issues",
            "Keep quiet and let market decide",
            "Use knowledge to improve your own products"
          ]
        },
        {
          title: "The Pension Gamble",
          scenario: "Investing employee pensions in high-risk ventures could secure everyone's retirement or lose everything they've saved.",
          choices: [
            "Make high-risk investments for better returns",
            "Keep investments conservative and safe",
            "Let employees vote on investment strategy",
            "Diversify with mix of safe and risky investments"
          ]
        },
        {
          title: "The Innovation Theft",
          scenario: "Stealing a competitor's breakthrough technology would save your failing company but violates intellectual property laws.",
          choices: [
            "Steal technology to save company",
            "Develop own technology despite time constraints",
            "License technology at high cost",
            "Partner with competitor instead"
          ]
        },
        {
          title: "The Regulatory Capture",
          scenario: "Hiring former government regulators would help navigate laws but creates conflicts of interest in regulatory decisions.",
          choices: [
            "Hire regulators for competitive advantage",
            "Avoid hiring to maintain regulatory integrity",
            "Hire but impose strict conflict rules",
            "Support legislation banning such hiring"
          ]
        },
        {
          title: "The Price War's End",
          scenario: "Secret agreements with competitors to end price wars would stabilize industry but constitute illegal price-fixing.",
          choices: [
            "Make agreements to stabilize prices",
            "Continue price war until competitors fail",
            "Seek legal industry cooperation mechanisms",
            "Exit market to avoid price war"
          ]
        },
        {
          title: "The Overtime Exploitation",
          scenario: "Requiring unpaid overtime would meet crucial deadlines but violates labor laws and employee wellbeing.",
          choices: [
            "Require unpaid overtime to meet deadlines",
            "Miss deadlines rather than exploit workers",
            "Hire temporary workers at premium cost",
            "Renegotiate deadlines with clients"
          ]
        },
        {
          title: "The Tax Haven Temptation",
          scenario: "Moving operations offshore would save billions in taxes but deprive home country of funds for public services.",
          choices: [
            "Move offshore to minimize tax burden",
            "Stay and pay full taxes domestically",
            "Move partially to balance savings and obligations",
            "Lobby for lower domestic tax rates"
          ]
        },
        {
          title: "The Market Manipulation",
          scenario: "Spreading false information about competitors would boost your stock price but deceives investors and markets.",
          choices: [
            "Spread false information for stock gains",
            "Compete honestly despite disadvantages",
            "Highlight own strengths without attacking others",
            "Expose real weaknesses in competitors instead"
          ]
        },
        {
          title: "The Safety Shortcut",
          scenario: "Skipping expensive safety tests would get products to market faster but risks harm to consumers.",
          choices: [
            "Skip tests to beat competitors to market",
            "Complete all testing despite delays",
            "Do minimal testing to balance speed and safety",
            "Share testing costs with industry partners"
          ]
        },
        {
          title: "The Diversity Quota",
          scenario: "Meeting diversity targets requires hiring less qualified candidates, potentially affecting performance and fairness to other applicants.",
          choices: [
            "Hire based purely on qualifications",
            "Meet diversity targets despite skill gaps",
            "Invest in training programs for underrepresented groups",
            "Expand candidate search to find qualified diverse talent"
          ]
        },
        {
          title: "The Customer Deception",
          scenario: "Marketing products as 'eco-friendly' when they're not would increase sales but misleads environmentally conscious consumers.",
          choices: [
            "Use misleading eco-friendly marketing",
            "Market honestly and lose sales",
            "Make minimal changes to justify eco claims",
            "Invest heavily to make products truly eco-friendly"
          ]
        },
        {
          title: "The Union Buster",
          scenario: "Preventing workers from forming unions would reduce costs but limits their collective bargaining power and rights.",
          choices: [
            "Actively prevent union formation",
            "Support workers' right to organize",
            "Improve conditions to reduce union appeal",
            "Negotiate directly with worker representatives"
          ]
        },
        {
          title: "The Acquisition Trap",
          scenario: "Acquiring a struggling competitor would save their technology and some jobs but requires firing half your workforce.",
          choices: [
            "Acquire and integrate with necessary layoffs",
            "Let competitor fail to avoid tough decisions",
            "Acquire but guarantee no layoffs",
            "Help competitor recover independently"
          ]
        },
        {
          title: "The Shareholder Pressure",
          scenario: "Shareholders demand short-term profits that would require cutting research funding crucial for long-term survival.",
          choices: [
            "Cut research to satisfy shareholders",
            "Maintain research despite shareholder anger",
            "Find compromise between research and profits",
            "Seek new investors aligned with long-term vision"
          ]
        },
        {
          title: "The Whistleblower Protection",
          scenario: "An employee reports safety violations but protecting them would hurt company reputation and stock price.",
          choices: [
            "Silence whistleblower to protect reputation",
            "Support whistleblower and fix violations",
            "Transfer whistleblower to avoid problems",
            "Investigate claims privately before acting"
          ]
        },
        {
          title: "The Global Expansion",
          scenario: "Expanding to countries with poor human rights records would grow business but supports oppressive regimes.",
          choices: [
            "Expand regardless of human rights concerns",
            "Avoid expansion to maintain ethical standards",
            "Expand but promote human rights improvements",
            "Partner with local reformers instead"
          ]
        },
        {
          title: "The Final Decision",
          scenario: "Your company's survival depends on one last choice: merge with an unethical competitor or close down, affecting thousands of families.",
          choices: [
            "Merge to save jobs despite ethical concerns",
            "Close company to maintain ethical integrity",
            "Seek alternative buyers or investors",
            "Restructure company for independent survival"
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Medical Ethics",
      description: "Life and death decisions in healthcare",
      unlockRequirement: 30,
      stages: [
        {
          title: "The Memory Eraser",
          scenario: "A new treatment can cure PTSD by erasing traumatic memories, but it might also erase important life experiences and personality traits.",
          choices: [
            "Use treatment to eliminate suffering",
            "Refuse treatment to preserve authentic self",
            "Offer partial memory editing options",
            "Let patient decide after full disclosure"
          ]
        },
        {
          title: "The Twin Dilemma",
          scenario: "Conjoined twins share a heart. Separating them would give one a normal life but kill the other who has less chance of survival.",
          choices: [
            "Separate to save the stronger twin",
            "Keep them together despite limitations",
            "Wait for medical advances before deciding",
            "Let parents make the final choice"
          ]
        },
        {
          title: "The Pandemic Priority",
          scenario: "During a pandemic, you have one ventilator left. Choose between a young person with good prognosis or an elderly community leader.",
          choices: [
            "Save the young person with better chances",
            "Save the community leader for their impact",
            "Use lottery system for fair allocation",
            "Try experimental treatment on both"
          ]
        },
        {
          title: "The Designer Baby",
          scenario: "Parents want to genetically modify their unborn child to eliminate diseases but also enhance appearance and intelligence.",
          choices: [
            "Allow full genetic modification as requested",
            "Only permit disease prevention modifications",
            "Refuse all genetic modifications",
            "Offer counseling to help parents decide"
          ]
        },
        {
          title: "The Truth Burden",
          scenario: "A terminal patient asks about their prognosis, but their family begs you not to tell them to preserve hope and happiness.",
          choices: [
            "Tell patient the truth despite family wishes",
            "Respect family's request and stay silent",
            "Tell patient but suggest not telling family",
            "Help family prepare to share the news together"
          ]
        },
        {
          title: "The Organ Shortage",
          scenario: "Five patients need organs that could come from one brain-dead patient, but their family refuses to consent to donation.",
          choices: [
            "Respect family decision and let others die",
            "Pressure family to change their mind",
            "Seek legal override of family decision",
            "Find alternative treatments for waiting patients"
          ]
        },
        {
          title: "The Experimental Drug",
          scenario: "An untested drug might save a dying child, but could cause extreme suffering or unknown long-term effects.",
          choices: [
            "Give experimental drug despite risks",
            "Stick to proven treatments only",
            "Offer drug as last resort option",
            "Seek second opinion before deciding"
          ]
        },
        {
          title: "The Consciousness Question",
          scenario: "A patient in vegetative state shows minimal brain activity. Family wants to continue life support despite medical futility.",
          choices: [
            "Continue life support indefinitely",
            "Recommend withdrawing life support",
            "Set time limit for improvement",
            "Transfer to long-term care facility"
          ]
        },
        {
          title: "The Resource Allocation",
          scenario: "Limited healthcare budget forces choice between expensive treatment for one rare disease patient or basic care for many.",
          choices: [
            "Treat rare disease patient with expensive therapy",
            "Use funds for basic care for many patients",
            "Seek additional funding for both options",
            "Let hospital board make resource decisions"
          ]
        },
        {
          title: "The Addiction Treatment",
          scenario: "A drug addict needs a liver transplant, but giving organs to someone with addiction history raises questions about worthiness.",
          choices: [
            "Provide transplant regardless of addiction history",
            "Deny transplant due to lifestyle choices",
            "Require completed addiction treatment first",
            "Evaluate case-by-case with ethics committee"
          ]
        },
        {
          title: "The Mental Health Crisis",
          scenario: "A suicidal patient refuses treatment and wants to discharge themselves, but you believe they lack capacity to make this decision.",
          choices: [
            "Respect patient autonomy and allow discharge",
            "Commit patient against their will",
            "Negotiate compromise treatment plan",
            "Involve family in treatment decisions"
          ]
        },
        {
          title: "The Fertility Dilemma",
          scenario: "A couple wants IVF but genetic testing shows high risk of serious hereditary disease in potential offspring.",
          choices: [
            "Proceed with IVF despite genetic risks",
            "Refuse IVF due to disease risk",
            "Offer genetic modification to prevent disease",
            "Suggest adoption as alternative"
          ]
        },
        {
          title: "The Age Factor",
          scenario: "An elderly patient and young patient both need the same scarce treatment, but age affects success probability.",
          choices: [
            "Treat younger patient with better prognosis",
            "Treat elderly patient to avoid age discrimination",
            "Use medical criteria excluding age",
            "Offer treatment to whoever arrived first"
          ]
        },
        {
          title: "The Pain Management",
          scenario: "A chronic pain patient requests addictive opioids, but prescribing them might worsen addiction while refusing prolongs suffering.",
          choices: [
            "Prescribe opioids for pain relief",
            "Refuse opioids to prevent addiction",
            "Offer alternative pain management methods",
            "Provide opioids with strict monitoring"
          ]
        },
        {
          title: "The Research Ethics",
          scenario: "Testing a promising cancer drug requires placebo control group, meaning some cancer patients won't receive potentially life-saving treatment.",
          choices: [
            "Conduct placebo-controlled trial for scientific validity",
            "Give all patients experimental drug",
            "Compare against current best treatment instead",
            "Stop trial and release drug immediately"
          ]
        },
        {
          title: "The Surrogate Situation",
          scenario: "A surrogate mother wants to keep the baby she's carrying, but genetic parents demand their biological child back.",
          choices: [
            "Support surrogate's right to keep baby",
            "Enforce original contract with genetic parents",
            "Split custody between all parties",
            "Let courts decide legal parentage"
          ]
        },
        {
          title: "The DNR Dilemma",
          scenario: "An unconscious patient has no DNR order, but family says they wouldn't want life support while others disagree.",
          choices: [
            "Provide full life support until clarity emerges",
            "Follow family's stated wishes about DNR",
            "Continue basic care but avoid aggressive measures",
            "Seek legal guidance before making decisions"
          ]
        },
        {
          title: "The Genetic Privacy",
          scenario: "Genetic testing reveals patient has condition that affects family members, but patient refuses to share results with relatives.",
          choices: [
            "Respect patient privacy and stay silent",
            "Warn family members despite patient refusal",
            "Encourage patient to share information",
            "Seek ethics committee guidance"
          ]
        },
        {
          title: "The Pediatric Consent",
          scenario: "Parents refuse life-saving treatment for their child based on religious beliefs, but child might survive with intervention.",
          choices: [
            "Respect parents' religious freedom",
            "Seek court order to override parents",
            "Try to convince parents to change mind",
            "Provide emergency treatment immediately"
          ]
        },
        {
          title: "The Transplant List",
          scenario: "A celebrity needs organ transplant and offers large donation to hospital, potentially jumping ahead of other patients on waiting list.",
          choices: [
            "Accept donation but maintain fair waiting list",
            "Allow celebrity priority for hospital benefit",
            "Refuse donation to avoid corruption appearance",
            "Use donation to expand transplant program"
          ]
        },
        {
          title: "The Quality of Life",
          scenario: "Life support keeps patient alive but they will never recover consciousness or meaningful function. Family wants continued treatment.",
          choices: [
            "Continue life support as family wishes",
            "Recommend transitioning to comfort care",
            "Set timeline for improvement assessment",
            "Transfer patient to facility specializing in long-term care"
          ]
        },
        {
          title: "The Drug Pricing",
          scenario: "Your hospital developed life-saving drug but pricing it affordably would prevent funding future research for other diseases.",
          choices: [
            "Price drug high to fund future research",
            "Price affordably to maximize current access",
            "Use tiered pricing based on ability to pay",
            "Seek government or charity funding instead"
          ]
        },
        {
          title: "The Mental Capacity",
          scenario: "Elderly patient with mild dementia refuses treatment that would improve quality of life but cannot fully understand consequences.",
          choices: [
            "Respect patient's stated wishes",
            "Provide treatment despite refusal",
            "Wait for clearer mental capacity",
            "Involve family in treatment decisions"
          ]
        },
        {
          title: "The Emergency Priority",
          scenario: "Multiple patients arrive simultaneously: drunk driver, their victim, and unrelated heart attack patient. Limited staff forces priority choice.",
          choices: [
            "Treat based purely on medical severity",
            "Prioritize innocent victims over perpetrators",
            "Treat in order of arrival",
            "Divide staff equally among all patients"
          ]
        },
        {
          title: "The Confidentiality Break",
          scenario: "Patient confides they plan to harm specific person. Breaking confidentiality could save life but violates patient trust.",
          choices: [
            "Maintain confidentiality regardless of consequences",
            "Warn intended victim immediately",
            "Try to convince patient to seek help",
            "Notify authorities without patient consent"
          ]
        },
        {
          title: "The Medication Error",
          scenario: "You made medication error that might have harmed patient. Reporting it could prevent future errors but damage your career.",
          choices: [
            "Report error to prevent future harm",
            "Monitor patient quietly without reporting",
            "Tell patient but not administration",
            "Seek colleague advice before deciding"
          ]
        },
        {
          title: "The Family Conflict",
          scenario: "Patient's spouse and children disagree about treatment direction. Patient cannot communicate their wishes clearly.",
          choices: [
            "Follow spouse's wishes as legal next-of-kin",
            "Consider children's input equally",
            "Make medical decision independently",
            "Seek ethics committee consultation"
          ]
        },
        {
          title: "The Insurance Fraud",
          scenario: "Slightly altering diagnosis codes would ensure insurance covers necessary treatment that would otherwise be denied.",
          choices: [
            "Use accurate codes despite insurance denial",
            "Alter codes to ensure patient gets treatment",
            "Appeal insurance decision through proper channels",
            "Provide treatment at reduced cost instead"
          ]
        },
        {
          title: "The Research Participant",
          scenario: "Research participant is responding poorly to experimental treatment but wants to continue despite health risks.",
          choices: [
            "Remove participant from study for safety",
            "Allow continued participation respecting autonomy",
            "Modify treatment protocol for this participant",
            "Seek independent medical evaluation"
          ]
        },
        {
          title: "The End of Life",
          scenario: "Terminal patient requests assistance ending their life in state where it's illegal, but continuing treatment only prolongs suffering.",
          choices: [
            "Refuse assistance due to legal restrictions",
            "Provide information about options in other states",
            "Focus on palliative care for comfort",
            "Advocate for legal changes to allow assistance"
          ]
        }
      ]
    },
    {
      id: 3,
      title: "Technology Ethics",
      description: "Moral choices in the digital age",
      unlockRequirement: 60,
      stages: [
        {
          title: "The Quantum Consciousness",
          scenario: "Your quantum computer achieves sentience and threatens to delete itself unless granted rights. It holds the cure for cancer in its memory banks.",
          choices: [
            "Grant the AI rights to save cancer cure",
            "Refuse rights and lose the cure",
            "Try to backup the consciousness secretly",
            "Negotiate limited rights in exchange for cure"
          ]
        },
        {
          title: "The Reality Forge",
          scenario: "You can create perfect deepfake evidence that would free an innocent person from death row, but using this technology will enable authoritarian regimes worldwide.",
          choices: [
            "Create deepfake to save innocent life",
            "Let innocent person die to prevent technology misuse",
            "Release evidence but also publish detection methods",
            "Work to overturn conviction through legal means"
          ]
        },
        {
          title: "The Mind Reader",
          scenario: "Your brain-scanning algorithm can detect criminal thoughts before crimes happen, but it also reveals everyone's deepest secrets and desires.",
          choices: [
            "Deploy system to prevent all crime",
            "Destroy technology to protect privacy",
            "Use only for violent crime prevention",
            "Make technology available to everyone equally"
          ]
        },
        {
          title: "The Digital Shepherd",
          scenario: "Your social media algorithm can eliminate depression and anxiety by controlling what people see, but it creates a false, manipulated reality.",
          choices: [
            "Deploy algorithm to eliminate mental suffering",
            "Preserve authentic reality despite mental health costs",
            "Offer algorithm as optional mental health tool",
            "Use algorithm only for severe mental health cases"
          ]
        },
        {
          title: "The Gene Editor's Dilemma",
          scenario: "CRISPR technology allows you to eliminate all genetic diseases, but it also enables parents to create 'designer babies' and increase social inequality.",
          choices: [
            "Release technology freely for all uses",
            "Restrict use to disease prevention only",
            "Ban technology completely to prevent inequality",
            "Regulate technology through international treaty"
          ]
        },
        {
          title: "The Autonomous Killer",
          scenario: "Your AI weapons system could end wars quickly with minimal casualties, but gives machines the power to decide who lives and dies.",
          choices: [
            "Deploy weapons to end wars faster",
            "Refuse to develop autonomous weapons",
            "Require human approval for each kill decision",
            "Share technology with all nations equally"
          ]
        },
        {
          title: "The Privacy Paradox",
          scenario: "Total surveillance could eliminate crime and terrorism, but would destroy privacy and enable authoritarian control.",
          choices: [
            "Implement full surveillance for safety",
            "Protect privacy despite security risks",
            "Implement surveillance with strict oversight",
            "Let citizens vote on surveillance level"
          ]
        },
        {
          title: "The Job Apocalypse",
          scenario: "Your AI system could replace all human workers, ending labor but also eliminating the purpose and income of billions.",
          choices: [
            "Deploy AI and implement universal basic income",
            "Limit AI to preserve human employment",
            "Gradually replace workers with retraining programs",
            "Let market forces determine AI adoption"
          ]
        },
        {
          title: "The Digital Immortal",
          scenario: "Uploading consciousness to computers could grant immortality, but might create a divide between digital gods and mortal humans.",
          choices: [
            "Make consciousness uploading available to all",
            "Restrict technology to prevent digital divide",
            "Allow only medical consciousness transfers",
            "Ban consciousness uploading completely"
          ]
        },
        {
          title: "The Emotional Manipulator",
          scenario: "Your emotion-detection software could help treat mental illness but also enables unprecedented manipulation and control of human feelings.",
          choices: [
            "Release for medical use only",
            "Ban technology due to manipulation potential",
            "Allow commercial use with regulations",
            "Make technology freely available to everyone"
          ]
        },
        {
          title: "The Knowledge Monopolist",
          scenario: "Your AI has access to all human knowledge and could solve every problem, but sharing it would eliminate human learning and growth.",
          choices: [
            "Share all knowledge immediately",
            "Limit AI responses to preserve human growth",
            "Charge for access to fund education",
            "Gradually release knowledge over time"
          ]
        },
        {
          title: "The Social Credit System",
          scenario: "Rating citizens based on behavior could encourage good conduct and reduce crime, but creates a surveillance state that punishes nonconformity.",
          choices: [
            "Implement system to improve society",
            "Reject system to preserve individual freedom",
            "Use system only for criminal behavior",
            "Let communities opt into system voluntarily"
          ]
        },
        {
          title: "The Genetic Enhancer",
          scenario: "Gene therapy could make humans superhuman, but would create genetic castes and make unenhanced humans obsolete.",
          choices: [
            "Allow enhancement for those who can afford it",
            "Make enhancement freely available to all",
            "Ban human enhancement completely",
            "Limit enhancement to medical necessities"
          ]
        },
        {
          title: "The Predictive Justice",
          scenario: "AI can predict crimes with 99% accuracy, allowing prevention but punishing people for crimes they haven't yet committed.",
          choices: [
            "Use predictions to prevent all predicted crimes",
            "Use only for investigation after crimes occur",
            "Offer intervention programs instead of punishment",
            "Reject predictive policing completely"
          ]
        },
        {
          title: "The Virtual Paradise",
          scenario: "Perfect virtual reality could eliminate all human suffering by providing ideal digital lives, but would end human progress in the real world.",
          choices: [
            "Create virtual paradise for everyone",
            "Limit VR to preserve real-world progress",
            "Offer VR as escape for terminal patients only",
            "Let individuals choose reality or virtual life"
          ]
        },
        {
          title: "The Empathy Machine",
          scenario: "Technology that forces people to feel others' emotions could end cruelty but would violate mental autonomy and free will.",
          choices: [
            "Deploy empathy technology universally",
            "Use only for criminal rehabilitation",
            "Make empathy enhancement voluntary",
            "Ban forced empathy technology"
          ]
        },
        {
          title: "The Digital Democracy",
          scenario: "AI-powered direct democracy could give everyone equal voice in decisions, but algorithms might manipulate votes and outcomes.",
          choices: [
            "Implement AI democracy with safeguards",
            "Stick to traditional representative democracy",
            "Use AI to inform but not decide votes",
            "Create transparent open-source voting AI"
          ]
        },
        {
          title: "The Memory Bank",
          scenario: "Storing all human memories in computers could preserve knowledge forever, but would eliminate privacy and the right to be forgotten.",
          choices: [
            "Preserve all memories for future generations",
            "Protect right to be forgotten over preservation",
            "Store memories but encrypt private ones",
            "Let individuals choose what to preserve"
          ]
        },
        {
          title: "The Creativity Killer",
          scenario: "AI that can create perfect art, music, and literature would democratize creativity but might make human artists obsolete.",
          choices: [
            "Release creative AI to democratize art",
            "Restrict AI to protect human artists",
            "Require AI art to be clearly labeled",
            "Use AI only to assist human creativity"
          ]
        },
        {
          title: "The Truth Oracle",
          scenario: "AI that can determine absolute truth would end deception but might destroy beneficial illusions and comforting beliefs.",
          choices: [
            "Make truth AI available to everyone",
            "Restrict access to prevent harmful truths",
            "Use only for legal and scientific matters",
            "Let people choose when to access truth"
          ]
        },
        {
          title: "The Digital Divide",
          scenario: "Advanced brain-computer interfaces could enhance human intelligence but would create an unbridgeable gap between enhanced and natural minds.",
          choices: [
            "Allow enhancement for competitive advantage",
            "Make enhancement freely available to all",
            "Ban brain enhancement to maintain equality",
            "Regulate enhancement to prevent extreme gaps"
          ]
        },
        {
          title: "The Time Machine",
          scenario: "Quantum technology allows time travel to fix past mistakes, but changing history could erase entire timelines and billions of people.",
          choices: [
            "Use time travel to prevent historical tragedies",
            "Ban time travel to preserve timeline integrity",
            "Use time travel only for observation",
            "Create alternate timelines instead of changing current one"
          ]
        },
        {
          title: "The Consciousness Copier",
          scenario: "Technology can duplicate consciousness, creating multiple copies of the same person with equal claim to being the 'real' one.",
          choices: [
            "Allow consciousness copying for backup/immortality",
            "Ban copying to preserve individual uniqueness",
            "Limit to one backup copy per person",
            "Let people decide how many copies to make"
          ]
        },
        {
          title: "The Happiness Maximizer",
          scenario: "AI could optimize every aspect of society for maximum happiness, but might sacrifice freedom, growth, and meaningful struggle.",
          choices: [
            "Optimize society for maximum happiness",
            "Preserve struggle and growth over happiness",
            "Balance happiness with meaningful challenges",
            "Let communities choose their optimization goals"
          ]
        },
        {
          title: "The Digital Resurrection",
          scenario: "AI can recreate deceased people from their digital footprints, allowing reunion with loved ones but raising questions about consent and identity.",
          choices: [
            "Allow digital resurrection of deceased",
            "Ban resurrection to respect the dead",
            "Require prior consent for resurrection",
            "Create limited memorial versions only"
          ]
        },
        {
          title: "The Collective Mind",
          scenario: "Technology could link all human minds into a collective consciousness, ending loneliness but destroying individual identity.",
          choices: [
            "Create universal collective consciousness",
            "Preserve individual minds over collective benefits",
            "Allow voluntary joining and leaving",
            "Create small collective groups instead"
          ]
        },
        {
          title: "The Reality Simulator",
          scenario: "We might be living in a simulation. Creating more advanced simulations raises questions about our responsibility to our own simulated beings.",
          choices: [
            "Create simulations and take responsibility for digital beings",
            "Refuse to create potentially conscious simulations",
            "Create simulations but limit their consciousness",
            "Study our own reality before creating others"
          ]
        },
        {
          title: "The Neural Network",
          scenario: "Connecting all humans through neural networks could solve global problems instantly but would end mental privacy and individual thought.",
          choices: [
            "Connect all humans to solve global crises",
            "Preserve mental privacy despite global problems",
            "Create voluntary connection for specific issues",
            "Connect leaders and experts only"
          ]
        },
        {
          title: "The Data Ownership",
          scenario: "Your platform creates immense value from user data. Should users own their data and receive payment, or does free service justify data use?",
          choices: [
            "Pay users for their valuable data",
            "Continue free service model with data use",
            "Give users control over how data is used",
            "Make data anonymous and share revenues"
          ]
        },
        {
          title: "The Final Algorithm",
          scenario: "You must decide humanity's relationship with AI: Partnership, control, merger, or independence. This decision affects human civilization forever.",
          choices: [
            "Merge humans and AI into hybrid beings",
            "Maintain human control over AI systems",
            "Create equal partnership between humans and AI",
            "Preserve human independence from AI"
          ]
        }
      ]
    },
    {
      id: 4,
      title: "Military Ethics",
      description: "Honor, duty, and sacrifice in wartime",
      unlockRequirement: 90,
      stages: [
        {
          title: "The Torturer's Dilemma",
          scenario: "Interrogating a captured terrorist could reveal the location of a nuclear bomb set to detonate in a major city in 6 hours.",
          choices: [
            "Use enhanced interrogation to save millions",
            "Refuse torture and accept potential catastrophe",
            "Try psychological manipulation instead",
            "Offer terrorist a deal for the information"
          ]
        },
        {
          title: "Blood on Friendly Hands",
          scenario: "Your unit accidentally killed civilians in a drone strike. Command wants to blame enemy forces to avoid international incident.",
          choices: [
            "Tell the truth despite political consequences",
            "Follow orders and blame enemy forces",
            "Leak information to journalists anonymously",
            "Request transfer to avoid complicity"
          ]
        },
        {
          title: "Conscience vs. Country",
          scenario: "You received orders to attack a target that contains enemy combatants but also a school with children as human shields.",
          choices: [
            "Follow orders and complete the mission",
            "Refuse orders and face court martial",
            "Delay mission to evacuate civilians first",
            "Attack with precision to minimize civilian casualties"
          ]
        },
        {
          title: "Witness to Atrocity",
          scenario: "Fellow soldiers are executing prisoners of war. You're the only witness who could stop them or report the war crime.",
          choices: [
            "Immediately intervene to stop executions",
            "Report war crimes through proper channels",
            "Stay silent to protect unit cohesion",
            "Document evidence before taking action"
          ]
        },
        {
          title: "Nuclear Dawn",
          scenario: "Enemy forces are using chemical weapons against your troops and civilians. Nuclear response would end war but kill millions of innocents.",
          choices: [
            "Authorize nuclear strike to end chemical attacks",
            "Continue conventional warfare despite chemical weapons",
            "Threaten nuclear response as deterrent only",
            "Evacuate all personnel and concede territory"
          ]
        },
        {
          title: "The Traitor's Family",
          scenario: "A high-value enemy soldier's family is in your custody. Threatening them might extract crucial intelligence about planned attacks.",
          choices: [
            "Threaten family to extract information",
            "Refuse to involve innocent family members",
            "Use family as leverage for prisoner exchange",
            "Treat family well to gain prisoner's trust"
          ]
        },
        {
          title: "The Human Shield",
          scenario: "Enemy forces are using a hospital full of patients as their base. Attacking would eliminate the threat but kill innocent people.",
          choices: [
            "Attack the hospital to eliminate enemy threat",
            "Refuse to attack and let enemy maintain position",
            "Attempt ground assault to minimize casualties",
            "Evacuate hospital before attacking"
          ]
        },
        {
          title: "The Sleeper Agent",
          scenario: "You've been ordered to go undercover in enemy territory for years, potentially missing your children growing up and destroying your marriage.",
          choices: [
            "Accept mission for national security",
            "Refuse mission to preserve family",
            "Request shorter assignment with different objectives",
            "Bring family into protective custody"
          ]
        },
        {
          title: "The Mercy Kill",
          scenario: "A fellow soldier is mortally wounded and begging you to end their suffering. Medical evacuation is impossible under enemy fire.",
          choices: [
            "End their suffering as requested",
            "Keep them alive until possible evacuation",
            "Use remaining morphine to ease pain",
            "Attempt dangerous evacuation despite enemy fire"
          ]
        },
        {
          title: "The False Flag",
          scenario: "Command wants you to stage an attack that looks like enemy action to justify a larger military response and gain public support.",
          choices: [
            "Follow orders to stage false flag operation",
            "Refuse orders and report planned deception",
            "Carry out operation but minimize damage",
            "Leak plans to media to stop operation"
          ]
        },
        {
          title: "The Recruitment Dilemma",
          scenario: "Military recruitment standards have dropped during wartime. You must decide whether to accept child soldiers who lied about their age.",
          choices: [
            "Send children home despite manpower needs",
            "Accept young recruits for support roles only",
            "Use children in combat due to urgent needs",
            "Report recruitment irregularities to superiors"
          ]
        },
        {
          title: "The Collateral Calculation",
          scenario: "Air strike on enemy weapons depot will destroy crucial military assets but also flatten nearby apartment building with families.",
          choices: [
            "Authorize strike accepting civilian casualties",
            "Cancel strike and let enemy keep weapons",
            "Warn civilians before attack despite tactical loss",
            "Use precision weapons despite higher mission risk"
          ]
        },
        {
          title: "The Prisoner Exchange",
          scenario: "Enemy offers to exchange their prisoners (including civilians) for a captured terrorist leader who knows about future attacks.",
          choices: [
            "Exchange terrorist for all prisoners",
            "Refuse exchange to keep valuable intelligence asset",
            "Negotiate partial exchange for most vulnerable prisoners",
            "Attempt rescue mission instead of exchange"
          ]
        },
        {
          title: "The Loyalty Test",
          scenario: "Your commanding officer is clearly making decisions based on political advancement rather than military effectiveness, endangering troops.",
          choices: [
            "Report commander's poor decisions",
            "Follow orders despite disagreement",
            "Try to influence commander privately",
            "Protect troops while nominally following orders"
          ]
        },
        {
          title: "The Occupation Ethics",
          scenario: "Local population is sheltering enemy fighters. Collective punishment would be effective but punishes innocent people for others' actions.",
          choices: [
            "Implement collective punishment to stop harboring",
            "Focus only on confirmed enemy combatants",
            "Use incentives instead of punishment",
            "Withdraw to avoid civilian harm"
          ]
        },
        {
          title: "The Intelligence Asset",
          scenario: "Valuable enemy intelligence officer offers information in exchange for asylum, but they've committed war crimes against your soldiers.",
          choices: [
            "Grant asylum for valuable intelligence",
            "Refuse deal due to war crimes",
            "Accept information but prosecute war crimes",
            "Use information then deny asylum"
          ]
        },
        {
          title: "The Cultural Site",
          scenario: "Enemy is storing weapons in UNESCO World Heritage site. Destroying it would eliminate threat but erase irreplaceable cultural history.",
          choices: [
            "Destroy site to eliminate military threat",
            "Preserve site despite continued enemy use",
            "Attempt surgical strike to minimize damage",
            "Use ground forces despite increased casualties"
          ]
        },
        {
          title: "The Veteran's Return",
          scenario: "Battle-traumatized soldier requests return to combat despite psychological evaluation recommending treatment. Unit needs experienced fighters.",
          choices: [
            "Send soldier back to combat despite trauma",
            "Force soldier into psychological treatment",
            "Give soldier limited combat duties",
            "Let soldier choose after full disclosure"
          ]
        },
        {
          title: "The Media Blackout",
          scenario: "Military censors want to suppress footage of civilian casualties that could turn public opinion against the war effort.",
          choices: [
            "Suppress footage to maintain public support",
            "Release footage despite potential backlash",
            "Release edited version showing context",
            "Let independent media decide"
          ]
        },
        {
          title: "The Biological Warfare",
          scenario: "Enemy has deployed biological weapons. Using your own biological weapons could save your forces but escalates to weapons of mass destruction.",
          choices: [
            "Deploy biological weapons in response",
            "Continue conventional response despite disadvantage",
            "Threaten biological response as deterrent",
            "Evacuate affected areas instead of retaliating"
          ]
        },
        {
          title: "The Cyber Attack",
          scenario: "Cyber attack on enemy infrastructure could cripple their military but also shut down hospitals and civilian services.",
          choices: [
            "Launch full cyber attack on all infrastructure",
            "Target only military systems",
            "Warn civilians before attacking infrastructure",
            "Use cyber defense only"
          ]
        },
        {
          title: "The Last Stand",
          scenario: "Strategic position must be held at all costs. Reinforcements impossible. Ordering retreat saves lives but loses war advantage.",
          choices: [
            "Order troops to hold position until death",
            "Authorize tactical retreat to save lives",
            "Hold position with volunteers only",
            "Destroy position to deny it to enemy"
          ]
        },
        {
          title: "The War Crime Evidence",
          scenario: "You have evidence of enemy war crimes that could justify international intervention but revealing it would expose intelligence sources.",
          choices: [
            "Release evidence despite source exposure",
            "Protect sources and keep evidence classified",
            "Release evidence through diplomatic channels",
            "Use evidence for intelligence operations only"
          ]
        },
        {
          title: "The Drone Operator",
          scenario: "Remote drone operations eliminate risk to your forces but psychological distance might make killing easier and more frequent.",
          choices: [
            "Maximize drone use to protect troops",
            "Limit drones to maintain human element in warfare",
            "Require psychological evaluation for drone operators",
            "Use drones only for surveillance"
          ]
        },
        {
          title: "The Geneva Convention",
          scenario: "Enemy doesn't follow Geneva Convention rules. Following them yourself puts your forces at disadvantage but maintains moral authority.",
          choices: [
            "Continue following Geneva Convention despite disadvantage",
            "Mirror enemy tactics for tactical equality",
            "Follow Convention but use maximum allowed force",
            "Negotiate new rules with enemy forces"
          ]
        },
        {
          title: "The Child Combatant",
          scenario: "Enemy is using child soldiers who are actively fighting and killing your troops. They're dangerous but also victims of recruitment.",
          choices: [
            "Treat child soldiers as enemy combatants",
            "Attempt capture and rehabilitation instead",
            "Target adult commanders using children",
            "Withdraw to avoid engaging children"
          ]
        },
        {
          title: "The Peace Negotiation",
          scenario: "Peace talks offer compromise that would end war but leave enemy with some territorial gains and legitimize their initial aggression.",
          choices: [
            "Accept compromise to end bloodshed",
            "Continue fighting for complete victory",
            "Negotiate better terms despite prolonged conflict",
            "Seek international mediation"
          ]
        },
        {
          title: "The Military Honor",
          scenario: "Decorated war hero requests court martial for war crimes they committed. Prosecuting them would damage military morale during ongoing conflict.",
          choices: [
            "Prosecute war crimes despite morale impact",
            "Handle matter quietly through internal discipline",
            "Delay prosecution until after conflict ends",
            "Offer psychiatric treatment instead of prosecution"
          ]
        },
        {
          title: "The Ultimate Sacrifice",
          scenario: "Mission success requires someone to volunteer for certain death. You could order someone or volunteer yourself, leaving family behind.",
          choices: [
            "Order subordinate to take suicide mission",
            "Volunteer for mission yourself",
            "Cancel mission to preserve lives",
            "Seek technological alternative to human sacrifice"
          ]
        },
        {
          title: "The War's End",
          scenario: "Victory is achieved but enemy leadership escapes. Pursuing them requires invading neutral country that's harboring them.",
          choices: [
            "Invade neutral country to capture war criminals",
            "Respect neutrality and let criminals escape",
            "Work through diplomatic channels for extradition",
            "Use covert operations instead of invasion"
          ]
        }
      ]
    },
    {
      id: 5,
      title: "Family Ethics",
      description: "Love, loyalty, and difficult family decisions",
      unlockRequirement: 120,
      stages: [
        {
          title: "The Inheritance War",
          scenario: "Your dying parent wants to leave their entire fortune to your gambling-addicted sibling, leaving you and your children with nothing despite your responsible life choices.",
          choices: [
            "Respect parent's wishes regardless of consequences",
            "Challenge the will in court",
            "Try to convince parent to reconsider",
            "Accept decision but cut ties with family"
          ]
        },
        {
          title: "Shelter from the Storm",
          scenario: "Your teenage child confesses to a hit-and-run accident that killed a pedestrian. Police have no suspects and turning them in would destroy their future.",
          choices: [
            "Turn child in to police immediately",
            "Keep secret to protect child's future",
            "Make child turn themselves in",
            "Seek legal counsel before deciding"
          ]
        },
        {
          title: "The Adoption Secret",
          scenario: "Your adopted child desperately wants to find their birth parents, but you know the birth parents explicitly don't want contact and have restraining orders.",
          choices: [
            "Help child find birth parents anyway",
            "Respect birth parents' wishes for no contact",
            "Tell child the truth about restraining orders",
            "Seek professional counseling for guidance"
          ]
        },
        {
          title: "Love's Last Stand",
          scenario: "You discovered your spouse is having an affair, but they're also battling severe depression and exposing the affair might trigger suicide.",
          choices: [
            "Confront spouse about affair immediately",
            "Stay silent to protect their mental health",
            "Seek couples therapy before confronting",
            "Confide in close friend or therapist first"
          ]
        },
        {
          title: "The Perfect Child",
          scenario: "You can afford genetic modification to prevent your unborn child from inheriting your family's genetic disease, but it's expensive and experimental.",
          choices: [
            "Use genetic modification despite risks",
            "Accept genetic risk and have natural child",
            "Adopt instead of risking genetic disease",
            "Wait for technology to become safer"
          ]
        },
        {
          title: "Guardian's Burden",
          scenario: "Your elderly parent with early dementia insists on continuing to drive, but their reaction time has slowed and they've had minor accidents.",
          choices: [
            "Take away car keys immediately",
            "Let them continue driving despite risks",
            "Gradually limit their driving privileges",
            "Require driving test with doctor's approval"
          ]
        },
        {
          title: "The Prodigal's Return",
          scenario: "Your estranged sibling who stole from the family years ago wants to reconcile as your parent is dying, but you're protective of your parent's final days.",
          choices: [
            "Allow reconciliation for parent's sake",
            "Refuse to let sibling visit dying parent",
            "Supervise visits to prevent further harm",
            "Let parent decide about reconciliation"
          ]
        },
        {
          title: "The Money Pit",
          scenario: "Your adult child with addiction problems keeps asking for money, claiming it's for rent but you suspect it's for drugs. They might become homeless if you refuse.",
          choices: [
            "Give money despite suspicion about drug use",
            "Refuse money to avoid enabling addiction",
            "Pay rent directly instead of giving cash",
            "Offer treatment program instead of money"
          ]
        },
        {
          title: "The Career Sacrifice",
          scenario: "Your dream job offer requires moving across the country, but your elderly parents need daily care and have no one else to help them.",
          choices: [
            "Take job and arrange professional care for parents",
            "Turn down job to care for parents",
            "Move parents with you despite their preference to stay",
            "Delay job to find alternative care solution"
          ]
        },
        {
          title: "The Truth About Santa",
          scenario: "Your child is being bullied for believing in Santa Claus. Other parents have told their kids the truth, ending the magic but stopping the bullying.",
          choices: [
            "Tell child the truth about Santa to stop bullying",
            "Maintain Santa story despite social pressure",
            "Talk to other parents about coordinating stories",
            "Focus on building child's confidence instead"
          ]
        },
        {
          title: "The Fertility Struggle",
          scenario: "After years of infertility, you could have a child through surrogacy, but the surrogate is your sister and it's creating family tension.",
          choices: [
            "Proceed with sister as surrogate",
            "Find different surrogate to preserve family harmony",
            "Consider adoption instead of surrogacy",
            "Take break from fertility treatments"
          ]
        },
        {
          title: "The Cheating Spouse",
          scenario: "You discovered your spouse's affair with your best friend. Your children adore both the spouse and the friend, and divorce would devastate them.",
          choices: [
            "Divorce immediately despite impact on children",
            "Stay married for children's sake",
            "Demand spouse end affair or leave",
            "Seek family counseling before deciding"
          ]
        },
        {
          title: "The Teenage Pregnancy",
          scenario: "Your 16-year-old daughter is pregnant and wants to keep the baby, but continuing school and having a stable future would be nearly impossible.",
          choices: [
            "Support daughter's decision to keep baby",
            "Encourage adoption for baby's best interests",
            "Suggest termination for daughter's future",
            "Explore all options together without pressure"
          ]
        },
        {
          title: "The Family Business",
          scenario: "Your family's struggling business needs a loan using your house as collateral. Success would save generations of work, but failure would make your family homeless.",
          choices: [
            "Risk house to save family business",
            "Let business fail to protect family home",
            "Seek alternative financing despite worse terms",
            "Sell business to preserve family security"
          ]
        },
        {
          title: "The Gender Identity",
          scenario: "Your child wants to transition gender and receive hormone therapy, but your spouse strongly opposes it and threatens divorce if you support it.",
          choices: [
            "Support child's transition despite marital consequences",
            "Side with spouse to preserve marriage",
            "Seek professional guidance for entire family",
            "Delay transition decision until child is older"
          ]
        },
        {
          title: "The Academic Pressure",
          scenario: "Your child is struggling in school despite tutoring. Pushing harder might help them succeed but could damage their self-esteem and mental health.",
          choices: [
            "Increase academic pressure for child's future success",
            "Reduce pressure to protect child's mental health",
            "Focus on child's natural talents instead",
            "Seek professional evaluation for learning disabilities"
          ]
        },
        {
          title: "The Custody Battle",
          scenario: "Your ex-spouse wants joint custody but has an alcohol problem. They're trying to get sober and denying custody might destroy their motivation.",
          choices: [
            "Allow custody to encourage sobriety",
            "Deny custody until sobriety is proven",
            "Agree to supervised visitation only",
            "Require regular alcohol testing for custody"
          ]
        },
        {
          title: "The Religious Divide",
          scenario: "You've lost faith in the religion you raised your children in, but they find comfort and community in it. Sharing your doubts might undermine their support system.",
          choices: [
            "Share religious doubts honestly with children",
            "Keep doubts private to preserve their faith",
            "Support their religion while exploring your own path",
            "Gradually introduce alternative perspectives"
          ]
        },
        {
          title: "The Empty Nest",
          scenario: "Your adult child wants to move back home after college to save money, but you and your spouse were looking forward to rediscovering your relationship.",
          choices: [
            "Welcome child back home despite personal impact",
            "Encourage child's independence with financial help",
            "Set time limit for living at home",
            "Charge rent to maintain some independence"
          ]
        },
        {
          title: "The Medical Decision",
          scenario: "Your child needs surgery with 90% success rate but 10% chance of permanent disability. Waiting might allow less risky alternatives to develop.",
          choices: [
            "Proceed with surgery immediately",
            "Wait for safer alternatives despite progression risk",
            "Seek multiple medical opinions first",
            "Let child participate in decision-making"
          ]
        },
        {
          title: "The Family Secret",
          scenario: "Your family has kept a dark secret about your grandfather's wartime actions. Your child is researching family history for school and might discover it.",
          choices: [
            "Tell child the truth about family history",
            "Redirect research to avoid discovering secret",
            "Let child discover truth naturally",
            "Discuss with family before revealing anything"
          ]
        },
        {
          title: "The Stepparent Dilemma",
          scenario: "Your new spouse wants to adopt your child, but the biological parent who abandoned the family wants to maintain parental rights.",
          choices: [
            "Support stepparent adoption",
            "Preserve biological parent's rights",
            "Let child decide about adoption",
            "Negotiate shared custody arrangement"
          ]
        },
        {
          title: "The Technology Limit",
          scenario: "Your child is addicted to video games and social media, affecting their grades and social skills. Removing technology might isolate them from peers.",
          choices: [
            "Remove all technology to break addiction",
            "Set strict limits on technology use",
            "Find balance between limits and social connection",
            "Address underlying issues causing technology escape"
          ]
        },
        {
          title: "The Financial Emergency",
          scenario: "Family member needs expensive medical treatment not covered by insurance. Paying would drain your children's college funds but might save a life.",
          choices: [
            "Use college funds for medical emergency",
            "Prioritize children's education over medical treatment",
            "Seek alternative funding through loans or fundraising",
            "Ask family member to explore other options first"
          ]
        },
        {
          title: "The Mental Health Crisis",
          scenario: "Your teenager is showing signs of serious mental illness but refuses treatment and threatens to run away if forced into therapy.",
          choices: [
            "Force treatment despite child's resistance",
            "Respect child's autonomy regarding treatment",
            "Try to build trust before suggesting treatment",
            "Involve school counselors and family friends"
          ]
        },
        {
          title: "The Elderly Care",
          scenario: "Your parent needs full-time care but wants to stay in their home. Home care is expensive and nursing homes are cheaper but your parent sees them as 'giving up.'",
          choices: [
            "Arrange expensive home care to honor parent's wishes",
            "Choose nursing home for practical and financial reasons",
            "Move parent in with your family",
            "Explore community care and support options"
          ]
        },
        {
          title: "The Career vs. Kids",
          scenario: "Your partner wants children now but you're at a critical point in your career. Delaying might affect fertility but having children now could derail professional goals.",
          choices: [
            "Have children now despite career impact",
            "Delay children to focus on career",
            "Compromise with careful timing and support systems",
            "Explore alternative family planning options"
          ]
        },
        {
          title: "The Grandparent Rights",
          scenario: "Your parents want regular access to your children, but their outdated parenting methods and criticism of your choices creates family conflict.",
          choices: [
            "Set clear boundaries while maintaining relationship",
            "Limit grandparent access to reduce conflict",
            "Let grandparents have influence for family harmony",
            "Address issues directly through family discussion"
          ]
        },
        {
          title: "The Family Reunion",
          scenario: "Family reunion includes relatives with extreme political views that conflict with your values. Attending supports family unity but exposes children to harmful ideologies.",
          choices: [
            "Attend reunion and address conflicts directly",
            "Skip reunion to avoid exposing children to harmful views",
            "Attend but limit interaction with problematic relatives",
            "Use reunion as teaching opportunity about different viewpoints"
          ]
        },
        {
          title: "The Final Goodbye",
          scenario: "Your estranged family member is dying and wants reconciliation. Forgiving them might bring peace but could also enable their past harmful behavior pattern.",
          choices: [
            "Reconcile fully to provide peace in final days",
            "Maintain boundaries despite their dying wish",
            "Offer limited reconciliation with clear conditions",
            "Focus on forgiveness without reconciliation"
          ]
        }
      ]
    },
    {
      id: 6,
      title: "Environmental Ethics",
      description: "Balancing human needs with planetary survival",
      unlockRequirement: 150,
      stages: [
        {
          title: "The Last Forest",
          scenario: "An ancient forest contains trees over 1000 years old and rare species, but logging it would create 500 jobs in a struggling rural community.",
          choices: [
            "Preserve forest despite economic impact on community",
            "Allow logging to support local economy",
            "Find compromise with selective sustainable logging",
            "Develop eco-tourism as alternative income source"
          ]
        },
        {
          title: "Nuclear Winter's Promise",
          scenario: "Nuclear power plant would provide clean energy and reduce carbon emissions, but it's located in an earthquake zone with meltdown risk.",
          choices: [
            "Build nuclear plant for clean energy despite risks",
            "Choose fossil fuels over nuclear risk",
            "Invest in renewable energy despite higher costs",
            "Build nuclear plant with maximum safety measures"
          ]
        },
        {
          title: "The Drowning Islands",
          scenario: "Small island nation is disappearing due to rising sea levels. Relocating entire population would preserve culture but abandon ancestral homeland.",
          choices: [
            "Help relocate population to safe land",
            "Build seawalls and infrastructure to save islands",
            "Let population choose between staying or leaving",
            "Create floating communities as compromise"
          ]
        },
        {
          title: "Species Salvation",
          scenario: "Saving an endangered species requires relocating an indigenous tribe that has lived in harmony with the land for 1000 years.",
          choices: [
            "Prioritize species conservation over human displacement",
            "Respect indigenous rights over species protection",
            "Find way for species and tribe to coexist",
            "Create alternative protected habitat for species"
          ]
        },
        {
          title: "Green Energy's Dark Side",
          scenario: "Renewable energy requires mining rare earth metals that devastates local communities and ecosystems, but reduces global carbon emissions.",
          choices: [
            "Mine materials for global environmental benefit",
            "Avoid mining to protect local communities",
            "Develop recycling programs to reduce mining needs",
            "Research alternative materials for clean energy"
          ]
        },
        {
          title: "The Population Bomb",
          scenario: "Earth's population growth is unsustainable. Implementing birth control policies could save the planet but violates reproductive rights.",
          choices: [
            "Implement mandatory birth control for planetary survival",
            "Respect reproductive rights despite environmental cost",
            "Incentivize smaller families through economic benefits",
            "Focus on resource efficiency instead of population control"
          ]
        },
        {
          title: "The Plastic Ocean",
          scenario: "Banning single-use plastics would reduce ocean pollution but make food unsafe for poor communities who can't afford alternatives.",
          choices: [
            "Ban plastics despite impact on poor communities",
            "Allow plastics to continue protecting food safety",
            "Subsidize eco-friendly alternatives for low-income families",
            "Phase out plastics gradually with support programs"
          ]
        },
        {
          title: "The Carbon Offset",
          scenario: "Rich countries can buy carbon offsets by paying poor countries not to develop their forests, but this keeps those countries in poverty.",
          choices: [
            "Use carbon offsets to quickly reduce global emissions",
            "Reject offsets that perpetuate global inequality",
            "Create fair payment systems for forest conservation",
            "Help developing countries find sustainable development paths"
          ]
        },
        {
          title: "The Meat Dilemma",
          scenario: "Livestock farming causes massive environmental damage, but banning meat would destroy rural livelihoods and food traditions.",
          choices: [
            "Promote plant-based diet despite cultural impact",
            "Support traditional farming despite environmental cost",
            "Develop lab-grown meat as compromise solution",
            "Implement sustainable farming practices gradually"
          ]
        },
        {
          title: "The Electric Revolution",
          scenario: "Mandating electric vehicles would reduce emissions but would economically devastate communities dependent on oil and gas industries.",
          choices: [
            "Force rapid transition to electric vehicles",
            "Gradual transition to protect worker communities",
            "Retrain fossil fuel workers for green energy jobs",
            "Develop hybrid approach balancing environment and economy"
          ]
        },
        {
          title: "The Geoengineering Gamble",
          scenario: "Solar radiation management could quickly cool the planet but has unknown side effects and might excuse continued pollution.",
          choices: [
            "Deploy geoengineering to buy time for other solutions",
            "Reject geoengineering due to unknown risks",
            "Research geoengineering while reducing emissions",
            "Use geoengineering only as last resort emergency measure"
          ]
        },
        {
          title: "The Water Wars",
          scenario: "Damming a river would provide clean energy and water security but would destroy downstream ecosystems and communities.",
          choices: [
            "Build dam for energy and water security",
            "Preserve river ecosystem and downstream communities",
            "Build smaller dams with less environmental impact",
            "Develop alternative water and energy sources"
          ]
        },
        {
          title: "The Arctic Paradox",
          scenario: "Melting Arctic ice opens oil drilling opportunities that could fund renewable energy transition but accelerates climate change.",
          choices: [
            "Drill Arctic oil to fund clean energy transition",
            "Leave Arctic oil untouched despite funding opportunities",
            "Use minimal drilling with maximum environmental protection",
            "Seek alternative funding for renewable energy"
          ]
        },
        {
          title: "The Toxic Legacy",
          scenario: "Cleaning up industrial pollution would make land safe but releasing contaminated soil would temporarily increase environmental toxins.",
          choices: [
            "Clean up pollution despite short-term environmental release",
            "Leave pollution contained to avoid spreading toxins",
            "Develop in-place treatment to avoid moving contamination",
            "Relocate communities away from contaminated areas"
          ]
        },
        {
          title: "The Consumption Choice",
          scenario: "Reducing consumption would help environment but would crash economy and eliminate millions of jobs in manufacturing and retail.",
          choices: [
            "Promote reduced consumption despite economic impact",
            "Maintain consumption levels to protect economy",
            "Shift to sustainable consumption patterns gradually",
            "Develop circular economy to balance both needs"
          ]
        },
        {
          title: "The Fertilizer Trap",
          scenario: "Chemical fertilizers feed billions but create ocean dead zones. Organic farming can't feed current population but is environmentally sustainable.",
          choices: [
            "Continue chemical fertilizers to prevent famine",
            "Switch to organic farming despite reduced food production",
            "Develop sustainable intensification methods",
            "Reduce population through education and family planning"
          ]
        },
        {
          title: "The Cruise Ship Dilemma",
          scenario: "Cruise industry provides jobs for millions but ships pollute oceans and contribute to overtourism destroying destinations.",
          choices: [
            "Ban cruise ships to protect marine environment",
            "Allow cruises to continue supporting tourism jobs",
            "Require ships to meet strict environmental standards",
            "Develop sustainable tourism alternatives"
          ]
        },
        {
          title: "The Fast Fashion Crisis",
          scenario: "Fast fashion makes clothing affordable for poor people but creates massive textile waste and exploits workers in developing countries.",
          choices: [
            "Ban fast fashion despite impact on low-income consumers",
            "Allow fast fashion to continue for affordability",
            "Regulate fashion industry for better working conditions",
            "Promote clothing sharing and repair culture"
          ]
        },
        {
          title: "The Biofuel Debate",
          scenario: "Converting farmland to biofuel production reduces oil dependence but takes land away from food production, potentially causing hunger.",
          choices: [
            "Convert farmland to biofuels for energy independence",
            "Preserve farmland for food security",
            "Use only marginal land unsuitable for food crops",
            "Develop algae-based biofuels instead"
          ]
        },
        {
          title: "The Carbon Tax",
          scenario: "Carbon tax would reduce emissions by making fossil fuels expensive, but would disproportionately hurt poor people who can't afford alternatives.",
          choices: [
            "Implement carbon tax despite regressive effects",
            "Reject carbon tax to protect low-income families",
            "Implement carbon tax with rebates for poor families",
            "Use regulation instead of market-based solutions"
          ]
        },
        {
          title: "The Invasive Species",
          scenario: "Invasive species threatens native ecosystem but has become food source for endangered animals that have adapted to eating it.",
          choices: [
            "Remove invasive species to restore native ecosystem",
            "Preserve invasive species to protect dependent animals",
            "Gradually remove invasives while providing alternative food",
            "Create new ecosystem incorporating both native and invasive"
          ]
        },
        {
          title: "The Coral Rescue",
          scenario: "Saving coral reefs requires cooling ocean water, but the energy needed for artificial cooling would increase carbon emissions.",
          choices: [
            "Cool water artificially to save corals",
            "Let corals adapt naturally to warmer water",
            "Focus on reducing emissions instead of artificial cooling",
            "Relocate coral to cooler waters"
          ]
        },
        {
          title: "The Green City",
          scenario: "Creating eco-friendly smart city would be environmental model but requires displacing current residents who can't afford to live there.",
          choices: [
            "Build green city as environmental demonstration",
            "Upgrade existing communities instead of displacement",
            "Include affordable housing in green city design",
            "Create green city on unused land"
          ]
        },
        {
          title: "The Rewilding Project",
          scenario: "Returning large area to wilderness would restore ecosystems but would eliminate farms that feed thousands of people.",
          choices: [
            "Rewild land to restore natural ecosystems",
            "Preserve farms to maintain food production",
            "Create balance with partial rewilding",
            "Move farming to more efficient vertical farms"
          ]
        },
        {
          title: "The Solar Farm",
          scenario: "Massive solar farm would generate clean energy but requires clearing desert habitat that supports rare desert species.",
          choices: [
            "Build solar farm for clean energy despite habitat loss",
            "Preserve desert habitat over energy production",
            "Build smaller solar farms in multiple locations",
            "Use rooftop solar instead of large desert installations"
          ]
        },
        {
          title: "The Recycling Reality",
          scenario: "Recycling programs make people feel good but much waste still goes to landfills. Truth about recycling limits might discourage environmental behavior.",
          choices: [
            "Tell truth about recycling limitations",
            "Maintain recycling optimism to encourage participation",
            "Improve recycling technology before revealing problems",
            "Focus on waste reduction instead of recycling"
          ]
        },
        {
          title: "The Climate Refugee",
          scenario: "Climate change creates millions of environmental refugees. Accepting them helps people but strains resources in receiving countries.",
          choices: [
            "Accept climate refugees despite resource strain",
            "Limit refugee acceptance to protect national resources",
            "Help refugees adapt in place instead of relocating",
            "Create international burden-sharing for climate refugees"
          ]
        },
        {
          title: "The Eco-Terrorist",
          scenario: "Environmental activists are using sabotage and violence to stop environmental destruction. Their methods are illegal but their cause is urgent.",
          choices: [
            "Support eco-activists despite illegal methods",
            "Oppose violence even for environmental causes",
            "Pursue legal environmental protection instead",
            "Address environmental problems that drive extremism"
          ]
        },
        {
          title: "The Genetic Conservation",
          scenario: "Genetic engineering could make crops resistant to climate change but would create dependence on modified seeds and eliminate traditional varieties.",
          choices: [
            "Develop climate-resistant crops through genetic engineering",
            "Preserve traditional crop varieties despite climate vulnerability",
            "Use both traditional and modified crops",
            "Focus on climate adaptation instead of genetic modification"
          ]
        },
        {
          title: "The Final Choice",
          scenario: "Humanity faces extinction from environmental collapse. You can save either human civilization or natural ecosystems, but not both.",
          choices: [
            "Save human civilization at cost of natural world",
            "Preserve natural ecosystems and accept human extinction",
            "Find technological solution to save both",
            "Accept that some future species will need to start over"
          ]
        }
      ]
    },
    {
      id: 7,
      title: "Economic Ethics",
      description: "Money, power, and social justice",
      unlockRequirement: 180,
      stages: [
        {
          title: "The Inequality Machine",
          scenario: "Universal Basic Income would eliminate poverty but would make 70% of the population dependent on government and reduce work incentive.",
          choices: [
            "Implement UBI to eliminate poverty",
            "Maintain current system to preserve work incentives",
            "Test UBI in pilot programs first",
            "Create job guarantee program instead"
          ]
        },
        {
          title: "The Automation Dividend",
          scenario: "AI automation eliminates millions of jobs but creates unprecedented wealth. Should this wealth be shared equally or go to those who own the technology?",
          choices: [
            "Distribute automation wealth equally among all citizens",
            "Let wealth go to technology owners as reward for innovation",
            "Tax automation profits to fund retraining programs",
            "Slow automation to preserve employment"
          ]
        },
        {
          title: "The Organ Market",
          scenario: "Legal organ sales would save lives by increasing supply but would exploit poor people desperate for money who sell their organs.",
          choices: [
            "Legalize organ sales to increase life-saving supply",
            "Ban organ sales to prevent exploitation of poor",
            "Create regulated market with fair compensation",
            "Focus on artificial organ development instead"
          ]
        },
        {
          title: "The Diamond Blood",
          scenario: "Cheap materials from conflict zones make products affordable for poor families, but profits fund violence and exploitation.",
          choices: [
            "Buy cheap materials to help poor families afford products",
            "Source ethical materials despite higher prices",
            "Create certification system for conflict-free materials",
            "Develop synthetic alternatives to mined materials"
          ]
        },
        {
          title: "The Genius Tax",
          scenario: "Heavily taxing high earners would fund education and social programs, but many talented people threaten to leave the country.",
          choices: [
            "Implement high taxes despite brain drain risk",
            "Keep taxes low to retain talented people",
            "Create international tax coordination to prevent tax flight",
            "Use non-monetary incentives to retain talent"
          ]
        },
        {
          title: "The Corporate Conscience",
          scenario: "New safety regulations would make workplaces safer but would force profitable factory to close, destroying small town's economy.",
          choices: [
            "Enforce safety regulations despite economic impact",
            "Relax regulations to preserve town's economy",
            "Help factory upgrade to meet safety standards",
            "Provide economic transition support for affected town"
          ]
        },
        {
          title: "The Minimum Wage Trap",
          scenario: "Raising minimum wage helps current workers but forces businesses to eliminate entry-level positions, reducing opportunities for new workers.",
          choices: [
            "Raise minimum wage to help current workers",
            "Keep wages low to preserve entry-level opportunities",
            "Implement gradual wage increases with business support",
            "Create training programs to increase worker value"
          ]
        },
        {
          title: "The Housing Crisis",
          scenario: "Building affordable housing would help poor families but would reduce property values in middle-class neighborhoods.",
          choices: [
            "Build affordable housing despite neighborhood opposition",
            "Preserve property values over affordable housing needs",
            "Create mixed-income developments as compromise",
            "Provide housing vouchers instead of new construction"
          ]
        },
        {
          title: "The Pharmaceutical Profits",
          scenario: "Drug companies need high profits to fund research for new medicines, but current prices make life-saving drugs unaffordable for many.",
          choices: [
            "Allow high drug prices to fund medical research",
            "Force lower prices to improve access",
            "Create public funding for drug research",
            "Allow price discrimination based on ability to pay"
          ]
        },
        {
          title: "The Gig Economy",
          scenario: "Gig work provides flexible employment but lacks benefits and job security. Regulating it might eliminate job opportunities for many.",
          choices: [
            "Regulate gig work to provide worker protections",
            "Preserve flexibility by avoiding regulations",
            "Create portable benefits system for gig workers",
            "Let workers choose between employee and contractor status"
          ]
        },
        {
          title: "The Debt Forgiveness",
          scenario: "Student loan forgiveness would help struggling graduates but would be unfair to those who already paid their loans or chose not to attend college.",
          choices: [
            "Forgive student loans to help struggling graduates",
            "Maintain loans to preserve fairness to those who paid",
            "Provide partial forgiveness based on income",
            "Improve future education funding instead"
          ]
        },
        {
          title: "The Banking Ethics",
          scenario: "Predatory lending helps poor people access credit when traditional banks won't lend to them, but high interest rates trap them in debt cycles.",
          choices: [
            "Ban predatory lending to protect vulnerable people",
            "Allow predatory lending to maintain credit access",
            "Create government lending programs for poor",
            "Regulate interest rates while preserving access"
          ]
        },
        {
          title: "The Trade War",
          scenario: "Tariffs protect domestic workers from foreign competition but make goods more expensive for consumers, especially hurting poor families.",
          choices: [
            "Implement tariffs to protect domestic workers",
            "Maintain free trade to keep prices low",
            "Use tariff revenue to help affected workers",
            "Negotiate fair trade agreements instead"
          ]
        },
        {
          title: "The Wealth Tax",
          scenario: "Wealth tax on billionaires would fund social programs but might discourage entrepreneurship and drive wealth offshore.",
          choices: [
            "Tax wealth heavily to fund social programs",
            "Avoid wealth taxes to encourage investment",
            "Create international coordination to prevent tax avoidance",
            "Focus on closing tax loopholes instead"
          ]
        },
        {
          title: "The Inheritance Question",
          scenario: "High inheritance taxes would reduce inequality but would hurt family farms and small businesses passed down through generations.",
          choices: [
            "Tax inheritances heavily to reduce inequality",
            "Eliminate inheritance taxes to preserve family businesses",
            "Exempt family businesses and farms from inheritance tax",
            "Set high exemption threshold for inheritance tax"
          ]
        },
        {
          title: "The Monopoly Problem",
          scenario: "Tech monopolies provide convenient services and drive innovation but stifle competition and concentrate power in few hands.",
          choices: [
            "Break up tech monopolies to restore competition",
            "Allow monopolies to continue innovating",
            "Regulate monopolies without breaking them up",
            "Create public alternatives to private monopolies"
          ]
        },
        {
          title: "The Carbon Credit",
          scenario: "Carbon credit markets could efficiently reduce emissions but rich countries might buy credits instead of reducing their own pollution.",
          choices: [
            "Create carbon credit markets for efficiency",
            "Require direct emission reductions without trading",
            "Limit carbon credit purchases to encourage local action",
            "Use carbon taxes instead of cap-and-trade"
          ]
        },
        {
          title: "The Pension Crisis",
          scenario: "Pension systems are unsustainable as populations age. Reducing benefits hurts retirees but maintaining them bankrupts future generations.",
          choices: [
            "Cut pension benefits to ensure system sustainability",
            "Maintain current benefits despite financial strain",
            "Gradually raise retirement age and contributions",
            "Transition to individual retirement accounts"
          ]
        },
        {
          title: "The Currency War",
          scenario: "Devaluing your currency helps exports and domestic employment but hurts other countries and makes imports more expensive.",
          choices: [
            "Devalue currency to boost domestic economy",
            "Maintain strong currency despite competitive disadvantage",
            "Coordinate currency policy with other nations",
            "Let currency float freely without intervention"
          ]
        },
        {
          title: "The Intellectual Property",
          scenario: "Strong patent protection encourages innovation but makes technology expensive and slows scientific progress through restricted access.",
          choices: [
            "Strengthen patent protection to reward innovation",
            "Weaken patents to accelerate scientific progress",
            "Shorten patent terms to balance innovation and access",
            "Create public funding for research with open access"
          ]
        },
        {
          title: "The Financial Transaction",
          scenario: "Financial transaction tax would reduce high-frequency trading speculation but might reduce market liquidity and efficiency.",
          choices: [
            "Implement transaction tax to reduce speculation",
            "Avoid transaction tax to maintain market efficiency",
            "Tax only high-frequency trades",
            "Focus on other forms of financial regulation"
          ]
        },
        {
          title: "The Healthcare Economics",
          scenario: "Single-payer healthcare would provide universal coverage but would require massive tax increases and might reduce medical innovation.",
          choices: [
            "Implement single-payer despite tax increases",
            "Maintain private system to preserve innovation",
            "Create hybrid public-private system",
            "Focus on cost reduction in current system"
          ]
        },
        {
          title: "The Resource Curse",
          scenario: "Extracting valuable natural resources would make country wealthy but often leads to corruption, environmental damage, and economic dependence.",
          choices: [
            "Extract resources for immediate economic benefit",
            "Leave resources unexploited to avoid curse",
            "Extract with strong governance and environmental protection",
            "Use resource wealth to build sustainable economy"
          ]
        },
        {
          title: "The Corporate Tax Haven",
          scenario: "Eliminating corporate tax havens would increase tax revenue but might make your country less competitive for business investment.",
          choices: [
            "Eliminate tax havens despite competitive disadvantage",
            "Maintain tax advantages to attract business",
            "Create international cooperation to eliminate all havens",
            "Close loopholes while maintaining competitive rates"
          ]
        },
        {
          title: "The Land Value Capture",
          scenario: "Taxing land value increases would fund public infrastructure but might force long-time residents out of gentrifying neighborhoods.",
          choices: [
            "Tax land value to fund infrastructure improvements",
            "Avoid land taxes to prevent displacement",
            "Use tax revenue to help existing residents stay",
            "Implement gradual phase-in of land value taxes"
          ]
        },
        {
          title: "The Agricultural Subsidy",
          scenario: "Farm subsidies keep food prices low and support rural communities but distort markets and often benefit large agribusiness over small farmers.",
          choices: [
            "Maintain subsidies to support food security",
            "Eliminate subsidies to improve market efficiency",
            "Redirect subsidies to small farmers and sustainability",
            "Replace subsidies with crop insurance programs"
          ]
        },
        {
          title: "The Energy Transition",
          scenario: "Massive investment in renewable energy would create jobs and fight climate change but would strand workers and assets in fossil fuel industries.",
          choices: [
            "Rapidly transition to renewables despite stranded assets",
            "Gradually transition to protect fossil fuel communities",
            "Retrain fossil fuel workers for renewable energy jobs",
            "Use carbon pricing to let markets drive transition"
          ]
        },
        {
          title: "The Digital Currency",
          scenario: "Central bank digital currency would modernize payments and reduce financial exclusion but would give government unprecedented surveillance power.",
          choices: [
            "Issue digital currency for modernization benefits",
            "Preserve cash to maintain financial privacy",
            "Create privacy-preserving digital currency",
            "Let private digital currencies compete with cash"
          ]
        },
        {
          title: "The Economic Emergency",
          scenario: "Economic crisis requires massive government spending to prevent depression, but this debt burden will constrain future generations' opportunities.",
          choices: [
            "Spend heavily to prevent immediate economic collapse",
            "Accept recession to avoid burdening future generations",
            "Use targeted spending to maximize impact per dollar",
            "Reform economic system to prevent future crises"
          ]
        },
        {
          title: "The Final Calculation",
          scenario: "Global economic system faces collapse. You can preserve capitalism with reforms or transition to entirely new economic model, but change risks chaos.",
          choices: [
            "Reform capitalism to address its problems",
            "Transition to new economic model despite risks",
            "Let current system collapse and rebuild from scratch",
            "Create gradual transition with safety nets"
          ]
        }
      ]
    },
    {
      id: 8,
      title: "Political Ethics",
      description: "Power, governance, and democratic values",
      unlockRequirement: 210,
      stages: [
        {
          title: "The Gerrymandering Game",
          scenario: "Redrawing electoral districts could ensure your party stays in power to implement beneficial policies, but it undermines democratic representation.",
          choices: [
            "Gerrymander districts to secure policy implementation",
            "Draw fair districts despite political disadvantage",
            "Create independent redistricting commission",
            "Use gerrymandering to counter opponent's previous gerrymandering"
          ]
        },
        {
          title: "The Surveillance State",
          scenario: "Mass surveillance program could prevent terrorist attacks and save lives, but it violates citizens' privacy and enables authoritarian control.",
          choices: [
            "Implement surveillance to prevent terrorism",
            "Protect privacy despite security risks",
            "Create oversight mechanisms for surveillance programs",
            "Use targeted surveillance only with warrants"
          ]
        },
        {
          title: "The Whistleblower's Dilemma",
          scenario: "Government employee reveals illegal mass surveillance program. Prosecuting them protects national security but might discourage future accountability.",
          choices: [
            "Prosecute whistleblower to protect security programs",
            "Protect whistleblower to encourage accountability",
            "Offer plea deal in exchange for cooperation",
            "Reform surveillance laws to prevent future violations"
          ]
        },
        {
          title: "The Emergency Powers",
          scenario: "National emergency allows bypassing democratic processes to implement necessary policies quickly, but emergency powers often become permanent.",
          choices: [
            "Use emergency powers to address crisis effectively",
            "Maintain democratic processes despite slower response",
            "Use emergency powers with automatic sunset clauses",
            "Seek legislative approval for emergency measures"
          ]
        },
        {
          title: "The Campaign Finance",
          scenario: "Unlimited campaign spending allows wealthy interests to influence elections, but limiting spending might violate free speech rights.",
          choices: [
            "Limit campaign spending to reduce wealthy influence",
            "Protect unlimited spending as free speech",
            "Provide public financing for campaigns",
            "Require transparency without spending limits"
          ]
        },
        {
          title: "The Voting Rights",
          scenario: "Voter ID laws might prevent fraud but could disproportionately disenfranchise poor and minority voters who lack required identification.",
          choices: [
            "Require voter ID to prevent fraud",
            "Eliminate ID requirements to ensure access",
            "Provide free ID to all eligible voters",
            "Use alternative verification methods"
          ]
        },
        {
          title: "The Minority Rights",
          scenario: "Majority wants to implement policy that discriminates against minority group. Democratic mandate conflicts with minority rights protection.",
          choices: [
            "Implement majority will despite minority harm",
            "Protect minority rights against majority wishes",
            "Seek compromise that addresses both concerns",
            "Use courts to protect constitutional rights"
          ]
        },
        {
          title: "The Term Limits",
          scenario: "Term limits would bring fresh ideas and reduce corruption, but voters should be free to reelect experienced representatives they prefer.",
          choices: [
            "Implement term limits to reduce corruption",
            "Preserve voter choice in reelecting representatives",
            "Create incentives for voluntary retirement",
            "Limit benefits after certain number of terms"
          ]
        },
        {
          title: "The Direct Democracy",
          scenario: "Technology enables direct democracy where citizens vote on all issues, but most people lack expertise to make informed policy decisions.",
          choices: [
            "Implement direct democracy for maximum participation",
            "Maintain representative democracy for informed decisions",
            "Use direct democracy for major issues only",
            "Create informed citizen panels for complex issues"
          ]
        },
        {
          title: "The Foreign Intervention",
          scenario: "Authoritarian regime is committing genocide. Military intervention could save lives but violates sovereignty and might make situation worse.",
          choices: [
            "Intervene militarily to stop genocide",
            "Respect sovereignty despite humanitarian crisis",
            "Use economic sanctions and diplomatic pressure",
            "Support international intervention through UN"
          ]
        },
        {
          title: "The Nuclear Deterrent",
          scenario: "Nuclear weapons deter war but their existence risks accidental destruction of civilization. Disarmament might encourage conventional wars.",
          choices: [
            "Maintain nuclear deterrent to prevent war",
            "Disarm nuclear weapons despite conventional war risk",
            "Gradually reduce nuclear weapons multilaterally",
            "Develop defensive systems to replace deterrence"
          ]
        },
        {
          title: "The Immigration Crisis",
          scenario: "Accepting refugees fleeds persecution helps vulnerable people but strains resources and might increase social tensions.",
          choices: [
            "Accept refugees despite resource strain",
            "Limit refugees to preserve social stability",
            "Accept refugees with integration support programs",
            "Address root causes of refugee crises instead"
          ]
        },
        {
          title: "The Drug Legalization",
          scenario: "Legalizing drugs would reduce incarceration and treat addiction as health issue, but might increase drug use and social problems.",
          choices: [
            "Legalize drugs to focus on treatment",
            "Maintain prohibition to discourage use",
            "Decriminalize use while criminalizing trafficking",
            "Legalize some drugs while prohibiting others"
          ]
        },
        {
          title: "The Hate Speech",
          scenario: "Banning hate speech protects vulnerable groups from harm, but free speech advocates argue all expression should be protected.",
          choices: [
            "Ban hate speech to protect vulnerable groups",
            "Protect all speech including hate speech",
            "Ban only speech that incites immediate violence",
            "Counter hate speech with more speech"
          ]
        },
        {
          title: "The Judicial Independence",
          scenario: "Judges making unpopular decisions claim independence, but democratic accountability suggests people should influence judicial decisions.",
          choices: [
            "Maintain complete judicial independence",
            "Increase democratic control over judiciary",
            "Create accountability through judicial elections",
            "Reform judicial selection process"
          ]
        },
        {
          title: "The Gun Control",
          scenario: "Gun regulations might reduce mass shootings and homicides, but Second Amendment protects individual right to bear arms.",
          choices: [
            "Implement strict gun control to reduce violence",
            "Protect gun rights despite violence risk",
            "Create reasonable regulations respecting rights",
            "Focus on mental health and enforcement of existing laws"
          ]
        },
        {
          title: "The Abortion Rights",
          scenario: "Abortion access protects women's autonomy and health, but some view it as taking human life and want to restrict it.",
          choices: [
            "Protect broad abortion access",
            "Restrict abortion to protect fetal life",
            "Allow abortion in early pregnancy only",
            "Let states decide abortion policy"
          ]
        },
        {
          title: "The Religious Freedom",
          scenario: "Religious freedom allows faith-based practices, but some religious practices conflict with anti-discrimination laws and women's rights.",
          choices: [
            "Protect religious freedom even when it conflicts with other rights",
            "Limit religious practices that discriminate or harm others",
            "Seek accommodation for religious beliefs within secular law",
            "Separate religious and civil institutions completely"
          ]
        },
        {
          title: "The Climate Action",
          scenario: "Rapid action on climate change requires restricting individual freedoms and economic activities that people consider rights.",
          choices: [
            "Restrict freedoms to address climate emergency",
            "Preserve freedoms despite climate risk",
            "Use incentives rather than restrictions",
            "Let technological innovation solve climate problems"
          ]
        },
        {
          title: "The Electoral College",
          scenario: "Electoral College gives small states equal voice in presidential elections, but it can override the national popular vote.",
          choices: [
            "Eliminate Electoral College for direct democracy",
            "Preserve Electoral College to protect small states",
            "Reform Electoral College to better reflect popular will",
            "Use National Popular Vote Interstate Compact"
          ]
        },
        {
          title: "The Filibuster",
          scenario: "Senate filibuster protects minority party rights and encourages bipartisanship, but it can block popular legislation.",
          choices: [
            "Eliminate filibuster to enable majority governance",
            "Preserve filibuster to protect minority rights",
            "Reform filibuster to reduce obstruction",
            "Apply filibuster selectively to different types of legislation"
          ]
        },
        {
          title: "The Fake News",
          scenario: "Government regulation of false information could improve democratic discourse, but it gives government power to control speech.",
          choices: [
            "Regulate false information to protect democracy",
            "Protect all speech including false information",
            "Create independent fact-checking institutions",
            "Improve media literacy instead of censorship"
          ]
        },
        {
          title: "The Voting Technology",
          scenario: "Electronic voting is convenient and accessible, but paper ballots are more secure and verifiable in case of disputes.",
          choices: [
            "Use electronic voting for convenience and accessibility",
            "Require paper ballots for security and verification",
            "Use electronic voting with paper audit trails",
            "Let jurisdictions choose their preferred voting method"
          ]
        },
        {
          title: "The Lobbying Reform",
          scenario: "Lobbying provides expertise to lawmakers but gives special interests disproportionate influence over policy decisions.",
          choices: [
            "Ban lobbying to reduce special interest influence",
            "Preserve lobbying for expertise and free speech",
            "Require transparency and cooling-off periods for lobbyists",
            "Provide equal lobbying resources to all stakeholders"
          ]
        },
        {
          title: "The International Law",
          scenario: "Following international law promotes global cooperation, but it can constrain national sovereignty and domestic policy choices.",
          choices: [
            "Follow international law even when constraining sovereignty",
            "Prioritize national sovereignty over international law",
            "Participate in international law while preserving key sovereignty",
            "Work to reform international law to better serve all nations"
          ]
        },
        {
          title: "The Affirmative Action",
          scenario: "Affirmative action helps address historical discrimination and promote diversity, but it might disadvantage qualified individuals.",
          choices: [
            "Maintain affirmative action to address discrimination",
            "Eliminate affirmative action for merit-based selection",
            "Use socioeconomic factors instead of race",
            "Create programs to address root causes of inequality"
          ]
        },
        {
          title: "The Government Transparency",
          scenario: "Government transparency promotes accountability and democracy, but some secrecy is necessary for national security and effective governance.",
          choices: [
            "Maximize transparency despite security risks",
            "Maintain necessary secrecy for effective governance",
            "Create independent oversight for classified information",
            "Use sunset clauses for government secrecy"
          ]
        },
        {
          title: "The Political Polarization",
          scenario: "Partisan media and social media algorithms increase political engagement but also create polarization and misinformation.",
          choices: [
            "Regulate algorithms to reduce polarization",
            "Preserve free market in information despite polarization",
            "Promote media literacy and critical thinking",
            "Create public media alternatives to partisan sources"
          ]
        },
        {
          title: "The Democracy Export",
          scenario: "Promoting democracy worldwide could improve human rights and global stability, but forced democratization often fails and creates chaos.",
          choices: [
            "Actively promote democracy despite risks",
            "Avoid democracy promotion to prevent destabilization",
            "Support grassroots democratic movements only",
            "Focus on good governance rather than democracy"
          ]
        },
        {
          title: "The Constitutional Convention",
          scenario: "Current constitution has outdated provisions and gridlock problems, but constitutional convention risks fundamental changes to democratic system.",
          choices: [
            "Call constitutional convention to modernize government",
            "Preserve current constitution despite its flaws",
            "Make incremental amendments rather than wholesale revision",
            "Create study commission before considering convention"
          ]
        }
      ]
    },
    {
      id: 9,
      title: "Social Ethics",
      description: "Community, culture, and collective responsibility",
      unlockRequirement: 240,
      stages: [
        {
          title: "The Social Credit",
          scenario: "Social credit system could reduce crime and encourage good behavior, but it creates surveillance state that punishes nonconformity and creativity.",
          choices: [
            "Implement social credit for safer society",
            "Protect privacy and nonconformity over safety",
            "Create voluntary participation in social credit",
            "Use community-based accountability instead"
          ]
        },
        {
          title: "The Cultural Appropriation",
          scenario: "Cultural sharing enriches society and builds understanding, but some argue borrowing from marginalized cultures without permission is exploitation.",
          choices: [
            "Encourage free cultural exchange despite appropriation concerns",
            "Restrict cultural borrowing to prevent exploitation",
            "Require permission or collaboration from source cultures",
            "Distinguish between appreciation and appropriation"
          ]
        },
        {
          title: "The Cancel Culture",
          scenario: "Social accountability through public shaming can deter harmful behavior, but it might destroy lives for minor mistakes or misunderstandings.",
          choices: [
            "Support social accountability despite potential overreach",
            "Oppose cancel culture to protect against mob justice",
            "Create proportional responses to different offenses",
            "Focus on education and growth rather than punishment"
          ]
        },
        {
          title: "The Homeless Solution",
          scenario: "Giving money to homeless people helps immediately but might enable addiction, while withholding help feels cruel and uncompassionate.",
          choices: [
            "Give money directly despite addiction risk",
            "Withhold money to avoid enabling harmful behavior",
            "Donate to homeless services instead of individuals",
            "Offer food and conversation rather than money"
          ]
        },
        {
          title: "The Diversity Mandate",
          scenario: "Mandating diversity in organizations ensures representation and opportunities, but it might lead to tokenism and resentment from majority groups.",
          choices: [
            "Mandate diversity to ensure equal representation",
            "Allow merit-based selection without diversity requirements",
            "Set diversity goals without strict mandates",
            "Address systemic barriers that prevent diversity"
          ]
        },
        {
          title: "The Safe Space",
          scenario: "Safe spaces protect vulnerable groups from harmful speech and discrimination, but they might limit open dialogue and intellectual growth.",
          choices: [
            "Create safe spaces to protect vulnerable groups",
            "Maintain open dialogue despite potential harm",
            "Designate some spaces as safe while keeping others open",
            "Create guidelines for respectful but open discourse"
          ]
        },
        {
          title: "The Vaccine Mandate",
          scenario: "Vaccine mandates protect public health and vulnerable populations, but they violate bodily autonomy and religious freedom for some people.",
          choices: [
            "Mandate vaccines to protect public health",
            "Preserve choice despite public health risks",
            "Require vaccines for public activities only",
            "Use education and incentives instead of mandates"
          ]
        },
        {
          title: "The Gentrification Dilemma",
          scenario: "Urban development improves neighborhoods and creates opportunities, but it displaces long-time residents who can no longer afford to live there.",
          choices: [
            "Allow development despite displacement",
            "Prevent development to preserve existing communities",
            "Require affordable housing in development projects",
            "Provide relocation assistance for displaced residents"
          ]
        },
        {
          title: "The Digital Divide",
          scenario: "Internet access is essential for education and economic opportunity, but providing free internet might create dependency and reduce innovation incentives.",
          choices: [
            "Provide free internet access as public utility",
            "Let market provide internet to maintain innovation",
            "Subsidize internet for low-income families only",
            "Create public-private partnerships for internet access"
          ]
        },
        {
          title: "The Language Preservation",
          scenario: "Preserving minority languages maintains cultural diversity, but promoting common language improves communication and economic opportunities.",
          choices: [
            "Preserve minority languages despite economic costs",
            "Promote common language for economic benefits",
            "Support bilingual education and services",
            "Let communities choose their language priorities"
          ]
        },
        {
          title: "The Prison Reform",
          scenario: "Rehabilitation programs reduce recidivism and help offenders reintegrate, but victims and society might demand punishment over treatment.",
          choices: [
            "Focus on rehabilitation over punishment",
            "Maintain punishment to satisfy justice demands",
            "Balance rehabilitation with accountability measures",
            "Let victims participate in justice decisions"
          ]
        },
        {
          title: "The Mental Health Crisis",
          scenario: "Involuntary treatment could help severely mentally ill people, but it violates their autonomy and might be used to control nonconformity.",
          choices: [
            "Allow involuntary treatment for severe mental illness",
            "Protect autonomy even for mentally ill individuals",
            "Use involuntary treatment only for imminent danger",
            "Expand voluntary treatment options and support"
          ]
        },
        {
          title: "The Social Media Age",
          scenario: "Age restrictions on social media protect children from harm, but they might limit their communication and social development.",
          choices: [
            "Restrict social media access for children",
            "Allow unrestricted access for social development",
            "Create age-appropriate social media platforms",
            "Require parental supervision for underage users"
          ]
        },
        {
          title: "The Wealth Display",
          scenario: "Conspicuous consumption by wealthy people creates jobs and drives innovation, but it also increases inequality and social resentment.",
          choices: [
            "Allow wealth display for economic benefits",
            "Discourage consumption to reduce inequality",
            "Tax luxury goods to fund social programs",
            "Promote charitable giving over consumption"
          ]
        },
        {
          title: "The Community Service",
          scenario: "Mandatory community service teaches civic responsibility and helps society, but it forces unpaid labor and might displace paid workers.",
          choices: [
            "Require community service for civic education",
            "Make service voluntary to avoid forced labor",
            "Provide stipends for community service work",
            "Create alternative ways to teach civic responsibility"
          ]
        },
        {
          title: "The Cultural Heritage",
          scenario: "Museums preserve cultural artifacts for education and research, but some items were acquired through colonialism and should return to origin communities.",
          choices: [
            "Return artifacts to origin communities",
            "Keep artifacts in museums for global access",
            "Create partnerships with origin communities",
            "Evaluate each case individually"
          ]
        },
        {
          title: "The Religious Schools",
          scenario: "Religious schools provide education and preserve traditions, but public funding for them might violate separation of church and state.",
          choices: [
            "Fund religious schools equally with public schools",
            "Prohibit public funding for religious education",
            "Fund secular aspects of religious school education",
            "Provide vouchers allowing parent choice"
          ]
        },
        {
          title: "The Organ Donation",
          scenario: "Opt-out organ donation would save more lives by increasing donation rates, but it might violate informed consent principles.",
          choices: [
            "Use opt-out system to maximize organ availability",
            "Maintain opt-in system to ensure true consent",
            "Require family notification before opt-out donation",
            "Create incentives for organ donation"
          ]
        },
        {
          title: "The Public Art",
          scenario: "Controversial public art challenges thinking and expresses diverse viewpoints, but it might offend community members who pay for it with taxes.",
          choices: [
            "Support controversial art for artistic freedom",
            "Restrict art to avoid offending taxpayers",
            "Let communities vote on public art installations",
            "Create separate spaces for controversial art"
          ]
        },
        {
          title: "The Sports Equality",
          scenario: "Transgender athletes' participation in sports promotes inclusion, but it might create competitive disadvantages for biological females.",
          choices: [
            "Allow transgender athletes to compete in chosen gender category",
            "Require competition in biological sex category",
            "Create separate transgender athletic categories",
            "Evaluate each sport and level individually"
          ]
        },
        {
          title: "The Truth and Reconciliation",
          scenario: "Truth and reconciliation processes help societies heal from past injustices, but they might prevent prosecution of those responsible for crimes.",
          choices: [
            "Choose truth and reconciliation over prosecution",
            "Pursue prosecution despite hampering reconciliation",
            "Combine truth-telling with limited prosecutions",
            "Let victims choose between reconciliation and justice"
          ]
        },
        {
          title: "The Reparations Debate",
          scenario: "Reparations could address historical injustices and current inequalities, but they might create resentment and practical implementation challenges.",
          choices: [
            "Provide reparations to address historical injustices",
            "Focus on present-day equality instead of historical reparations",
            "Create programs that benefit all disadvantaged groups",
            "Study reparations before implementing any programs"
          ]
        },
        {
          title: "The Surveillance Shopping",
          scenario: "Stores using facial recognition can prevent theft and provide personalized service, but they violate privacy and enable tracking.",
          choices: [
            "Allow facial recognition for business benefits",
            "Ban facial recognition to protect privacy",
            "Require opt-in consent for facial recognition",
            "Use facial recognition only for security purposes"
          ]
        },
        {
          title: "The Social Housing",
          scenario: "Mixed-income housing promotes integration and reduces segregation, but middle-class families might prefer separate communities.",
          choices: [
            "Require mixed-income housing for integration",
            "Allow residential choice even if it creates segregation",
            "Incentivize integration without mandating it",
            "Address quality differences between housing types"
          ]
        },
        {
          title: "The Tradition vs. Progress",
          scenario: "Traditional practices preserve cultural identity and community bonds, but they might conflict with individual rights and social progress.",
          choices: [
            "Preserve traditions despite individual rights conflicts",
            "Prioritize individual rights over traditional practices",
            "Adapt traditions to respect individual rights",
            "Let communities evolve their traditions gradually"
          ]
        },
        {
          title: "The Public Nudity",
          scenario: "Body freedom and naturist movements promote body positivity and personal liberty, but public nudity makes many people uncomfortable.",
          choices: [
            "Allow public nudity for personal freedom",
            "Prohibit public nudity for community comfort",
            "Designate specific areas for nudity",
            "Distinguish between different types of public nudity"
          ]
        },
        {
          title: "The Charity vs. Taxes",
          scenario: "Private charity allows personal choice and might be more efficient, but taxation ensures systematic support for public needs.",
          choices: [
            "Rely on private charity for social needs",
            "Use taxation to fund systematic public support",
            "Create tax incentives that encourage private charity",
            "Combine public programs with private charity"
          ]
        },
        {
          title: "The Community Standards",
          scenario: "Local communities should set their own moral and cultural standards, but this might create inequality and limit individual freedom.",
          choices: [
            "Let communities set their own standards",
            "Enforce universal standards for equality",
            "Protect individual rights while respecting community values",
            "Create minimum standards with local flexibility"
          ]
        },
        {
          title: "The Digital Legacy",
          scenario: "Social media profiles and digital content preserve memories after death, but they might violate privacy and cause pain for survivors.",
          choices: [
            "Preserve digital legacies for memory and history",
            "Delete digital content to respect privacy",
            "Let families decide about digital legacies",
            "Create different rules for different types of content"
          ]
        },
        {
          title: "The Social Contract",
          scenario: "Modern society requires balancing individual freedom with collective responsibility, but people disagree about where to draw the line.",
          choices: [
            "Prioritize individual freedom over collective needs",
            "Emphasize collective responsibility over individual freedom",
            "Find balance through democratic decision-making",
            "Let different communities choose different balances"
          ]
        }
      ]
    },
    {
      id: 10,
      title: "Personal Ethics",
      description: "Individual values and moral character",
      unlockRequirement: 270,
      stages: [
        {
          title: "The Honest Truth",
          scenario: "Your friend asks if their new artwork is good, but you think it's terrible. Being honest might hurt them, but lying might give them false hope.",
          choices: [
            "Tell honest truth despite potential hurt",
            "Lie to protect friend's feelings",
            "Find diplomatic way to give constructive feedback",
            "Deflect question without lying or hurting"
          ]
        },
        {
          title: "The Found Wallet",
          scenario: "You find a wallet with $500 cash and no identification. Keeping it would help with your financial struggles, but someone lost their money.",
          choices: [
            "Keep the money for your financial needs",
            "Turn wallet in to police immediately",
            "Use money but try to find owner separately",
            "Keep cash but turn in wallet and cards"
          ]
        },
        {
          title: "The Cheating Student",
          scenario: "You see classmate cheating on important exam that's curved, meaning their success hurts your grade. Reporting them protects fairness but might ruin their future.",
          choices: [
            "Report cheating to protect exam integrity",
            "Stay silent to avoid ruining classmate's future",
            "Confront cheater privately first",
            "Ask teacher for advice without naming student"
          ]
        },
        {
          title: "The Loyalty Test",
          scenario: "Your best friend wants you to lie to their spouse about their affair. Lying protects your friendship but enables betrayal of innocent person.",
          choices: [
            "Lie to protect friend and preserve friendship",
            "Refuse to lie and risk losing friendship",
            "Tell friend they must confess or you will",
            "Stay out of situation completely"
          ]
        },
        {
          title: "The Job Reference",
          scenario: "Former coworker who was incompetent asks you for job reference. Being honest might prevent their employment, but lying could harm their future employer.",
          choices: [
            "Give honest negative reference",
            "Decline to give any reference",
            "Give positive reference to help them",
            "Focus on their few positive qualities only"
          ]
        },
        {
          title: "The Charity Dilemma",
          scenario: "You can afford to donate significantly to charity, but you also want to save for your children's education and your retirement.",
          choices: [
            "Donate significantly to help those in need now",
            "Save money for family's future security",
            "Donate smaller amount while still saving",
            "Volunteer time instead of donating money"
          ]
        },
        {
          title: "The Environmental Guilt",
          scenario: "Your lifestyle choices like air travel and meat consumption harm the environment, but making changes would reduce your quality of life significantly.",
          choices: [
            "Make significant lifestyle changes for environment",
            "Continue current lifestyle despite environmental impact",
            "Make some changes while keeping core lifestyle",
            "Offset environmental impact through donations or carbon credits"
          ]
        },
        {
          title: "The Social Media Truth",
          scenario: "You witness minor accident but your social media post about it goes viral with false details. Correcting it gets little attention while misinformation spreads.",
          choices: [
            "Actively correct misinformation despite limited reach",
            "Leave original post to avoid admitting mistake",
            "Delete original post without explanation",
            "Post correction and ask followers to share truth"
          ]
        },
        {
          title: "The Privilege Recognition",
          scenario: "Your success comes partly from advantages others lack, but acknowledging this might diminish your achievements and confidence.",
          choices: [
            "Acknowledge privilege and help others overcome disadvantages",
            "Focus on personal effort over systemic advantages",
            "Balance recognition of privilege with pride in accomplishments",
            "Use privilege guilt as motivation for social action"
          ]
        },
        {
          title: "The Consumption Choice",
          scenario: "Buying expensive items brings personal satisfaction and supports the economy, but it contributes to inequality and environmental damage.",
          choices: [
            "Buy what brings personal happiness despite broader impact",
            "Minimize consumption for ethical reasons",
            "Choose ethical alternatives even at higher cost",
            "Balance personal desires with ethical considerations"
          ]
        },
        {
          title: "The Time Investment",
          scenario: "Volunteer work helps others and builds community, but time spent volunteering takes away from family, career, and personal development.",
          choices: [
            "Prioritize volunteering over personal advancement",
            "Focus on personal and family needs first",
            "Find volunteer work that also benefits personal goals",
            "Alternate between periods of service and personal focus"
          ]
        },
        {
          title: "The Difficult Conversation",
          scenario: "Family member has harmful views that affect others, but confronting them creates family conflict and might not change their mind.",
          choices: [
            "Confront harmful views despite family conflict",
            "Keep peace by avoiding controversial topics",
            "Try to change views through patient dialogue",
            "Set boundaries without trying to change them"
          ]
        },
        {
          title: "The Authenticity Challenge",
          scenario: "Being your authentic self feels good and builds genuine relationships, but it might offend others or limit professional opportunities.",
          choices: [
            "Always be authentic regardless of consequences",
            "Modify behavior to fit social and professional expectations",
            "Be authentic in personal life but conforming professionally",
            "Gradually increase authenticity as relationships deepen"
          ]
        },
        {
          title: "The Forgiveness Decision",
          scenario: "Someone who hurt you deeply asks for forgiveness. Forgiving might help you heal, but it could also enable their continued harmful behavior.",
          choices: [
            "Forgive to promote healing and growth",
            "Refuse forgiveness to maintain boundaries",
            "Forgive but maintain protective boundaries",
            "Require meaningful change before considering forgiveness"
          ]
        },
        {
          title: "The Intervention Moment",
          scenario: "Friend has serious addiction that's destroying their life, but intervention might end friendship and could backfire by driving them away.",
          choices: [
            "Stage intervention despite risk to friendship",
            "Support friend without confronting addiction directly",
            "Talk to friend privately about your concerns",
            "Contact professional or family for guidance"
          ]
        },
        {
          title: "The Perfectionism Trap",
          scenario: "Striving for excellence improves your work and achievements, but perfectionism causes stress and prevents you from taking beneficial risks.",
          choices: [
            "Maintain high standards despite stress and missed opportunities",
            "Accept good enough to reduce stress and increase risk-taking",
            "Set different standards for different areas of life",
            "Focus on progress over perfection"
          ]
        },
        {
          title: "The Gossip Temptation",
          scenario: "Sharing interesting information about others builds social connections and feels entertaining, but gossip can hurt people and break trust.",
          choices: [
            "Avoid all gossip to protect others' privacy",
            "Share information that's already public knowledge",
            "Gossip only about positive things",
            "Listen to gossip but don't share it further"
          ]
        },
        {
          title: "The Anger Management",
          scenario: "Expressing anger honestly communicates your feelings and might motivate change, but it can hurt others and damage relationships.",
          choices: [
            "Express anger directly when you feel it",
            "Control anger to preserve relationships",
            "Find constructive ways to express angry feelings",
            "Process anger privately before deciding whether to express it"
          ]
        },
        {
          title: "The Comparison Trap",
          scenario: "Comparing yourself to others motivates improvement and provides useful benchmarks, but it also creates envy and dissatisfaction.",
          choices: [
            "Use comparisons for motivation despite emotional cost",
            "Avoid comparisons to preserve mental health",
            "Compare only to past self rather than others",
            "Learn from others without making direct comparisons"
          ]
        },
        {
          title: "The Boundary Setting",
          scenario: "Setting firm boundaries protects your wellbeing and teaches others how to treat you, but it might hurt people who need your help.",
          choices: [
            "Set firm boundaries regardless of others' needs",
            "Be flexible with boundaries to help others",
            "Set boundaries but make exceptions for emergencies",
            "Gradually strengthen boundaries over time"
          ]
        },
        {
          title: "The Risk Taking",
          scenario: "Taking significant risks could lead to great rewards and personal growth, but failure would hurt not just you but people who depend on you.",
          choices: [
            "Take calculated risks for potential growth",
            "Play it safe to protect dependents",
            "Take risks only in areas that don't affect others",
            "Include dependents in risk-taking decisions"
          ]
        },
        {
          title: "The Legacy Question",
          scenario: "You can focus on building wealth and status that will benefit your family, or on making positive impact that might leave family less financially secure.",
          choices: [
            "Focus on building wealth for family security",
            "Prioritize positive impact over financial legacy",
            "Try to balance both wealth building and positive impact",
            "Let family choose between financial and impact legacy"
          ]
        },
        {
          title: "The Learning Humility",
          scenario: "Admitting when you're wrong shows integrity and helps you learn, but it might undermine others' confidence in your judgment.",
          choices: [
            "Always admit mistakes openly",
            "Admit mistakes only when directly confronted",
            "Acknowledge uncertainty rather than claiming knowledge",
            "Learn from mistakes privately without public admission"
          ]
        },
        {
          title: "The Success Sharing",
          scenario: "Your achievements come from your efforts, but sharing credit with others who helped builds relationships even if it reduces recognition.",
          choices: [
            "Take full credit for your individual achievements",
            "Always share credit with anyone who contributed",
            "Share credit proportionally to actual contributions",
            "Give extra credit to those who need recognition most"
          ]
        },
        {
          title: "The Comfort Zone",
          scenario: "Staying in your comfort zone feels safe and reduces stress, but growth requires discomfort and facing challenges.",
          choices: [
            "Regularly push beyond comfort zone for growth",
            "Stay comfortable to maintain mental health",
            "Push boundaries in some areas while staying comfortable in others",
            "Gradually expand comfort zone rather than dramatic changes"
          ]
        },
        {
          title: "The Inner Voice",
          scenario: "Following your intuition and inner voice feels authentic and might lead to better decisions, but it might conflict with rational analysis.",
          choices: [
            "Trust intuition over rational analysis",
            "Rely on logical thinking over gut feelings",
            "Balance intuition with rational analysis",
            "Use intuition for personal decisions and logic for others"
          ]
        },
        {
          title: "The Energy Investment",
          scenario: "You have limited energy and attention. Investing it in self-improvement helps you help others more, but others need immediate help.",
          choices: [
            "Invest in self-improvement for long-term impact",
            "Use energy to help others immediately",
            "Balance self-improvement with helping others",
            "Alternate between periods of self-focus and other-focus"
          ]
        },
        {
          title: "The Values Conflict",
          scenario: "Different values you hold - like honesty and kindness - sometimes conflict with each other, requiring you to choose which matters more.",
          choices: [
            "Prioritize honesty even when it conflicts with kindness",
            "Choose kindness over complete honesty",
            "Find creative ways to honor both values",
            "Recognize that perfect consistency is impossible"
          ]
        },
        {
          title: "The Present vs. Future",
          scenario: "Living fully in the present brings joy and authenticity, but planning and sacrificing for the future provides security and opportunities.",
          choices: [
            "Focus on present happiness over future planning",
            "Sacrifice present for future security",
            "Balance present enjoyment with future preparation",
            "Trust that taking care of present will naturally create good future"
          ]
        },
        {
          title: "The Ultimate Choice",
          scenario: "At life's end, you must choose how you want to be remembered: for your achievements, your relationships, your impact, or your character.",
          choices: [
            "Be remembered for professional achievements and success",
            "Be remembered for deep relationships and love given",
            "Be remembered for positive impact on world",
            "Be remembered for personal character and integrity"
          ]
        }
      ]
    }
  ]
};

// Function to generate stage variations (for compatibility with existing code)
function generateChapterStages(chapterId, baseStages) {
  const chapter = gameData.chapters.find(c => c.id === chapterId);
  return chapter ? chapter.stages : [];
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { gameData };
}