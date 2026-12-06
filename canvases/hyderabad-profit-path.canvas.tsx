import {
  BarChart,
  Callout,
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

const USD = 85;
const LI2CO3 = 11.758 * USD;
const NISO4 = 3.618 * USD;
const COSO4 = 10.314 * USD;
const NMC = { li: 0.04, ni: 0.1, co: 0.08, mn: 0.05 };
const TONNES = 700;

function metalPerKg() {
  const li = ((NMC.li * 0.9) / 0.188) * LI2CO3;
  const ni = ((NMC.ni * 0.99) / 0.223) * NISO4;
  const co = ((NMC.co * 0.99) / 0.21) * COSO4;
  const mn = NMC.mn * 0.95 * 181;
  return li + ni + co + mn;
}

function eprPerKg(mode: "floor" | "scarce" | "ceiling") {
  const liKg = NMC.li * 0.9;
  const niKg = NMC.ni * 0.99;
  const coKg = NMC.co * 0.99;
  const mnKg = NMC.mn * 0.95;
  const li = mode === "floor" ? 720 : 2400;
  const other = mode === "ceiling" ? 555 : 166;
  return liKg * li + (niKg + coKg + mnKg) * other;
}

function cr(rupees: number): string {
  const v = rupees / 1e7;
  const sign = v < 0 ? "−" : "";
  return `${sign}₹${Math.abs(v).toFixed(1)} cr`;
}

type EprMode = "none" | "floor" | "scarce" | "ceiling";

export default function ProfitPath() {
  const fullMetal = metalPerKg();
  return (
    <Stack gap={28}>
      <Stack gap={8}>
        <H1>How this plant makes more money</H1>
        <Text tone="secondary">
          Decision note for the Hyderabad hydromet refinery. Company figures are
          FY25 filings and annual reports. EPR bands are the CPCB environmental
          compensation rates. Certificate income is extra only when the purchase
          contract does not already hand it back to the scrap seller.
        </Text>
      </Stack>

      <Callout tone="info" title="Best path: 1,000 tpa salt plant in Sangareddy, and keep the lithium certificate">
        Move forward with hydrometallurgy on assayed LCO or NMC black mass, on
        6–10 acres in Patancheru–Pashamylaram, with a ₹40–100 crore plant. Do
        not start with a shredder, an LFP contract, or a ₹525 crore line. The
        profit increase over selling salts alone is the EPR certificate on the
        metal you produce and sell. Gravita, the most profitable recycler in
        India, gives that certificate back to battery makers and treats it as
        profit-neutral. You should keep it until a seller forces you to pay it
        away. On the default NMC case, keeping lithium at the top of the legal
        band and the other metals at the floor adds about ₹9 crore a year at
        700 tonnes.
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
          series={[
            {
              name: "PAT margin (%)",
              data: [10.3, 8.1, 4.0, 1.5, -22.8],
              tone: "info",
            },
          ]}
          valueSuffix="%"
          yMin={-30}
          yMax={14}
          beginAtZero={false}
          height={220}
          referenceLines={[{ value: 0, label: "Breakeven" }]}
        />
        <Text size="small" tone="tertiary">
          RecycleKaro standalone PAT ₹18.92 crore on operating revenue ₹183.70
          crore, annual report filed for FY25. Gravita consolidated PAT ₹312
          crore on ₹3,869 crore. Lohum ₹33 crore on ₹821 crore (Altius; a second
          tracker says ₹835 crore). Attero ₹14.6 crore on ₹961 crore, Entrackr
          from RoC, 24 March 2026. BatX loss ₹7.8 crore on ₹34.2 crore.
        </Text>
        <Table
          headers={["Company", "FY25 revenue", "FY25 PAT", "Net margin", "Where the profit sits", "What they do with EPR"]}
          columnAlign={["left", "right", "right", "right", "left", "left"]}
          rowTone={["success", "success", "info", "warning", "danger"]}
          striped
          rows={[
            [
              "RecycleKaro (Evergreen)",
              "₹184 cr",
              "₹18.9 cr",
              "10.3%",
              "Sale of finished metals ₹178.9 crore. Consolidated PAT was ₹22.3 crore on total income of ₹220.6 crore.",
              "EPR sales ₹4.77 crore, up from ₹0.42 crore. Real money, and only 2.6% of operating revenue.",
            ],
            [
              "Gravita",
              "₹3,869 cr",
              "₹312 cr",
              "8.1%",
              "Lead is 88%+ of revenue. Adjusted EBITDA ₹404 crore, 10.43%. Pre-tax ROIC 27%. Value-added products 46% of revenue.",
              "Management told investors on 5 May 2025 that OEM-tolling certificates are passed back, and they do not put EPR profit in the plan. It is a tool to pay up for domestic scrap.",
            ],
            [
              "Lohum",
              "₹821 cr",
              "₹33 cr",
              "4.0%",
              "EBITDA margin 10.5%. Recycling and refined salts are the bulk. Second-life packs and a smaller new-pack line sit beside them.",
              "Not broken out in the public summaries. The reported profit is explained as materials, not as certificates.",
            ],
            [
              "Attero",
              "₹961 cr",
              "₹14.6 cr",
              "1.5%",
              "Product sales ₹822 crore. Material was 89% of cost. EBITDA margin 3.22%. PAT was ₹14.5 crore in FY24 on half the sales.",
              "Services, including EPR compliance, are the non-product slice. They did not stop the margin from compressing as sales grew.",
            ],
            [
              "BatX",
              "₹34 cr",
              "−₹7.8 cr",
              "−23%",
              "5,100 tpa hub, salts and black mass, still scaling. Expenses ₹42 crore.",
              "Not disclosed. A loss-making plant does not become profitable because the portal exists.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>How selling EPR certificates makes money</H2>
        <Text>
          A certificate is not a permit you print. CPCB’s generation note says
          the kilograms equal the key metal you produced and sold. Lithium-ion
          key metals are lithium, nickel, manganese, cobalt, aluminium, iron and
          copper. You need the sales invoice. From 1 April 2026 the only legal
          trade is on the CPCB–MSTC electronic platform. The gazette of 14 March
          2024 fixes the price between 30% and 100% of environmental compensation.
          One industry blog quotes about ₹15/kg for a lithium-ion battery credit.
          That is not the CPCB metal band. Use the metal band below.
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
          rule 10(17) of the Battery Waste Management Rules as amended on 14
          March 2024. Volumes: Recykal Times reading of the CPCB dashboard, 29
          October 2026. Trading venue: MSTC electronic platform, live for battery
          metals from 1 April 2026.
        </Text>
        <Text>
          On the NMC assay used in the hydromet plan, one kilogram of black mass
          yields 36 grams of lithium, 99 grams of nickel, 79 grams of cobalt and
          48 grams of manganese. Priced at the floor, that bundle is about ₹63.
          If lithium clears at the ceiling and the other three stay at the floor,
          it is about ₹124. If every metal clears at the ceiling, it is about
          ₹212. RecycleKaro’s entire EPR line was ₹4.8 crore. A 700-tonne NMC
          book at the scarcity price is already larger than that, which is why
          the contract has to say who owns the certificate.
        </Text>
        <EprStack fullMetal={fullMetal} />
      </Stack>

      <Stack gap={8}>
        <H2>How to increase the profit</H2>
        <Table
          headers={["Lever", "What it is worth", "Do this"]}
          striped
          rows={[
            [
              "Keep the certificate",
              "About ₹4 crore at the floor, ₹9 crore in the scarcity case, ₹15 crore at the ceiling, on 700 tonnes of NMC",
              "Write the purchase contract so the refiner who sells the salt is the certificate holder. Match invoices, recovery and portal entries. Gravita’s pass-through is what you do only when two sellers demand it.",
            ],
            [
              "Refuse LFP",
              "Salt value about ₹191/kg against ₹80–130/kg of powder. The spread does not pay a chemical plant",
              "Hyderabad phone and laptop scrap is LCO, high cobalt. Two-wheeler EV packs trending to LFP are a different business. Campaign one chemistry at a time.",
            ],
            [
              "Get from 85% to 100% of the China salt price",
              "About ₹100/kg of NMC, larger than the floor certificate",
              "Year one can be industrial grade. Qualify one cathode or chemical buyer in year two. Purity of 99% is also the Mines-scheme gate.",
            ],
            [
              "Pay on the assay",
              "A 2-point miss on cobalt at ₹877/kg of sulphate is tens of rupees per kilogram of powder",
              "ICP before payment. Reject lots under the contracted cobalt grade. Circulogy and SMM both describe payable settlement, not a flat truck price.",
            ],
            [
              "Stay at 1,000 tpa",
              "The same ₹12 crore metal margin pays back ₹40 crore in about three years and ₹100 crore in about eight. It does not pay back ₹525 crore",
              "Rubamin’s ₹525 crore quote is a 5,000 tpa ceiling, not line one. India formally recycled about 5,040 tonnes of lithium batteries in 2025.",
            ],
            [
              "Toll when the powder is expensive",
              "At a ₹600/kg buy the metal spread on NMC at 85% realisation is gone",
              "Process a battery maker’s black mass for a fee and return the salts. Keep a defined share of the certificate instead of taking the price risk.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Machinery and location, in the order to spend</H2>
        <Text>
          The websites that quote a hydromet plant under ₹15 crore, or a 5
          tonne-an-hour lithium line for ₹20 lakh, do not match the motors and
          the scope. The sites worth acting on are C-MET’s technology transfer,
          an Indian pilot fabricator, and a performance-guaranteed commercial
          train. Land is the Patancheru–Pashamylaram red-category belt, because
          acid, solvent and zero-liquid-discharge do not belong inside GHMC or in
          an electronics park.
        </Text>
        <Table
          headers={["Step", "Where", "Spend", "Stop if"]}
          striped
          rows={[
            [
              "1. Trial",
              "C-MET know-how is listed at ₹5.69 lakh plus tax. Their own note puts a 100 kg-a-day pilot near ₹50 lakh excluding land. LN Indtech (blackmass.in) builds the skid.",
              "Under ₹1 crore, on one tonne of the powder you can really buy",
              "Cobalt recovery or purity misses the spec you need for 99%",
            ],
            [
              "2. Land",
              "Patancheru–Pashamylaram, Sangareddy. Residue path to the Dundigal TSDF or GEPIL at Rakamcharla. Six to ten acres.",
              "About ₹12–20 crore at the ₹5,000/sqm working price for this corridor",
              "TSPCB says the plot cannot hold a chemical plant, or environmental clearance is required and you have not filed it",
            ],
            [
              "3. Plant",
              "Leach, solvent extraction, crystallisers, scrubber, ZLD, ICP lab. Contracted on recovery and purity, with holdback until an independent assay passes.",
              "₹40–100 crore installed. The Mines grant is 20% and capped at ₹25 crore for a new company. It arrives after approval.",
              "The only bids are catalogue plants, or the only feedstock is LFP",
            ],
            [
              "4. Certificates",
              "Register on eprbattery.cpcb.gov.in, then trade only on the MSTC platform. No side letter.",
              "Working capital of about ₹6–8 crore for two months of powder, separate from machinery",
              "CPCB will not credit salts made from your purchased black mass. Renegotiate so the battery processor and you are one registered chain.",
            ],
          ]}
        />
        <Text>
          Shredder listings checked earlier, and still the wrong first machine
          for this route: Labh Group ₹20 lakh, Azad’s IndiaMART card ₹25 lakh
          against their own ₹1 crore itemised train, Fabtex / Maxin ₹17 lakh for
          a shredder only, Jewel Tech ₹65 lakh, Createch ₹1.8 crore, and a
          Chinese 1 t/h mechanical line at $211,500 EXW. Those buy a black-mass
          plant. This plan buys salt capacity. Add a shredder later only if you
          cannot contract powder and CPCB requires you to be the party that
          processed the battery.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>Websites behind these numbers</H2>
        <Text>
          Official: eprbattery.cpcb.gov.in, the certificate-generation note and
          the 14 March 2024 amendment; CPCB environmental compensation guidelines
          of September 2024; Battery Waste Management Rules consolidated through
          2025; Ministry of Mines gazette of 8 September 2025; NITI Aayog,
          January 2026; TSPCB and TS-iPASS; C-MET’s technology-transfer notice.
          Companies: Gravita FY25 annual report and the 5 May 2025 call;
          RecycleKaro FY25 annual report; Attero via Entrackr; Lohum via Altius;
          BatX via Inc42. Prices: Shanghai Metals Market, 3 December 2026.
          Market commentary used only where it cites the portal or a filing:
          Recykal Times, 29 October 2026, and Circulogy’s black-mass band updated
          16 November 2026. A May 2026 Rewasto note that puts lithium-ion credits
          near ₹15/kg was not used as a price.
        </Text>
        <Divider />
        <Text size="small" tone="tertiary">
          Re-check the MSTC screen and the CPCB band on the day you first bid.
          This is a research plan, not a bid, a consent, or a forecast of the
          certificate auction.
        </Text>
      </Stack>
    </Stack>
  );
}

function EprStack({ fullMetal }: { fullMetal: number }) {
  const [mode, setMode] = useCanvasState<EprMode>("epr-mode", "scarce");
  const realised = fullMetal * 0.85;
  const metalSpread = realised - 350 - 50;
  const epr = mode === "none" ? 0 : eprPerKg(mode === "floor" ? "floor" : mode === "ceiling" ? "ceiling" : "scarce");
  const totalPerKg = metalSpread + epr;
  const metalCr = (TONNES * 1000 * metalSpread) / 1e7;
  const eprCr = (TONNES * 1000 * epr) / 1e7;
  const totalCr = metalCr + eprCr;
  const payback100 = totalCr > 0 ? `${(100 / totalCr).toFixed(1)} yr` : "None";

  return (
    <Stack gap={10}>
      <H3>What the certificate adds, on 700 tonnes of NMC</H3>
      <Text>
        Metal case is fixed: 85% of the China salt price, black mass at ₹350/kg,
        conversion at ₹50/kg. That is the default year from the hydromet plan.
        The switch only changes the certificate. Scarce means lithium at
        ₹2,400/kg and cobalt, nickel and manganese at the ₹166 floor, which
        matches a market where lithium credits are tight and the other metals
        are not.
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
        <Stat value={cr(metalCr * 1e7)} label="Metal cash margin" />
        <Stat value={cr(eprCr * 1e7)} label="EPR cash, if you keep it" tone={eprCr > 0 ? "success" : "warning"} />
        <Stat value={cr(totalCr * 1e7)} label="Combined cash margin" tone={totalCr > 0 ? "success" : "danger"} />
        <Stat value={payback100} label="Payback on a ₹100 cr plant" />
      </Grid>
      <Text size="small" tone="tertiary">
        {`Metal value before the grade discount is ₹${Math.round(fullMetal)}/kg. Certificate in this switch is ₹${Math.round(epr)}/kg. Combined margin per kilogram is ₹${Math.round(totalPerKg)}. If the seller raises the powder price by the certificate amount, the gain is zero. That is the Gravita outcome.`}
      </Text>
    </Stack>
  );
}
