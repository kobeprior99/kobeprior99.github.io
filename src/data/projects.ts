export interface ProjectResources {
  label: string;
  url: string;
  type: "paper" | "presentation" | "report" | "code" | "other"; 
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  fullDescription: string;
  images: string[]; // the first one is the cover
  coverIsDiagram?: boolean; // show the whole cover on white instead of cropping it
  tags: string[];
  category: ("hardware" | "software")[];
  resources ? : ProjectResources[];
  model3d ? : string; // path to the web-friendly .glb, e.g. "/models/parray/board.glb"
}
const allProjects: Project[] = [
  {
    slug: "phased-array",
    title: "Custom Phased Array for Scattering Analysis",
    description: "A custom  printed circuit board utilizes 5 4:1 Wilkinson power dividers to split 1 input channel into 16 equal amplitude output channels. Each output channel has a digital phase shifter (PE44820) controlled by an STM microcontroller. The software defined radio connects to the phase shifting network and an external probe antenna to probe scattered power similar to monostatic radar.",
    fullDescription: "I first started working on this project during the Fall semester of my senior year of undergraduate studies at Mines in a course called Phased Arrays and Scattering Applications. The core component of the low-cost 16 port phasing network is the PE44820 digital phase shifter from Peregrine Semiconductor. The phase shifters share three digital lines (SPI), and are controlled by an STM microcontroller which receives commands over USB from a computer hosting a graphical user interface, parses the commands into phase words and sends them to each phase shifter with a unique 4 bit address that allow each phase shifter to be individually controlled. Then a full-duplex software defined radio can be used as a signal source and sink for the system allowing radar like characterization of scattering or demonstration of coarse angle of arrival estimation.",
    images: ["/projects/parray/PArray.jpg","/projects/parray/block-diagram.png", "/projects/parray/parray2.jpg", "/projects/parray/parray3.jpg", "/projects/parray/parray4.jpg", "/projects/parray/parray5.jpg", "/projects/parray/parray6.jpg","/projects/parray/Array_Configuration.png","/projects/parray/corporate_fed.png"],
    tags: ["RF", "Antenna Systems", "SDR", "Embedded Design"],
    category: ["hardware","software"],
    resources: [
        {
          label: "Target Illumination by Structured Beam for Advanced Radar Scattering Analysis",
          url: "/projects/parray/Kobe_MURF_Presentation-V6.pdf",
          type: "presentation"
        },
        {
          label: "16-Element Phased Array for Coarse AoA Estimation",
          url: "/projects/parray/Prior_16_Port_Phasing Network.pdf",
          type: "presentation"
        },
        {
          label: "Low-cost Software-controlled Phase Shifting Network for Generating Spatiotemporally Variable Waveforms",
          url: "/projects/parray/NRSM_Prior_Rev3.pdf",
          type: "report"
        },
        {
          label: "Phased GUI and Phase Controller Firmware Repository",
          url: "https://github.com/kobeprior99/Gui_Controlled_Phased_Array",
          type: "code"
        }
      ],
    model3d: "/models/Parray.glb",
  },

  {
    slug: "Drone-Localization",
    title: "3D Drone Localization using Passive Receivers",
    description: "As part of the 2026 Intern Cohort at Zeta Associates, I worked on a project focused on passively localizing a commercial drone and its controller using RF signals collected from multiple geographically distributed sensors. I developed key components of the geolocation pipeline, including a high-speed signal processing system for measuring time differences of arrival and a multilateration engine for estimating the drone's three-dimensional position.",
    fullDescription: "The controller and drone of most commercial small unmanned aerial systems communicate using Time Division Multiple Access (TDMA), alternating between downlink transmissions containing live video and telemetry and uplink transmissions carrying commands. By using four passive RF collectors, the time difference of arrival (TDOA) between signals received at each collector can be measured to form a system of three nonlinear equations with three unknowns—the emitter’s \(x\), \(y\), and \(z\) position in Earth-Centered, Earth-Fixed (ECEF) coordinates. This system can then be solved to estimate the three-dimensional location of the transmitting drone. The resulting pipeline captures time-aligned samples, detects a downlink burst, estimates subsample time delays using a Cross-Ambiguity Function (CAF), feeds the measured delays into a Gauss-Newton multilateration solver, and visualizes the resulting geolocation estimates. My primary contributions focused on the geolocation engine, a high-speed FFT-accelerated CAF, algorithmic optimizations, and the visualization system. The CAF was designed to rapidly determine time differences between collectors, enabling the multilateration engine to operate within the system's latency requirements. I also developed the geolocation solver to robustly estimate emitter position and quantify the uncertainty associated with each solution. The completed system generated three-dimensional drone position estimates with 100% confidence-region containment and approximately 10-meter mean error across thousands of signal acquisitions. This project was particularly rewarding because it allowed me to develop a deeper understanding of the mathematics behind passive geolocation while applying those concepts to a real-world RF sensing problem.",
    images: ["/projects/droneloc/geo_media.png", '/projects/droneloc/droneloc2.jpg', '/projects/droneloc/droneloc3.jpg', '/projects/droneloc/caf_peak.png'],
    tags: ["Geolocation", "TDOA", "Cross Ambiguity Function", "Cesium", "Python", "C++"],
    category: ["software", "hardware"],
    resources: [
        {
          label: "Final Presentation",
          url: "/Zeta-Internship/",
          type: "presentation"
        },
      ],
  },

{
    slug: "RRA",
    coverIsDiagram: true,
    title: "Reconfigurable Reflectarray for Biological Monitoring",
    description: "A modular, 518-element reconfigurable reflectarray that uses ambient Wi-Fi signals for non-invasive beehive monitoring and wireless link optimization.",
    fullDescription: `Team Bumble Beam's proposal for the 2027 IEEE AP-S Student Design Contest explores how everyday Wi-Fi signals can monitor honeybee colonies without opening the hive. The system is designed to be passive and receive-only, using unmodified commercial Wi-Fi transmitters as illuminators.

The proposed 5.6 GHz reflectarray consists of 14 identical subarrays of 37 circular unit cells each, arranged in a hexagonal lattice. Each of the 518 elements switches between two reflection phase states. Preliminary HFSS simulations of an ideal unit cell achieved a 180° phase difference, with more than 150° maintained across 120 MHz.

A single microcontroller sets the element states through cascaded shift registers, with a full 518-bit update measured at 748 µs. A software-defined radio feeds signal measurements to a genetic algorithm, which optimizes the element states and builds a codebook of beam directions.

In communication mode, the array is designed to steer toward a desired signal and suppress interference. In sensing mode, it will scan known locations and analyze Wi-Fi channel state information for Doppler signatures of hive activity. Planned demonstrations use motor-driven, 3D-printed bee surrogates. The estimated bill of materials is about $900, well under the $1,500 limit.`,
    images: ["/projects/RRA/System_Diagram.png","/projects/RRA/unit_cell.png","/projects/RRA/subarray_rra.png"],
    tags: ["RRA", "Bistatic Radar", "Biological Monitoring", "RIS Unit Cell Design", "PCB Design", "HFSS Simulation"],
    category: ["software", "hardware"],
    resources: [
        {
          label: "Proposal",
          url: "/projects/RRA/APS_Proposal_Final.pdf",
          type: "report"
        },
      ],
  },
  {
    slug: 'smart_pick',
    title: "Smart Pick for Rock Cutting",
    description: "An intelligent sensing system to monitor forces and vibrations on a rock cutting pick used in mining operations. The system is useful in identifying what rock is being cut and when the pick is wearing down. Our approach enables preventative pick replacement, reducing the risk of cascading failures and costly shutdowns. Additionally, real-time rock characterization helps operators avoid cutting non-profitable or highly abrasive materials—extending tool life and preventing contamination that can lead to downstream processing costs.",
    fullDescription: `In mining applications, conical-type rock picks are used in machines like continuous miners and long-wall shearers. These picks today are changed based on instincts, and these instincts cost the mining industry in particular an estimated 43 million dollars in lost revenue per year. This is because when one pick wears down, if it isn't replaced in time, adjacent picks are more likely to fail quicker because of uneven wearing, which causes cascading failures. The drum of the mining machine itself can be damaged in catastrophic cases, causing very long downtimes. In a coal mine, a minute of downtime could equate to a thousand dollars lost. Our team implemented an intelligent sensing system that can measure the loads experienced on the pick and the vibrational harmonics to both characterize the rock that is being cut into as well as predict the wear status of each pick. Rock characterization serves two benefits for mine efficiency; first, by cutting only your desired mineral, you save the processors of the raw material lots of time sifting out unvaluable materials. Also, cutting into abrasive, harder rocks can reduce the time each rock pick lasts, meaning more downtime to replace them. Preliminary implementation of a 43-feature neural network proved to be effective in differentiating rock-type coal simulants vs hard rock simulants with 86 percent accuracy using 0.1s windows of data from the smart picks outputs (acceleration and capcitance readings from load cell).`,
    images: ["/projects/smart_pick/Smart_Pick.png", "/projects/smart_pick/smartpick2.jpg", '/projects/smart_pick/smartpick3.jpg', '/projects/smart_pick/smartpick4.jpg'],
    tags: ["Printed Circuit Board Design", "Embedded Systems", "Sensor Integration", "Data Analysis"],
    category: ["hardware","software"], 
    resources: [
      {
        label: "Final Design Report",
        url: "/projects/smart_pick/Smart_Pick_report.pdf",
        type: "report"
      },
      {
        label: "Project Synopsis",
        url: "/projects/smart_pick/Smart_Pick_Synopsis.pdf",
        type: "paper"
      },
      {
        label: "Showcase Poster",
        url: "/projects/smart_pick/Smart_Pick_Poster.pdf",
        type: "paper"
      },
    ],
    model3d: "/models/Smart_Pick.glb",
  },

  {
    slug: "BPF",
    coverIsDiagram: true,
    title: "Coupled Line Bandpass Filter with 2nd Harmonic Suppression",
    description: "For the final project in passive microwave devices, as a part of a theoretical coherent radar system a coupled line bandpass filter was designed to operate between 2401 MHz − 2495 MHz with second harmonic suppression.",
    fullDescription: `Full detailed writeup for the bandpass filter project goes here.`,
    images: ["/projects/band_pass_filt/coupled-line-bandpass.jpg"],
    tags: ["Passive MW Devices", "Keysight ADS", "Filter Design"],
    category: ["hardware"]
  },
  {
    slug: "Hankel",
    title: "Hankel Method for System Identification",
    description: "In an exploratory effort Team Rolled Hankels worked on system identification using Eigensystem Realization Algorithm (ERA) which organizes a systems impulse response into a Hankel matrix to extract Markov parameters and characterize the system experimentally. As an extension the team explored how this method could be applied to measure changes in a system overtime while a known harmonic input was applied at the input",
    fullDescription: "Several real world systems behave similarly to RLC-equivalent circuits. Electromechanical systems or piezoelectric systems act in a way that the resistance, inductance, and capacitance change based on external factors. Applications extend to tunable radio frequency (RF) filters, adaptive matching networks, or even battery equivalent circuits. Characterizing how inputs are transformed into outputs is essential to controlling systems or predicting their outputs over time. Hankel-based system identification and reduced order modeling are potential avenues to solve this problem.",
    images: ["/projects/Hankel/Logo.png","/projects/Hankel/graph.png","/projects/Hankel/Second_order_estimate.png", "/projects/Hankel/Block_Diagram.png","/projects/Hankel/MPC_OKID_Reference_Tracking.png","/projects/Hankel/MPC_OKID_Error.png"],
    tags: ["Control Theory", "MATLAB", "System Identification"],
    category: ["software"],
    resources: [
        {
          label: "Presentation: Exploring the Efficacy of Real-Time Hankel-Based System Identificaiton and Reduced-Order Modeling of Variable Passive Electronic Networks",
          url: "/projects/Hankel/Video_Presentation.pdf",
          type: "presentation"
        }, 
        {
          label: "Final Report",
          url: "/projects/Hankel/Final_Project_515__Rolled_Hankels.pdf",
          type: "report"
        },
        {
          label: "GitHub Repository",
          url: "https://github.com/kobeprior99/Rolled_Hankels",
          type: "report"
        }
      ]
  },
  {
    slug: "1DFDFD",
    coverIsDiagram: true,
    title: "1D Finite-Difference Frequency-Domain for Multi-layer Structure Scattering",
    description: "A MATLAB-based 1D FDFD solver for analyzing electromagnetic wave reflection and transmission through arbitrary multilayer structures.",
    fullDescription: "Developed a one-dimensional Finite-Difference Frequency-Domain (FDFD) formulation to investigate electromagnetic wave interactions with multilayer media. The solver supports an arbitrary number of material layers with independently configurable relative permittivity, relative permeability, electric conductivity, and magnetic conductivity. Users can define open or perfectly electrically conducting (PEC) boundary conditions and evaluate frequency-dependent reflection and transmission characteristics. The project explores applications in radar-absorbing structures, radomes, electromagnetic shielding, and other multilayer electromagnetic systems. Additional numerical experiments investigate the optimization of a five-layer structure by varying material properties to characterize and improve its electromagnetic scattering performance.",
    images: [
      "/projects/1DFDFD/5-layer.png",
      "/projects/1DFDFD/results.png"
    ],
    tags: [
      "FDFD",
      "Computational Electromagnetics",
      "Multilayer Scattering",
      "Radar Absorbing Structures",
      "MATLAB"
    ],
    category: ["software"],
    resources: [
      {
        label: "1D-FDFD MATLAB Code",
        url: "https://github.com/kobeprior99/1D-FDFD",
        type: "code"
      }
    ]
  },

{
  slug: "Monopoly",
  title: "Monopoly Distributed Banker",
  description:
    "A phone-friendly web app that replaces paper money in Monopoly. Everyone joins from their own phone, and balances, rent, taxes, and the Free Parking pot stay in sync in real time.",
  fullDescription: `Monopoly Distributed Banker replaces the paper money and the human banker in family Monopoly. One person runs a single Python script on a laptop, and everyone else joins from their phone's browser by entering a name. Each player gets $1,500 and a personal screen with their cash and one-tap buttons for the common moves.

Players can pass Go (+$200), land on Go (+$400), pay income tax (10% of their cash, capped at $300, which goes into the Free Parking pot), or collect the whole pot when they land on Free Parking. They can also pay the bank for property and houses, pay another player for rent and deals, or pay every player at once for chance cards like "pay each player $50". Quick-entry buttons (+10, +50, +100, +200) make typing amounts fast on a phone.

Every screen updates about every 1.5 seconds, so all players see the same balances, Free Parking pot, and a timestamped log of recent moves. Payments that would overdraw an account are rejected, each player can undo their own last move, and the game can be reset for everyone, optionally behind a password.

The backend is a threaded Python HTTP server built only on the standard library, so there is nothing to install beyond Python 3.8+. The interface is a single embedded HTML, CSS, and JavaScript page designed for mobile, styled after Monopoly banknotes. Game state is kept in memory, and a Cloudflare tunnel can be used to let players outside the local Wi-Fi join over HTTPS.`,
  images: [
    "/projects/monopoly/Monopoly_Bank.png",
    "/projects/monopoly/Monopoly_Bank2.png",
    "/projects/monopoly/Monopoly_Bank3.png",
    "/projects/monopoly/Monopoly_Bank4.png",
    "/projects/monopoly/Monopoly_Bank5.png",
    "/projects/monopoly/Monopoly_Bank6.png",
  ],
  tags: ["Monopoly", "Python"],
  category: ["software"],
  resources: [
    {
      label: "Monopoly Helper",
      url: "https://github.com/kobeprior99/1D-FDFD",
      type: "code",
    },
  ],
},

  {
    slug: "patch-antenna",
    title: "X-Band Microstrip Patch Antennas",
    description: "Patch antennas were designed for 8.5 GHz using a finite difference time domain full-wave EM solver called CEMS, the patches were manufactured and the resonant frequency was confirmed with good agreement to simulation using a vector network analyzer.",
    fullDescription: 'The Introduction to Antennas course was the first time that I was enamoured with the thought of being some kind of RF engineer. The course was taught by Dr. Atef Z. Elsherbeni, a world renowned expert in the field of computational electromagnetics. He taught students how to simulate their antenna designs using a finite difference time domain full-wave EM solver called CEMS. One part of the course was fabricating and measuring the performance of a microstrip patch antenna. My antenna was designed for 4003C rogers substrate with a dielectric constant of 3.38 and a thickness of 60 mils. The patch was designed to resonate at 8.5 GHz (x-band) and the resonant frequency was confirmed with good agreement to simulation using a vector network analyzer.',
    images: ["/projects/xband_antenna/X-band.jpg"],
    tags: ["Antenna", "HFSS"],
    category: ["hardware"], 
    resources: [
      {
        label: "Simulated Vs Measured Results",
        url: "/projects/xband_antenna/Results.pdf",
        type: "presentation"
      }
    ]
  },

  {
    slug: "hkn-coin",
    title: "Eta Kappa Nu Marketing Coin",
    description: "Designed a printed circuit board with ENIG (gold plating) to promote HKN honor society at Mines",
    fullDescription: "Designed a custom promotional PCB coin for the HKN honor society at Mines using Altium Designer. Developed the top and bottom copper/solder mask layers to create the coin design and prepared the board for fabrication. The PCBs were manufactured through JLCPCB at low cost using an Electroless Nickel Immersion Gold (ENIG) surface finish, providing a durable, gold-plated appearance suitable for an HKN promotional item.",
    images: ["/projects/hkn-coin/front.png","/projects/hkn-coin/back.png"],
    tags: ["PCB Design", "PCB Art", "Promotional Coin"],
    category: ["hardware"],
    model3d: "/models/HKNcoin.glb",
  },

  {
    slug: "low_noise_amplifier",
    title: "Low Noise Amplifier Design and Fabrication",
    description: "For the final project in mirowave devices (EENG 529) I worked in a group to design a full-duplex RF frontend, my component was the low noise amplifier. The LNA was designed around the Infineon BFP650 bipolar transistor using a common emitter topology with a single voltage bias and a resistive current divider generating appopriate base current and collector emitter voltage for desired class A operation. The simulation was performed in Keysight ADS and the amplifier was fabricated on a 60 mil 1oz copper Rogers RO3003C substrate. The amplifier was tested using a vector network analyzer and the measured gain and linearity figure were in good agreement with simulation.",
    fullDescription: `For the final project in mirowave devices (EENG 529) I worked in a group to design a full-duplex RF frontend, my component was the low noise amplifier. The LNA was designed around the Infineon BFP650 bipolar transistor using a common emitter topology with a single voltage bias and a resistive current divider generating appopriate base current and collector emitter voltage for desired class A operation. The simulation was performed in Keysight ADS and the amplifier was fabricated on a 60 mil 1oz copper Rogers RO3003C substrate. The amplifier was tested using a vector network analyzer and the measured gain and linearity figure were in good agreement with simulation.`,
    images: ["/projects/LNA/LNA.jpg", "/projects/LNA/lna2.jpg", "/projects/LNA/lna3.jpg", "/projects/LNA/lna4.jpg", "/projects/LNA/lna5.jpg", "/projects/LNA/lna6.jpg"],
    tags: ["Amplifier Design", "BFP650", "KeysightADS", "Active Microwave Devices"],
    category: ["hardware"], 
    resources: [
      {
        label: "Active Microwave Devices Final Report", 
        url: '/projects/LNA/final_report.pdf', 
        type: 'report'
      }
    ]
  },

  {
    slug: "kalman_filter",
    coverIsDiagram: true,
    title: "Kalman Filter Implementation",
    description: "To create accurate estimates of the internal states of a non-linear, two-wheeled robot driving on a perforated surface with deterministic inputs and noisy measurements from RF sensors, an extended Kalman filter and Monte Carlo Kalman filter were implemented in  MATLAB and Simulink.",
    fullDescription: "To create accurate estimates of the internal states of a non-linear, two-wheeled robot driving on a perforated surface with deterministic inputs and noisy measurements from RF sensors, an extended Kalman filter and Monte Carlo Kalman filter were implemented in  MATLAB and Simulink.",
    images: ["/projects/Kalman/kalman_cover.png","/projects/Kalman/Kalman_Filter.png"],
    tags: ["MATLAB", "Kalman Filter", "State Estimation"],
    category: ["software"],
    resources: [
      {
        label: "Kalman Filter Final Report",
        url: "/projects/Kalman/Kalman_Final.pdf",
        type: "report"
      }
    ]
  },

  {
    slug: "Bent_Pipe",
    title: "Bent Pipe Communication System",
    description: "During my summer internship at Rincon Research Coorporation, I worked on a project with 4 other interns to simulate, and implement a small scale demonstration of a bent pipe communication system. My specific tasks involved creating a simulation of the system using a Python web-based graphical user interface and CesiumJS. The simulation involved scraping publicly available information of recent low Earth orbit (LEO) satellite launches and propagrating TLE data for a dynamic visualization of ideal link opportunities between two ground stations and the LEO satellites. The Doppler shift, noise floor, and path loss were calculated for each link opportunity to inform a channel model and a random phase rotation was applied. Signal allignment and demodulation was performed to extract a message from the received signal. ",
    fullDescription: "During my summer internship at Rincon Research Coorporation, I worked on a project with 4 other interns to simulate, and implement a small scale demonstration of a bent pipe communication system. My specific tasks involved creating a simulation of the system using a Python web-based graphical user interface and CesiumJS. The simulation involved scraping publicly available information of recent low Earth orbit (LEO) satellite launches and propagrating TLE data for a dynamic visualization of ideal link opportunities between two ground stations and the LEO satellites. The Doppler shift, noise floor, and path loss were calculated for each link opportunity to inform a channel model and a random phase rotation was applied. Signal allignment and demodulation was performed to extract a message from the received signal.",
    images: ["/projects/Bent_Pipe/Bent_Pipe.png"],
    tags: ["Software Defined Radio", "Communication Systems", "Digital Communication", "Python", "CesiumJS"],
    category: ["software", "hardware"],
    resources: [
      {
        label: "GitHub Repository",
        url: "https://github.com/kpriorRincon/InternProj2025",
        type: "code"
      },
      {
        label: "Bent Pipe Communication System Presentation",
        url: "https://www.linkedin.com/in/kobeprior/overlay/Position/2650361938/treasury/?profileId=ACoAADF3jSwBYvQMZfxcLtG_3AwMNK0esRQeXgA",
        type: "presentation"
      },
      {
        label: "Small Scale Demonstration of a Bent Pipe Communication System",
        url: "https://youtu.be/UdC6h35kaHA",
        type: "presentation"
      },
      {
        label: "GUI Walkthrough",
        url: "https://youtu.be/UdC6h35kaHA",
        type: "presentation"
      }
    ]

  },

  {
    slug: "Stegonagraphy",
    title: "Steganography in C++",
    description: "Embedded messages into pixels of an image using a C++ program. The program ecodes on red blue or green color channel and the intensity of each pixel is used to encode 8 bits of data. The program can also decode the message from the image.",
    fullDescription: "Embedded messages into pixels of an image using a C++ program. The program ecodes on red blue or green color channel and the intensity of each pixel is used to encode 8 bits of data. The program can also decode the message from the image.",
    images: ["/projects/stegonagraphy/stegonagraphy.jpeg"],
    tags: ["Software Defined Radio", "Communication Systems", "RF Amplification"],
    category: ["software"],
    resources: [
      {
        label: "GitHub Repository",
        url: "https://github.com/kobeprior99/Stegonagraph-inator",
        type: "code"
      }
    ]
  },

  {
    slug: "IR eavesdropper",
    coverIsDiagram: true,
    title: "Infrared Eavesdropping",
    description: "Collaborated with Blane Miller and Cooper Hammond on an embedded systems project exposing vulnerabilities in infrared (IR) communication and proposing a secure alternative. This multidisciplinary project involved designing software, implementing signal processing techniques, and addressing security challenges in communication protocols.",
    fullDescription: "Collaborated with Blane Miller and Cooper Hammond on an embedded systems project exposing vulnerabilities in infrared (IR) communication and proposing a secure alternative. This multidisciplinary project involved designing software, implementing signal processing techniques, and addressing security challenges in communication protocols.",
    images: ["/projects/Eavesdropper/eavesdrop.png"],
    tags: ["Embedded C", "Embedded Systems", "Finite State Machines", "Signal Processing"],
    category: ["software", "hardware"],
    resources: [
      {
        label: "Final Presentation",
        url: "/projects/Eavesdropper/final-presentation.pdf",
        type: "presentation"
      },
      {
        label: "Demonstration video ",
        url: "https://youtu.be/NZAeMqaXlls",
        type: "presentation"
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/kobeprior99/IR_Eavesdrop",
        type: "code"
      }
    ]
  },
  {
    slug: "patch-designer",
    title: "Patch Designer",
    description: "Utilizes design equations in Balanis to create a first pass patch antenna design (LP and CP) as a starting point for simulation",
    fullDescription: "A Python GUI for first-pass design of inset-fed rectangular patch antennas (LP and CP). Given frequency, substrate height, dielectric constant and feed impedance, it returns patch width, length, inset depth and feedline width using the transmission-line model from Balanis. The results are a starting point for full-wave simulation and tuning.",
    images: ["/projects/patch-designer/banner.png","/projects/patch-designer/cp.png"],
    tags: ["Antenna Theory", "Patch Antenna", "Python"],
    category: ["software"],
    resources: [
        {
          label: "GitHub Repo",
          url: "https://github.com/kobeprior99/patch-designer",
          type: "code"
        },
      ],
  },
  {
    slug: "Antenna_Demo",
    coverIsDiagram: true,
    title: "Antenna Demonstration Module",
    description: "For my first semester involved in undergraduate research I worked on the hardware and software for an antenna demonstration module that transmitted with one antenna and reported the relative gain at the second antenna. This allowed for the dynamic demonstration of antenna propagation phenomenon like free space path loss and polarization loss. The module used an all in one touch screen raspberry pi and an ADALM PLUTO software defined radio driven by GNU radio.",
    fullDescription: "The Antenna Demonstration module demonstrated two propagation phenomena: free space path loss and polarization loss. The module consisted of two antennas, a software defined radio, and an all-in-one touch screen Raspberry Pi Module. The software defined radio transmitted a signal from one antenna and the second received the signal and reported the relative gain on the output display which could be used to demonstrate the effects of free space path loss and polarization loss. The software defined radio was driven by GNU Radio.",
    images: ["/projects/Antenna_demo/Antenna_Demo.jpeg"],
    tags: ["Software Defined Radio", "Communication Systems", "RF Amplification"],
    category: ["software", "hardware"],
    resources: [
    {
      label: "Hardware and Software Development of Antenna Demonstration Module",
      url: "/projects/Antenna_demo/AntennaDemonstrationPoster.pdf",
      type: "presentation"
    }
    ]
  },

  {
    slug: "SEED_BOT",
    coverIsDiagram: true,
    title: "SEED Lab Autonomous Robot",
    description: "For a course designed to expose electrical engineering students to the design process, myself and 3 other students designed a built an autonomoous robot that navigated a course using aruco markers with different colored arrows to indicate the direction the robot should turn. The robot was built using an arduino microcontroller, a motor driver, and a camera for computer vision.",
    fullDescription: "insert full description here",
    images: ["/projects/seedbot/proj_description.png","/projects/seedbot/Seed_Bot.jpeg", "/projects/seedbot/arrow_detection.png"],
    tags: ["Computer Vision", "Python", "Arduino", "Raspberry Pi"],
    category: ["software", "hardware"],
    resources: [
    {
      label: "GitHub Repository",
      url: "https://github.com/kobeprior99/SeedLab",
      type: "code"
    },
    {
      label: "Final Video Demonstration",
      url: "https://www.youtube.com/watch?v=ndHVUf-aqEA",
      type: "code"
    },
    {
      label: "Final Presentation",
      url: "https://www.linkedin.com/in/kobeprior/overlay/Project/852314179/treasury/?profileId=ACoAADF3jSwBYvQMZfxcLtG_3AwMNK0esRQeXgA",
      type: "presentation"
    }

    ]
  },
  {
    slug: "powersupply",
    title: "Voltage and Current Limited Power Supply", 
    description: "My field engineering course on printed circuit board design taught me how to use Eagle PCB to design a voltage and current limited power supply. The actual circuit design was completed in advance, we just needed to design the printed circuit board schematic and layout.", 
    fullDescription: "My field engineering course on printed circuit board design taught me how to use Eagle PCB to design a voltage and current limited power supply. The actual circuit design was completed in advance, we just needed to design the printed circuit board schematic and layout.",
    images: ["/projects/usupply/Power_Supply.jpg"],
    tags: ["Printed Circuit Board Design", "Eagle PCB"],
    category: ["hardware"]
  }
];
const order = [
  "phased-array", "RRA", "Drone-Localization","smart_pick", "Bent_Pipe", "kalman_filter",
  "low_noise_amplifier", "BPF", "patch-antenna", "1DFDFD", "patch-designer","Antenna_Demo",
  "Hankel",  "IR eavesdropper", "SEED_BOT", "powersupply",
  "Monopoly", "hkn-coin", "Stegonagraphy",
];

const rank = (slug: string) => {
  const i = order.indexOf(slug);
  return i === -1 ? order.length : i; // unlisted projects go last
};

export const projects: Project[] = [...allProjects].sort(
  (a, b) => rank(a.slug) - rank(b.slug)
);
