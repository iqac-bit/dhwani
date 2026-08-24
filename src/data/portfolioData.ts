export interface Publication {
  id: string;
  type: 'book' | 'journal';
  title: string;
  hindiTitle?: string;
  authors: string[];
  venue: string;
  volume?: string;
  issue?: string;
  pages?: string;
  year: number;
  doi?: string;
  isbn?: string;
  category: 'cosmology' | 'applied' | 'book';
  abstract?: string;
  citationsCount?: number;
  highlight?: boolean;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  level: string;
  description: string;
  topics: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  institution: string;
  location: string;
  period: string;
  status?: string;
  type: 'academic' | 'research' | 'teaching';
  responsibilities: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  type: 'award' | 'leadership' | 'conference' | 'event';
  description: string;
  badgeText?: string;
}

export interface VideoLecture {
  id: string;
  youtubeId: string;
  title: string;
  hindiTitle?: string;
  category: 'teaching' | 'research' | 'media';
  categoryLabel: string;
  description: string;
  youtubeUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  badge: string;
  topics?: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Dhwani Gangal",
    degrees: "M.Sc., Ph.D. (Thesis Submitted), GATE",
    designation: "Assistant Professor",
    department: "Department of Physics",
    institution: "Poornima Institute of Engineering & Technology",
    location: "Jaipur, Rajasthan, India",
    tagline: "Physicist unraveling the mysteries of the early cosmos",
    email: "dhwanigangal157@gmail.com",
    orcid: "0009-0007-5698-0676",
    orcidUrl: "https://orcid.org/0009-0007-5698-0676",
    photoUrl: "/dhwani_gangal.jpg",
    photoDirectUrl: "https://i.ibb.co/N6FknZpc/DHP.jpg",
    phdSupervisor: "Dr. K. Venkataratnam Kamma",
    phdInstitution: "Malaviya National Institute of Technology (MNIT), Jaipur",
    phdThesisTitle: "Some Studies on Quantum States in Oscillating FRW Universe",
    masterInstitution: "University of Rajasthan",
    stats: {
      papers: 8,
      citations: 21,
      impactFactor: 15,
      books: 1,
      teachingYears: "6+",
      presentations: 5
    }
  },

  aboutNarrative: `Dhwani Gangal is a theoretical physicist specializing in cosmology, with a Ph.D. in Science (thesis submitted) from Malaviya National Institute of Technology (MNIT), Jaipur, focused on "Some Studies on Quantum States in Oscillating FRW Universe" under the supervision of Dr. K. Venkataratnam Kamma. She holds an M.Sc. in Physics from the University of Rajasthan and is GATE-qualified in Physics.

Her research explores the intersection of quantum optics and cosmology — studying how non-classical quantum states (squeezed states, coherent states) behave in the early universe, oscillating spacetime metrics, and during cosmic inflation. Alongside her research, she is an experienced physics educator with over 6 years of undergraduate teaching experience across multiple institutions in Jaipur, and has authored a comprehensive textbook on Mathematical Physics and Special Relativity. She is driven by a dual passion for pushing the frontiers of theoretical cosmology while mentoring the next generation of physicists.`,

  researchInterests: [
    {
      id: "early-universe",
      title: "Physics of the Early Universe",
      iconName: "Sparkles",
      tag: "Cosmology",
      summary: "Investigating the fundamental dynamics, spacetime geometry, energy conditions, and singularity resolution in standard and oscillating Friedmann-Robertson-Walker (FRW) models of the early cosmos."
    },
    {
      id: "quantum-optics",
      title: "Applications of Quantum Optical States in Cosmology",
      iconName: "Atom",
      tag: "Quantum Optics",
      summary: "Applying non-classical quantum optical formalisms — including squeezed vacuum states, coherent states, and displaced number states — to cosmological fields and primordial perturbation generation."
    },
    {
      id: "inflationary-cosmology",
      title: "Inflationary Cosmology",
      iconName: "Orbit",
      tag: "High Energy Physics",
      summary: "Analyzing scalar inflaton field dynamics, quantum particle creation during inflation, and constraining inflationary parameters like reheating temperatures in mutated hilltop models."
    },
    {
      id: "perturbation-theory",
      title: "Cosmological Perturbation Theory",
      iconName: "Activity",
      tag: "Perturbation Dynamics",
      summary: "Computing primordial power spectra, density fluctuations, and tensor-to-scalar perturbation ratios from non-classical quantum states to compare with precision cosmic microwave background observations."
    },
    {
      id: "qft-curved-spacetime",
      title: "Quantum Field Theory in Curved Spacetime",
      iconName: "Compass",
      tag: "Field Theory",
      summary: "Probing quantum state evolutions, super-Poissonian statistics, Mandel's Q parameter, and particle production in time-dependent and expanding curved spacetime backgrounds."
    }
  ],

  publications: [
    {
      id: "book-1",
      type: "book" as const,
      category: "book" as const,
      title: "Mathematical Physics and Special Theory of Relativity",
      hindiTitle: "गणितीय भौतिकी और सापेक्षता का विशेष सिद्धांत",
      authors: ["Dhwani Gangal"],
      venue: "Thakur Publication, Lucknow",
      volume: "First Edition",
      year: 2025,
      isbn: "978-93-6180-551-6",
      abstract: "A comprehensive textbook designed for the B.Sc.-B.Ed Integrated Degree curriculum, covering vector calculus, curvilinear coordinates, special functions, tensor analysis, and the core principles of Einstein's Special Theory of Relativity.",
      highlight: true
    },
    {
      id: "paper-1",
      type: "journal" as const,
      category: "cosmology" as const,
      title: "Density fluctuations for Squeezed Number State and Coherent Squeezed Number State in Flat FRW Universe",
      authors: ["Dhwani Gangal", "K.K. Venkataratnam"],
      venue: "International Journal of Theoretical Physics (IJTP)",
      volume: "64",
      issue: "4",
      pages: "89",
      year: 2025,
      doi: "https://doi.org/10.1007/s10773-025-05948-0",
      abstract: "Presents an analytical evaluation of primordial density fluctuations generated during inflation by considering quantum fields initialized in squeezed number states and coherent squeezed states in a flat FRW geometry.",
      highlight: true
    },
    {
      id: "paper-2",
      type: "journal" as const,
      category: "cosmology" as const,
      title: "Particle Production and Density fluctuation of Non-Classical Inflaton in Coherent Squeezed Vacuum State",
      authors: ["Dhwani Gangal", "K.K. Venkataratnam"],
      venue: "International Journal of Modern Physics A (IJMPA)",
      volume: "40",
      issue: "3",
      pages: "2450171",
      year: 2025,
      doi: "https://doi.org/10.1142/S0217751X24501719",
      abstract: "Examines gravitational particle production mechanisms and inflaton perturbations in the framework of coherent squeezed vacuum states during the inflationary epoch.",
      highlight: true
    },
    {
      id: "paper-3",
      type: "journal" as const,
      category: "cosmology" as const,
      title: "Investigation of Super-Poissonian Nonclassical Nature of Inflaton Field in Flat FRW Universe through Cosmological Mandel's Q Parameter",
      authors: ["Dhwani Gangal", "K.K. Venkataratnam"],
      venue: "International Journal of Modern Physics A (IJMPA)",
      year: 2025,
      doi: "https://doi.org/10.1142/S0217751X25500861",
      abstract: "Utilizes the cosmological formulation of Mandel's Q parameter to demonstrate and quantify the super-Poissonian non-classical quantum statistical features of the primordial inflaton field.",
      highlight: true
    },
    {
      id: "paper-4",
      type: "journal" as const,
      category: "cosmology" as const,
      title: "Reheating Constraints on Mutated Hilltop Inflation",
      authors: ["Sudhava Yadav", "Dhwani Gangal", "K.K. Venkataratnam"],
      venue: "International Journal of Modern Physics D (IJMPD)",
      volume: "33",
      issue: "11",
      pages: "2450040",
      year: 2024,
      doi: "https://doi.org/10.1142/S0218271824500408",
      abstract: "Derives observational constraints on the post-inflationary reheating epoch, including duration and temperature bounds, for mutated hilltop inflation scenarios matching Planck and BICEP/Keck data.",
      highlight: false
    },
    {
      id: "paper-5",
      type: "journal" as const,
      category: "applied" as const,
      title: "Surface Modification and Biological Response of Polymer Nano Composites via Plasma Engineering",
      authors: ["Dhwani Gangal", "Narendra Kumar Agrawal", "Ravi Agarwal", "Narendra Jhakar", "H.S. Palsania"],
      venue: "Journal of Scientific & Industrial Research (JSIR)",
      year: 2024,
      abstract: "Investigates plasma-assisted surface treatment techniques on polymer nanocomposites to evaluate enhanced wettability, surface energy, and biocompatibility responses for biomedical applications."
    },
    {
      id: "paper-6",
      type: "journal" as const,
      category: "applied" as const,
      title: "Neutron irradiation sensitivity of thermal conductivity for Al2O3 Nanofluids",
      authors: ["Narendra Kumar Agrawal", "Dhwani Gangal", "Ravi Agarwal", "H.S. Palsania"],
      venue: "Materials Research Express",
      year: 2023,
      abstract: "Experimental study probing the changes in effective thermal conductivity of aluminum oxide nanofluids exposed to neutron radiation environments for nuclear cooling applications."
    },
    {
      id: "paper-7",
      type: "journal" as const,
      category: "applied" as const,
      title: "Thermal Annealing of Magnesium Sulphide (MgS) Thin Films: Surface-Interface Studies for Energy Applications",
      authors: ["Narendra Kumar Agrawal", "Dhwani Gangal", "Ravi Agarwal", "Narendra Jhakar", "H.S. Palsania"],
      venue: "Research and Reviews: Journal of Physics (RRJoPHY)",
      volume: "11",
      issue: "3",
      pages: "26-30",
      year: 2022,
      abstract: "Structural, optical, and morphological characterization of thermally annealed MgS thin films prepared via chemical deposition for thin-film photovoltaic and optoelectronic devices."
    },
    {
      id: "paper-8",
      type: "journal" as const,
      category: "applied" as const,
      title: "Preparation of Magnetic Iron Oxide Nano-particles by the Modified Wet Chemical Method",
      authors: ["Narendra Kumar Agrawal", "Dhwani Gangal", "Ravi Agarwal", "H.S. Palsania"],
      venue: "Research and Reviews: Journal of Physics (RRJoPHY)",
      volume: "12",
      issue: "1",
      pages: "1-6",
      year: 2023,
      abstract: "Synthesis and characterization of superparamagnetic Fe3O4 nanoparticles using a modified wet chemical coprecipitation route, analyzing particle size distribution and magnetic saturation."
    }
  ],

  courses: [
    {
      id: "course-1",
      code: "PHY-201",
      title: "Classical Mechanics & Analytical Dynamics",
      level: "Undergraduate Core",
      description: "Rigorous formulation of Lagrangian and Hamiltonian mechanics, central force gravitation, rigid body rotations, and small oscillations.",
      topics: ["Lagrangian Formalism", "Hamilton's Principle", "Central Force Orbits", "Rigid Body Dynamics"]
    },
    {
      id: "course-2",
      code: "PHY-301",
      title: "Quantum Mechanics & Wave Theory",
      level: "Undergraduate Core",
      description: "Foundations of wave-particle duality, Schrödinger wave equation, operator algebra, harmonic oscillator, and introductory perturbation theory.",
      topics: ["Schrödinger Equation", "Hilbert Spaces", "1D Potentials", "Harmonic Oscillator", "Angular Momentum"]
    },
    {
      id: "course-3",
      code: "PHY-204",
      title: "Mathematical Physics & Special Relativity",
      level: "Undergraduate Core",
      description: "Advanced mathematical methods in physics including differential equations, special functions, tensor analysis, and Lorentz transformations.",
      topics: ["Vector Analysis", "Special Functions", "Tensors", "Lorentz Covariance", "4-Vector Formalism"]
    },
    {
      id: "course-4",
      code: "PHY-202",
      title: "Electromagnetism & Electrodynamics",
      level: "Undergraduate Core",
      description: "Electrostatics, magnetostatics, Maxwell's equations in vacuum and matter, gauge transformations, and electromagnetic wave propagation.",
      topics: ["Maxwell's Equations", "Poynting Theorem", "EM Waves in Media", "Gauge Invariance"]
    },
    {
      id: "course-5",
      code: "PHY-305",
      title: "Statistical Mechanics & Thermodynamics",
      level: "Undergraduate Core",
      description: "Microcanonical, canonical, and grand canonical ensembles, Maxwell-Boltzmann statistics, Fermi-Dirac gas, and Bose-Einstein condensation.",
      topics: ["Ensemble Theory", "Partition Function", "Quantum Statistics", "Blackbody Radiation"]
    },
    {
      id: "course-6",
      code: "PHY-102",
      title: "Waves, Oscillations & Modern Optics",
      level: "Undergraduate Foundational",
      description: "Coupled oscillations, transverse and longitudinal waves, Fourier synthesis, interference, diffraction, polarization, and lasers.",
      topics: ["Coupled Oscillators", "Interference & Diffraction", "Polarization", "Laser Physics"]
    }
  ],

  experience: [
    {
      id: "exp-1",
      role: "Associate Professor",
      institution: "Department of Physics, Poornima Institute of Engineering & Technology",
      location: "Jaipur, Rajasthan",
      period: "Jan 2026 – Present",
      status: "Current Appointment",
      type: "academic" as const,
      responsibilities: [
        "Delivering advanced physics and engineering physics lectures for undergraduate students.",
        "Guiding undergraduate projects and leading departmental academic initiatives.",
        "Continuing theoretical research on quantum states in early universe cosmological models."
      ]
    },
    {
      id: "exp-2",
      role: "Assistant Professor",
      institution: "Department of Physics, Deepshikha College",
      location: "Jaipur, Rajasthan",
      period: "Aug 2025 – Jan 2026",
      type: "academic" as const,
      responsibilities: [
        "Taught undergraduate core physics courses including Mechanics, Mathematical Physics, and Optics.",
        "Facilitated laboratory practical sessions and continuous student assessment."
      ]
    },
    {
      id: "exp-3",
      role: "Assistant Professor",
      institution: "Department of Physics, St. Wilfred's College for Girls",
      location: "Jaipur, Rajasthan",
      period: "Sep 2019 – Jul 2025",
      status: "6-Year Tenure",
      type: "academic" as const,
      responsibilities: [
        "Conducted lecture series and tutorials in Quantum Mechanics, Mathematical Physics, and Thermodynamics for B.Sc. students.",
        "Served as NAAC Accreditation Criteria 2 (Teaching-Learning and Evaluation) In-charge.",
        "Mentored student scientific clubs, seminar presentations, and organized academic workshops."
      ]
    },
    {
      id: "exp-4",
      role: "Faculty",
      institution: "M.B. Academy",
      location: "Mansarovar, Jaipur",
      period: "Jul 2022 – Jun 2023",
      type: "teaching" as const,
      responsibilities: [
        "Taught fundamental and problem-solving physics for competitive physics examinations and advanced senior secondary cohorts."
      ]
    },
    {
      id: "exp-5",
      role: "Ph.D. Research Scholar",
      institution: "Department of Physics, Malaviya National Institute of Technology (MNIT)",
      location: "Jaipur, Rajasthan",
      period: "Sep 2021 – Present (Thesis Submitted)",
      status: "Doctoral Research",
      type: "research" as const,
      responsibilities: [
        "Doctoral research on 'Some Studies on Quantum States in Oscillating FRW Universe' under Dr. K. Venkataratnam Kamma.",
        "Formulated quantum optical formalisms for early universe scalar field perturbations.",
        "Published multiple peer-reviewed research papers in high-impact international journals (IJTP, IJMPA, IJMPD)."
      ]
    }
  ],

  achievements: [
    {
      id: "ach-1",
      title: "First Prize – Technical Plan Presentation",
      organization: "Department of Science and Technology (DST), Government of Rajasthan",
      year: "2020",
      type: "award" as const,
      description: "Awarded 1st place for technical innovation and presentation on the occasion of National Science Day celebrations.",
      badgeText: "State Level 1st Prize"
    },
    {
      id: "ach-2",
      title: "Second Prize – Business Plan Presentation",
      organization: "Department of Science and Technology (DST), Government of Rajasthan",
      year: "2020",
      type: "award" as const,
      description: "Secured 2nd prize for scientific enterprise and applied technology modeling on National Science Day.",
      badgeText: "State Level 2nd Prize"
    },
    {
      id: "ach-3",
      title: "NAAC Accreditation Criteria 2 In-charge",
      organization: "St. Wilfred's College for Girls, Jaipur",
      year: "2021 – 2025",
      type: "leadership" as const,
      description: "Led institutional documentation, evaluation metrics, and qualitative reporting for 'Teaching-Learning and Evaluation' (Criteria 2) during the NAAC accreditation cycle.",
      badgeText: "Institutional Leadership"
    },
    {
      id: "ach-4",
      title: "Course Director & Organizer",
      organization: "One-Week Online Short Term Course",
      year: "July 2020",
      type: "event" as const,
      description: "Conceived, organized, and hosted a one-week national level online course on 'Secrets of Human Psychology and Mental Health' for educators and students.",
      badgeText: "National STC"
    },
    {
      id: "ach-5",
      title: "International & National Conference Presentations",
      organization: "Reputed Physics & High Energy Physics Symposia",
      year: "2024 – 2025",
      type: "conference" as const,
      description: "Presented research papers at 'Cosmology from Home 2025', '26th DAE BRNS High Energy Physics Symposium' (Banaras Hindu University, 2024), and '17th International Conference PPC 2024' (IIT Hyderabad).",
      badgeText: "Conference Speaker"
    }
  ],

  pedagogyPillars: [
    {
      title: "Mathematical Foundations",
      description: "Emphasizing analytical derivation and physical intuition before solving advanced numerical problems."
    },
    {
      title: "Cosmological Context",
      description: "Connecting core classical and quantum physics concepts to active modern astrophysics and cosmology questions."
    },
    {
      title: "Active Mentorship",
      description: "Fostering an inclusive academic atmosphere encouraging female students and undergraduates into theoretical sciences."
    },
    {
      title: "Research Integration",
      description: "Infusing published findings and modern literature discussions into undergraduate seminar sessions."
    }
  ],

  videos: [
    {
      id: "video-1",
      youtubeId: "Biui43V_OWk",
      title: "ध्वनि गंगल का MNIT से शोध के लिए चयन, अंतरिक्ष विज्ञान के रहस्यों पर करेगी शोध",
      hindiTitle: "MNIT जयपुर में शोध हेतु चयन — अंतरिक्ष व खगोल विज्ञान समाचार",
      category: "media" as const,
      categoryLabel: "News & Media Coverage",
      description: "Special news feature reporting Dhwani Gangal's prestigious selection for doctoral research at Malaviya National Institute of Technology (MNIT), Jaipur, focusing on space science and theoretical cosmology.",
      youtubeUrl: "https://www.youtube.com/watch?v=Biui43V_OWk",
      embedUrl: "https://www.youtube-nocookie.com/embed/Biui43V_OWk",
      thumbnailUrl: "https://img.youtube.com/vi/Biui43V_OWk/hqdefault.jpg",
      badge: "Media Feature",
      topics: ["MNIT Jaipur", "Space Science", "Doctoral Selection", "News Profile"]
    },
    {
      id: "video-2",
      youtubeId: "v3UA6UBe7lc",
      title: "Statistical of Nonclassical Inflaton Dynamics: Mandel’s Q Parameter in CSNS",
      category: "research" as const,
      categoryLabel: "Research Seminar",
      description: "Invited research talk exploring quantum statistical signatures of nonclassical inflaton dynamics, coherent squeezed number states (CSNS), and Mandel's Q-parameter evaluations in early universe cosmological models.",
      youtubeUrl: "https://www.youtube.com/watch?v=v3UA6UBe7lc",
      embedUrl: "https://www.youtube-nocookie.com/embed/v3UA6UBe7lc",
      thumbnailUrl: "https://img.youtube.com/vi/v3UA6UBe7lc/hqdefault.jpg",
      badge: "Cosmology Talk",
      topics: ["Inflaton Dynamics", "Mandel's Q Parameter", "Quantum States", "CSNS Cosmology"]
    },
    {
      id: "video-3",
      youtubeId: "j_q2wx9Yoy0",
      title: "Concept of Nuclear Physics by Ms. Dhwani Gangal",
      category: "teaching" as const,
      categoryLabel: "University Lecture",
      description: "Comprehensive university-level pedagogical session explaining the foundational principles of nuclear physics, nuclear force characteristics, mass defect, binding energy curves, and radioactive decay models.",
      youtubeUrl: "https://www.youtube.com/watch?v=j_q2wx9Yoy0",
      embedUrl: "https://www.youtube-nocookie.com/embed/j_q2wx9Yoy0",
      thumbnailUrl: "https://img.youtube.com/vi/j_q2wx9Yoy0/hqdefault.jpg",
      badge: "Physics Lecture",
      topics: ["Nuclear Physics", "Binding Energy", "Radioactivity", "Undergraduate Curriculum"]
    },
    {
      id: "video-4",
      youtubeId: "Gb9TGbulOOk",
      title: "Energy Stored in the Capacitor :: संधारित्र में संचित ऊर्जा :: Physics Classes By Dhwani Gangal",
      hindiTitle: "संधारित्र में संचित ऊर्जा — विस्तृत विश्लेषण व व्युत्पत्ति",
      category: "teaching" as const,
      categoryLabel: "Classroom Teaching",
      description: "Clear pedagogical derivation and conceptual analysis of electrostatic potential energy stored in parallel plate capacitors, dielectric effects, and electrostatic field density.",
      youtubeUrl: "https://www.youtube.com/watch?v=Gb9TGbulOOk",
      embedUrl: "https://www.youtube-nocookie.com/embed/Gb9TGbulOOk",
      thumbnailUrl: "https://img.youtube.com/vi/Gb9TGbulOOk/hqdefault.jpg",
      badge: "Electrostatics",
      topics: ["Capacitor Energy", "Electrostatics", "Field Theory", "Derivations"]
    },
    {
      id: "video-5",
      youtubeId: "UbA99p-gmZ4",
      title: "Review on PGE in Meteorite: Dhwani Gangal, IPSC 2022",
      category: "research" as const,
      categoryLabel: "Conference Presentation",
      description: "Academic presentation delivered at the Indian Planetary Science Conference (IPSC 2022) reviewing Platinum Group Elements (PGE) signatures, geochemical fractionations, and cosmochemical origins in meteorite samples.",
      youtubeUrl: "https://www.youtube.com/watch?v=UbA99p-gmZ4",
      embedUrl: "https://www.youtube-nocookie.com/embed/UbA99p-gmZ4",
      thumbnailUrl: "https://img.youtube.com/vi/UbA99p-gmZ4/hqdefault.jpg",
      badge: "IPSC 2022",
      topics: ["Meteorites", "PGE Abundance", "Planetary Science", "Cosmochemistry"]
    }
  ] as VideoLecture[]
};
