import {
  Callout,
  Divider,
  H1,
  H2,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  useCanvasState,
} from "cursor/canvas";

type Band = "flowsheet" | "hyderabad" | "bench" | "later";
type Filter = "all" | Band;

type Person = {
  rank: number;
  name: string;
  role: string;
  where: string;
  canDo: string;
  proof: string;
  contact: string;
  constraint: string;
  bands: Band[];
};

/** Fit to a plant that buys black mass and sells nickel sulphate, cobalt sulphate and lithium carbonate. Not seniority. */
const PEOPLE: Person[] = [
  {
    rank: 1,
    name: "Kali Sanjay",
    role: "Chief Scientist, head of Hydro, Bio and Electrometallurgy, and the Centre of Excellence on Critical Minerals",
    where: "CSIR-IMMT, Bhubaneswar",
    canDo: "Owns a transferred lithium-cobalt process and writes basic engineering packages. Strongest person to turn a flowsheet into a plant.",
    proof: "May 2025 transfer of cobalt and lithium recovery from spent lithium-ion batteries to Excel Industries, and cobalt-nickel recovery to MIDHANI, Hyderabad. Bench route to lithium phosphate and a nickel-cobalt-manganese oxalate.",
    contact: "ksanjay@immt.res.in",
    constraint: "Fund a sponsored project through CSIR. Copy Abdul Rauf Sheik.",
    bands: ["flowsheet"],
  },
  {
    rank: 2,
    name: "Manis Kumar Jha",
    role: "Scientist-G, Metal Extraction and Recycling",
    where: "CSIR-NML, Jamshedpur",
    canDo: "Built the sulphuric-acid, solvent-extraction and salt flowsheet this plant assumes, and has licensed it.",
    proof: "2013 leach of phone cathode material: 99.1% lithium, 70% cobalt. 2025 paper separating iron, copper, nickel, lithium, cobalt and manganese from real leach liquor. NML technology note claims 96–99.9% pure salts on mixed chemistries. Several private licences, including Recyclib.",
    contact: "mkjha.nml@csir.res.in",
    constraint: "Pay NML, not the scientist. Name Rukshana Parween on the bench.",
    bands: ["flowsheet"],
  },
  {
    rank: 3,
    name: "Abdul Rauf Sheik",
    role: "Scientist-E, chemical engineer. Solvent extraction, scale-up, techno-economics",
    where: "CSIR-IMMT, Bhubaneswar",
    canDo: "Turns a beaker result into a basic engineering package, a mass balance and a cost.",
    proof: "Worked on the Excel Industries lithium-cobalt project and a Renault-Nissan battery project. Basic engineering for electrolytic manganese dioxide. Microreactors and mixer-settlers.",
    contact: "abdul@immt.res.in",
    constraint: "Approach with Kali Sanjay. He is the engineer on the same flowsheet, not a second process.",
    bands: ["flowsheet"],
  },
  {
    rank: 4,
    name: "Pratima Meshram",
    role: "Scientist-F. Solvent extraction, ion exchange, battery recycling",
    where: "CSIR-NML, Jamshedpur",
    canDo: "Separates a cobalt-rich leach liquor into a saleable cobalt sulphate. The open paper that matches the product spec.",
    proof: "Metals, 2022: laptop cathode, 58% cobalt, 2 M sulphuric acid plus peroxide. Precipitation failed. D2EHPA and Cyanex 272 gave cobalt sulphate monohydrate reported at 99.9% purity.",
    contact: "pratima.nml@csir.res.in",
    constraint: "Write to her and to Jha together. One NML project, not two competing flowsheets.",
    bands: ["flowsheet"],
  },
  {
    rank: 5,
    name: "Amit Barnwal",
    role: "Assistant Professor, Materials Science and Metallurgical Engineering. Joined March 2026",
    where: "IIT Hyderabad, Kandi",
    canDo: "Closest technical match in the city: nickel sulphate from real NMC leach liquor, at mixer-settler scale.",
    proof: "Separation and Purification Technology, 2026: nickel sulphate hexahydrate at 99.26% from industrial NMC111, Versatic 10, two-stage mixer-settler. Earlier C-MET papers on lithium, cobalt and graphite from LCO black mass. IIT Hyderabad: patented process taken to demonstration scale and transferred to more than one Indian recycler.",
    contact: "amit.barnwal@msme.iith.ac.in",
    constraint: "His IIT lab is new. Fund a defined campaign. Do not ask him to deliver the 1,000 tpa engineering package alone.",
    bands: ["flowsheet", "hyderabad"],
  },
  {
    rank: 6,
    name: "Ajay Kaushal",
    role: "Scientist, lithium-ion battery recycling",
    where: "C-MET Hyderabad, Centre of Excellence on E-waste",
    canDo: "Sets the lithium-salt specification on black mass already processed in Hyderabad.",
    proof: "Corresponding author, Bulletin of Materials Science, 2025: lithium carbonate near 99%, then lithium hydroxide monohydrate reported at 99.8%. Impurities measured: calcium, aluminium, copper, iron, together 0.193%.",
    contact: "ajay.kaushal@cmet.gov.in. Copy R. Ratheesh, ratheesh@cmet.gov.in",
    constraint: "Lithium product and effluent. Not the nickel-cobalt solvent-extraction train.",
    bands: ["hyderabad"],
  },
  {
    rank: 7,
    name: "S. Rajesh Kumar",
    role: "Scientist and coordinator, PCB and lithium-ion battery work",
    where: "C-MET Hyderabad",
    canDo: "Institutional door for a Hyderabad black-mass campaign beside Kaushal.",
    proof: "Co-author on the lithium hydroxide paper and on Barnwal’s C-MET lithium, cobalt and graphite papers.",
    contact: "rajesh@cmet.gov.in",
    constraint: "Write one C-MET scope to Kaushal and Rajesh Kumar. Do not open two projects.",
    bands: ["hyderabad"],
  },
  {
    rank: 8,
    name: "Rukshana Parween",
    role: "Senior Research Fellow",
    where: "CSIR-NML with NIT Jamshedpur",
    canDo: "Has already run the six-metal separation the plant needs. Best enrolled experimentalist on this flowsheet.",
    proof: "First author, Separation and Purification Technology, 2025, vol. 364, 132325: iron precipitation, LIX 84IC for copper, Ionquest 290 for cobalt and nickel, then manganese and lithium. Also first author on electric-vehicle leach kinetics, Minerals Engineering, 2025.",
    contact: "Through Manis Kumar Jha, mkjha.nml@csir.res.in",
    constraint: "Still a fellow. The contract is with NML. She cannot take this as a private job.",
    bands: ["bench"],
  },
  {
    rank: 9,
    name: "Satyaswini Sahu",
    role: "PhD completed 18 November 2025. About five years on spent lithium-ion batteries at IMMT",
    where: "CSIR-IMMT, Bhubaneswar. May now be free to move",
    canDo: "Takes messy black mass through to a solid product and tests that product in a cell. Best person to hire onto the Hyderabad bench if she has not taken a job.",
    proof: "First author, ACS Sustainable Chemistry & Engineering, 2026: mild phosphorus-acid leach using the aluminium current collector as reductant. About 94% nickel, 89% cobalt, 91% lithium. Oxalates above 98% yield, regenerated NMC622, 131 mAh/g, 71% capacity after 1,000 cycles.",
    contact: "Through Mamata Mohapatra at CSIR-IMMT. No public personal email.",
    constraint: "Her route avoided strong sulphuric acid. Hire her to run your feed, not to copy her solvent.",
    bands: ["bench"],
  },
  {
    rank: 10,
    name: "Shally Gupta",
    role: "Joint PhD candidate, chemical engineer. Four years at Tata Research Development and Design Centre before the PhD",
    where: "University of Queensland and IIT Delhi",
    canDo: "Designs a closed mass balance, compares routes, and regenerates the graphite.",
    proof: "First author: Chemical Engineering Journal, 2022, closed-loop recovery from industrial end-of-life cells. Journal of Cleaner Production, 2024, selective recovery in a deep eutectic solvent. Chemical Engineering Journal, 2025, anode graphite regeneration.",
    contact: "shally.gupta@uq.edu.au. Contract through Kamal Kishore Pant at IIT Delhi.",
    constraint: "Degree not finished. Do not hire her out of the joint PhD.",
    bands: ["bench"],
  },
  {
    rank: 11,
    name: "Jayasree Biswas",
    role: "Assistant Professor, Metallurgical Engineering and Materials Science, since February 2024",
    where: "IIT Bombay",
    canDo: "Selective lithium from industrial LCO black mass by roasting, then water leaching. Also the person who has shown that two black-mass batches do not behave the same.",
    proof: "Metals, 2023: 99.51% lithium and 61.21% cobalt from industrial LCO-rich black mass. Graphite left in the powder more than tripled cobalt extraction. JOM, 2025: cobalt recovery swung between batches because iron oxide catalysed the roast.",
    contact: "biswasj@iitb.ac.in",
    constraint: "A roasting route, not the sulphuric leach and solvent extraction plant. Use her as the second process and as the batch-variability warning.",
    bands: ["later"],
  },
  {
    rank: 12,
    name: "Hiren Jungi",
    role: "CSIR Senior Research Fellow, PhD under way since 2021",
    where: "CSIR-CSMCRI, Bhavnagar. Supervisor Joyee Mitra",
    canDo: "Mixed-chemistry feed and a zero-discharge effluent loop. The chemist to ask when the wastewater, not the salt, is the problem.",
    proof: "Named inventor on a 2023 patent for zero-discharge hydrometallurgical recovery from spent lithium-ion batteries. Co-author, Green Chemistry, 2025: room-temperature precipitation of the metals from mixed chemistries. First author, Batteries & Supercaps, 2024, biomass leaching.",
    contact: "Through Joyee Mitra, Inorganic Materials and Catalysis, CSIR-CSMCRI. Fellowship record runs to August 2026.",
    constraint: "Still enrolled. Room-temperature precipitation, not a sulphate refinery.",
    bands: ["bench"],
  },
  {
    rank: 13,
    name: "Gande Vamsi Vikram",
    role: "Assistant Professor, Chemical Engineering",
    where: "IIT Hyderabad",
    canDo: "Local chemical engineer with a live industry grant on lithium, cobalt and nickel recovery.",
    proof: "Department project list: Ministry of Mines and Hindalco, started 2025, recover lithium, cobalt and nickel from spent lithium-ion batteries, with Narasimha Mangadoddy. Published direction is deep-eutectic-solvent leaching with ultrasound.",
    contact: "Faculty page che.iith.ac.in/people/faculty/vamsigande. No email verified.",
    constraint: "No published salt purity. A second process option on the same campus as Barnwal, not the designer of the first refinery.",
    bands: ["hyderabad"],
  },
  {
    rank: 14,
    name: "Mamata Mohapatra",
    role: "Scientist, AcSIR supervisor of Satyaswini Sahu, with Suddhasatwa Basu",
    where: "CSIR-IMMT, Bhubaneswar",
    canDo: "Directs the only group in this list that took black mass to a regenerated cathode and cycled it.",
    proof: "Corresponding author on Sahu’s 2024 and 2026 papers. IMMT notice of 18 November 2025 confirms the PhD.",
    contact: "CSIR-IMMT Hydro, Bio and Electrometallurgy. No email verified here.",
    constraint: "Approach her to learn whether Sahu is free, and for a regeneration route. Not the sulphuric-acid plant owner. That is Kali Sanjay, in the same institute.",
    bands: ["later"],
  },
  {
    rank: 15,
    name: "Nikhil Dhawan",
    role: "Professor, Metallurgical and Materials Engineering. Associate Editor, Journal of Sustainable Metallurgy",
    where: "IIT Roorkee",
    canDo: "Scientific advisor on mineral processing and e-waste. Barnwal’s doctoral advisor.",
    proof: "Lithium-ion recycling projects since 2018, including microwave processing, funded by the education and environment ministries. His scholar Ganesh Shanker Bhandari publishes hydrogen reduction of LCO and NMC.",
    contact: "nikhil.dhawan@mt.iitr.ac.in",
    constraint: "Reduction and physical processing, not a licensed salt plant. Advisory board, not the first contract.",
    bands: ["later"],
  },
  {
    rank: 16,
    name: "Nitin Muralidharan",
    role: "Assistant Professor, Chemical Engineering, since April 2023. Former Oak Ridge staff scientist",
    where: "IIT Madras",
    canDo: "Later, cleaner chemistry: deep eutectic solvents, direct recycling, electrochemical lithium.",
    proof: "EMERGE group. SustainX 2026 abstracts, not yet journal papers: about 99% lithium, nickel and manganese from NMC black mass in a ternary deep eutectic solvent, and over 90% selective lithium from LFP by a polyol route.",
    contact: "muralidharan@iitm.ac.in",
    constraint: "Do not design the first plant on conference abstracts.",
    bands: ["later"],
  },
  {
    rank: 17,
    name: "Vivek Verma",
    role: "Assistant Professor, Sustainable Energy Engineering, joined 2025",
    where: "IIT Kanpur",
    canDo: "Tests whether a sulphate is good enough to resynthesize a cathode.",
    proof: "PhD at NTU Singapore, then the SCARCE circular-economy lab. Faculty page: fast crystallization of nickel, manganese and cobalt as mixed sulphates from spent lithium-ion batteries.",
    contact: "vermav@iitk.ac.in",
    constraint: "New group. Call him after someone has made a salt, to see if a buyer will take it.",
    bands: ["later"],
  },
  {
    rank: 18,
    name: "S. Natarajan",
    role: "Scientist-C",
    where: "CSIR-CECRI, Karaikudi",
    canDo: "Direct recycling and regenerating cathode powder, plus graphite turned into carbon materials.",
    proof: "Ongoing Anusandhan National Research Foundation project on electro-assisted leaching of black mass.",
    contact: "snatarajan.cecri@csir.res.in",
    constraint: "Early career. A second product line, after the salts exist.",
    bands: ["later"],
  },
  {
    rank: 19,
    name: "C. Naveen Kumar",
    role: "Scientist-F, head of Electroplating and Electrometallurgy",
    where: "CSIR-CECRI, Karaikudi",
    canDo: "Electrowinning metal from solution, if the plant later sells metal instead of salts.",
    proof: "Institute profile lists lithium-ion battery recycling, critical-metal extraction and electrowinning.",
    contact: "cnaveen.cecri@csir.res.in",
    constraint: "A different plant from the sulphate and carbonate refinery.",
    bands: ["later"],
  },
  {
    rank: 20,
    name: "Sayan Khamaru",
    role: "PhD scholar, Chemistry, since August 2023. Surendra K. Martha’s lab",
    where: "IIT Hyderabad",
    canDo: "The enrolled Hyderabad scholar who has finished a piece of recycling work. His piece is graphite, which this model prices at zero.",
    proof: "First author, Advanced Energy Materials, 2025: spent graphite regenerated in a reactor he designed, then tested as an anode. Research excellence award, IIT Hyderabad, 2026. Co-author of a 2026 review on recycling quality at gigafactory scale.",
    contact: "cy23resch12004@iith.ac.in. Copy Surendra K. Martha, martha@chy.iith.ac.in, and Amit Barnwal.",
    constraint: "No nickel or cobalt separation. Fund him through Martha for the graphite residue, with Barnwal on the metals.",
    bands: ["hyderabad", "bench"],
  },
  {
    rank: 21,
    name: "Vivek Vishwakarma",
    role: "PhD scholar. Topic on the lab page: recycling of spent lithium-ion battery cathodes",
    where: "IIT Hyderabad, Martha lab",
    canDo: "The local scholar whose stated subject is the cathode. No paper found, so this is potential, not proof.",
    proof: "Listed on the current members page of Martha’s lab. MSc, University of Allahabad. UGC NET, 2022.",
    contact: "Lab page lists cy23resch01009@iith.ac.in. Copy martha@chy.iith.ac.in",
    constraint: "Give him a 90-day assay only if Barnwal or Jha sets the method. He has not published a flowsheet.",
    bands: ["hyderabad", "bench"],
  },
  {
    rank: 22,
    name: "Ganesh Shanker Bhandari",
    role: "PhD scholar on lithium-ion recycling since January 2022",
    where: "IIT Roorkee, with Nikhil Dhawan",
    canDo: "Hydrogen reduction of spent cathode, then metal recovery. A different unit operation from leaching.",
    proof: "First author, Energy & Fuels, 2022, hydrogen reduction of LCO. Process Safety and Environmental Protection, 2023, hydrogen reduction of NMC.",
    contact: "Through nikhil.dhawan@mt.iitr.ac.in",
    constraint: "Still enrolled. Not the sulphuric-acid plant.",
    bands: ["bench"],
  },
  {
    rank: 23,
    name: "Karina Rani",
    role: "Project associate since 2023. MSc organic chemistry",
    where: "CSIR-NML, Jamshedpur",
    canDo: "Second pair of hands on the Jha separation papers. Not the person who owns the method.",
    proof: "Co-author with Parween on the 2025 separation paper and the leach-kinetics paper.",
    contact: "Through mkjha.nml@csir.res.in",
    constraint: "Name her beside Parween. Do not make her the lead.",
    bands: ["bench"],
  },
  {
    rank: 24,
    name: "Pushpa Gautam",
    role: "Postdoctoral fellow since July 2024",
    where: "IIT Bombay, Biswas lab",
    canDo: "Metallurgist now assigned to battery recycling. Her own PhD was copper from printed-circuit boards.",
    proof: "Lab page lists battery recycling and PCB recycling. No first-author lithium-salt paper found. She convened the October 2024 IIT Bombay recycling seminar.",
    contact: "Through biswasj@iitb.ac.in",
    constraint: "Use her only if you fund Biswas.",
    bands: ["later"],
  },
  {
    rank: 25,
    name: "Amrit Kumar Mallik",
    role: "Project staff since July 2025. M.Tech, IIT Jodhpur",
    where: "IIT Bombay, Biswas lab",
    canDo: "Bench staff hired for the battery-recycling project. Too new to lead.",
    proof: "Named on the lab members page under battery recycling. No paper found.",
    contact: "Through biswasj@iitb.ac.in",
    constraint: "Not a principal investigator.",
    bands: ["later"],
  },
  {
    rank: 26,
    name: "Dhvani Purohit",
    role: "Former junior research fellow, C-MET, July 2023 to June 2024. M.Tech in e-waste, IIT Hyderabad, 2021–2023",
    where: "Was in Hyderabad. Now in Mumbai",
    canDo: "Has already treated the acidic effluent from lithium-ion recycling against pollution-board limits.",
    proof: "Co-author of the C-MET lithium hydroxide paper. International Journal of Mineral Processing and Extractive Metallurgy, 2025: treatment of acidic effluent from lithium-ion battery recycling.",
    contact: "No institutional email. She has left C-MET.",
    constraint: "A former bench scientist, not a current student. Useful if you are hiring an effluent lead.",
    bands: ["later"],
  },
  {
    rank: 27,
    name: "Anoop S. Kumar",
    role: "Former junior research fellow, C-MET Hyderabad, June 2023 to January 2025. Now a doctoral student",
    where: "Was in Hyderabad. Now BITS Pilani and RMIT Melbourne",
    canDo: "Ran the Hyderabad black-mass campaign that produced the lithium hydroxide. Now working on life-cycle assessment of metal recovery, not on a plant.",
    proof: "First author of the Bulletin of Materials Science lithium hydroxide paper.",
    contact: "No current Hyderabad email verified.",
    constraint: "Do not build the collaboration around someone who has left the lab.",
    bands: ["later"],
  },
  {
    rank: 28,
    name: "Priyadarshini Bais",
    role: "Former technical assistant, C-MET Hyderabad, 2021–2023. Now operations head",
    where: "Was in Hyderabad. Now BESA Lithium Batteries, Pune",
    canDo: "Has operated lithium-ion recycling after the C-MET bench, including the papers with Barnwal.",
    proof: "Co-author, JOM, 2023, selective lithium. Mining, Metallurgy & Exploration, 2024, lithium, cobalt and graphite from LCO black mass.",
    contact: "No institutional email. She is in industry in Pune.",
    constraint: "An operator who already left the research bench. Approach for practice, not for a PhD project.",
    bands: ["later"],
  },
];

const TONE: Record<Band, "success" | "info" | "warning" | "neutral"> = {
  flowsheet: "success",
  hyderabad: "info",
  bench: "warning",
  later: "neutral",
};

export default function WhoToApproach() {
  const [filter, setFilter] = useCanvasState<Filter>("filter", "all");
  const shown = PEOPLE.filter((p) => filter === "all" || p.bands.includes(filter));

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Who to approach, ranked for this plant</H1>
        <Text tone="secondary">
          A Hyderabad refinery that buys black mass and sells nickel sulphate,
          cobalt sulphate and lithium carbonate. Rank is capability to do that
          job. A senior title does not raise someone. A scholar who has already
          separated the metals outranks a professor who has not.
        </Text>
      </Stack>

      <Callout tone="warning" title="Write to four people this week">
        Kali Sanjay at IMMT for the engineering package. Manis Kumar Jha and
        Pratima Meshram at NML for the sulphuric-acid separation, with Rukshana
        Parween named on the bench. Amit Barnwal at IIT Hyderabad for the local
        nickel-sulphate campaign. Ajay Kaushal at C-MET for the lithium-salt
        spec on Hyderabad black mass. Send all four the same feed, one NMC lot
        and one LCO lot, and the same impurity list: iron, aluminium, copper.
      </Callout>

      <Row gap={16} wrap>
        <Stat value="5" label="Have published or transferred a salt flowsheet" tone="success" />
        <Stat value="6" label="In Hyderabad and still on this problem" tone="info" />
        <Stat value="6" label="Enrolled. Fund the institute, not the person" tone="warning" />
        <Stat value={String(shown.length)} label="Showing in the table" />
      </Row>

      <Row gap={8} wrap>
        <Pill active={filter === "all"} onClick={() => setFilter("all")}>
          All 28
        </Pill>
        <Pill active={filter === "flowsheet"} onClick={() => setFilter("flowsheet")}>
          Salt flowsheet
        </Pill>
        <Pill active={filter === "hyderabad"} onClick={() => setFilter("hyderabad")}>
          In Hyderabad now
        </Pill>
        <Pill active={filter === "bench"} onClick={() => setFilter("bench")}>
          Bench scholars
        </Pill>
        <Pill active={filter === "later"} onClick={() => setFilter("later")}>
          Later or already left
        </Pill>
      </Row>

      <Stack gap={8}>
        <H2>Ranked list</H2>
        <Text size="small" tone="tertiary">
          Green is a person who has a salt flowsheet. Blue is in Hyderabad now.
          Amber is an enrolled scholar: the cheque goes to the institute. Grey
          is a later route, an advisor, or someone who has left the lab.
          Sources are institute pages, the journal papers named in the proof
          column, and the CSIR-IMMT technology transfer of 13 May 2025.
          Compiled 16 December 2026.
        </Text>
        <Table
          headers={["Rank", "Person", "Where", "What they can do", "Proof", "Contact", "Constraint"]}
          columnAlign={["right", "left", "left", "left", "left", "left", "left"]}
          striped
          stickyHeader
          rowTone={shown.map((p) =>
            p.bands.includes("flowsheet")
              ? TONE.flowsheet
              : p.bands.includes("hyderabad")
                ? TONE.hyderabad
                : p.bands.includes("bench")
                  ? TONE.bench
                  : TONE.later,
          )}
          rows={shown.map((p) => [
            String(p.rank),
            `${p.name}. ${p.role}`,
            p.where,
            p.canDo,
            p.proof,
            p.contact,
            p.constraint,
          ])}
        />
      </Stack>

      <Divider />

      <Stack gap={6}>
        <H2>How the top of the list was cut</H2>
        <Text>
          Sanjay has handed a lithium-cobalt process to industry and already
          works with MIDHANI in Hyderabad, so he is first for building the
          plant. Jha and Meshram have the published sulphuric-acid separation
          into individual salts, which is the chemistry in the model. Sheik is
          the engineer who prices and scales that chemistry. Barnwal is fifth
          because he has crystallised nickel sulphate from real NMC at
          mixer-settler scale and he is in Hyderabad, and because his own
          laboratory there is only a few months old. Everyone below them is
          either on a different route, still inside a degree, or no longer in
          the lab.
        </Text>
        <Text size="small" tone="tertiary">
          NIT Warangal, the University of Hyderabad and ARCI had no named
          student on this flowsheet, so they are not in the table. Anjana P. A.
          at NIT Warangal advertised a fellow in November 2025 to turn spent
          cathode into a pollution-control catalyst. That is a different product.
        </Text>
      </Stack>
    </Stack>
  );
}
