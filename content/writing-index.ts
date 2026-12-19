export type WritingShowcaseItem = {
  title: string;
  description?: string;
  writingSlug?: string;
  internalHref?: string;
  externalHref?: string;
  imageKey: string;
  seriesKey?: string;
  imageAlt?: string;
  eyebrow?: string;
  actionLabel?: string;
  availabilityLabel?: string;
};

export const writingSections = {
  science: [
    {
      title: "Measuring the Boltzmann Constant Via Sedimentation and Brownian Diffusion",
      imageKey: "brownian-motion-and-thermal-diffusion",
      imageAlt: "Preview image for Measuring the Boltzmann Constant Via Sedimentation and Brownian Diffusion",
      internalHref: "/media/science/brownian-motion-and-thermal-diffusion/paper.pdf",
      description: "Experimental paper measuring the Boltzmann constant from sedimentation equilibrium and Brownian diffusion in colloidal polystyrene beads.",
      eyebrow: "PRL-style paper"
    },
    {
      title: "Gamma-Ray Energy Deposition in NaI(Tl): Photoelectric Absorption, Compton Scattering, and Pair Production",
      imageKey: "gamma-ray-spectroscopy",
      imageAlt: "Preview image for Gamma-Ray Energy Deposition in NaI(Tl): Photoelectric Absorption, Compton Scattering, and Pair Production",
      internalHref: "/media/science/gamma-ray-spectroscopy/paper.pdf",
      description: "Experimental paper on NaI(Tl) gamma-ray spectroscopy recovering photoelectric absorption, Compton scattering, and pair-production signatures across Cs-137, Co-60, and Na-22 spectra.",
      eyebrow: "PRL-style paper"
    },
    {
      title: "Muon Decay — Lifetime Measurements",
      imageKey: "muon-decay-lifetime-measurements",
      imageAlt: "Artwork for Muon Decay — Lifetime Measurements",
      description: "Measurement note on decay statistics, detector data, and lifetime extraction.",
      eyebrow: "Measurement note",
      availabilityLabel: "Forthcoming"
    }
  ] satisfies WritingShowcaseItem[],
  narrative: [
    {
      title: "Stuck in the Middle with Me",
      imageKey: "stuck-in-the-middle-with-me",
      imageAlt: "Artwork for Stuck in the Middle with Me",
      writingSlug: "stuck_in_the_middle_with_me",
      eyebrow: "Poem"
    },
    {
      title: "Hey Zeus!",
      imageKey: "hey-zeus",
      imageAlt: "Artwork for Hey Zeus!",
      writingSlug: "hey_zeus",
      eyebrow: "Narrative essay"
    }
  ] satisfies WritingShowcaseItem[],
  essays: [
    {
      title: "Against Trademark Dilution as a Cause of Action",
      imageKey: "against-trademark-dilution-as-a-cause-of-action",
      seriesKey: "trademark-dilution",
      imageAlt: "Artwork for Against Trademark Dilution as a Cause of Action",
      writingSlug: "against_trademark_dilution_as_a_cause_of_action",
      description: "A legal essay examining whether trademark dilution should stand as an independent cause of action.",
      eyebrow: "Law"
    },
    {
      title: "Cornell’s Secular Sabbath",
      imageKey: "cornells-secular-sabbath",
      imageAlt: "Artwork for Cornell’s Secular Sabbath",
      writingSlug: "secular_sabbath",
      description: "A reflection on Cornell’s restorative day, read through Sabbath, campus life, and Jewish tradition.",
      eyebrow: "Essay"
    },
    {
      title: "The Weight of Story",
      imageKey: "the-weight-of-story",
      imageAlt: "Artwork for The Weight of Story",
      writingSlug: "the_weight_of_story",
      description: "An essay on narrative, memory, and the pressure stories place on how we see the world.",
      eyebrow: "Essay"
    },
    {
      title: "Windows Imply Doors",
      imageKey: "windows-imply-doors",
      imageAlt: "Artwork for Windows Imply Doors",
      writingSlug: "windows_imply_doors",
      description: "A metaphysical essay using The Truman Show, Peter Berger, and C. S. Lewis to explore transcendence.",
      eyebrow: "Essay"
    },
    {
      title: "Life, Death, and Dirty Dishes",
      imageKey: "life-death-and-dirty-dishes",
      imageAlt: "Artwork for Life, Death, and Dirty Dishes",
      writingSlug: "life_death_and_dirty_dishes",
      description: "A reflection on death, suffering, and hope that begins with music and turns toward literature and faith.",
      eyebrow: "Essay"
    }
  ] satisfies WritingShowcaseItem[]
};
