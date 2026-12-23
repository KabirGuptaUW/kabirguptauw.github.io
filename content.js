/* ============================================================
   EVERYTHING ON THE WEBSITE COMES FROM THIS FILE.
   Change the words here, save, refresh the page. That's it.

   Three rules:
   1. Keep text inside "double quotes" and keep the comma after it.
   2. Don't use a " inside the text. Use ' instead.
   3. Photos go in the images folder as .jpg or .png (not .HEIC).

   To hide something without deleting it, add   hide: true,
   ============================================================ */

window.SITE = {

  /* ---------- TOP OF THE PAGE ---------- */
  name: "Kabir Gupta",
  headline: "I design and build mechanical solutions to real problems.",
  intro: "I'm a mechanical engineering student at the University of Waterloo, focused on design engineering, with a growing interest in project management. I enjoy finding new ways to solve a problem, then working with a team to get the idea built and tested.",
  portrait: "images/kabir.jpg",

  email: "k82gupta@uwaterloo.ca",
  linkedin: "https://www.linkedin.com/in/kabir-gupta2007",
  resume: "files/Kabir-Gupta-Resume.pdf",

  /* ---------- PROJECTS ----------
     The first one is shown large, and so is any with  feature: true,
     Projects with  inProgress: true,  go in the "In the works" section.
     Reorder by moving a whole { ... }, block.
     id      = the web address of its page (project.html?p=medellipse)
     facts   = big numbers at the top of its page
     sections can hold:  text, points (a list), images, bars (a chart),
                         schedule (a timeline), decisions (a table),
                         clip (a video), link       */
  projects: [

    {
      id: "medellipse",
      title: "medellipse.",
      summary: "A medical supply carrier that runs on gravity instead of motors. I proposed the concept and captained the team that built the working prototype at Waterloo EngHacks.",
      role: "Concept and team captain",
      date: "March 2026",
      result: "Runner-up, Hardware division",
      cover: "images/medellipse-team.jpg",
      video: "images/medellipse-demo.mp4",
      videoPoster: "images/medellipse-demo.jpg",
      videoCaption: "The prototype carrying a payload from the raised table to the ground and back.",
      facts: [
        { value: "2nd", label: "in the Hardware division" },
        { value: "200+", label: "participants, all academic years" },
        { value: "0", label: "motors or batteries" }
      ],
      sections: [
        {
          title: "The problem",
          text: "Mountain camps and remote stations often need medical supplies moved between high and low ground, in places with little or no power. Ziplines and powered lifts can do it, but they take a lot of energy to run or to reset."
        },
        {
          title: "The idea",
          text: "We used an elliptical path with a counterbalanced centre of mass. The balance point sits close to one end of the ellipse, so gravity starts the motion and the counterweight keeps it stable the whole way.",
          points: [
            "Gravity drives the carrier between the raised point and the ground.",
            "The elliptical path holds on to momentum, so the motion stays smooth.",
            "The counterweight means a light push is enough to reset it for the next trip."
          ],
          images: [
            { src: "images/medellipse-test.jpg", caption: "Lining up a test run." },
            { src: "images/medellipse-planning.jpg", caption: "Working through the design as a team." }
          ]
        },
        {
          title: "From concept to prototype",
          text: "A hackathon is short, so we moved quickly from concept to a physical prototype, then tested and adjusted it on the workshop floor until the transfer was repeatable. I served as team captain.",
          images: [
            { src: "images/medellipse-lab.jpg", caption: "The team with the finished mechanism." }
          ]
        }
      ]
    },

    {
      id: "sortex",
      feature: true,
      title: "Sortex",
      summary: "An automated poker chip sorter. It feeds chips one at a time, reads their colour, and drops each one into the right stack while keeping count.",
      role: "Original concept, team design project",
      date: "April 2026",
      result: "VEX hardware, programmed in C++",
      cover: "images/sortex.jpg",
      video: "images/sortex-demo.mp4",
      videoPoster: "images/sortex-demo.jpg",
      videoShape: "1090 / 900",
      videoCaption: "Sortex releasing chips and routing each one by colour. Shown at 1.25x speed.",
      videoSound: true,
      facts: [
        { value: "3", label: "colours sorted and counted: red, green and blue" },
        { value: "1", label: "chip released at a time" },
        { value: "C++", label: "control program on the VEX brain" }
      ],
      sections: [
        {
          title: "The problem",
          text: "After a poker game the chips end up in one mixed pile, and sorting them by hand is slow. I proposed a machine that could do it quickly and reliably, and we developed the concept into a working prototype as a team.",
          images: [
            { src: "images/sortex.jpg", caption: "Feeder at the top, slides in the middle, one stack cup per colour." }
          ]
        },
        {
          title: "Feeding one chip at a time",
          text: "Everything after the feeder depends on chips arriving singly. If two drop together, one of them ends up in the wrong stack. The feeder holds chips in a curved channel under spring tension, and a motorized cam pushes out one per turn.",
          images: [
            { src: "images/sortex-cad.jpg", caption: "CAD model of the feeder, with the chip channel and cam." }
          ]
        },
        {
          title: "Sensing and sorting",
          text: "VEX sensors and motors handle the rest of the cycle.",
          points: [
            "A Touch LED starts and stops the machine.",
            "An optical sensor reads each chip as red, green or blue.",
            "The chip is routed down the slide for its colour and into its stack cup.",
            "The VEX screen shows the running count."
          ]
        },
        {
          title: "The control program",
          text: "The program is written in C++. It keeps sorting until it's stopped, the feeder runs out or a jam is detected. If a chip isn't recognized, it shows an error and waits, so someone can step in before it carries on.",
          images: [
            { src: "images/sortex-flowchart.svg", caption: "Program flow from start to finish.", wide: true }
          ]
        }
      ]
    },

    {
      id: "flexure-joint",
      inProgress: true,
      title: "3D flexure joint",
      summary: "A 3D-printed joint that pivots around a fixed point in space, with no bearings or sliding parts. I'm developing it toward a servo-driven tool for precise work.",
      role: "Individual project, in progress",
      date: "October 2026 to present",
      result: "Next step: servo control on two axes",
      cover: "images/flexure-print.jpg",
      sections: [
        {
          title: "How it moves",
          text: "A flexure joint moves by bending thin walls instead of sliding parts against each other, so there's no friction or play between parts. This one is made of nested triangular shells whose edges all point to a single spot outside the joint. Push on the open side and the tool rotates about that spot, so a large hand movement becomes a small, steady rotation at the tip.",
          uncropped: true,
          images: [
            { src: "images/flexure-cad.jpg", caption: "My SolidWorks model: three nested shells on a bolt-down base." },
            { src: "images/flexure-centre.jpg", caption: "The edges converge on the point the joint rotates about." }
          ]
        },
        {
          title: "Proving it in cardboard",
          text: "Before opening CAD I wanted to feel how the joint moved. I built the first version from a tissue box, electrical tape and sticky putty, which was enough to show the motion worked.",
          clip: {
            video: "images/flexure-cardboard.mp4",
            videoPoster: "images/flexure-cardboard-poster.jpg",
            videoCaption: "The first cardboard prototype.",
            videoShape: "9 / 10"
          }
        },
        {
          title: "Modelling and simulation",
          text: "I modelled the joint in SolidWorks and ran a static stress simulation to see how the shells deform and where stress builds up. The walls have to be thin enough to bend and still spring back.",
          clip: {
            video: "images/flexure-simulation.mp4",
            videoPoster: "images/flexure-simulation-poster.jpg",
            videoCaption: "Stress plot in SolidWorks, with the deformation exaggerated.",
            videoShape: "1080 / 900"
          }
        },
        {
          title: "Printing it",
          text: "The joint is 3D printed as one piece. It doesn't need a flexible filament: the walls are thin enough for a rigid plastic to flex.",
          images: [
            { src: "images/flexure-print.jpg", caption: "The printed joint, with a hex key standing in for a tool." }
          ]
        },
        {
          title: "Where I want to take it",
          text: "The next step is adding servo motors on the x and y axes so the joint can position a tool by itself. I'm exploring two directions:",
          points: [
            "Automated precision work with light loads, such as soldering circuit boards, or handling tasks in toxic or hot environments that aren't safe for people. Heat would call for a tougher material.",
            "A fully mechanical writing aid for people with hand tremors or tics, such as those caused by Parkinson's or Tourette's. The joint could reduce large, unsteady movements before they reach the pen."
          ]
        }
      ]
    },

    {
      id: "formula-electric",
      title: "Formula Electric chassis parts",
      summary: "Steel inserts, seatbelt mounts and carbon fibre pedals for Waterloo's electric race car.",
      role: "Design team member",
      date: "September 2025 to present",
      result: "",
      cover: "images/formula-insert.jpg",
      facts: [
        { value: "±0.1 mm", label: "tolerance held on a manual lathe" }
      ],
      sections: [
        {
          title: "Chassis inserts",
          text: "I machined steel inserts on a manual lathe and mill from the team's engineering drawings. They're welded into the front bulkhead and anti-intrusion plate as safety-critical mounting points.",
          images: [
            { src: "images/formula-insert.jpg", caption: "A finished insert." },
            { src: "images/formula-frame.jpg", caption: "The welded frame." }
          ]
        },
        {
          title: "Grounding without extra tabs",
          text: "The chassis needed electrical grounding points. Instead of welding on dedicated steel tabs, I redesigned the layout to reuse the existing rear support mounts. That saved mass and cleared space while keeping the grounding organized."
        },
        {
          title: "Pedals and seatbelt mounts",
          text: "I trimmed and sanded the carbon fibre pedals to fit, using vacuum extraction and a respirator to control the dust. I also cut and ground the hardened steel seatbelt mounts that were welded to the frame.",
          images: [
            { src: "images/formula-pedals.jpg", caption: "Carbon fibre pedals." },
            { src: "images/formula-mounts.jpg", caption: "Seatbelt mounts, ground to spec." }
          ]
        }
      ]
    },

    {
      id: "reverse-engineering",
      title: "Part to drawing to CAD",
      summary: "Measuring a real part with calipers, drafting it by hand, then modelling it in SolidWorks.",
      role: "Individual project",
      date: "Fall 2025",
      result: "",
      cover: "images/reverse-calipers.jpg",
      sections: [
        {
          title: "From the part to the model",
          text: "I measured every critical dimension with digital calipers and drafted the part by hand with section views. From those drawings I made an AutoCAD drawing and a SolidWorks model.",
          images: [
            { src: "images/reverse-calipers.jpg", caption: "Measuring the part." },
            { src: "images/reverse-sketch.jpg", caption: "The hand-drafted drawing." },
            { src: "images/reverse-autocad.jpg", caption: "Redrawn in AutoCAD." },
            { src: "images/reverse-model.jpg", caption: "The SolidWorks model." }
          ]
        }
      ]
    },

    /* A ready-made blank. Copy it, fill it in, and delete the hide line. */
    {
      hide: true,
      id: "new-project",
      title: "New project name",
      summary: "One sentence: what it is and what you did.",
      role: "Your role",
      date: "Month 2027",
      result: "Best result, or leave empty",
      cover: "images/photo-name.jpg",
      facts: [
        { value: "10%", label: "what the number means" }
      ],
      sections: [
        {
          title: "The problem",
          text: "What needed solving.",
          points: ["First point.", "Second point."],
          images: [
            { src: "images/photo-name.jpg", caption: "What the photo shows." }
          ]
        }
      ]
    }
  ],

  /* ---------- EXPERIENCE (newest first) ---------- */
  experience: [
    {
      role: "Jr. Factory Technician",
      place: "CiF Laboratory Solutions",
      link: "",
      date: "May to September 2026",
      text: "I ran the production of precision drawer components for laboratory cabinetry on my own, from engineering drawing and work order to finished, checked and documented parts, on schedule.",
      points: [
        "Operated TigerStop, grooving and CNC dovetail machines.",
        "Worked with experienced operators and supervisors to learn how a design choice plays out on the factory floor."
      ]
    },
    {
      role: "Chassis, UW Formula Electric",
      place: "University of Waterloo design team",
      link: "https://www.uwfsae.ca/",
      date: "September 2025 to present",
      text: "I machine safety-critical chassis parts to ±0.1 mm, and I redesigned the chassis grounding to save mass and space.",
      points: []
    },
    {
      role: "Martial Arts Instructor",
      place: "All Star Martial Arts World",
      link: "",
      date: "April 2022 to September 2025",
      text: "I taught Taekwondo, Muay Thai and boxing to classes of up to 40, from 3-year-olds up, specializing in kids with neurodivergence. The academy grew to over 450 students.",
      points: [
        "Three years of reading a room, adapting on the spot and keeping a group moving together."
      ]
    }
  ],

  /* ---------- ABOUT ---------- */
  /* Put **two stars** around words to make them bold */
  about: [
    "I like the stage where nothing is decided yet: a real problem, a blank page and a few people working out how it could be solved. That's where medellipse came from.",
    "I want to start my career in **design engineering** and grow into **managing engineering projects**, because I enjoy the **people side** as much as the technical side.",
    "My co-op at CiF Laboratory Solutions gave me a foundation in manufacturing and showed me how much a design decision matters once it reaches the shop floor.",
    "I'm most drawn to robotics, cars and aerospace, and I'm curious about plenty beyond them."
  ],

  skills: [
    { group: "Design", items: "SolidWorks, AutoCAD, GD&T, engineering drawings" },
    { group: "Making", items: "Manual lathe and mill, CNC dovetail, TigerStop, 3D printing, carbon fibre finishing" },
    { group: "Code", items: "C++, C, Python, MATLAB, VEX robotics" },
    { group: "Project tools", items: "MS Office, generative AI for planning and workflow" }
  ],

  education: [
    { title: "BASc, Mechanical Engineering", place: "University of Waterloo", date: "2025 to 2030", note: "President's Scholarship. Cumulative GPA 3.78." },
    { title: "Generative AI for Project Management", place: "SkillUp, Coursera", date: "September 2026", note: "" },
    { title: "Google AI Essentials", place: "Google", date: "2026", note: "" }
  ],

  /* ---------- BOTTOM OF THE PAGE ---------- */
  contactTitle: "Let's get in touch",
  contactText: "I'm always open to hearing about co-op opportunities, or talking through an interesting engineering problem."
};
