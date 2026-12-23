type ResearchThread = {
  id: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  link?: string;
  pdfLinks?: {
    label: string;
    href: string;
  }[];
  imagePlacement?: "left" | "right";
};

type ResearchContent = {
  intro: {
    kicker: string;
    title: string;
    description: string;
  };
  tableOfContents: {
    title: string;
    suffix: string;
  };
  threads: ResearchThread[];
};

export const researchContent: ResearchContent = {
  intro: {
    kicker: "Research Archive",
    title: "Astrophysics notes from the edge of the observable.",
    description:
      "",
  },
  tableOfContents: {
    title: "Research Threads",
    suffix: "jump to project box",
  },
  threads: [
    {
      id: "Exoplanet-Demographics",
      title: "Exoplanet Demographics",
      description:
        "Since the discovery of the first exoplanet around a Sun-like star in 1995, the field of exoplanet research has exploded. This project investigates the demographics of Hot Jupiters using data from the Transiting Exoplanet Sky Survey (TESS) with a volume limited sample.",
      image: "/images/research/press-web25_exoplanet_populations.webp",
      imageAlt:
        "A visualization of exoplanet populations.",
      pdfLinks: [
        {
          label: "Thesis",
          href: "https://drive.google.com/file/d/1xSdOe-y-4PGdmPX1Cs8H-iU3UzU8BcQp/view?usp=sharing",
        },
      ],
      imagePlacement: "left",
    },
    {
      id: "binary-microlensing",
      title: "Binary Microlensing",
      description:
        "Investigating the gravitational effects of binary star systems on light curves and how they may appear in future Roman Space Telescope data",
      image: "/images/research/Microlensingexoplanet.gif",
      imageAlt: "An animated gif showing microlensing events.",
      imagePlacement: "right",
    },
  ],
};
