export interface TimelineItem {
  year: string;
  role: string;
  org: string;
  desc: string;
  tags: string[];
}

export const timeline: TimelineItem[] = [
  {
    year: "Spring 2022",
    role: "Graduated High School",
    org: "Bayfield High School",
    desc: "Graduated as Co-Valedictorian with a 4.0 unweighted GPA and earned AP Scholar with Distinction Award. Competed as a multi-sport athlete in Football and Wrestling.",
    tags: ["Co-Valedictorian", "AP Scholar", "Ray Barron Scholarship"],
  },
  {
      year: "Fall 2022",
      role: "Started B.S. in Electrical Engineering",
      org: "Colorado School of Mines",
      desc: "Began undergraduate studies in Electrical Engineering, focusing on getting initial exposure to undergraduate research through First-Year Innovation and Research Scholar Training (FIRST)",
      tags: ["Undergraduate Research", "Electrical Engineering"],
  },
  {
      year: "Fall 2023",
      role: "Became a Resident Advisor",
      org: "Colorado School of Mines",
      desc: "Selected as a Resident Advisor for the 2023-2024 academic year, providing mentorship and support to first-year students in the residence halls.",
      tags: ["Resident Advisor"],
  },

  {
      year: "Summer 2024",
      role: "Photographed HSBC 7s Grand Final in Madrid",
      org: "Tri Sports Media",
      desc: "Traveled Europe most notably to Madrid, Spain to photograph the HSBC 7s Grand Final rugby tournament for Tri Sports Media. I also photographed the 2024 Olympic Repechage in Monaco",
      tags: ["Travel", "Sports Photography"],
  },

  {
      year: "Spring 2025",
      role: "Took Introduction to Antennas Course",
      org: "Colorado School of Mines",
      desc: "Sparked interests in antenna systems and computational electromagnetics, which led to pursuing graduate research in these areas. Enrolled in the combined masters program to begin graduate research early and complete a thesis by May 2027.",
      tags: ["Research", "Antennas", "Combined Masters Program"],
  },

  {
      year: "Summer 2025",
      role: "DSP Intern",
      org: "Rincon Research Corporation",
      desc: "Worked in a Group of 4 Interns to simulate and create a small scale realization of a bent pipe communication system leveraging low earth orbit (LEO) satellites.",
      tags: ["Signal Processing", "Communications"],
  },

  {
      year: "Fall 2025",
      role: "Undergraduate Researcher",
      org: "Defense Advanced Research Projects Agency (DARPA) - EMON",
      desc: "While taking an independent study course in phased arrays and scattering applications, I designed a low-cost phase shifting network for generating structured waveforms to be exploited in advanced radar systems. Published and presented research at multiple conferences including the 2026 National Radio Science Meeting and the Viceroy Symposium.",
      tags: ["Antenna Design", "Phased Arrays", "Research", "Publications"],
  },

  {
      year: "Fall 2025",
      role: "IEEE Eta Kappa Nu (HKN) Honor Society Inductee",
      org: "IEEE HKN - Nu Pi Colorado School of Mines Chapter",
      desc: "Was inducted into the IEEE Eta Kappa Nu (HKN) Honor Society as a Senior, recognizing academic excellence and leadership in the field of electrical engineering. Became News Correspondent chair for the Nu Pi chapter, responsible for sharing news and updates with members and the broader community.",
      tags: ["Honor Society"],
  },

  {
      year: "Spring 2026",
      role: "Graduated with B.S. in Electrical Engineering",
      org: "Colorado School of Mines",
      desc: "Graduated with a Bachelor of Science in Electrical Engineering with Summa Cum Laude honors, earning multiple awards including the Outstanding Graduating Senior Award, 6x Dean's List recognition, and Second Place Overall in the Senior Design Showcase.",
      tags: [
          "Outstanding Senior Award",
          "6x Dean's List",
          "Undergraduate Scholar Distinction",
          "Summa Cum Laude",
          "Second Place Overall in Senior Design Showcase",
      ],
  },

  {
      year: "Summer 2026",
      role: "DSP Intern",
      org: "Zeta Associates",
      desc: "Worked in a Group of 4 Interns to localize unmanned aerial vehicles (UAVs) and other RF emitters using passive sensors and advanced signal processing techniques.",
      tags: ["Geolocation", "Signal Processing"],
  },
  {
      year: "Fall 2026",
      role: "Electrical Engineer",
      org: "Anduril Industries",
      desc: "Accepted a full-time position on the RF integration team at Anduril Industries.",
      tags: ["Radar", "RF Engineering"],
  },
  {
      year: "Fall 2026",
      role: "Submitted a Proposal for 2027 APS Student Design Competition",
      org: "Antennas and Propagation Society",
      desc: "Worked with a group of 5 students to craft a proposal for a novel reconfigurable reflectarray (RRA) capable of high efficiency link establishment and localized Doppler measurements.",
      tags: ["ISAC", "Biologic Sensing", "RRA"],
  },
  {
      year: "2026 — Present",
      role: "Master's Thesis Researcher",
      org: "Colorado School of Mines · ARC Group",
      desc: "Conducting graduate research involving the experimental characterization of scattering interactions under structured beam illumination using a custom phased array system.",
      tags: ["Antennas", "Phased Arrays", "Electromagnetics"],
  },
];
