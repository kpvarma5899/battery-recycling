import {
  BarChart,
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  useCanvasState,
} from "cursor/canvas";

/** 1,000 tpa of black mass, not of whole batteries. */
const NAMEPLATE_TPA = 1000;
const USD = 85;
const LI2CO3_RS = 11.758 * USD;
const NISO4_RS = 3.618 * USD;
const COSO4_RS = 10.314 * USD;
const MN_RS = 181;
const LI_IN_CARBONATE = 0.188;
const NI_IN_SULPHATE = 0.223;
const CO_IN_SULPHATE = 0.21;

type Chem = "nmc" | "lco" | "lfp";
type Buy = 200 | 350 | 450 | 600;
type Real = 70 | 85 | 100;
type Conv = 25 | 50 | 80;
type Util = 50 | 70 | 90;
type Capex = 40 | 100 | 210;
type Sheet = "salts" | "path" | "fund" | "pilot";
type EprMode = "none" | "floor" | "scarce" | "ceiling";

const ASSAY: Record<Chem, { li: number; ni: number; co: number; mn: number; label: string }> = {
  nmc: { li: 0.04, ni: 0.1, co: 0.08, mn: 0.05, label: "NMC" },
  lco: { li: 0.06, ni: 0.01, co: 0.18, mn: 0, label: "LCO" },
  lfp: { li: 0.04, ni: 0, co: 0, mn: 0, label: "LFP" },
};

function cr(rupees: number): string {
  const v = rupees / 1e7;
  const sign = v < 0 ? "−" : "";
  return `${sign}₹${Math.abs(v).toFixed(1)} cr`;
}

function inr(n: number): string {
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

/** Full China-price revenue per kg of black mass, before a grade discount. */
function revenuePerKg(chem: Chem): { li: number; ni: number; co: number; mn: number; total: number } {
  const a = ASSAY[chem];
  const li = ((a.li * 0.9) / LI_IN_CARBONATE) * LI2CO3_RS;
  const ni = ((a.ni * 0.99) / NI_IN_SULPHATE) * NISO4_RS;
  const co = ((a.co * 0.99) / CO_IN_SULPHATE) * COSO4_RS;
  const mn = a.mn * 0.95 * MN_RS;
  return { li, ni, co, mn, total: li + ni + co + mn };
}

export default function HydrometSaltsPlan() {
  const [sheet, setSheet] = useCanvasState<Sheet>("sheet", "salts");
  const nmc = revenuePerKg("nmc");
  const lco = revenuePerKg("lco");
  const lfp = revenuePerKg("lfp");

  return (
    <Stack gap={28}>
      <Stack gap={8}>
        <H1>Hydromet plant: black mass to nickel, cobalt and lithium salts</H1>
        <Row gap={8} wrap>
          <Pill active={sheet === "salts"} onClick={() => setSheet("salts")}>
            Hydromet salts
          </Pill>
          <Pill active={sheet === "path"} onClick={() => setSheet("path")}>
            Hyderabad profit path
          </Pill>
          <Pill active={sheet === "fund"} onClick={() => setSheet("fund")}>
            Funding plan
          </Pill>
          <Pill active={sheet === "pilot"} onClick={() => setSheet("pilot")}>
            Pilot plant
          </Pill>
        </Row>
        <Text tone="secondary">
          A Hyderabad refinery that buys black mass and sells salts. Separate
          from the mechanical shredding plan. Prices are Shanghai Metals Market
          on 3 December 2026, converted at ₹85 per dollar, the rate used by
          CSEP. Assays are mid-points of published ranges, not a lot certificate.
        </Text>
      </Stack>

      {sheet === "path" ? (
        <ProfitPathBody />
      ) : sheet === "fund" ? (
        <FundingBody />
      ) : sheet === "pilot" ? (
        <PilotBody />
      ) : (
      <Stack gap={28}>
      <Callout tone="warning" title="Profitable on cobalt-bearing black mass. Not on LFP.">
        One kilogram of NMC black mass, at the base assay below, holds about ₹669
        of lithium carbonate, nickel sulphate, cobalt sulphate and manganese at
        full China prices. After ₹50/kg for reagents, power, labour and effluent,
        the cash spread stays positive until the buy price reaches about ₹619/kg.
        Indian NMC quotes sit at ₹200–350/kg, and a November 2025 trader quote
        was ₹450–600/kg. LFP holds about ₹191/kg, almost all lithium, against a
        market of ₹80–130/kg, so the spread disappears once conversion and a
        grade discount are included. Cobalt is the profit. Lithium carbonate at
        $11,758 a tonne does not carry the plant.
      </Callout>

      <Grid columns={4} gap={16}>
        <Stat value={inr(nmc.total)} label="NMC salt value per kg, full price" tone="success" />
        <Stat value={inr(lco.total)} label="LCO salt value per kg, full price" tone="success" />
        <Stat value={inr(lfp.total)} label="LFP salt value per kg, full price" tone="danger" />
        <Stat value="₹25 cr" label="Mines subsidy cap, new company" tone="warning" />
      </Grid>

      <Stack gap={8}>
        <H2>What each element is worth</H2>
        <Text>
          Recovery used here is the CSEP benchmark for hydrometallurgy: lithium
          90%, nickel 99%, cobalt 99%, manganese 95%. Lithium is valued as
          battery-grade carbonate ($11,758/t). Nickel and cobalt are valued as
          the sulphate salts SMM actually quotes ($3,618/t and $10,314/t), not as
          LME metal. A first plant that misses 99% purity will not get these
          prices. Graphite is 15–25% of black mass and is left at zero until a
          buyer accepts the anode spec.
        </Text>
        <H3>Salt revenue in each kilogram of black mass, at full December 2026 prices</H3>
        <BarChart
          categories={["Lithium carbonate", "Nickel sulphate", "Cobalt sulphate", "Manganese"]}
          series={[
            { name: "NMC, ₹/kg of black mass", data: [Math.round(nmc.li), Math.round(nmc.ni), Math.round(nmc.co), Math.round(nmc.mn)] },
            { name: "LCO, ₹/kg of black mass", data: [Math.round(lco.li), Math.round(lco.ni), Math.round(lco.co), Math.round(lco.mn)] },
            { name: "LFP, ₹/kg of black mass", data: [Math.round(lfp.li), Math.round(lfp.ni), Math.round(lfp.co), Math.round(lfp.mn)], tone: "warning" },
          ]}
          valuePrefix="₹"
          height={260}
          showValues
        />
        <Text size="small" tone="tertiary">
          Base assays, share of black-mass weight: NMC lithium 4%, nickel 10%,
          cobalt 8%, manganese 5%. LCO lithium 6%, cobalt 18%, nickel 1%. LFP
          lithium 4% and no nickel or cobalt. Ranges behind these mid-points are
          RecycleKaro’s published bands (NMC lithium 2–6%, nickel 5–15%, cobalt
          5–20%). Source of salt prices: SMM spot, 3 December 2026. Manganese
          uses the CSEP / IMF metal price of ₹181/kg, because sulphate was not on
          that SMM board.
        </Text>
        <Table
          headers={["Element", "Leaves the plant as", "Price used", "Role in the P&L"]}
          striped
          rows={[
            ["Lithium", "Lithium carbonate", "$11,758/t, about ₹999/kg", "Real, and too small to pay for the plant on its own"],
            ["Nickel", "Nickel sulphate", "$3,618/t of salt, about ₹308/kg", "Second metal in NMC. Thin in phone-battery LCO"],
            ["Cobalt", "Cobalt sulphate", "$10,314/t of salt, about ₹877/kg", "The margin. This is why LCO and NMC work and LFP does not"],
            ["Manganese", "Manganese salt, valued here as metal", "₹181/kg of metal", "Recover it to hit the yield rule. Do not underwrite the loan on it"],
            ["Copper", "Cathode or salt, if the assay shows it", "Not in the base case", "Often already removed before black mass is sold"],
            ["Graphite and iron", "Residue or a later product", "Zero", "LFP’s iron and phosphate stay in this row"],
          ]}
        />
      </Stack>

      <Economics />

      <Stack gap={8}>
        <H2>Plant size and what it costs</H2>
        <Text>
          Start at 1,000 tonnes a year of black mass. That is already large
          against India’s formal stream: NITI’s January 2026 paper expected only
          5,040 tonnes of lithium batteries through formal recycling in 2025,
          which is on the order of 2,000 tonnes of black mass for the whole
          country. A 1,000 tonne refinery is half of that. A 5,000 tonne refinery
          is a second decision, after the first line has held purity and the
          purchase contracts are signed.
        </Text>
        <Table
          headers={["Anchor", "Figure", "What it scales to"]}
          columnAlign={["left", "right", "left"]}
          striped
          rows={[
            [
              "Politecnico di Torino, March 2026, 10,000 tpa model",
              "€43.8 million",
              "About ₹416 crore at ₹95 per euro, or roughly ₹42 lakh of capital per annual tonne. Their base case at 90% utilisation made a 16% EBITDA margin and a 21% IRR, with feedstock as more than 95% of operating cost.",
            ],
            [
              "BusinessLine, 19 September 2025",
              "Above ₹100 crore",
              "Their floor for a 5,000 tpa refining plant. Reagents and yield are why they say refining, not black mass, is the value.",
            ],
            [
              "Rubamin, December 2023",
              "₹525 crore",
              "Planned investment to refine 5,000 tpa of black mass. The high end. Use it as a ceiling for a second line, not as the cheque for line one.",
            ],
            [
              "Namo eWaste, 12 November 2025",
              "$2–4 million",
              "A technology tie-up budget, discussed as a JV. This is a licence and kit figure, not an installed plant.",
            ],
            [
              "Ministry of Mines, gazette 8 September 2025",
              "₹25 crore cap",
              "Group B, global revenue under ₹200 crore. Capex grant is 20% only for chemical extraction to about 99% purity and at least 80% yield. On a ₹100 crore line that is ₹20 crore. It does not fund a ₹400 crore line.",
            ],
          ]}
        />
        <Text>
          Planning split for the ₹100 crore case, so the effluent plant is not
          value-engineered out: leach and filtration about a fifth, solvent
          extraction about a third, crystallisers and dryers about 15%, zero
          liquid discharge and scrubbers about a fifth, and the lab, tank farm
          and utilities the rest. This is a layout allowance, not a vendor quote.
          Land is extra. Six to ten acres in the Patancheru–Pashamylaram belt,
          the same red-category logic as the shredding plan, with room for acid
          storage and a fenced tank farm. Inside GHMC, and inside an electronics
          park, is the wrong land.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>How the plant is organised</H2>
        <Text>
          The commercial blocks are fixed. The recipe, the acid strength and the
          temperatures belong in the technology licence and the trial report, not
          in a purchase order written from a brochure.
        </Text>
        <Table
          headers={["Block", "Job", "What has to be true"]}
          striped
          rows={[
            ["1. Intake", "Weigh, sample and assay every lot before it is paid for", "ICP result for Li, Ni, Co, Mn, Cu, Al, Fe and moisture. Payment on the assay, not on the truck weight alone"],
            ["2. Blend", "Keep one chemistry in a campaign", "NMC, LCO and LFP do not share a setpoint. A mixed silo is how purity misses 99%"],
            ["3. Leach and clarify", "Take the metals into solution and drop the graphite", "Filter press, scrubber, and a residue path named to Dundigal or GEPIL"],
            ["4. Impurity cut", "Take out iron, aluminium and copper", "These three destroy sulphate specs if they reach the crystalliser"],
            ["5. Separate Ni, Co, Mn", "Solvent extraction or selective precipitation", "This is the expensive, licensed part of the plant"],
            ["6. Lithium", "Carbonate from the remaining solution", "Recovery is lower than nickel and cobalt. Design for 90%, and prove it"],
            ["7. Dry and pack", "Lot-wise bags with an assay certificate", "Battery grade is a customer qualification, not a label on the bag"],
            ["8. Water and air", "Zero liquid discharge and a scrubber", "TSPCB will tie the consent to this drawing"],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>What to buy, and what to refuse</H2>
        <Text>
          There is no honest catalogue price for a 1,000 tpa salt plant the way
          there is for a shredder. The buys that exist in public are a pilot, a
          technology licence, or a ₹100 crore-class plant. Anything advertised as
          a hydromet plant for a few lakh dollars is a pilot skid or a mislabeled
          machine. One Alibaba hydromet card in the earlier search was $42,000
          and listed a shipping weight of 480 kg.
        </Text>
        <Table
          headers={["Buy", "Public price", "Decision"]}
          columnAlign={["left", "right", "left"]}
          rowTone={["success", "info", "warning", "danger"]}
          striped
          rows={[
            [
              "C-MET technology transfer",
              "₹5.69 lakh plus tax",
              "Government know-how for lithium, cobalt, manganese and nickel, stated recovery above 95% and purity at or above 98%, as oxides and carbonate. Their own estimate for a 100 kg-a-day battery pilot is about ₹50 lakh excluding land and civil works, in about 2,500 square feet. Do this, or an equivalent paid trial, on one tonne of the black mass you can actually buy. It is not the commercial plant.",
            ],
            [
              "LN Indtech, blackmass.in",
              "Quote",
              "Indian fabricator of leach reactors, filters, dosing, scrubbers and pilot skids. Right counterparty for the trial plant. Ask for a commercial reference before they are allowed to price the 1,000 tpa line.",
            ],
            [
              "Performance-guaranteed 1,000 tpa train",
              "₹40–100 crore installed",
              "The purchase. The contract states recovery and 99% purity on your assay, with holdback until the trial lot passes a customer or an independent lab. The ₹40 crore end is the thesis intensity. The ₹100 crore end is the BusinessLine floor, scaled down and then padded for Indian effluent scope.",
            ],
            [
              "Catalogue hydromet plant",
              "Under ₹15 crore",
              "Refuse it for a commercial line. A number that low can be a pilot. It cannot be a solvent-extraction refinery with zero liquid discharge.",
            ],
          ]}
        />
        <Callout tone="info" title="Order of the cheque">
          Spend under ₹1 crore on the assay trial and the C-MET or pilot package.
          Sign black-mass contracts for at least 700 tonnes a year of LCO or NMC,
          with a reject right if cobalt is below the assay in the contract. Only
          then release the ₹40–100 crore order. The Ministry of Mines application
          goes in with that order, because the subsidy pays 20% of eligible
          chemical-extraction capex and nothing for a shredder.
        </Callout>
      </Stack>

      <Stack gap={8}>
        <H2>Feedstock, consent, and the certificate question</H2>
        <Text>
          Buying black mass is not the same legal object as recycling a battery.
          Black mass moves as a process waste. Buy it only from a recycler who
          already holds TSPCB consent and a hazardous-waste authorisation, on a
          manifest. A cash purchase from an unregistered shed fails the consent
          and can fail the Mines-scheme feedstock rule. Hyderabad’s advantage is
          phone and laptop scrap, which is LCO, high in cobalt. Two-wheeler EV
          packs trending to LFP are the wrong contract.
        </Text>
        <Table
          headers={["Gate", "Authority", "Hydromet-specific point"]}
          striped
          rows={[
            ["Pre-application meeting", "TSPCB, Sanath Nagar", "Ask whether this capacity needs environmental clearance before CFE. Do not start civil works on a guess"],
            ["Consent for Establishment", "TSPCB via TS-iPASS, red category", "The file is a chemical plant: acid storage, solvent, scrubber, ZLD, product list as carbonate and sulphates"],
            ["Consent for Operation and hazardous-waste authorisation", "TSPCB combined order", "Residue and spent solvent need a named outlet: Dundigal TSDF or GEPIL, Rakamcharla"],
            ["Factory, fire, labour, public liability", "State inspectorates", "Solvent and acid storage drive the fire NOC and the insurance"],
            ["Recycler registration", "CPCB, eprbattery.cpcb.gov.in", "Confirm in writing whether salts made from purchased black mass generate EPR certificates. The metal P&L in this note does not assume that income. In the shredding plan, certificates were a separate upside. Here they are unproven"],
            ["Critical mineral scheme", "Ministry of Mines", "This process is the eligible one: black mass to metal or salt. Purity normally at least 99%. Yield at least 80% of recoverable critical minerals. Group B ceiling ₹25 crore, of which opex support is capped at ₹5 crore"],
          ]}
        />
        <Text>
          Circulogy’s India band, updated through November 2026, is ₹200–350/kg
          for NMC and ₹80–130/kg for LFP, on a payable-metals settlement of
          roughly 60–80% of contained value. SMM’s December 2025 note put ternary
          black-mass payables near 75–77% for nickel and cobalt and 73–75% for
          lithium. Circle8’s 24 September 2026 marketplace snapshot showed cobalt
          and nickel payables around 72–78%, and lithium often not offered. If a
          seller will not state the assay, do not take a flat price.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>Eighteen to thirty months</H2>
        <Table
          headers={["Window", "Work", "Cheque"]}
          striped
          rows={[
            [
              "Month 0–4",
              "Company, TSPCB pre-application, and a paid trial on one tonne of LCO or NMC black mass through C-MET or a pilot skid. Independent ICP on the salts.",
              "Under ₹1 crore. Stop if cobalt recovery or purity misses the contract you are about to sign.",
            ],
            [
              "Month 3–8",
              "Offtake letters for sulphate and carbonate, even at industrial grade for year one. Purchase contracts for 700 tonnes a year with an assay reject. Plot in Sangareddy, six to ten acres, plus the ZLD pad.",
              "Land about ₹12–20 crore at the ₹5,000/sqm working assumption used for this corridor. Walk away if the plot cannot hold acids.",
            ],
            [
              "Month 6–18",
              "CFE, then the performance-guaranteed train, lab, and ZLD. Mines-scheme application in the same quarter as the equipment order. Factory and fire files in parallel.",
              "₹40–100 crore of plant, released on inspection and the acceptance lot. Subsidy, if approved, comes back later and is capped at ₹25 crore.",
            ],
            [
              "Month 18–30",
              "CFO, hazardous-waste authorisation, first commercial campaigns of a single chemistry. Qualify one buyer up from industrial grade toward battery grade. Hold 70% utilisation for two quarters before any talk of 5,000 tpa.",
              "Working capital is about two months of black mass. At ₹350/kg and 1,000 tpa that is about ₹6 crore. At ₹450/kg it is about ₹7.5 crore. Do not fund the inventory out of the machinery budget.",
            ],
          ]}
        />
        <Grid columns={3} gap={16}>
          <Card>
            <CardHeader>Cash to first salt</CardHeader>
            <CardBody>
              <Text>Trial under ₹1 crore. Land ₹12–20 crore. Plant ₹40–100 crore. Inventory about ₹6–8 crore. A working total is ₹60–130 crore before the subsidy. The subsidy is a recovery, not the down payment.</Text>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>Year-one product</CardHeader>
            <CardBody>
              <Text>Sell industrial-grade sulphate and carbonate if battery grade is not qualified. The model’s 70% realisation case is that year. Battery grade is a year-two price, earned customer by customer.</Text>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>Stop the project if</CardHeader>
            <CardBody>
              <Text>The trial misses 99% purity, the only contracts on offer are LFP, delivered NMC or LCO stays above the breakeven shown in the model, or TSPCB wants environmental clearance you have not started.</Text>
            </CardBody>
          </Card>
        </Grid>
      </Stack>

      <Stack gap={8}>
        <H2>Sources</H2>
        <Text>
          Prices: Shanghai Metals Market spot board, 3 December 2026, battery-grade
          lithium carbonate, battery-grade nickel sulphate, and China cobalt
          sulphate. Benchmark Mineral Intelligence, 2 December 2026, for the grade
          definitions (carbonate at least 99.2%, nickel sulphate above 22% nickel,
          cobalt sulphate above 20.5% cobalt). CSEP, Battery Circularity in India,
          2026, for recovery rates and the manganese price, with their own rupee
          conversion at ₹85 per dollar. Circulogy, black-mass price note updated
          16 November 2026. RecycleKaro, chemistry bands. SMM, 23 December 2025,
          on ternary payables. Circle8 BMx snapshot, 24 September 2026.
        </Text>
        <Text>
          Capital: Politecnico di Torino, Industrial Hydrometallurgical Recycling
          of Li-Ion Battery Black Mass, March 2026. The Hindu BusinessLine, 19
          September 2025. Rubamin interview, EVreporter, 15 December 2023. Namo
          eWaste call, 12 November 2025. Ministry of Mines gazette, 8 September
          2025. C-MET expression of interest for lithium-ion recycling technology
          transfer. LN Indtech, blackmass.in. NITI Aayog, January 2026, for the
          5,040 tonne formal volume used to size the first line.
        </Text>
        <Divider />
        <Text size="small" tone="tertiary">
          Salt prices move every week, and black mass is settled on an assay.
          Rerun the model with the ICP of the lot you are about to buy. This is
          a research plan, not a consent, a licence, or a loan document.
        </Text>
      </Stack>
      </Stack>
      )}
    </Stack>
  );
}

function eprPerKg(mode: "floor" | "scarce" | "ceiling"): number {
  const a = ASSAY.nmc;
  const liKg = a.li * 0.9;
  const niKg = a.ni * 0.99;
  const coKg = a.co * 0.99;
  const mnKg = a.mn * 0.95;
  const li = mode === "floor" ? 720 : 2400;
  const other = mode === "ceiling" ? 555 : 166;
  return liKg * li + (niKg + coKg + mnKg) * other;
}

function PilotBody() {
  return (
    <Stack gap={28}>
      <Callout tone="warning" title="These are published windows, not a licence to run the chemistry">
        The steps below are the hydrometallurgical sequence used by C-MET
        Hyderabad, CSIR-NML, and the papers cited in each row. A pilot is a
        closed, scrubbed, bunded plant. Lithium hexafluorophosphate left in the
        electrolyte reacts with water to make hydrogen fluoride, so undried
        cells do not go into an open tank. Lock every setpoint on a one-tonne
        trial with C-MET or NML before you copy a number from a paper onto a
        vessel.
      </Callout>
      <Grid columns={4} gap={16}>
        <Stat value="10 kg" label="C-MET batch, batteries to 100 L of liquor" />
        <Stat value="100 kg/day" label="C-MET pilot they will hand-hold" />
        <Stat value="100 L / 10 L" label="NML leach reactor / solvent-extraction set" />
        <Stat value="₹50 lakh" label="C-MET estimate, excluding land and civil" />
      </Grid>

      <Stack gap={8}>
        <H2>Whose process this follows</H2>
        <Table
          headers={["Group", "What they showed", "What you take from it"]}
          striped
          rows={[
            [
              "Harper, Sommerville, Kendrick, Driscoll, Slater and others, Nature, 6 Nov 2019",
              "The review from the Faraday Institution. The common leach is sulphuric acid plus hydrogen peroxide, which reduces insoluble cobalt(III) to soluble cobalt(II). Metals then leave by solvent extraction or by pH precipitation. Lithium leaves last, as carbonate or phosphate.",
              "The block diagram. They also warn that shredding mixes anode and cathode and that neutralising the acid is a large cost.",
            ],
            [
              "Kang, Senanayake, Sohn and Shin, Hydrometallurgy, 2010",
              "Crushed prismatic cells, minus 16 mesh. Two-molar sulphuric acid, 6% hydrogen peroxide, 60°C, one hour, 100 g of solids per litre, more than 99% of the cobalt dissolved. Iron, aluminium and copper dropped at pH 6.5. Cobalt then extracted with 0.4-molar Cyanex 272, half saponified, near pH 6, in two counter-current stages. Overall cobalt recovery 92%.",
              "The leach and the cobalt extraction for a cobalt-rich feed. This is laptop and prismatic LCO, which is the Hyderabad scrap.",
            ],
            [
              "Jha, Kumari, Jha, Kumar, Hait and Pandey, Metals, 2022, CSIR-NML",
              "Laptop cathode, 58% cobalt. Leach at 80°C for 4 hours, 50 g/L, 10% hydrogen peroxide, two-molar acid. Manganese and impurities first with D2EHPA, then cobalt with 1-molar Cyanex 272 at pH 5.75. Two stages took about 99.7% of the cobalt. They crystallised 99.9% cobalt sulphate.",
              "The order of solvents: manganese and impurities before cobalt. Precipitation alone did not separate this liquor.",
            ],
            [
              "CSIR-NML technology note, Meshram and colleagues",
              "Mixed chemistries LCO, NMC, NCA, LMO. Acid leach at 20–30% solids took 94–96% of lithium, cobalt, nickel and manganese. Sequential solvent extraction then made 96–99.9% salts, with iron, aluminium and copper kept out of the products, aluminium and copper recovered near 99%, and about 85% of the acid recycled. Graphite is a separate product.",
              "The mixed-chemistry claim, and the reason the pilot must have an assay before every campaign. Their Jamshedpur pilot is a 1 tonne-a-day dismantler, a 100-litre extractor and a 10-litre solvent set, on a hire-operate-transfer model.",
            ],
            [
              "C-MET Hyderabad, MeitY Centre of Excellence with Telangana and Greenko",
              "TRL 5. Leach, then hierarchical solvent extraction. Products are lithium carbonate, cobalt oxide, manganese dioxide and nickel oxide, recovery above 95%, purity at or above 98%. Demonstration batch is 10 kg of batteries making about 100 litres of liquor. Plant they will support is 100 kg of batteries a day, about 1,000 square feet to black mass and 1,500 square feet for extraction.",
              "The pilot you should copy in size. Training is five days for three people, then three months of remote support. Know-how fee listed at ₹5.69 lakh. Their oxides are not yet the sulphate form a cathode plant usually buys, so the last step may have to change.",
            ],
            [
              "Linda Gaines and Jeff Spangenberger, Argonne ReCell; Yan Wang, Worcester Polytechnic",
              "ReCell’s direct-recycling line tries to keep the cathode crystal instead of dissolving it. Wang’s group dissolves the cathode and rebuilds an NMC hydroxide by putting the metals back in the right ratio.",
              "Not the first pilot. Direct recycling needs sorted, single-chemistry scrap you will not have. Rebuilding NMC is a second plant after the salts are pure.",
            ],
            [
              "Industrial plants, not papers",
              "Duesenfeld in Germany stops at a low-temperature mechanical step and a hydro line. Umicore smelts first and then leaches the alloy, which loses lithium to slag. Brunp, GEM and Huayou in China, and Redwood in Nevada, run integrated hydro at a scale this pilot is not.",
              "Visit logic only. Do not buy their flowsheet from a brochure. The Indian public pilots are C-MET and NML.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>The sequence, one vessel at a time</H2>
        <Text>
          Feed for this pilot is black mass, or cells the C-MET train has already
          opened. One campaign is one chemistry. A 10 kg battery batch is the
          C-MET demonstration; about 4 kg of that weight arrives as black mass.
        </Text>
        <Table
          headers={["Step", "What happens", "Published window", "Vessel and what leaves"]}
          striped
          rows={[
            [
              "0. Receipt",
              "Weigh the lot. Split out a sample. Moisture, and lithium, nickel, cobalt, manganese, copper, aluminium, iron by ICP. Reject if the cobalt is below the contract or if the bag is a mix of LFP and LCO.",
              "No process number. The 2022 NML paper started from a cathode that was 58% cobalt. A phone-black-mass lot will be lower because of graphite.",
              "Sample spear, oven for moisture, and access to an ICP. The lot either goes to the leach tank or back on the truck.",
            ],
            [
              "1. Dry the electrolyte off",
              "Residual solvent and LiPF6 are driven off before water is added. This is the step that keeps hydrogen fluoride out of the leach.",
              "Industrial pilots do this under vacuum or a low-temperature inert sweep. Harper’s review treats shredding as the moment anode and cathode become one powder, which is already true of bought black mass.",
              "A jacketed vacuum dryer with a condenser and a caustic scrubber on the vent. Condensate is a hazardous solvent, not a drain. Dried powder goes to the leach.",
            ],
            [
              "2. Leach",
              "Sulphuric acid dissolves the cathode oxides. Hydrogen peroxide reduces cobalt(III) and nickel(III) so they stay in solution. Graphite does not dissolve.",
              "Kang 2010: 2 M acid, 6% peroxide, 60°C, 1 hour, 100 g/L, cobalt above 99%. Jha 2022: 2 M acid, 10% peroxide, 80°C, 4 hours, 50 g/L. NML’s mixed-chemistry note: 20–30% solids, 94–96% of the four metals. Peroxide is consumed; more is not automatically better.",
              "Glass-lined or polypropylene reactor, 100–150 litres, jacket, condenser, variable-speed agitator, peroxide dosing pot, and a scrubbed vent. Slurry goes to the filter. Off-gas is oxygen and acid mist.",
            ],
            [
              "3. Filter",
              "Graphite, binder and any undissolved oxide stay on the cloth. The pregnant liquor moves on.",
              "C-MET’s 10 kg batch is sized to produce about 100 litres of liquor, so the filter is a small press, not a plant press.",
              "Polypropylene filter press, filtrate tank, and a wash so lithium is not left in the cake. Cake is graphite-rich residue. Liquor is the only stream that continues.",
            ],
            [
              "4. Drop iron, aluminium and copper",
              "Raising pH precipitates these three as hydroxides. Cobalt and nickel start to fall if you go too far, which is why the 2022 paper abandoned precipitation as the main separation.",
              "Kang 2010 adjusted to pH 6.5 for iron, aluminium and copper on a cobalt liquor. Treat that as the upper edge, not the setpoint, until your own titration shows where cobalt begins to drop.",
              "A second agitated tank, alkali dosing pump, pH probe, and another small press. The cake is an impurity waste for the TSDF. The liquor should now be cobalt, nickel, manganese and lithium.",
            ],
            [
              "5. Manganese and leftover impurities",
              "D2EHPA in a kerosene diluent takes manganese, and remaining iron and aluminium, in preference to cobalt and nickel.",
              "Jha 2022 ran this extraction before Cyanex 272, then stripped the loaded organic with 2 M sulphuric acid. NML’s mixed-chemistry flow is the same idea: sequential extraction, not one solvent for everything.",
              "Two mixer-settlers for extraction and one for strip, in polypropylene or glass, on the order of NML’s 10-litre set. Loaded organic is stripped back to a manganese-rich sulphate. Raffinate carries cobalt, nickel and lithium.",
            ],
            [
              "6. Cobalt",
              "Cyanex 272, partly converted to its sodium salt, takes cobalt and leaves nickel and lithium in the water.",
              "Kang 2010: 0.4 M Cyanex 272, 50% saponified, equilibrium near pH 6, two stages, aqueous-to-organic 1:2, separation factor of cobalt over nickel and lithium near 750. Jha 2022: 1 M Cyanex 272, pH 5.75, 35°C, organic-to-aqueous 1:1, two stages for about 99.7% cobalt, then a cobalt-sulphate scrub so nickel comes back.",
              "Two extraction stages, one scrub, one strip with sulphuric acid. Strip liquor is the cobalt sulphate that goes to the crystalliser. Nickel-lithium raffinate continues.",
            ],
            [
              "7. Nickel",
              "Nickel is what remains with lithium after cobalt is gone. It can be taken with another extractant, or precipitated as a hydroxide or carbonate once cobalt is out.",
              "C-MET’s transferred product is nickel oxide, not nickel sulphate. NML’s note claims a nickel salt at 96–99.9% with iron, aluminium and copper absent. Pick sulphate if the buyer is a cathode precursor plant.",
              "One more mixer-settler pair, or a precipitation tank and a press. Do not precipitate nickel while cobalt is still in the liquor.",
            ],
            [
              "8. Lithium",
              "The raffinate is now a dilute lithium sulphate. It is concentrated, and sodium carbonate precipitates lithium carbonate. Sodium sulphate stays dissolved.",
              "Harper’s review: lithium carbonate or lithium phosphate after the transition metals are gone. C-MET’s product is lithium carbonate. Recovery of lithium is the weak step in every paper, which is why the plan uses 90% and not 99%.",
              "An evaporator, a precipitation tank, a centrifuge or press, and a hot wash. Crude carbonate often needs a second dissolution and precipitation before it is a product.",
            ],
            [
              "9. Crystallise and dry",
              "Cobalt, nickel and manganese sulphates are evaporated to a crystal, washed, and dried. Each lot gets its own assay before the bag is sealed.",
              "Jha 2022 crystallised cobalt sulphate monohydrate at 99.9% from the strip liquor. C-MET stops at oxides and carbonate, purity at or above 98%. Battery-grade buyers ask for about 99% and a tight impurity list. Year one of this project sells the industrial grade if that list is missed.",
              "Wiped or forced-circulation evaporator, crystalliser, centrifuge, tray or vacuum dryer, and a bagging scale. Mother liquor returns to the evaporator or the effluent plant.",
            ],
            [
              "10. Close the water and the solvent",
              "Spent acid, wash water and the strip solutions are the effluent. Organic solvent is stored, reused, and eventually bled. NML states about 85% of the acid can be recovered on their flow.",
              "Harper’s review names solvent volume and neutralisation cost as the reasons hydro plants stall. A pilot that sends every litre to a tanker will teach the wrong cost.",
              "Caustic scrubber on every vent, a solvent storage tank in a bund, an effluent tank, and a small neutralisation and filter before anything is stored for the TSDF. No floor drain in the extraction room.",
            ],
          ]}
        />
        <Text size="small" tone="tertiary">
          Kang, Senanayake, Sohn and Shin, Hydrometallurgy, 2010, cobalt sulphate
          from spent cells with Cyanex 272. Jha and colleagues, Metals, 2022,
          99.9% cobalt sulphate from laptop batteries. Harper and colleagues,
          Nature, 2019. CSIR-NML technology note on mixed-chemistry salts, and
          NML’s pilot-facility sheet: 1 tonne a day dismantling, 100-litre
          extraction, 10-litre solvent extraction. C-MET expression of interest
          for the MeitY transfer, products lithium carbonate, cobalt oxide,
          manganese dioxide and nickel oxide.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>What to buy for this pilot</H2>
        <Text>
          Size the skid to the C-MET batch, 100 litres of liquor, not to the
          1,000 tonne plant. LN Indtech’s black-mass pilot list is the Indian
          fabrication set: leach reactor, agitated tanks, filter, dosing, pumps,
          scrubber, precipitation tanks. NML’s public pilot splits the same
          duty into a 100-litre extractor and a 10-litre solvent train, which
          is the right proportion. Solvent extraction is a small, precise
          circuit. The leach is the bulky one.
        </Text>
        <Table
          headers={["Component", "Pilot duty", "Specification that matters"]}
          striped
          rows={[
            ["Dry powder handling", "One lot at a time", "Sealed hopper, dust extraction, and a scale. Black mass is a fine powder and a skin and inhalation hazard."],
            ["Vacuum dryer", "The electrolyte step", "Jacket, condenser, vacuum pump, and a scrubber on the vent. Solvent condensate collected as hazardous waste."],
            ["Leach reactor", "100–150 litres working", "Glass-lined steel or polypropylene, jacket for 60–80°C, condenser, agitator, peroxide dosing, rupture protection, and a scrubbed vent."],
            ["Filter press", "After leach and after impurity precipitation", "Polypropylene plates, air blow, and a wash. Two duties can share one press if they never run together."],
            ["Impurity tank", "pH adjustment", "Agitated, alkali dosing with a metering pump, and a calibrated pH probe in the slurry, not in a side beaker."],
            ["Mixer-settlers", "Manganese, cobalt, and the strips", "Start with NML’s 10-litre scale: two stages each for D2EHPA and Cyanex 272, plus scrub and strip. Variable organic-to-aqueous ratio. Organic hold tank in a bund."],
            ["Evaporator and crystalliser", "Cobalt sulphate and lithium carbonate", "Corrosion-resistant, with a condenser. Lithium precipitation wants a separate tank from the sulphate crystalliser."],
            ["Centrifuge and dryer", "The bag you sell", "Wash liquor separated from product. Dryer vent back to the scrubber."],
            ["Scrubber", "Every tank vent", "Caustic circulation, packed bed, and a fan sized for the leach reactor relief, not for the room."],
            ["Tanks", "Liquor, raffinate, strip, solvent, effluent", "Labelled, bunded, and never connected so a hose can send organic into the leach reactor."],
            ["Assay", "Before payment and before sale", "ICP-OES, or a contract lab if the instrument waits. A pilot without an assay is a mixing exercise."],
            ["Room", "About 2,500 square feet of process, C-MET’s split", "Acid-resistant floor, no open drain, eyewash, secondary containment, solvent store cut off from the hot dryer, and the fire NOC written for both acid and kerosene."],
          ]}
        />
        <Text>
          C-MET’s own estimate for this scale is about ₹50 lakh of process
          equipment, excluding land, civil works and utilities, in roughly
          2,500 square feet once black-mass making is included. Buying black
          mass rather than whole batteries deletes the shredder and keeps the
          dryer, the leach and the solvent train. That is still the ₹50 lakh
          class of skid, not the ₹40–100 crore commercial plant, and not a
          catalogue line advertised under ₹15 lakh.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>How a campaign is run</H2>
        <Table
          headers={["Day", "Work", "The record that has to exist"]}
          striped
          rows={[
            ["Before the week", "One chemistry only. Assay the powder. Charge the organic solvents and prove the phase split with a litre of real leach liquor in a glass settler.", "ICP of the feed. A note of which solvent is in which settler."],
            ["Leach day", "Dry, leach on the published window for that chemistry, filter, wash the cake, and assay the liquor and the graphite.", "Mass in, liquor volume, and the four metals in and out. Recovery is calculated here, not at the bagging scale."],
            ["Separation day", "Impurity precipitation, then manganese, cobalt, nickel, then lithium. Strip each organic the same day so the solvent can be reused.", "pH at each transfer. Organic-to-aqueous ratio. Assay of every raffinate, not only the product."],
            ["Product day", "Crystallise, wash, dry, and bag one salt at a time. Mother liquors go back or to the effluent tank, not to the next salt.", "Bag weight, moisture, and an impurity list. This is the lot a buyer, and later the EPR portal, will ask for."],
            ["After the week", "Neutralise the effluent, inventory the solvent, and write what did not match the paper. Change one setpoint only for the next campaign.", "A one-page mass balance. If cobalt in the feed does not equal cobalt in the sulphate plus cobalt in the wastes, the pilot has not worked."],
          ]}
        />
        <Divider />
        <Text size="small" tone="tertiary">
          Run this skid under the C-MET or NML hand-holding, inside a TSPCB
          consent, with the residue named to Dundigal or GEPIL. The commercial
          1,000 tonne plant is a different purchase, made only after this mass
          balance closes.
        </Text>
      </Stack>
    </Stack>
  );
}

function FundingBody() {
  return (
    <Stack gap={28}>
      <Callout tone="warning" title="Do not start the company on the Mines subsidy">
        The ₹1,500 crore critical-mineral recycling scheme closed on 1 April 2026.
        The Ministry of Mines told the Lok Sabha on 29 July 2026 that processing
        is finished and 58 recyclers are already eligible, with about 850,000
        tonnes a year pledged against a 270,000 tonne target. A new company
        cannot file today. Group B also requires 5,000 tonnes a year and ₹25
        crore of investment, so a 1,000 tonne line would miss the threshold even
        in a later round. Treat a second round as upside. Raise equity and a
        term loan against offtake.
      </Callout>
      <Grid columns={4} gap={16}>
        <Stat value="₹100 cr" label="Planning project, mid case" />
        <Stat value="₹30 cr" label="Equity IREDA will ask for" tone="info" />
        <Stat value="₹70 cr" label="Maximum IREDA loan, 70%" />
        <Stat value="₹0" label="Mines subsidy in the base case" tone="warning" />
      </Grid>

      <Stack gap={8}>
        <H2>What the government will actually pay</H2>
        <Text>
          Every rupee below is a reimbursement or a loan. None of it is cash on
          the day you buy the land. Telangana pays after commercial production,
          through TG-iPASS. The classification below is the one printed in the
          MSME Policy 2024 guidelines: small is plant and machinery above ₹2.5
          crore and up to ₹25 crore, with turnover above ₹10 crore and up to
          ₹100 crore. Medium is plant and machinery above ₹25 crore and up to
          ₹125 crore, with turnover above ₹100 crore and up to ₹500 crore. A
          salt plant of ₹40–100 crore of machinery is not a small unit.
        </Text>
        <Table
          headers={["Source", "What you can get", "When it arrives", "Use it for"]}
          striped
          rowTone={["danger", "success", "success", "info", "info", "warning", "neutral"]}
          rows={[
            [
              "Ministry of Mines recycling incentive",
              "20% of eligible machinery if you start fast, capped at ₹25 crore for a company under ₹200 crore revenue, of which opex support is capped at ₹5 crore. Minimum for that group is 5,000 tpa and ₹25 crore invested. Land and buildings do not count.",
              "Not open. Window was 2 October 2025 to 1 April 2026. PIB on 30 April 2026 said 58 entities are already in. Further rounds are only a possibility in the FAQs.",
              "Do not put it in the sources of funds. If a round reopens and you can show 5,000 tpa, file then. The cap is still ₹25 crore.",
            ],
            [
              "Telangana stamp duty",
              "100% reimbursement of stamp duty on industrial land, and on lease, mortgage and hypothecation deeds, for an eligible MSME.",
              "Claim within 6 months of commercial production on TG-iPASS.",
              "Cash back after the plant is running. Pay the duty first.",
            ],
            [
              "Telangana SGST",
              "Medium: 75% of net SGST for 7 years, or until it equals eligible fixed capital, whichever is earlier. Large, under T-IDEA: 50% for 7 years on the same cap.",
              "Half-yearly, after production. A salts sale that is mostly interstate or export may have little SGST. The benefit is only the state tax you actually pay.",
              "A slow return of capital. Not the down payment.",
            ],
            [
              "Telangana power",
              "₹1 per unit of energy charge for 5 years for a medium enterprise. Demand charges are excluded.",
              "Half-yearly after production. The connection must be in the company’s name.",
              "Trims the power bill. On a hydromet load it is real, and it is still a few crore over five years, not the plant.",
            ],
            [
              "Telangana capital subsidy and Pavala Vaddi",
              "25% of fixed capital, capped at ₹30 lakh, and interest above 3% reimbursed up to 9% for 5 years. Both are for micro and small enterprises only.",
              "After production, and only if plant and machinery stays within the small ceiling of ₹25 crore.",
              "Shrinking the plant to collect ₹30 lakh is the wrong trade. Skip these.",
            ],
            [
              "Land-cost and cleaner-production crumbs",
              "25% of TGIIC land cost, capped at ₹10 lakh. Cleaner production 25%, capped at ₹5 lakh. Skill training ₹2,000 a person.",
              "After production.",
              "File them. Do not plan around them.",
            ],
            [
              "Telangana EV and electronics policy",
              "Capital subsidy up to 20%, capped at ₹30 crore for a mega EV or storage manufacturer and ₹2 crore otherwise.",
              "Only if ITE&C accepts a recycler as an eligible manufacturer. The published policy is for EV and storage manufacturing.",
              "Ask once, in writing. Leave it out of the model until they say yes.",
            ],
          ]}
        />
        <Text size="small" tone="tertiary">
          Telangana: G.O. Ms. No. 16, 18 September 2024, and the operational
          guidelines on industries.telangana.gov.in. T-IDEA large-industry SGST
          is G.O. Ms. No. 28, 29 November 2014. Mines: Lok Sabha unstarred
          question 1738, 29 July 2026; PIB 30 April 2026; JNARDDC FAQs. Confirm
          the activity is not on Annexure I, the ineligible list, before the
          first TG-iPASS incentive claim. Sangareddy is outside GHMC, so the
          GHMC exclusion does not apply.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>The loan that can carry the plant</H2>
        <Text>
          IREDA’s financing norms, updated to 14 October 2025, name waste
          recycling for renewable energy, electric mobility and battery storage
          as an eligible manufacturing activity. The loan is at most 70% of
          project cost. Promoters bring 30% in cash before disbursement.
          Repayment is up to 7 years, with a moratorium of up to 1.5 years.
          Interest is the live IREDA grade, not a subsidised rate. The July 2025
          manufacturing grades started around 9.2%. A later matrix took effect
          on 1 June 2026, so the sanction letter is the rate. SIDBI’s Green
          Finance Scheme will lend up to 75% and up to ₹100 crore to an MSME
          with Udyam registration, including a new unit. Use SIDBI if the
          company is still a medium enterprise. Use IREDA if the investment
          pushes it into large. One lead lender, not both on the same assets.
        </Text>
        <Table
          headers={["Lender", "Fit", "Shape of the money"]}
          striped
          rows={[
            [
              "IREDA",
              "Best fit. The scheme text names waste recycling for batteries and storage.",
              "70% of an appraised project. 30% equity first. Up to 7 years. Moratorium up to 1.5 years. Security over the plant.",
            ],
            [
              "SIDBI Green Finance",
              "Use if Udyam still shows medium and the loan needed is inside ₹100 crore.",
              "Up to 75% for a new or existing MSME. Tenure set to the project. Their environment and social review will ask for the TSPCB consent.",
            ],
            [
              "Technology Development Board",
              "Only if the flowsheet is indigenous, for example a C-MET licence, the route they used for BatX. An imported catalogue plant is a weak file.",
              "Soft loan at 5% simple interest, up to 50% of cost not yet incurred. The published repayment is nine monthly instalments after a one-year moratorium. That tenor cannot carry this plant. Ask TDB to confirm tenor before you rely on it. Treat it as a technology slice, not the mortgage.",
            ],
            [
              "A scheduled bank, working capital",
              "The inventory line. IREDA should not be your scrap overdraft.",
              "₹6–8 crore cash-credit against assayed black mass and finished salts. Pavala Vaddi will not cheapen it, because that subsidy is for micro and small term loans.",
            ],
            [
              "MSE-GIFT interest subvention",
              "Too small.",
              "2% off a term loan, and the loan itself is capped at ₹2 crore, for micro and small only.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Who puts in the ₹30 crore of equity</H2>
        <Text>
          IREDA will not lend 70% to a company that still has to find its 30%.
          Split the equity so the promoter is not the only cheque, and so a
          buyer of the salts has a reason to stay.
        </Text>
        <Table
          headers={["Holder", "Amount on a ₹100 cr project", "Why they say yes"]}
          columnAlign={["left", "right", "left"]}
          striped
          rows={[
            ["Promoters", "₹15 cr", "Skin in the game. IREDA looks at this first. A smaller cheque usually means a smaller loan."],
            ["A battery or chemical buyer", "₹10–15 cr", "They want cobalt and nickel sulphate, or they need a registered place for their black mass. Equity plus a five-year offtake is the combination that makes the loan appraise. This is the VinFast–BatX logic, with the buyer also on the cap table."],
            ["A climate or growth fund", "Only the gap", "BatX’s early round was Zephyr Peacock and others, and the company was still loss-making at ₹34 crore of revenue. A fund will price that risk. Do not wait for a fund to replace the offtake."],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Sources and uses, ₹100 crore mid case</H2>
        <Table
          headers={["Uses", "₹ cr", "Sources", "₹ cr"]}
          columnAlign={["left", "right", "left", "right"]}
          rows={[
            ["Trial, DPR, consents, interest during construction", "7", "Promoter equity", "15"],
            ["Land, six to ten acres, Sangareddy", "15", "Strategic equity", "15"],
            ["Salt plant, ZLD, lab, erection", "70", "IREDA or SIDBI term loan", "70"],
            ["Opening powder and salts", "8", "Cash credit, separate sanction", "8"],
            ["Total cash to first salt", "100", "Total", "108"],
          ]}
        />
        <Text size="small" tone="tertiary">
          The extra ₹8 crore on the sources side is the working-capital limit,
          which sits beside the ₹100 crore project rather than inside the 70%
          term loan. If the plant quote is ₹40 crore instead of ₹70 crore, cut
          the loan and keep the 30% equity ratio. If the quote is ₹100 crore of
          machinery alone, the project is about ₹130 crore and the equity
          cheque becomes about ₹39 crore.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>Order of the raise</H2>
        <Table
          headers={["Step", "Action", "Do not"]}
          striped
          rows={[
            ["1", "Incorporate a company. Open the IREDA and SIDBI conversations with a two-page note: 1,000 tpa, LCO or NMC only, Sangareddy, and the offtake you are chasing.", "Apply to the Mines portal. It is closed."],
            ["2", "Sign a term sheet with one salt buyer or black-mass supplier for at least 700 tonnes a year, with an assay reject. That term sheet is the equity pitch.", "Pay for land before a lender has said the activity is eligible."],
            ["3", "Commission the DPR the lender will appraise. Telangana’s approved project cost is the cost that bank or IREDA sanctions.", "Spend the equity on machinery before the consent matches the drawing."],
            ["4", "Promoters wire their ₹15 crore. The strategic investor wires against the offtake and a board seat. Then the lender disburses against milestones.", "Give the strategic investor the EPR certificates as well as the salts, unless the price they pay for equity is lower because of it."],
            ["5", "After commercial production, file stamp duty within six months and SGST and power every half year on TG-iPASS. Watch for a second Mines round, and file only if you can show 5,000 tpa.", "Treat a reimbursement as money you can spend before it is credited."],
          ]}
        />
        <Divider />
        <Text size="small" tone="tertiary">
          IREDA norms updated to 14 October 2025. SIDBI Green Finance scheme page.
          TDB modes of funding. Interest on the day of sanction governs. This is
          a funding plan, not a sanction letter.
        </Text>
      </Stack>
    </Stack>
  );
}

function ProfitPathBody() {
  const fullMetal = revenuePerKg("nmc").total;
  return (
    <Stack gap={28}>
      <Callout tone="info" title="Best path: 1,000 tpa salt plant in Sangareddy, and keep the lithium certificate">
        Move forward with hydrometallurgy on assayed LCO or NMC black mass, on
        6–10 acres in Patancheru–Pashamylaram, with a ₹40–100 crore plant. Do
        not start with a shredder, an LFP contract, or a ₹525 crore line. The
        profit increase over selling salts alone is the EPR certificate on the
        metal you produce and sell. Gravita gives that certificate back to
        battery makers and treats it as profit-neutral. Keep it until a seller
        forces you to pay it away. On the default NMC case, keeping lithium at
        the top of the legal band and the other metals at the floor adds about
        ₹9 crore a year at 700 tonnes.
      </Callout>
      <Grid columns={4} gap={16}>
        <Stat value="10.3%" label="Highest FY25 net margin, RecycleKaro" tone="success" />
        <Stat value="8.1%" label="Gravita net margin, the scale leader" />
        <Stat value="2.6%" label="EPR share of RecycleKaro sales" tone="warning" />
        <Stat value="188 t" label="Lithium credits left, 29 Oct 2026" tone="info" />
      </Grid>
      <Stack gap={8}>
        <H2>Who in India is actually profitable</H2>
        <Text>
          Margin, not revenue, is the comparison. Gravita is an order of
          magnitude larger than the lithium specialists and makes its money on
          lead, tolling, and value-added metal. RecycleKaro’s higher percentage
          is a smaller metals business. Attero doubled sales and did not double
          profit. BatX, the closest young lithium recycler, is still loss-making.
          None of them live on certificate sales.
        </Text>
        <H3>FY25 net margin</H3>
        <BarChart
          categories={["RecycleKaro", "Gravita", "Lohum", "Attero", "BatX"]}
          series={[{ name: "PAT margin (%)", data: [10.3, 8.1, 4.0, 1.5, -22.8], tone: "info" }]}
          valueSuffix="%"
          yMin={-30}
          yMax={14}
          beginAtZero={false}
          height={220}
          referenceLines={[{ value: 0, label: "Breakeven" }]}
        />
        <Text size="small" tone="tertiary">
          RecycleKaro standalone PAT ₹18.92 crore on operating revenue ₹183.70
          crore. Gravita consolidated PAT ₹312 crore on ₹3,869 crore. Lohum ₹33
          crore on ₹821 crore (Altius; a second tracker says ₹835 crore). Attero
          ₹14.6 crore on ₹961 crore, Entrackr from RoC, 24 March 2026. BatX loss
          ₹7.8 crore on ₹34.2 crore.
        </Text>
        <Table
          headers={["Company", "FY25 revenue", "FY25 PAT", "Net margin", "Where the profit sits", "What they do with EPR"]}
          columnAlign={["left", "right", "right", "right", "left", "left"]}
          rowTone={["success", "success", "info", "warning", "danger"]}
          striped
          rows={[
            ["RecycleKaro (Evergreen)", "₹184 cr", "₹18.9 cr", "10.3%", "Sale of finished metals ₹178.9 crore. Consolidated PAT was ₹22.3 crore on total income of ₹220.6 crore.", "EPR sales ₹4.77 crore, up from ₹0.42 crore. Real money, and only 2.6% of operating revenue."],
            ["Gravita", "₹3,869 cr", "₹312 cr", "8.1%", "Lead is 88%+ of revenue. Adjusted EBITDA ₹404 crore, 10.43%. Pre-tax ROIC 27%. Value-added products 46% of revenue.", "On 5 May 2025 management said OEM-tolling certificates are passed back. They do not put EPR profit in the plan. It is a tool to pay up for domestic scrap."],
            ["Lohum", "₹821 cr", "₹33 cr", "4.0%", "EBITDA margin 10.5%. Recycling and refined salts are the bulk. Second-life packs and a smaller new-pack line sit beside them.", "Not broken out in the public summaries. The reported profit is explained as materials, not as certificates."],
            ["Attero", "₹961 cr", "₹14.6 cr", "1.5%", "Product sales ₹822 crore. Material was 89% of cost. EBITDA margin 3.22%. PAT was ₹14.5 crore in FY24 on half the sales.", "Services, including EPR compliance, are the non-product slice. They did not stop the margin from compressing as sales grew."],
            ["BatX", "₹34 cr", "−₹7.8 cr", "−23%", "5,100 tpa hub, salts and black mass, still scaling. Expenses ₹42 crore.", "Not disclosed. A loss-making plant does not become profitable because the portal exists."],
          ]}
        />
      </Stack>
      <Stack gap={8}>
        <H2>How selling EPR certificates makes money</H2>
        <Text>
          A certificate is kilograms of key metal you produced and sold. From 1
          April 2026 the only legal trade is on the CPCB–MSTC platform. The 14
          March 2024 amendment fixes the price between 30% and 100% of
          environmental compensation. A blog figure of about ₹15/kg for a
          lithium-ion battery credit is not this band.
        </Text>
        <Table
          headers={["Metal", "Floor, 30% of EC", "Ceiling, 100% of EC", "Why it matters here"]}
          columnAlign={["left", "right", "right", "left"]}
          rows={[
            ["Lithium", "₹720/kg", "₹2,400/kg", "Scarce. On 29 Oct 2026 only 188 tonnes of lithium credits were still unsold, against a displayed target of 92,365 tonnes"],
            ["Cobalt, nickel, manganese", "₹166/kg", "₹555/kg", "Issued on the kilograms you actually sell, not on the tonne of black mass"],
            ["Copper", "₹81/kg", "₹270/kg", "Only if your salt or cathode sale includes it"],
            ["Aluminium, iron", "₹36/kg", "₹120/kg", "Low value. LFP’s iron does not rescue a weak lithium price"],
            ["Lead, for comparison", "₹5.4/kg", "₹18/kg", "A deep, oversupplied market. Gravita’s scale is in this metal, and the certificate is cheap"],
          ]}
        />
        <Text size="small" tone="tertiary">
          Source: CPCB environmental compensation guidelines, September 2024, and
          rule 10(17) as amended on 14 March 2024. Volumes: Recykal Times, 29
          October 2026. Venue: MSTC electronic platform from 1 April 2026.
        </Text>
        <EprStack fullMetal={fullMetal} />
      </Stack>
      <Stack gap={8}>
        <H2>How to increase the profit</H2>
        <Table
          headers={["Lever", "What it is worth", "Do this"]}
          striped
          rows={[
            ["Keep the certificate", "About ₹4 crore at the floor, ₹9 crore in the scarcity case, ₹15 crore at the ceiling, on 700 tonnes of NMC", "The refiner who sells the salt should hold the certificate. Pass it back only when two sellers demand that."],
            ["Refuse LFP", "Salt value about ₹191/kg against ₹80–130/kg of powder", "Hyderabad phone and laptop scrap is LCO. Campaign one chemistry at a time."],
            ["Get from 85% to 100% of the China salt price", "About ₹100/kg of NMC, larger than the floor certificate", "Year one can be industrial grade. Qualify one buyer in year two. Purity of 99% is also the Mines-scheme gate."],
            ["Pay on the assay", "A 2-point miss on cobalt is tens of rupees per kilogram of powder", "ICP before payment. Reject lots under the contracted cobalt grade."],
            ["Stay at 1,000 tpa", "The same metal margin pays back ₹40 crore in about three years and ₹100 crore in about eight", "Rubamin’s ₹525 crore quote is a 5,000 tpa ceiling, not line one."],
            ["Toll when the powder is expensive", "At a ₹600/kg buy the metal spread on NMC at 85% realisation is gone", "Process a battery maker’s black mass for a fee and keep a defined share of the certificate."],
          ]}
        />
      </Stack>
      <Stack gap={8}>
        <H2>Machinery and location, in the order to spend</H2>
        <Table
          headers={["Step", "Where", "Spend", "Stop if"]}
          striped
          rows={[
            ["1. Trial", "C-MET know-how is listed at ₹5.69 lakh plus tax. A 100 kg-a-day pilot is about ₹50 lakh excluding land. LN Indtech builds the skid.", "Under ₹1 crore, on one tonne of the powder you can really buy", "Cobalt recovery or purity misses 99%"],
            ["2. Land", "Patancheru–Pashamylaram, Sangareddy. Residue to Dundigal TSDF or GEPIL at Rakamcharla. Six to ten acres.", "About ₹12–20 crore", "TSPCB says the plot cannot hold a chemical plant"],
            ["3. Plant", "Leach, solvent extraction, crystallisers, scrubber, ZLD, ICP lab.", "₹40–100 crore. The Mines grant is capped at ₹25 crore.", "The only bids are catalogue plants, or the only feedstock is LFP"],
            ["4. Certificates", "eprbattery.cpcb.gov.in, then the MSTC platform only.", "About ₹6–8 crore of powder inventory, separate from machinery", "CPCB will not credit salts made from purchased black mass"],
          ]}
        />
        <Divider />
        <Text size="small" tone="tertiary">
          Company figures are FY25 filings. EPR bands are CPCB rates. Re-check
          the MSTC screen on the day you first bid.
        </Text>
      </Stack>
    </Stack>
  );
}

function EprStack({ fullMetal }: { fullMetal: number }) {
  const [mode, setMode] = useCanvasState<EprMode>("hydro-epr-mode", "scarce");
  const tonnes = 700;
  const realised = fullMetal * 0.85;
  const metalSpread = realised - 350 - 50;
  const epr = mode === "none" ? 0 : eprPerKg(mode === "floor" ? "floor" : mode === "ceiling" ? "ceiling" : "scarce");
  const metalCr = tonnes * 1000 * metalSpread;
  const eprCr = tonnes * 1000 * epr;
  const total = metalCr + eprCr;
  const payback = total > 0 ? `${(100 / (total / 1e7)).toFixed(1)} yr` : "None";
  return (
    <Stack gap={10}>
      <H3>What the certificate adds, on 700 tonnes of NMC</H3>
      <Text>
        Metal case is fixed at 85% of the China salt price, black mass at
        ₹350/kg, and conversion at ₹50/kg. Scarce means lithium at ₹2,400/kg and
        cobalt, nickel and manganese at the ₹166 floor.
      </Text>
      <Row gap={8} wrap>
        {([
          ["none", "Pass the certificate back"],
          ["floor", "All metals at the floor"],
          ["scarce", "Lithium at the ceiling"],
          ["ceiling", "Every metal at the ceiling"],
        ] as Array<[EprMode, string]>).map(([id, label]) => (
          <Pill key={id} active={mode === id} onClick={() => setMode(id)}>
            {label}
          </Pill>
        ))}
      </Row>
      <Grid columns={4} gap={16}>
        <Stat value={cr(metalCr)} label="Metal cash margin" />
        <Stat value={cr(eprCr)} label="EPR cash, if you keep it" tone={eprCr > 0 ? "success" : "warning"} />
        <Stat value={cr(total)} label="Combined cash margin" tone={total > 0 ? "success" : "danger"} />
        <Stat value={payback} label="Payback on a ₹100 cr plant" />
      </Grid>
      <Text size="small" tone="tertiary">
        {`Certificate in this switch is ₹${Math.round(epr)}/kg. If the seller raises the powder price by that amount, the gain is zero.`}
      </Text>
    </Stack>
  );
}

function Economics() {
  const [chem, setChem] = useCanvasState<Chem>("hydro-chem", "nmc");
  const [buy, setBuy] = useCanvasState<Buy>("hydro-buy", 350);
  const [real, setReal] = useCanvasState<Real>("hydro-real", 85);
  const [conv, setConv] = useCanvasState<Conv>("hydro-conv", 50);
  const [util, setUtil] = useCanvasState<Util>("hydro-util", 70);
  const [capex, setCapex] = useCanvasState<Capex>("hydro-capex", 100);

  const full = revenuePerKg(chem);
  const realised = (full.total * real) / 100;
  const spread = realised - buy - conv;
  const tonnes = NAMEPLATE_TPA * (util / 100);
  const ebitda = tonnes * 1000 * spread;
  const feed = tonnes * 1000 * buy;
  const conversion = tonnes * 1000 * conv;
  const revenue = tonnes * 1000 * realised;
  const payback = ebitda > 0 ? `${(capex / (ebitda / 1e7)).toFixed(1)} yr` : "None";
  const breakeven = Math.round(realised - conv);

  return (
    <Stack gap={10}>
      <H2>Cash margin on a 1,000 tpa refinery</H2>
      <Text>
        Pick the chemistry and the prices. Revenue is the salt value above,
        multiplied by the realisation you think year one can actually collect.
        Conversion cost is everything except black mass: reagents, power, people,
        effluent and maintenance. The Torino study put reagents and energy at
        about 1–1.5% of operating cost each, because feedstock dominated, which
        is roughly ₹20–30/kg. ₹50/kg is the planning case. ₹80/kg is the cautious
        case. Depreciation, interest and tax are not deducted.
      </Text>
      <Row gap={8} wrap>
        <Text size="small" tone="secondary">Chemistry</Text>
        {(["nmc", "lco", "lfp"] as Chem[]).map((c) => (
          <Pill key={c} active={chem === c} onClick={() => setChem(c)}>
            {ASSAY[c].label}
          </Pill>
        ))}
      </Row>
      <Row gap={8} wrap>
        <Text size="small" tone="secondary">Black mass buy ₹/kg</Text>
        {([200, 350, 450, 600] as Buy[]).map((v) => (
          <Pill key={v} active={buy === v} onClick={() => setBuy(v)}>
            {v}
          </Pill>
        ))}
      </Row>
      <Row gap={8} wrap>
        <Text size="small" tone="secondary">Price realisation</Text>
        {([70, 85, 100] as Real[]).map((v) => (
          <Pill key={v} active={real === v} onClick={() => setReal(v)}>
            {`${v}%`}
          </Pill>
        ))}
      </Row>
      <Row gap={8} wrap>
        <Text size="small" tone="secondary">Conversion cost ₹/kg</Text>
        {([25, 50, 80] as Conv[]).map((v) => (
          <Pill key={v} active={conv === v} onClick={() => setConv(v)}>
            {v}
          </Pill>
        ))}
      </Row>
      <Row gap={8} wrap>
        <Text size="small" tone="secondary">Utilisation</Text>
        {([50, 70, 90] as Util[]).map((v) => (
          <Pill key={v} active={util === v} onClick={() => setUtil(v)}>
            {`${v}%`}
          </Pill>
        ))}
      </Row>
      <Row gap={8} wrap>
        <Text size="small" tone="secondary">Installed plant</Text>
        {([40, 100, 210] as Capex[]).map((v) => (
          <Pill key={v} active={capex === v} onClick={() => setCapex(v)}>
            {`₹${v} cr`}
          </Pill>
        ))}
      </Row>
      <Text size="small" tone="tertiary">
        ₹40 crore is about ₹42 lakh per annual tonne, the Torino intensity, on
        1,000 tpa. ₹100 crore is the planning budget with Indian effluent scope.
        ₹210 crore is the same intensity applied to a 5,000 tpa line, shown so a
        big plant can be tested against a 1,000 tpa book of tonnes.
      </Text>
      <Grid columns={4} gap={16}>
        <Stat value={`${Math.round(tonnes).toLocaleString("en-IN")} t`} label="Black mass processed" />
        <Stat value={inr(realised)} label="Revenue per kg after realisation" />
        <Stat
          value={cr(ebitda)}
          label="Cash margin after black mass and conversion"
          tone={ebitda >= 0 ? "success" : "danger"}
        />
        <Stat
          value={payback}
          label={`Payback on ₹${capex} cr`}
          tone={ebitda > 0 ? "info" : "danger"}
        />
      </Grid>
      <Table
        headers={["Line", "This case", "Basis"]}
        columnAlign={["left", "right", "left"]}
        rows={[
          ["Salt revenue", cr(revenue), `${ASSAY[chem].label}, ${real}% of the China price`],
          ["Black mass", cr(-feed), `₹${buy}/kg delivered and assayed`],
          ["Conversion", cr(-conversion), `₹${conv}/kg, excluding feedstock`],
          ["Cash margin", cr(ebitda), "Before depreciation, interest and tax"],
          ["Breakeven buy", `${inr(breakeven)}/kg`, "Spread is zero at this delivered price"],
        ]}
        rowTone={[
          undefined,
          "warning",
          "warning",
          ebitda >= 0 ? "success" : "danger",
          "info",
        ]}
      />
      <Text size="small" tone="tertiary">
        {`Default is NMC, ₹350/kg, 85% realisation, ₹50/kg conversion, 70% utilisation, ₹100 crore plant. LFP at a realistic ₹80–130/kg buy is kinder than the ₹200 button, and it is still a lithium-only business. At full price its salt value is about ${inr(revenuePerKg("lfp").total)} per kg.`}
      </Text>
    </Stack>
  );
}
