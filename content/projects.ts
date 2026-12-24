export const PROJECT_PAGE_SKILLS = [
  "Python",
  "Mathematical Optimization",
  "Machine Learning",
  "Statistical Modeling",
  "Time Series Analysis",
  "SQL",
  "Monte Carlo Simulation",
  "Stochastic Modeling",
  "High-Performance Computing"
] as const;

export type ProjectGroupKey = "plasma" | "experiments" | "engineering" | "machine-learning";

export type ProjectGroup = {
  key: ProjectGroupKey;
  title: string;
  eyebrow: string;
};

export type ProjectEntry = {
  slug: string;
  title: string;
  group: ProjectGroupKey;
  skills: string[];
  previewSkillCount?: number;
  summary: string;
  detailNote: string;
  website?: { href: string; label: string };
  imageSrc?: string;
  imageAlt?: string;
  padImage?: boolean;
};

export const projectGroups: ProjectGroup[] = [
  {
    key: "plasma",
    title: "Plasma + Electromagnetics",
    eyebrow: "Fusion-facing work"
  },
  {
    key: "machine-learning",
    title: "Machine Learning",
    eyebrow: "Modeling + evaluation"
  },
  {
    key: "experiments",
    title: "Experimental Physics",
    eyebrow: "Measurement + analysis"
  },
  {
    key: "engineering",
    title: "Engineering + Build",
    eyebrow: "Systems + fabrication"
  }
];

export function getProjectGroupTitle(group: ProjectGroupKey): string {
  return projectGroups.find((entry) => entry.key === group)?.title ?? "Project";
}

export const projects: ProjectEntry[] = [
  {
    slug: "derisking-a-fusion-power-plant-design",
    title: "Derisking a Fusion Power Plant Design",
    group: "plasma",
    skills: ["Experimental Design", "Simulation", "Risk Assessment"],
    imageAlt: "A Z-pinch irradiates a xenon cell with X-rays. The two circles mark where the diagnostics probe the gas.",
    padImage: true,
    summary: "At Inertia Enterprises, I designed an experiment to test how well xenon gas could protect a fusion reactor’s first wall from X-rays.",
    detailNote: `When lasers implode a fuel target, it gives off a burst of X-rays intense enough to damage the reactor’s first wall. Inertia is considering using xenon gas to absorb those X-rays before they reach the wall.

In the summer of 2026, I used published experimental results, magnetohydrodynamic simulations, and synthetic diagnostics to design an experiment that would reproduce conditions similar to those in the proposed plant. I wanted to measure how much radiation the xenon absorbs and emits, and how quickly it heats up and cools down.

The most interesting part of the project was weighing the risk of a measurement failing against what we stood to learn from it. Measuring the plasma at these temperatures and densities is difficult, so wherever possible I included two independent ways to measure the same quantity. I enjoyed working out how to get the best data I could within the limits of the experimental geometry, our simulations, and the budget.

The measurements should help Inertia improve the atomic data it uses and its in-house simulations. Inertia invited me back to help run the experiment in 2027.

[View the research poster (PDF, 12.7 MB)](/media/science/derisking-a-fusion-power-plant-design/poster.pdf)

Related paper: [Indirect-Drive Fusion Target Design for Commercial Fusion Energy](https://arxiv.org/abs/2609.19752)`
  },
  {
    slug: "master-stock-return-forecasting",
    title: "Testing a Transformer for Stock Return Forecasting",
    group: "machine-learning",
    skills: [
      "Transformer Architectures",
      "Model Evaluation",
      "Financial Time-Series Modeling",
      "PyTorch",
      "Pairwise Ranking Loss"
    ],
    previewSkillCount: 3,
    imageAlt: "Diagram of MASTER showing how daily stock and market data pass through market-guided feature weighting, temporal attention, and attention across stocks to produce one return score per stock.",
    summary: "For my deep learning final project at Cornell Tech, I reproduced MASTER, a transformer that ranks stocks by expected future returns.",
    detailNote: `The model uses eight trading days of data to learn patterns in each stock’s history and relationships across stocks. I tested three changes on China’s CSI 300 index: limiting each stock’s attention to its highest-scoring peers, adding a loss term that penalizes incorrect rankings, and giving recent observations more weight.

My reproduction achieved a mean test RankIC of 0.0681 across three runs, close to 0.0691 for the authors’ released model. The top-k variants looked promising on my first run, but the gains disappeared when I repeated the experiment across multiple random seeds. None of the three changes reliably improved on the dense baseline. When I examined the model’s attention weights, I found that the top 100 connections accounted for 63% of the total weight, yet keeping only those connections reduced average ranking performance.

Cornell Tech · Deep Learning final project · Fall 2026

[Read the project report (PDF, 2.1 MB)](/media/science/master-stock-return-forecasting/report.pdf)

[GitHub repository](https://github.com/David-M-Johnson/deep_learning_final_project) · [Original MASTER paper](https://doi.org/10.1609/aaai.v38i1.27767)`
  },
  {
    slug: "rag-chatbot-evidence-citation-validation",
    website: { href: "/#chat", label: "Try the chatbot" },
    title: "Building a RAG Chatbot with Evidence and Citation Validation",
    group: "machine-learning",
    skills: ["Python", "RAG", "Hybrid Search", "LLM Evaluation", "Next.js", "FastAPI"],
    imageSrc: "/images/projects/rag-chatbot-evidence-citation-validation.webp",
    padImage: true,
    imageAlt: "My website’s chatbot answering a question about full-time roles, with three cited sources.",
    summary: "In early 2026, I built my website to answer questions that a simple portfolio site cannot, so that each user can get what they are looking for.",
    detailNote: `The biggest challenge was deciding when the chatbot had enough information to speak on my behalf.

The system combines embedding similarity with lexical search over a SQLite-backed document index. Before generating an answer, it checks retrieval scores, the quantity of evidence, and matches to key query terms. I have the chatbot fall back when there is insufficient evidence to try to avoid hallucinations.

The prompt separates dependence on factual sources from my writing style, which was built based on papers and essays I have written. After generation, a validator checks source labels, citation density, and word overlap between the response and cited passages.

An evaluation harness records answers, abstentions, retrieval scores, and failure reasons, emailing as needed to fix bugs. I hope you play around, and if you jailbreak it, shoot me an email :)`
  },
  {
    slug: "mapping-new-york-city",
    website: { href: "https://nycmap.davidmcqueston.com/", label: "Explore the interactive atlas" },
    title: "Mapping New York City, 1660–2026",
    group: "engineering",
    skills: ["Geospatial Data Analysis"],
    imageSrc: "/design/nyc-atlas.jpg",
    imageAlt: "The atlas in 1854, showing Lower Manhattan’s streets and piers between the Hudson and East Rivers.",
    summary: "I built an interactive atlas where you can explore New York City through its history, from a small Dutch settlement to arguably the most famous city in the world.",
    detailNote: `The idea for this site came when Junho Kim, a postdoc at Cornell Tech, gave a lecture on finding correspondences between maps using computer vision. I figured, given the capabilities of current models (I used GPT 6.3) and the sheer number of historical maps of NYC, that it could be a fun project.

I combined historical maps, some dating back to 1660, with property records, building inventories, and modern geographic data.

Scroll through the timeline to watch the city develop, click on buildings to learn about their history, or explore the original maps and, from 2000 onward, aerial and satellite imagery.

If you notice any inaccuracies, please let me know!`
  },
  {
    slug: "bookworms",
    website: { href: "https://bookworms.davidmcqueston.com/", label: "Explore the bookshelf" },
    title: "Bookworms",
    group: "engineering",
    skills: ["Web Design", "JavaScript"],
    imageSrc: "/images/projects/bookworms.webp",
    imageAlt: "Five book spines with Marmontel’s green and gold Moral Tales in the middle.",
    summary: "An interactive bookshelf where you can explore the borrowing histories of writers, scientists, and presidents.",
    detailNote: `Princeton and others have compiled library records for a lot of famous dead people. I used records from nine libraries, including Ernest Hemingway’s and James Joyce’s library cards from Shakespeare and Company in Paris.

Some of the overlap is pretty interesting. John Jay and Henry David Thoreau, for example, borrowed the same volume of Marmontel’s *Moral Tales*, 43 years apart.`
  },
  {
    slug: "sheared-flow-stabilized-z-pinch",
    title: "Sheared-Flow Stabilized Z-Pinch",
    group: "plasma",
    skills: ["Scientific Computing", "Python", "HPC"],
    summary: "Simulation work on fusion-relevant Z-pinch behavior.",
    detailNote: "Fusion energy requires high energy plasmas, but confining and stabilizing plasma is notoriously difficult. One longstanding proposal is to use shear flow to stabilize Z-pinches. In the summer of 2025, I simulated Shear-Flow Stabilized (SFS) Z-Pinches using the Gorgon MHD Code developed by Professor Jerry Chittenden of Imperial College London. We used a radial wire array to generate shear flow over the surface of an axial target wire. I came up with three potential geometries to test experimentally, which was done by two PhD students in the Fall of 2025."
  },
  {
    slug: "frozen-out-condition-in-magnetic-reconnection",
    title: "Frozen Out Condition in Magnetic Reconnection",
    group: "plasma",
    skills: ["MHD", "Data Analysis", "CLI & SSH"],
    summary: "A study on how magnetic field lines can be frozen out of a plasma.",
    detailNote: "Magnetic Reconnection—the process where magnetic field lines break and reconnect, changing magnetic topology and converting magnetic energy to kinetic and thermal energy—is a fundamental process responsible for solar flares, auroras, and other astrophysical phenomena. Alongside two other undergrads, Jonathan Lee and Mandy Chen, I helped Dr. Jack Hare simulate and analyze the magnetic reconnection of two exploding wire arrays. We compared results to an experimental campaign done on MAIZE by Dr. Hare and Thomas Varnish. I helped edit the final manuscript, which was published in Physics of Plasmas.\n\n[Read the paper in Physics of Plasmas](https://doi.org/10.1063/5.0343782) · [Free preprint on arXiv](https://arxiv.org/abs/2605.15427)"
  },
  {
    slug: "gas-puff-release-mechanism",
    title: "Gas Puff Release Mechanism",
    group: "plasma",
    skills: ["Machining", "Prototyping"],
    summary: "Built a gas puff release mechanism for plasma experiments.",
    detailNote:
      "In the summer of 2024, I developed a gas release mechanism for exploding gas puff Z-pinches. I wrote a script to simulate the explosion dynamics using the snowplow model to optimize the geometry, designed the part to be compact and versatile, and fabricated it using mill, lathe, and other machine tools. As of 2025, it is being used for experiments on COBRA at Cornell."
  },
  {
    slug: "brownian-motion-and-thermal-diffusion",
    title: "Brownian Motion and Thermal Diffusion",
    group: "experiments",
    skills: ["Technical Writing", "Data analysis", "Uncertainty analysis"],
    summary:
      "Repeated Jean Perrin's Nobel Prize-winning experiments on Brownian motion.",
    detailNote:
      "I used microscopy to study micron-scale polystyrene beads suspended in water. I analyzed the system in two ways: by measuring the sedimentation profile of the beads and by tracking their Brownian motion over time. I wrote an automated bead-counting script and undertook thorough uncertainty analysis. I reproduced Boltzmann's constant in the same way as Jean Perrin did in the early 20th century.\n\n[Read the report in Writing.](/media/science/brownian-motion-and-thermal-diffusion/paper.pdf)",
    imageSrc: "/images/writing/brownian-motion-and-thermal-diffusion.png"
  },
  {
    slug: "gamma-ray-spectroscopy",
    title: "Gamma Ray Spectroscopy",
    group: "experiments",
    skills: ["Signal Analysis", "Calibration", "Technical Writing"],
    summary:
      "Extracting physical meaning from gamma-ray spectra.",
    detailNote:
      "I calibrated a NaI(Tl) scintillation detector and analyzed spectra from Cs-137, Co-60, and Na-22. I wrote a script to extract live times from MCA files, and I used background subtraction, peak fitting, and energy calibration to identify photopeaks, the Compton edge, and other features associated with gamma-ray interactions in matter. I showed how the light produced from the detector is proportional to the energy deposited in the crystal.\n\n[Read the report in Writing.](/media/science/gamma-ray-spectroscopy/paper.pdf)",
    imageSrc: "/images/writing/gamma-ray-spectroscopy.png"
  },
  {
    slug: "muon-decay-lifetime-measurements",
    title: "Muon Decay — Lifetime Measurements",
    group: "experiments",
    skills: ["Detector Instrumentation", "Coincidence Timing", "Calibration", "Statistical Modeling", "Uncertainty Analysis"],
    imageAlt: "Timing circuit for measuring muon decays with six overlapping coincidence gates.",
    summary: "I measured the muon lifetime as (2.179 ± 0.025) microseconds using a scintillator, a photomultiplier tube, and a six-channel timing circuit. The result agrees with the accepted value of 2.197 microseconds within the quoted uncertainty.",
    detailNote: `I measured the lifetime of cosmic-ray muons as a lab project on the weak interaction. A scintillator records a pulse when a muon stops, followed by another when it decays, so the time between them tells us how long it lived.

I wrote the analysis to calibrate the timing channels, subtract background events, and fit the decay curve. The main challenge was that the channels counted overlapping events, so I had to separate those counts before fitting. I also corrected for negative muons captured by carbon in the detector.

[Read the project report (PDF, 4 pages)](/science/pdfs/experimental-measurement-of-the-muon-lifetime.pdf)`
  },
  {
    slug: "general-dynamics-engineering-management",
    title: "General Dynamics Engineering Management",
    group: "engineering",
    skills: ["Process analysis", "Systems thinking", "Technical communication"],
    summary: "Engineering management work focused on finding costly process and timeline problems inside a large organization.",
    detailNote: "At General Dynamics, I worked on engineering management problems where careful analysis had real operational and financial consequences. I identified and helped solve an inefficiency that saved over $500,000 per year, and I also found a design timeline issue worth more than $2 million. I wrote a detailed letter explaining that timeline problem and its implications, and the issue was ultimately elevated to a vice president at a company with more than 20,000 employees. The project pushed me to think clearly about complex systems, quantify the cost of bad process, and communicate technical concerns in a way that leadership could act on. It also led to a return offer."
  },
  {
    slug: "hpc-job-status-monitor",
    title: "HPC Job Status Monitor",
    group: "engineering",
    skills: ["HPC", "GUI", "Python automation"],
    summary: "Software tooling for tracking cluster job state and making HPC workflows easier to monitor.",
    detailNote: "In the summer of 2025, I made an HPC Job Monitor, a Python tool to track the status of HPC jobs through SSH in a GUI. The app checks the status of your jobs at a specified interval and returns the latest state. It also keeps track of completed jobs so you have a log, and when you reopen it, it picks up from where it left off. Unfortunately, after two weeks, Imperial College blocked authentication via Paramiko, the Python library I was using. I switched the program to use keyboard-interactive authentication, and now it works again. The script can be found [here](https://github.com/David-M-Johnson/HPC-Job-Monitor)."
  },
  {
    slug: "redwood-charcuterie-board",
    title: "Redwood Charcuterie Board",
    group: "engineering",
    skills: ["Woodworking", "Design", "Shop tools"],
    summary: "I found this piece of Giant Sequoia in the woods, therefore I built a charcuterie board.",
    detailNote: "In the summer of 2025, as I was teaching tree climbing in the giant sequoias of California, I found this beautiful piece of giant sequoia wood. It got lost on the way back, but Southwest sent it to my parent's house ... you bet I had some explaining to do.\n\nI used a friend's wood shop (shoutout Jeff!) to make it into a charcuterie board. I used a homemade planer, sanded it down by hand, and finished it with mineral oil and beeswax!"
  }
];
