import {
  Button,
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  H1,
  H2,
  H3,
  Link,
  Pill,
  Row,
  Stack,
  Stat,
  Text,
  useCanvasState,
} from "cursor/canvas";

type Access = "open" | "library";

type Paper = {
  short: string;
  title: string;
  cite: string;
  access: Access;
  html: string;
  pdf?: string;
  file?: string;
  technique: string;
  learn: string;
  chemistry: string;
  skip: string;
};

const PAPERS: Paper[] = [
  {
    short: "1. Map",
    title: "Spent lithium battery recycling: traditional and innovative approaches",
    cite: "Lo Sardo, Cacciatore, Cappuccino, Aiello and Napoli. Processes, 2025, 13, 950.",
    access: "open",
    html: "https://www.mdpi.com/2227-9717/13/4/950",
    pdf: "https://www.mdpi.com/2227-9717/13/4/950/pdf",
    file: "papers/04-lo-sardo-2025-recycling-routes-review.pdf",
    technique: "The map of the plant. Discharge, shredding, black mass, then three exits: pyrometallurgy, hydrometallurgy, or direct recycling.",
    learn: "A cell is a roll of coated foils. Shredding and sieving strip the steel, plastic, copper and aluminium. What remains is black mass: cathode oxide plus graphite. It is a powder, not one chemical. A phone-battery lot and an NMC lot do not behave the same.",
    chemistry: "This review names the routes. It does not run a leach. Use it to see where each later paper sits. Pyrometallurgy melts the pack and loses lithium to slag. Hydrometallurgy dissolves the cathode and separates salts. Direct recycling tries to heal the cathode powder without dissolving it.",
    skip: "Skip the sections on new cell chemistries. You are learning the recycling plant, not how to invent a battery.",
  },
  {
    short: "2. Why cobalt sticks",
    title: "Cobalt recovery from lithium-ion battery recycling: a critical review",
    cite: "Botelho Junior, Stopic, Friedrich, Tenório and Espinosa. Metals, 2021, 11, 1999.",
    access: "open",
    html: "https://www.mdpi.com/2075-4701/11/12/1999",
    pdf: "https://www.mdpi.com/2075-4701/11/12/1999/pdf",
    file: "papers/05-cobalt-recovery-critical-review-2021.pdf",
    technique: "Why cobalt(III) in the cathode oxide does not dissolve in acid until a reductant converts it to cobalt(II). A table of acids and extractants other groups have used.",
    learn: "Cobalt pays for an NMC or LCO plant. The table of leach conditions is a menu of what other people tried. It is not a recipe for your lot.",
    chemistry: "In LiCoO2 the cobalt is cobalt(III). Sulphuric acid takes the lithium ion readily. The cobalt oxide stays put until hydrogen peroxide, or another reductant, lowers cobalt to cobalt(II), which forms cobalt sulphate. The same logic applies to nickel(III) and manganese(IV) in NMC.",
    skip: "Do not copy a row from their comparison table onto your black mass. Assays differ.",
  },
  {
    short: "3. The leach",
    title: "Recovery of cobalt, lithium and nickel by reducer-assisted leaching",
    cite: "Weronika Urbańska. Minerals, 2020, 10, 555.",
    access: "open",
    html: "https://www.mdpi.com/2075-163X/10/6/555",
    pdf: "https://www.mdpi.com/2075-163X/10/6/555/pdf",
    file: "papers/06-reducer-assisted-leaching-2020.pdf",
    technique: "One leach, three reductants. Sulphuric acid plus hydrogen peroxide, an organic acid that reduces as it dissolves, or acid with no reductant.",
    learn: "This is the experiment to copy in the first month, on your own black mass. Watch what happens to cobalt and nickel when the reductant is removed. Lithium will still come out.",
    chemistry: "The working equation for lithium cobalt oxide is 2 LiCoO2 + 3 H2SO4 + H2O2 → Li2SO4 + 2 CoSO4 + 4 H2O + O2. Hydrogen peroxide is consumed as the reductant and leaves as oxygen. An organic acid such as citric acid can play both roles: it protonates and it reduces. Without a reductant, cobalt recovery collapses and lithium recovery does not.",
    skip: "The organic-acid route is a research option. The plant you have modelled is the sulphuric acid plus peroxide leach.",
  },
  {
    short: "4. The separation",
    title: "Solvent extraction for 99.9% pure cobalt from spent laptop batteries",
    cite: "Pratima Meshram, Sami Virolainen, Abhilash and Tuomo Sainio. Metals, 2022, 12, 1056. CSIR-NML.",
    access: "open",
    html: "https://www.mdpi.com/2075-4701/12/6/1056",
    pdf: "https://www.mdpi.com/2075-4701/12/6/1056/pdf",
    file: "papers/02-meshram-2022-cobalt-sulfate-solvent-extraction.pdf",
    technique: "After the leach. D2EHPA takes manganese. Cyanex 272 takes cobalt away from nickel. Evaporation crystallises cobalt sulphate. Alkali precipitation fails.",
    learn: "This is the paper that matches a sulphate plant. Laptop cathode, 58% cobalt, leached in 2 M sulphuric acid with hydrogen peroxide. They report cobalt sulphate monohydrate at 99.9% purity. The feed is far richer in cobalt than a mixed Indian black mass.",
    chemistry: "Raising the pH with sodium hydroxide precipitates hydroxides together, because their solubilities overlap. Solvent extraction avoids that. The extractant is an organic acid in kerosene. At a set pH it swaps its hydrogen for one metal and carries that metal into the kerosene. D2EHPA, a phosphoric acid, takes manganese at lower pH. A little cobalt rides along and is scrubbed back with manganese sulphate solution. Cyanex 272, a phosphinic acid, then takes cobalt and leaves nickel in the water. Sulphuric acid strips the cobalt back out. Evaporation makes the salt. Lithium never enters the kerosene. It is precipitated last with sodium carbonate.",
    skip: "Do not treat 58% cobalt as your assay. Ask what iron, copper and aluminium do in a leaner NMC liquor. That is the next paper on the library list.",
  },
  {
    short: "5. Roasting",
    title: "Selective sulfation roasting of industrial LCO-rich black mass",
    cite: "Jayasree Biswas, Sofia Ulmala, Xingbang Wan, Jere Partinen, Mari Lundström and Ari Jokilaakso. Metals, 2023, 13, 358.",
    access: "open",
    html: "https://www.mdpi.com/2075-4701/13/2/358",
    pdf: "https://www.mdpi.com/2075-4701/13/2/358/pdf",
    file: "papers/03-biswas-2023-sulfation-roasting-lco-black-mass.pdf",
    technique: "A different front end. Sulphur dioxide and oxygen near 850°C turn lithium and cobalt into sulphates. Water dissolves them. Graphite left in the powder helps.",
    learn: "Industrial black mass, about 27% cobalt. Best case: 99.51% of the lithium and 61.21% of the cobalt. Leaving the graphite in more than tripled cobalt extraction versus burning it off first. This is not the acid plant. It is the warning that two lots of black mass are not the same chemical.",
    chemistry: "Sulphur dioxide plus oxygen converts the oxides to Li2SO4 and CoSO4. Those salts dissolve in water, so the leach is mild. Graphite reduces the oxide on the way to the sulphate, which is why cobalt recovery rises when the carbon stays in. Remove the carbon first and cobalt(III) is harder to sulphate. A later paper from the same author shows iron oxide in the lot can catalyse the same roast, so cobalt recovery swings from batch to batch.",
    skip: "Do not design the Hyderabad acid plant from this roast. Read it to see what graphite does, and to see that recovery is not a fixed percentage.",
  },
  {
    short: "6. Black mass",
    title: "From collection to black mass recovery",
    cite: "Madhushri Bhar, Shuvajit Ghosh, Satheesh Krishnamurthy, Y. Kaliprasad and Surendra K. Martha. RSC Sustainability, 2023, 1, 1150–1167. IIT Hyderabad.",
    access: "open",
    html: "https://doi.org/10.1039/D3SU00086A",
    technique: "How a spent cell becomes the powder a refinery buys. Collection, discharge, dismantling, crushing, sieving.",
    learn: "Written in Hyderabad. Read it before you argue with a shredder about what ‘black mass’ means. Discharge is a safety step. A charged cell in a shredder is a fire. Copper and aluminium foils are supposed to leave before the powder is sold. If they do not, they become the impurities in your sulphate.",
    chemistry: "Little solution chemistry. The useful part is physical. Thermal treatment burns binder and graphite and changes the cathode surface. Solvent washing of the electrode is another way to free the oxide. Either choice changes what your leach sees.",
    skip: "The publisher blocked a saved PDF. The page at the link is free. There is no file in the papers folder.",
  },
  {
    short: "7. Lithium hydroxide",
    title: "Recovery of lithium hydroxide from discarded lithium-ion batteries",
    cite: "Anoop S. Kumar, Dhvani Purohit, Priyadarshini Bais, S. Rajesh Kumar, R. Ratheesh and Ajay Kaushal, with others. Bulletin of Materials Science, 2025, 48:10. C-MET Hyderabad.",
    access: "open",
    html: "https://www.ias.ac.in/article/fulltext/boms/048/00/0010",
    pdf: "https://doi.org/10.1007/s12034-024-03356-4",
    technique: "Roast Hyderabad black mass, dissolve lithium in water as carbonate, then lime converts the carbonate to lithium hydroxide monohydrate.",
    learn: "They report lithium carbonate near 99%, then lithium hydroxide monohydrate at 99.8%. Read the impurity line. Calcium, aluminium, copper and iron together are 0.193%. That is what a buyer will argue about. Hydroxide is a second step, not a free upgrade of carbonate.",
    chemistry: "After a reductive roast, lithium is water-soluble and the transition metals are not, so water leaching is selective for lithium. Calcium hydroxide then converts dissolved lithium carbonate to lithium hydroxide and precipitates calcium carbonate: Li2CO3 + Ca(OH)2 → 2 LiOH + CaCO3. Any calcium that stays in the hydroxide fails a battery spec.",
    skip: "No PDF was saved. The Indian Academy of Sciences page is the full text. The Springer DOI may ask you to pay. Use the Academy link.",
  },
  {
    short: "8. First NML leach",
    title: "Recovery of lithium and cobalt from waste mobile-phone batteries",
    cite: "Manis Kumar Jha and co-authors. Waste Management, 2013.",
    access: "library",
    html: "https://pubmed.ncbi.nlm.nih.gov/23773705/",
    pdf: "https://doi.org/10.1016/j.wasman.2013.05.008",
    technique: "The original CSIR-NML leach. 2 M sulphuric acid, 5% hydrogen peroxide, 100 g of cathode per litre, 75°C, one hour.",
    learn: "99.1% lithium and 70% cobalt. The gap between those two numbers is the chemistry in paper 3. They fit the lithium rate to a chemical-reaction model and the cobalt rate to ash-layer diffusion. Cobalt is slower because the product layer gets in the way.",
    chemistry: "Same leach equation as paper 3, with measured kinetics. Solvent extraction is named as the next step and not fully run in this paper. Read it as the ancestor of the NML flowsheet, not as the finished separation.",
    skip: "The PubMed page has the abstract free. The Elsevier PDF is paid. Ask NML or an IIT library.",
  },
  {
    short: "9. Six metals",
    title: "Separation of iron, copper, nickel, lithium, cobalt and manganese from leach liquor",
    cite: "Rukshana Parween, Karina Rani, Rekha Panda, Ankur Sharma, Balram Ambade and Manis Kumar Jha. Separation and Purification Technology, 2025, 364, 132325.",
    access: "library",
    html: "https://doi.org/10.1016/j.seppur.2025.132325",
    technique: "The full separation after a real leach. Iron out by air. Copper with LIX 84IC. Cobalt and nickel with Ionquest 290. Manganese and lithium by precipitation.",
    learn: "This is the paper to request first from a library. The liquor was about 14.8 g/L nickel, 4.6 g/L cobalt and 2.9 g/L lithium. That is closer to NMC than Meshram’s 58% cobalt laptop powder.",
    chemistry: "Air sparging at pH 3.5 oxidises and precipitates iron. LIX 84IC, an oxime, takes copper at equilibrium pH about 3, in two stages. Ionquest 290, a phosphonic acid, takes cobalt near pH 5 and nickel near pH 7. Order matters. Take the easy, contaminating metals first. Manganese is then precipitated with sodium hydroxide near pH 11, and lithium with sodium carbonate near pH 12 at 90°C. Sodium from those reagents is the impurity you then have to keep out of the crystal.",
    skip: "Elsevier. No legal free PDF was available to save.",
  },
  {
    short: "10. Nickel sulphate",
    title: "Nickel from NMC leach liquor with Versatic 10, in a mixer-settler",
    cite: "Amit Barnwal and co-authors, with Martina Petraniková. Separation and Purification Technology, 2026.",
    access: "library",
    html: "https://doi.org/10.1016/j.seppur.2026.137059",
    technique: "Pilot solvent extraction. Versatic 10 in Isopar L, two mixer-settler stages, then evaporative crystallisation of nickel sulphate hexahydrate.",
    learn: "Real industrial NMC111 black mass, leached in 2 M sulphuric acid. Nickel extraction essentially complete. The crystal was 99.26% pure and they argue it is good enough for a precursor cathode. This is the closest published match to the nickel product in the Hyderabad model. Barnwal is now at IIT Hyderabad.",
    chemistry: "Versatic 10 is a carboxylic acid. It extracts nickel at higher pH, about 6.8, after manganese and cobalt have already been removed. Equilibrium was reached in about three minutes. Stripping used dilute sulphuric acid, 0.2 M. The hexahydrate was crystallised at 35°C under vacuum. If cobalt is still in the liquor, this extractant will not give you a clean nickel salt. The order of metals is the whole process.",
    skip: "Elsevier. Read the abstract on the DOI page, then request the PDF.",
  },
  {
    short: "11. Closed loop",
    title: "Mild-acid leach of black mass and regeneration of NMC622",
    cite: "Satyaswini Sahu, Mamata Mohapatra, Suddhasatwa Basu and co-authors. ACS Sustainable Chemistry & Engineering, 2026.",
    access: "library",
    html: "https://doi.org/10.1021/acssuschemeng.6c07076",
    technique: "A phosphorus oxoacid leach that uses the aluminium current collector already in the powder as the reductant. Metals come out as oxalates and are fired back into an NMC622 cathode.",
    learn: "About 94% nickel, 89% cobalt and 91% lithium. Oxalate yield above 98%. The rebuilt cathode delivered 131 mAh/g and kept 71% of that after 1,000 cycles. This shows a closed loop. It is not the sulphuric-acid plant.",
    chemistry: "Aluminium metal is a reductant. It dissolves and, as it does, it reduces cobalt and nickel so the mild acid can take them. That avoids buying hydrogen peroxide, and it avoids strong sulphuric acid. Oxalate precipitation then grabs nickel, cobalt and manganese together as a precursor salt. Lithium is handled separately and put back when the cathode is resynthesised. The product is a cathode powder, not three saleable sulphates.",
    skip: "ACS. Paid. Sahu finished this PhD at CSIR-IMMT in November 2025.",
  },
  {
    short: "12. Green solvent",
    title: "Selective recovery from end-of-life cells in a deep eutectic solvent",
    cite: "Shally Gupta, Kamal Kishore Pant and Glen Corder. Journal of Cleaner Production, 2024.",
    access: "library",
    html: "https://doi.org/10.1016/j.jclepro.2024.142624",
    technique: "Leaching in a deep eutectic solvent, then selective recovery without a conventional precipitant. A chemical-engineering comparison with mineral acids.",
    learn: "Gupta came from Tata’s research centre and is in a joint PhD at IIT Delhi and Queensland. Read this when you want to know what the ‘green solvent’ alternative actually changes. It does not replace the sulphate plant in year one.",
    chemistry: "A deep eutectic solvent is a mixture, often choline chloride plus an organic acid or alcohol, that melts below the melting point of either part. It can both dissolve and complex the metals. Selectivity comes from which metal the solvent holds and which one you can knock out of solution. The mineral-acid leach is harsher and better understood at plant scale. The eutectic is slower to scale and easier to argue on effluent.",
    skip: "Elsevier. Pair it later with her 2022 Chemical Engineering Journal paper on a closed loop, doi.org/10.1016/j.cej.2022.137397, and her 2025 paper on regenerating graphite, doi.org/10.1016/j.cej.2025.164728.",
  },
  {
    short: "13. No liquid out",
    title: "Room-temperature precipitation of every metal, with the liquor recycled",
    cite: "Nishu Choudhary, Hiren Jungi, Joyee Mitra, Alok Ranjan Paital and co-authors. Green Chemistry, 2025.",
    access: "library",
    html: "https://doi.org/10.1039/d5gc00054h",
    technique: "Precipitative separation of mixed-chemistry waste at room temperature, in a loop that returns the liquor instead of discharging it.",
    learn: "Read this for the effluent, not for the sulphate spec. A zero-liquid plant still has to put sodium, sulphate and iron somewhere. This group, at CSIR-CSMCRI, tried to make that loop the product. Jungi is a named inventor on their 2023 patent for the same idea.",
    chemistry: "Instead of solvent extraction at controlled pH, they precipitate the metals directly and regenerate the leaching medium. Mixed phone and NMC waste is the feed, which is what an Indian shredder actually delivers. The salts from a precipitation train are harder to keep at parts-per-million purity than salts from solvent extraction. That is the trade.",
    skip: "Royal Society of Chemistry. It may be open on the DOI page. If it asks for payment, use a library. Choudhary has since left for a postdoc in Dresden.",
  },
];

export default function ReadingList() {
  const [index, setIndex] = useCanvasState("paper", 0);
  const safe = Math.min(Math.max(index, 0), PAPERS.length - 1);
  const paper = PAPERS[safe];
  const openCount = PAPERS.filter((p) => p.access === "open").length;

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Read the chemistry, one paper at a time</H1>
        <Text tone="secondary">
          Seven papers are free in a browser. Five of those are also PDFs in
          the papers folder. Six more are the Indian experimental papers behind
          the plant. A library has to fetch those. The order is the order of
          the plant: powder, then why the metal dissolves, then the leach, then
          the separation.
        </Text>
      </Stack>

      <Row gap={16} wrap>
        <Stat value={`${safe + 1} of ${PAPERS.length}`} label="Paper in front of you" />
        <Stat value={String(openCount)} label="Free to open now" tone="success" />
        <Stat value={String(PAPERS.length - openCount)} label="Ask a library" tone="warning" />
      </Row>

      <Row gap={8} wrap>
        {PAPERS.map((p, i) => (
          <Pill key={p.short} active={i === safe} onClick={() => setIndex(i)}>
            {p.short}
          </Pill>
        ))}
      </Row>

      <Row gap={8}>
        <Button disabled={safe === 0} onClick={() => setIndex(safe - 1)}>
          Previous
        </Button>
        <Button
          variant="primary"
          disabled={safe === PAPERS.length - 1}
          onClick={() => setIndex(safe + 1)}
        >
          Next paper
        </Button>
      </Row>

      <Card>
        <CardHeader
          trailing={
            <Text size="small" tone="tertiary">
              {paper.access === "open" ? "Free" : "Library"}
            </Text>
          }
        >
          {paper.title}
        </CardHeader>
        <CardBody>
          <Stack gap={14}>
            <Text tone="secondary">{paper.cite}</Text>
            <Text weight="semibold">{paper.technique}</Text>
            <Row gap={16} wrap>
              <Link href={paper.html}>Open the paper</Link>
              {paper.pdf ? <Link href={paper.pdf}>PDF link</Link> : null}
            </Row>
            {paper.file ? (
              <Text size="small" tone="tertiary">
                Saved on disk as {paper.file}. Open that file from the papers folder if the browser is slow. The note in the same folder does not display the PDF.
              </Text>
            ) : (
              <Text size="small" tone="tertiary">
                Not saved in the papers folder. Use the link.
              </Text>
            )}
          </Stack>
        </CardBody>
      </Card>

      <Stack gap={6}>
        <H2>What to take from this one</H2>
        <Text>{paper.learn}</Text>
      </Stack>

      <Stack gap={6}>
        <H3>The chemistry</H3>
        <Text>{paper.chemistry}</Text>
      </Stack>

      <Callout tone={paper.access === "open" ? "info" : "warning"} title={paper.access === "open" ? "How to read it" : "This one is not free"}>
        {paper.skip}
      </Callout>

      <Divider />

      <Text size="small" tone="tertiary">
        After paper 7, the rest are paid. The DOI link is the request a library
        needs. Start that request with paper 9, the six-metal separation, and
        paper 10, the nickel sulphate crystallised from real NMC.
      </Text>
    </Stack>
  );
}
