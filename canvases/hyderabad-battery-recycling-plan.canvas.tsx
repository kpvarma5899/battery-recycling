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

const NAMEPLATE_TPA = 2000;
const BM_YIELD = 0.45;
const CU_YIELD = 0.08;
const AL_YIELD = 0.05;
const CU_RS_PER_KG = 650;
const AL_RS_PER_KG = 160;
const CASH_OPEX_RS_PER_KG = 30;
/** Assumed lithium metal in mixed consumer-electronics packs. Not an assay. */
const LI_KG_PER_TONNE = 12;
const EPR_FLOOR_RS_PER_KG_LI = 720;
const EPR_CEILING_RS_PER_KG_LI = 2400;
type Buy = 150 | 220 | 300;
type Bm = 300 | 450 | 600;
type Util = 50 | 70 | 85;
type Epr = "none" | "floor" | "ceiling";
type MachineCr = 2.5 | 4 | 15;

function cr(rupees: number): string {
  const v = rupees / 1e7;
  const sign = v < 0 ? "−" : "";
  return `${sign}₹${Math.abs(v).toFixed(1)} cr`;
}

export default function HyderabadBatteryRecyclingPlan() {
  return (
    <Stack gap={28}>
      <Stack gap={8}>
        <H1>Hyderabad battery recycling: research plan</H1>
        <Text tone="secondary">
          Decision brief for a plant serving Hyderabad. Figures are from company
          filings, annual reports, CPCB, MoEFCC, NITI Aayog, and the Ministry of
          Mines, dated in the source notes. Unit economics are a scenario, not a
          bankable DPR.
        </Text>
      </Stack>

      <Callout tone="warning" title="Profitable only below about ₹233 per kg of scrap">
        At a black-mass price of ₹450/kg, this 2,000 tpa mechanical plant covers
        feedstock and ₹30/kg of cash processing only when delivered scrap stays
        under about ₹233/kg. That is inside the September 2025 BusinessLine band
        of ₹100–150/kg, and outside the November 2025 Namo quote of about ₹300/kg.
        At ₹300/kg and ₹450/kg black mass, the same plant loses on the order of
        ₹9 crore a year at 70% utilisation. A cheaper machine shortens payback
        when the spread is positive. It does not create the spread. Gravita and
        Lohum are profitable. A Hyderabad black-mass plant is profitable only
        inside that price window, or on a tolling fee that does not leave you
        long the scrap price.
      </Callout>

      <Callout tone="warning" title="Do not copy BatX’s website as the business case">
        BatX Energies reported standalone revenue of ₹34.2 crore and a net loss
        of ₹7.8 crore in FY25 (Inc42 filings summary; expenses ₹42.0 crore).
        FY24 revenue was ₹23.5 crore. Its Sikandrabad hub is sized at 5,100
        tonnes of batteries a year and is still scaling. The Indian businesses
        that actually publish profits are Gravita (mostly lead) and, more
        thinly, Lohum. Black-mass-only lithium recycling has almost no spread
        once scrap is bid up.
      </Callout>

      <Grid columns={4} gap={16}>
        <Stat value="5,040 t" label="Formal LIB recycling, India 2025" />
        <Stat value="₹312 cr" label="Gravita PAT, FY25" tone="success" />
        <Stat value="−₹7.8 cr" label="BatX net loss, FY25" tone="danger" />
        <Stat value="188 t" label="Lithium EPR credits left, 29 Oct 2026" tone="warning" />
      </Grid>

      <Stack gap={8}>
        <H2>What the market actually is</H2>
        <Text>
          Near-term lithium feedstock in India is consumer electronics, not EV
          packs. NITI Aayog’s January 2026 circular-economy paper estimates 36,000
          tonnes of end-of-life lithium-ion batteries in 2025: 33,120 tonnes from
          consumer electronics, 1,080 tonnes from EVs, and 1,800 tonnes from
          energy storage. Of that, about 5,040 tonnes were expected through formal
          channels, 18,000 tonnes informal, and 12,600 tonnes uncollected. PIB, on
          16 December 2025, said 43 lithium-ion recyclers were registered and
          15,370 tonnes had been recycled since the 2022 rules. Hyderabad should
          be planned as a consumer-electronics and scrap-trade catchment, with EV
          packs as a later stream.
        </Text>
        <Grid columns={2} gap={20}>
          <Stack gap={6}>
            <H3>Where 2025 end-of-life lithium batteries go</H3>
            <BarChart
              categories={["Formal channels", "Informal collection", "Uncollected"]}
              series={[
                {
                  name: "Thousand tonnes",
                  data: [5.04, 18, 12.6],
                  tone: "info",
                },
              ]}
              valueSuffix=" kt"
              height={220}
            />
            <Text size="small" tone="tertiary">
              Source: NITI Aayog, Advancing Circular Economy of E-waste and
              Lithium-Ion Batteries in India, January 2026. Single year, 2025
              estimate.
            </Text>
          </Stack>
          <Stack gap={6}>
            <H3>Reported end-of-life lithium battery availability</H3>
            <BarChart
              categories={["2023", "2025", "2035"]}
              series={[
                {
                  name: "Thousand tonnes",
                  data: [19, 36, 233],
                  tone: "neutral",
                },
              ]}
              valueSuffix=" kt"
              height={220}
            />
            <Text size="small" tone="tertiary">
              Source: same NITI paper. 19 kt (2023) and 233 kt (2035) are the
              reported series endpoints; 36 kt is the 2025 estimate in the same
              paper. Intermediate years are not plotted.
            </Text>
          </Stack>
        </Grid>
        <Text>
          The same paper projects Indian lithium-ion demand from 16 GWh in 2023
          to 248 GWh in 2035. A separate NITI estimate, cited by PIB on 16
          December 2025, put 2025 demand at 40 GWh and 2030 at about 210 GWh.
          Use the waste-tonne series for plant sizing. Demand in gigawatt-hours
          does not become scrap for five to ten years.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>Who is profitable, and how</H2>
        <Text>
          Profit in this industry sits in three places: a mature metal with a
          deep scrap market (lead), enough scale that a 4% net margin still
          throws off cash (Lohum), or a tolling contract where the OEM owns the
          battery and the recycler is paid to process it. It does not sit in a
          small plant that buys lithium scrap on the open market and sells black
          mass.
        </Text>
        <BarChart
          categories={["Gravita", "Lohum", "Attero", "BatX"]}
          series={[
            {
              name: "PAT margin, FY25 (%)",
              data: [8.1, 4.0, 1.5, -22.8],
              tone: "info",
            },
          ]}
          valueSuffix="%"
          yMin={-30}
          yMax={12}
          beginAtZero={false}
          height={220}
          referenceLines={[{ value: 0, label: "Breakeven" }]}
        />
        <Text size="small" tone="tertiary">
          Margins calculated from reported FY25 revenue and PAT. Gravita ₹312 cr
          / ₹3,869 cr. Lohum ₹33.00 cr / ₹821.06 cr (Altius, filings). Attero
          ₹14.6 cr / ₹961 cr (Entrackr, 24 Mar 2026, RoC). BatX −₹7.8 cr / ₹34.2
          cr (Inc42 filings page). A second Lohum tracker quotes ₹835 cr revenue;
          margin would be about 4% either way.
        </Text>
        <Table
          headers={["Company", "FY25 revenue", "FY25 PAT", "Model that produces the number", "What to copy"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["success", "success", "warning", "danger"]}
          striped
          rows={[
            [
              "Gravita India",
              "₹3,869 cr",
              "₹312 cr",
              "Lead is 88%+ of revenue. 1.74 lakh+ tonnes of lead products. Adjusted EBITDA ₹404 cr, margin 10.43%. Pre-tax ROIC 27%. Lead EBITDA about ₹20,500 per tonne of lead.",
              "Tolling for OEMs, domestic scrap under the battery rules, value-added refined metal, and strict working capital. Gravita told investors on 5 May 2025 that most procurement is tolling for OEMs and those EPR credits are passed back.",
            ],
            [
              "Lohum Cleantech",
              "₹821 cr",
              "₹33 cr",
              "EBITDA ₹86.5 cr, margin 10.5%, down from 12.1% in FY24 as costs grew faster than sales. Depreciation and interest both rose with capacity.",
              "Three products off one feedstock: recycle to salts, second-life packs where cells still hold charge, and a smaller new-pack business. Company statements put recycling and refined materials near 80% of revenue.",
            ],
            [
              "Attero",
              "₹961 cr",
              "₹14.6 cr",
              "Revenue more than doubled from ₹446 cr in FY24. PAT stayed flat at ₹14.5–14.6 cr. Material was 89% of cost (₹834 cr). EBITDA margin 3.22%. Product sales ₹822 cr.",
              "Scale alone does not fix a scrap-priced business. Attero’s own materials claim a mechanical-hydro route near US$3,500 capex per tonne of lithium batteries, versus about US$5,000 for peers. That claim is company-stated.",
            ],
            [
              "BatX Energies",
              "₹34.2 cr",
              "−₹7.8 cr",
              "Hub-and-spoke. HUB-1 at Sikandrabad, Bulandshahr, 5,100 tpa, hydrometallurgy, claimed 97–99% recovery. Sells black mass, battery-grade salts, plastic and aluminium. VinFast factory and aftersales contract (July 2025). Founders told Inc42 FY25 revenue was about US$4.5 million and they hoped for US$10–12 million in FY26.",
              "In-house machines, OEM offtake, and a path from black mass to salts. Do not underwrite Hyderabad on their recovery-rate claims or on an expectation of profit at ₹30–40 cr revenue.",
            ],
          ]}
        />
        <Text size="small" tone="tertiary">
          Gravita: FY25 annual report and 5 May 2025 earnings call. Lohum: Altius
          Investech summary of MCA figures. Attero: Entrackr, 24 March 2026.
          BatX: batxenergies.com/about, YourStory 14 Aug 2024, Inc42 11 Jul 2025,
          StopDown/Inc42 FY25 table. BatX also told YourStory in 2024 that a
          five-year metal-extraction build-out could support about ₹110 cr of
          revenue. That was a projection, and FY25 came in at ₹34.2 cr.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>Published lithium price points</H2>
        <Text>
          Two public quotes, four months apart, show why a fixed-margin DPR is
          unsafe. The Hindu BusinessLine (19 September 2025) described battery
          scrap at ₹100–150/kg and black mass near ₹300/kg, with roughly 2 kg of
          scrap making 1 kg of black mass, and “almost no margin.” Namo eWaste,
          on its 12 November 2025 investor call, said battery scrap was about
          ₹300/kg and that it was selling black mass at ₹450/kg, with another
          speaker citing about ₹600/kg in the market. Namo put fixed cost near
          ₹30/kg. BusinessLine’s refining illustration: 1 kg of black mass can
          yield about 20 g of lithium worth up to ₹300, plus nickel, cobalt and
          copper worth another ₹380–680. That spread is why the Mines subsidy
          pays for chemical extraction and refuses to pay for shredding.
        </Text>
        <Table
          headers={["Route", "Published capital", "What it sells", "Margin reality"]}
          rows={[
            [
              "Mechanical, black mass",
              "About ₹5–20 cr for a small plant, excluding land (consultant range). A shredding line for 10,000 t of batteries was described by Rubamin as ₹2–15 cr.",
              "Black mass, copper, aluminium, iron",
              "Spread disappears when scrap is ₹250–300/kg. This is the correct first asset, and a weak standalone P&L.",
            ],
            [
              "Hydrometallurgy to salts",
              "BusinessLine: a 5,000 tpa refining plant can cost north of ₹100 cr. Rubamin (Dec 2023): ₹525 cr planned for 5,000 tpa of black-mass refining; ₹400–600 cr to extract metals from the black mass of 10,000 t of batteries.",
              "Lithium carbonate, nickel and cobalt sulphates, manganese salts, at 99% purity if you want the subsidy",
              "This is where value is. It is also where technology qualification, effluent, and three months of working capital sit. Most Indian plants still export black mass.",
            ],
          ]}
        />
      </Stack>

      <Economics />

      <Stack gap={8}>
        <H2>Where to put it</H2>
        <Text>
          Lithium and lead battery reprocessing are red-category activities under
          CPCB’s industry classification (hazardous-waste recycling of battery
          components, and lead-acid plates). The plant does not belong inside
          GHMC residential fabric, in an electronics park written for assembly,
          or next to a new housing corridor on the ORR. It belongs in an existing
          red-category industrial estate with a road to a common hazardous-waste
          facility.
        </Text>
        <Table
          headers={["Site", "Why it is on the list", "Constraint", "Use"]}
          columnAlign={["left", "left", "left", "left"]}
          rowTone={["success", "info", "warning", "danger"]}
          striped
          rows={[
            [
              "Patancheru–Pashamylaram, Sangareddy",
              "Established red-category belt, about 35–45 km from Hyderabad scrap markets, on NH-65 / ORR. TSPCB already issues combined CFO and hazardous-waste authorisation here.",
              "Patancheru has a long pollution record. Expect a hard CFE review, not a fast one. Confirm plot-level siting distance from habitation and water bodies with TSPCB before you pay for land.",
              "Preferred site for Phase 1 mechanical recycling and a future hydromet plot.",
            ],
            [
              "Kothur–Shadnagar, NH-44, Rangareddy",
              "South corridor toward Bengaluru electronics scrap. Newer industrial land than Patancheru.",
              "Fewer operating red-category neighbours. A park that has not hosted chemical recycling may refuse the line of activity even if the district is industrial.",
              "Fallback if Sangareddy land or consent stalls, and if feedstock is southbound.",
            ],
            [
              "TSIIC Hardware Park Phase II and similar electronics parks",
              "NICDC’s land platform listed about 13.55 acres available and a sale price of ₹9,500/sqm. Seetharampur industrial park was listed at ₹4,162/sqm and fully allocated.",
              "These parks are for defence and electronics. A hydromet plant with an effluent plant is a poor fit, and the listed prices go stale.",
              "Do not buy here for recycling. Reconfirm any TSIIC price with the Price Fixation Committee.",
            ],
            [
              "Inside GHMC",
              "Close to Begum Bazaar, Musheerabad and Katedan scrap trade.",
              "Fire load of lithium, red category, and homes. Collection can sit in the city. Processing should not.",
              "Collection spoke only. No shredder, no acid, no furnace.",
            ],
          ]}
        />
        <Text>
          Telangana’s common hazardous-waste outlet cited in TSPCB consent
          conditions is the integrated TSDF at Dundigal, Medchal-Malkajgiri, with
          GEPIL at Rakamcharla, Pudur, Vikarabad as the other named facility. A
          February 2026 state monitoring report lists one integrated common TSDF,
          landfill capacity on a 25-year, 25-million-tonne basis, a 1.5 tonne/hour
          common incinerator, and about 1,15,000 tonnes a year reaching TSDFs.
          The DPR has to name which residue goes to which facility. A generic
          “hazardous waste will be disposed as per rules” line is how CFE files
          get queried.
        </Text>
        <Text>
          Land for Phase 1 is about 4 acres (shed, covered storage, truck apron,
          ETP reserve). At a working assumption of ₹5,000/sqm, which sits between
          the two NICDC listings above, 4 acres is about ₹8 crore before stamp
          duty and development. Hold another 4–6 acres, or an option, if
          hydrometallurgy is a real Phase 2. Namo eWaste told investors in
          November 2025 that the following year would be its first year of
          Hyderabad operations, on top of a 12,400 tpa lithium line commissioned
          at Nashik in July 2025. Assume local scrap will be competed for. Check
          whether that Hyderabad line is running before you fix a buy-price in
          the model.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>Compliance path</H2>
        <Text>
          The plant is legal only when four permissions match the same capacity,
          the same chemistry, and the same process drawing: TS-iPASS industry
          registration, TSPCB consent, hazardous-waste authorisation, and CPCB
          recycler registration. Changing from mechanical separation to chemical
          refining is a new consent, not a footnote.
        </Text>
        <Table
          headers={["Step", "Authority", "What they actually check"]}
          striped
          rows={[
            [
              "1. Company, GST, Udyam or large-industry registration",
              "MCA, GST, District Industries Centre via TS-iPASS",
              "Legal entity that can hold consents and later claim the Mines subsidy. Group B of that subsidy is global manufacturing revenue below ₹200 crore.",
            ],
            [
              "2. Detailed project report locked to the plot",
              "Your consultant, then TSPCB",
              "Chemistry, tpa, mass balance, water, effluent, stack, storage, products, and a layout. Machinery bought before CFE is a common way to end up with a plant the consent does not cover.",
            ],
            [
              "3. Consent for Establishment",
              "TSPCB, through TS-iPASS. Red category goes to the external committee.",
              "Water Act 1974 and Air Act 1981. Pre-establishment. Telangana uses CFE, not the CTE label used in some other states.",
            ],
            [
              "4. Build the controls, then Consent for Operation plus hazardous-waste authorisation",
              "TSPCB. Combined order is the state’s practice (circular 10 Oct 2022).",
              "Effluent treatment or zero liquid discharge, air-pollution control, storage, and a named disposal path for residue. Authorisation is under the Hazardous and Other Wastes Rules, 2016.",
            ],
            [
              "5. Recycler registration and EPR certificates",
              "CPCB portal eprbattery.cpcb.gov.in, verified by TSPCB",
              "GST, PAN, process flow, consent, Rule 6 authorisation, DIC certificate, geo-tagged photos, and a plant video. Certificates cannot exceed installed capacity. Fees in the CPCB recycler SOP are slabbed at ₹10,000, ₹20,000 and ₹40,000 by capacity. Confirm the live slab.",
            ],
            [
              "6. Factory, fire, labour, and insurance",
              "Factories inspectorate, Fire Services, labour department",
              "Lithium storage is a fire design problem. Public liability insurance applies to hazardous operations. These run in parallel with CFO, not after the first customer.",
            ],
          ]}
        />
        <H3>Battery Waste Management Rules, 2022</H3>
        <Text>
          Producers meet metal-specific EPR by buying certificates from registered
          recyclers. For rechargeable portable batteries, the collection target
          stays at 70% of the quantity placed in the market about five years
          earlier (2026–27 is 70% of 2021–22 placements), and 100% of what is
          collected must be recycled or refurbished. Minimum material recovery,
          as a share of dry battery weight, steps up as follows.
        </Text>
        <Table
          headers={["Battery type", "2024–25", "2025–26", "2026–27 onward"]}
          columnAlign={["left", "right", "right", "right"]}
          rows={[
            ["Portable", "70%", "80%", "90%"],
            ["Electric vehicle", "70%", "80%", "90%"],
            ["Automotive", "55%", "60%", "60%"],
            ["Industrial", "55%", "60%", "60%"],
          ]}
        />
        <Text size="small" tone="tertiary">
          Source: Battery Waste Management Rules, 2022, as consolidated with
          amendments through 2025. Recovery target is reduced by the share of
          non-recoverable hazardous content. CPCB may set the EPR certificate
          price between 30% and 100% of environmental compensation.
        </Text>
        <Text>
          CPCB’s September 2024 compensation guidelines set the ceiling that
          anchors those certificate prices. Lead-acid: ₹3,000/tonne handling plus
          ₹15,000/tonne processing, so ₹18/kg of lead, and a trading band of
          ₹5.4–18/kg. Lithium and other chemistries: ₹70,000/tonne for handling,
          collection and transport, plus processing. The resulting ceiling and
          band per kilogram of metal are lithium ₹2,400 (band ₹720–2,400), cobalt
          ₹555 (₹166–555), nickel ₹555 (₹166–555), manganese ₹555 (₹166–555),
          copper ₹270 (₹81–270), aluminium and iron ₹120 (₹36–120). On a 29
          October 2026 reading of the CPCB dashboard reported by Recykal, lead
          still had 8.49 lakh tonnes of credits available after transfers, while
          lithium had 843.6 tonnes generated, 655.5 tonnes transferred, and 188.1
          tonnes left, against a displayed lithium-linked target of 92,365 tonnes.
          Those tonnes are recovered key metal, not whole batteries. The scarcity
          is real. It is also not cash until a producer pays you and you are
          allowed to keep the certificate. In Gravita’s OEM tolling, the credit
          goes back to the battery company.
        </Text>
        <H3>Critical mineral recycling incentive</H3>
        <Text>
          Ministry of Mines gazette notification of 8 September 2025 (scheme
          tenure FY 2025–26 to FY 2030–31, ₹1,500 crore) pays for chemical
          extraction of critical minerals from secondary sources. For lithium
          scrap that means black mass to metal or salt. Shredding to black mass
          is explicitly outside the incentive. Output purity is normally at least
          99%, and yield of recoverable critical minerals at least 80%. Capex
          subsidy is 20% if production starts inside the fast window (14% or 17%
          if later). Opex subsidy is on incremental sales over a FY 2025–26 base
          year. A participant below ₹200 crore global manufacturing revenue is
          Group B: overall ceiling ₹25 crore, of which opex is capped at ₹5
          crore. Group A (₹200 crore and above) is capped at ₹50 crore, opex ₹10
          crore. State incentives, if any, stack on top. The unit must stay in
          commercial production for a lock-in after disbursal. Telangana’s EV and
          energy-storage policy (capital subsidy up to 20%, capped at ₹30 crore
          for mega projects and ₹2 crore otherwise) is written for EV and storage
          manufacturing under the electronics policy. Do not put that subsidy in
          the recycler’s sources-and-uses until ITE&C or Industries confirms
          recycling is an eligible line.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>Machinery: where the prices actually are</H2>
        <Text>
          A 2,000 tpa plant needs about 1 tonne an hour if it runs eight hours on
          250 days. The safe buy is one inerted mechanical line in that size, not
          a catalogue shredder and not a hydrometallurgy skid. Catalogue prices
          below ₹30 lakh for a “5 tonne/hour lithium plant” do not match the
          motor power printed next to them. A 40 kW drive cannot be a 5 t/h
          lithium line. Treat those listings as ads.
        </Text>
        <Table
          headers={["Listing", "Asked price", "What you actually get", "Use"]}
          columnAlign={["left", "right", "left", "left"]}
          rowTone={["danger", "danger", "warning", "info", "success", "success", "neutral"]}
          striped
          rows={[
            [
              "Labh Group, Ahmedabad, IndiaMART",
              "₹20 lakh",
              "Listed as a fully automatic 5 t/h plant at about 40 kW, price excluding taxes. Power and price cannot both be true for lithium cells.",
              "Do not shortlist.",
            ],
            [
              "Azad Industries, Faridabad, IndiaMART card",
              "₹25 lakh",
              "Same seller’s own itemised quotation for a full train is ₹1 crore. The ₹25 lakh card is not that train.",
              "Ignore the card. Use the itemised quote.",
            ],
            [
              "Fabtex / Maxin, Coimbatore, TradeIndia and IndiaMART",
              "₹16.95–17.05 lakh",
              "Double-shaft shredder only, listed at 500–800 kg/h or, on another card, 3 t/h. About 30 HP, 1-year warranty. No nitrogen, no separation, no scrubber.",
              "A spare size-reduction machine after the line exists. Not a plant.",
            ],
            [
              "Jewel Tech, New Delhi",
              "₹65 lakh",
              "Trader listing for a 500 kg/h crushing and air-separation set in a closed negative-pressure line. Country of origin stated as India on the card.",
              "Ask for a P&ID, motor list, and a trial. Useful only if inerting is included or added.",
            ],
            [
              "Azad Industries itemised quote, August 2022",
              "₹1.00 cr ex-works",
              "Primary and secondary shredders at 15 HP each, 30 HP crusher, 30 HP grinder, magnet, eddy current, wet scrubber, bagging. Delivery was 8–15 weeks. Not nitrogen-inerted. Four years old.",
              "Negotiation floor. Re-quote in writing for 2026, then add nitrogen, spark detection and a better dust collector.",
            ],
            [
              "Createch Machine, New Delhi",
              "₹1.80 cr",
              "Listed plant, 500–1,000 kg/h, dry process, crushing, sorting, dust and air purification. Delivery 60 days. The card mentions ocean freight, so this is likely an imported line sold by a trader.",
              "Competitive if the ₹1.80 cr is delivered, erected, and inerted. Get the OEM name and a 500 kg trial before any advance.",
            ],
            [
              "Chinese mechanical line, itemised",
              "$2.11 lakh EXW",
              "June 2025 bill for a 1,000 kg/h line: shredder, carbonisation furnace, hammer mill, magnet, screens, pulse dust collector and PLC, totalling $211,500. Yusai’s published band for a complete physical line is $75,000–$350,000. Alibaba cards at $30,000–$50,000, including a hydromet listing at $42,000 with a stated weight of 480 kg, are not salt plants.",
              "Best-price route if you import on your own IEC and add Indian nitrogen and fire locally.",
            ],
          ]}
        />
        <H3>What ₹2.11 lakh dollars becomes in Hyderabad</H3>
        <Text>
          Worked landing of that $211,500 EXW quote at a planning rate of ₹85 per
          dollar. Confirm the rate, the HS code and the notification with a
          customs broker before you wire anyone. Crushing and screening machines
          generally sit in HS 8479.82, basic customs duty 7.5%, social welfare
          surcharge at 10% of that duty, and IGST at 18%. The 2025 customs
          exemption for lithium-ion capital goods is for making mobile and EV
          cells, not for a recycling line, so do not assume duty is zero. IGST is
          a credit if you are registered, not a project cost.
        </Text>
        <Table
          headers={["Landed step", "Amount", "Note"]}
          columnAlign={["left", "right", "left"]}
          rows={[
            ["EXW China", "₹1.80 cr", "$211,500 × ₹85"],
            ["Freight, insurance, port", "₹0.08 cr", "One heavy container, planning allowance"],
            ["Assessable value", "₹1.88 cr", "CIF-style base for duty"],
            ["Basic duty 7.5% + surcharge", "₹0.15 cr", "Cash cost. Not creditable"],
            ["IGST 18%", "₹0.37 cr", "Pay at the port, claim as input credit"],
            ["Cash stuck until credit", "₹2.40 cr", "Duty-paid outlay including IGST"],
            ["Net machinery cost", "₹2.03 cr", "After IGST credit"],
            ["Nitrogen, fire, erection, spares", "₹0.8–1.5 cr", "Usually missing on an EXW battery line"],
            ["Installed mechanical line", "₹2.8–3.5 cr", "Scope to put in the purchase order"],
          ]}
        />
        <Text>
          Budget ₹4 crore for the installed 1 t/h line so the nitrogen generator,
          spark detection and a second dust collector are inside the number
          rather than discovered at erection. That replaces the earlier ₹15 crore
          machinery allowance, which was a consultant band for a whole small
          plant, not a quote. Civil works, the ETP pad and the electrical yard
          stay outside this ₹4 crore. Exigo’s Panipat plant, described by NITI
          in 2023, used European size-reduction equipment plus an Indian
          hydromet section. A 10,000 tpa hydrometallurgy machinery figure
          presented at The Battery Show in May 2023 was €10 million, about ₹90
          crore. That is the Phase 2 price, and it is not the discount to chase
          now. BatX’s government note says their own line is indigenous, which
          avoids this duty, and it also took them years and outside capital.
          Building your own shredder is how a first plant slips a year.
        </Text>
        <Callout tone="info" title="How to take the lowest real price">
          Send one specification to Azad Industries in Faridabad, Createch in
          Delhi, and one Chinese OEM that will itemise like the $211,500 bill:
          1 t/h, nitrogen or wet inert shredding, negative-pressure dust, magnet,
          eddy current, scrubber, and a paid 500 kg trial on your scrap. Award
          the lowest bid that includes those items and names the OEM. Expect the
          winner between ₹2.5 crore and ₹4.5 crore delivered and erected. Pay
          against factory inspection and the trial, not against a proforma that
          only says “lithium recycling plant”.
        </Callout>
      </Stack>

      <Stack gap={8}>
        <H2>End-to-end plan</H2>
        <Text>
          Run a 2,000 tpa mechanical lithium plant as Phase 1. Sell processing
          under contract wherever you can, and sell black mass, copper and
          aluminium on the rest. Keep hydrometallurgy as a separate investment
          decision at month 18, not as day-one capex. A lead smelter would match
          Gravita’s profit pool more closely, and it is the wrong first asset in
          this airshed: lead emissions, Patancheru’s history, and a national
          market that already recycles about 85% of India’s 1.45 million tonnes
          of lead consumption (Gravita annual report: 1.23 million tonnes
          secondary).
        </Text>
        <Table
          headers={["Window", "Work", "Money gate"]}
          striped
          rows={[
            [
              "Month 0–2",
              "Incorporate in Telangana. Meet TSPCB at Sanath Nagar before shortlisting plots. Sign feedstock letters with two aggregators and one OEM or fleet, even if volumes are small. Assay incoming chemistry. Lithium-iron-phosphate and cobalt-rich consumer cells are different plants commercially.",
              "Spend under ₹50 lakh. No land, no imported line.",
            ],
            [
              "Month 2–5",
              "Buy or lease 4 acres in Sangareddy with an option on adjacent land. DPR, TS-iPASS questionnaire, CFE. Design covered storage, a quench and fire bay, and an ETP pad even for the mechanical phase.",
              "Land about ₹8 cr at the ₹5,000/sqm working assumption, plus stamp duty. Walk away if TSPCB signals the plot will not clear red category.",
            ],
            [
              "Month 5–12",
              "Buy the 1 t/h mechanical line against the written spec: nitrogen or wet inerting, dust, magnet, eddy current, scrubber, and a 500 kg trial. Import on your own IEC if the Chinese bill beats the Delhi trader after duty. Factory licence, fire NOC, and power and water in parallel.",
              "Installed machinery ₹4 cr, inside a ₹2.5–4.5 cr quote range. Release against inspection and the trial, not against a catalogue photo.",
            ],
            [
              "Month 12–16",
              "Trial runs, CFO and hazardous-waste authorisation, CPCB recycler registration, first EPR certificates. Contract structure copied from the profitable players: tolling fee plus a written clause on who owns the certificate.",
              "Working capital is the real raise. At the base case below, 45 days of feedstock is several crore. Do not fund scrap purchases out of capex.",
            ],
            [
              "Month 16–24",
              "Hold utilisation above 70% for two quarters before any hydromet order. Apply under the Mines scheme only with a flowsheet that can hit 99% purity and 80% yield. Customer qualification of salts takes longer than construction.",
              "Phase 2 is a ₹100 cr-class decision. The Group B subsidy ceilings at ₹25 cr, so it does not finance the plant. If contracted feedstock and a salt buyer are missing, stop at black mass.",
            ],
          ]}
        />
        <Grid columns={3} gap={16}>
          <Card>
            <CardHeader>Phase 1 sources</CardHeader>
            <CardBody>
              <Text>Land ~₹8 cr. Installed mechanical line ~₹4 cr. Opening feedstock working capital ~₹4–8 cr. Total about ₹16–20 cr before interest reserve. The old ₹15 cr machine figure was a consultant range, not a quote.</Text>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>Phase 1 uses of profit</CardHeader>
            <CardBody>
              <Text>Debt service and scrap prepayments first. EPR cash second, and only the share the contract lets you keep. Dividends after four profitable quarters. Hydromet equity only from a fresh decision.</Text>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>Kill criteria</CardHeader>
            <CardBody>
              <Text>Stop if CFE is refused, if delivered scrap stays above ₹250/kg without a tolling contract, or if two quarters of operation cannot cover the ₹30/kg cash processing cost plus feedstock.</Text>
            </CardBody>
          </Card>
        </Grid>
      </Stack>

      <Stack gap={8}>
        <H2>Source list</H2>
        <Text>
          Government: Battery Waste Management Rules, 2022, consolidated with
          amendments through 2025; CPCB recycler registration SOP and September
          2024 environmental compensation guidelines; EPR portal
          eprbattery.cpcb.gov.in; PIB release of 16 December 2025 (PRID 2204627);
          NITI Aayog, January 2026, on e-waste and lithium-ion batteries, and the
          May 2022 ACC reuse and recycling report; Ministry of Mines gazette 8
          September 2025 and scheme guidelines of 2 October 2025 at mines.gov.in;
          TSPCB and TS-iPASS, including the 10 October 2022 combined CFO and
          hazardous-waste circular; NICDC industrial land listings for
          Seetharampur and Hardware Park Phase II; Telangana EV and Energy
          Storage Policy 2020–2030 on invest.telangana.gov.in.
        </Text>
        <Text>
          Companies: Gravita FY25 annual report and 5 May 2025 earnings call;
          Lohum figures via Altius Investech; Attero via Entrackr, 24 March 2026;
          BatX website, YourStory, 14 August 2024, and Inc42, 11 July 2025; The
          Hindu BusinessLine, 19 September 2025; Rubamin interview, EVreporter, 15
          December 2023;           Namo eWaste investor call, 12 November 2025; Recykal
          Times reading of the CPCB dashboard, 29 October 2026. Machinery
          listings: Labh Group and Azad Industries on IndiaMART; Fabtex / Maxin
          on TradeIndia and IndiaMART; Jewel Tech and Createch Machine, New
          Delhi; Azad Industries itemised quotation of August 2022; e-recy
          itemised $211,500 EXW bill, 18 June 2025; Yusai Machinery physical-line
          band of $75,000–$350,000; NPCS sample machinery sheet of ₹2.04 crore
          for a 1.7 t/day line. Duty: HS 8479.82 basic customs duty 7.5% plus
          social welfare surcharge, IGST 18% under notification 9/2025-Integrated
          Tax (Rate). Budget 2025 cell-making exemptions in notification
          11/2025-Customs do not cover a recycling line.
        </Text>
        <Divider />
        <Text size="small" tone="tertiary">
          Land prices, portal credit stocks, and scrap prices move. Re-pull TSIIC,
          the CPCB dashboard, and two written scrap quotes before a land
          agreement. This note is research, not a consent, a valuation, or a
          loan document.
        </Text>
      </Stack>
    </Stack>
  );
}

function Economics() {
  const [buy, setBuy] = useCanvasState<Buy>("feed-buy", 220);
  const [bm, setBm] = useCanvasState<Bm>("bm-sell", 450);
  const [util, setUtil] = useCanvasState<Util>("util", 70);
  const [epr, setEpr] = useCanvasState<Epr>("epr", "none");
  const [machineCr, setMachineCr] = useCanvasState<MachineCr>("machine-cr", 4);

  const tonnes = NAMEPLATE_TPA * (util / 100);
  const revBm = tonnes * 1000 * BM_YIELD * bm;
  const revCu = tonnes * 1000 * CU_YIELD * CU_RS_PER_KG;
  const revAl = tonnes * 1000 * AL_YIELD * AL_RS_PER_KG;
  const eprPerTonne =
    epr === "none"
      ? 0
      : LI_KG_PER_TONNE * (epr === "floor" ? EPR_FLOOR_RS_PER_KG_LI : EPR_CEILING_RS_PER_KG_LI);
  const revEpr = tonnes * eprPerTonne;
  const feedstock = tonnes * 1000 * buy;
  const opex = tonnes * 1000 * CASH_OPEX_RS_PER_KG;
  const revenue = revBm + revCu + revAl + revEpr;
  const ebitda = revenue - feedstock - opex;
  const wc = feedstock * (45 / 365);
  const ebitdaCr = ebitda / 1e7;
  const payback =
    ebitda > 0 ? `${(machineCr / ebitdaCr).toFixed(1)} yr` : "None";
  const realisationPerKg = BM_YIELD * bm + CU_YIELD * CU_RS_PER_KG + AL_YIELD * AL_RS_PER_KG;
  const breakevenBuy = Math.round(realisationPerKg - CASH_OPEX_RS_PER_KG);

  return (
    <Stack gap={10}>
      <H2>Phase 1 unit economics, 2,000 tpa nameplate</H2>
      <Text>
        Change the prices. The plant processes mixed consumer-electronics
        batteries, yields 45% black mass, 8% copper and 5% aluminium by input
        weight, sells copper at ₹650/kg and aluminium at ₹160/kg, and spends ₹30
        cash per kilogram processed on top of scrap. Lithium EPR, when switched
        on, assumes 12 kg of lithium metal per tonne of batteries and uses only
        the CPCB lithium band. Cobalt and nickel credits are left out. Depreciation,
        interest, tax, and salary above that ₹30/kg are left out.
      </Text>
      <Row gap={8} wrap>
        <Text size="small" tone="secondary">Scrap buy ₹/kg</Text>
        {([150, 220, 300] as Buy[]).map((v) => (
          <Pill key={v} active={buy === v} onClick={() => setBuy(v)}>
            {v}
          </Pill>
        ))}
      </Row>
      <Row gap={8} wrap>
        <Text size="small" tone="secondary">Black mass sell ₹/kg</Text>
        {([300, 450, 600] as Bm[]).map((v) => (
          <Pill key={v} active={bm === v} onClick={() => setBm(v)}>
            {v}
          </Pill>
        ))}
      </Row>
      <Row gap={8} wrap>
        <Text size="small" tone="secondary">Utilisation</Text>
        {([50, 70, 85] as Util[]).map((v) => (
          <Pill key={v} active={util === v} onClick={() => setUtil(v)}>
            {`${v}%`}
          </Pill>
        ))}
      </Row>
      <Row gap={8} wrap>
        <Text size="small" tone="secondary">Lithium EPR kept by the plant</Text>
        <Pill active={epr === "none"} onClick={() => setEpr("none")}>
          None, passed to OEM
        </Pill>
        <Pill active={epr === "floor"} onClick={() => setEpr("floor")}>
          Floor ₹720/kg Li
        </Pill>
        <Pill active={epr === "ceiling"} onClick={() => setEpr("ceiling")}>
          Ceiling ₹2,400/kg Li
        </Pill>
      </Row>
      <Row gap={8} wrap>
        <Text size="small" tone="secondary">Installed machine cost</Text>
        {([2.5, 4, 15] as MachineCr[]).map((v) => (
          <Pill key={v} active={machineCr === v} onClick={() => setMachineCr(v)}>
            {`₹${v} cr`}
          </Pill>
        ))}
      </Row>
      <Text size="small" tone="tertiary">
        ₹2.5 cr is the low end of a delivered Indian or duty-paid Chinese line.
        ₹4 cr is the planning budget after nitrogen, fire and erection. ₹15 cr
        is the old consultant midpoint, kept so you can see how little it
        changes a loss.
      </Text>
      <Grid columns={4} gap={16}>
        <Stat value={`${Math.round(tonnes).toLocaleString("en-IN")} t`} label="Tonnes processed" />
        <Stat value={cr(revenue)} label="Revenue in this case" />
        <Stat
          value={cr(ebitda)}
          label="Cash margin after scrap and ₹30/kg"
          tone={ebitda >= 0 ? "success" : "danger"}
        />
        <Stat
          value={payback}
          label={`Payback on ₹${machineCr} cr of machines`}
          tone={ebitda > 0 ? "info" : "danger"}
        />
      </Grid>
      <Table
        headers={["Line", "This case", "Basis"]}
        columnAlign={["left", "right", "left"]}
        rows={[
          ["Black mass", cr(revBm), `45% of input at ₹${bm}/kg`],
          ["Copper", cr(revCu), "8% of input at ₹650/kg"],
          ["Aluminium", cr(revAl), "5% of input at ₹160/kg"],
          [
            "Lithium EPR",
            cr(revEpr),
            epr === "none"
              ? "Contract gives the certificate to the battery owner"
              : `12 kg Li per tonne at ₹${epr === "floor" ? "720" : "2,400"}/kg`,
          ],
          ["Feedstock", cr(-feedstock), `₹${buy}/kg delivered`],
          ["Cash processing", cr(-opex), "₹30/kg, Namo’s stated fixed-cost level"],
          ["Cash margin", cr(ebitda), "Before depreciation, interest and tax"],
          ["45-day scrap float", cr(wc), "Working capital, not a cost"],
        ]}
        rowTone={[
          undefined,
          undefined,
          undefined,
          undefined,
          "warning",
          "warning",
          ebitda >= 0 ? "success" : "danger",
          "info",
        ]}
      />
      <Text size="small" tone="tertiary">
        {`At these black-mass and byproduct prices, scrap has to land under about ₹${breakevenBuy}/kg before the plant covers feedstock and ₹30/kg. EPR, when you keep it, lifts that ceiling. `}
        Default case is scrap at ₹220/kg, black mass at ₹450/kg, 70% utilisation,
        EPR passed to the OEM, machines at ₹4 cr. ₹150 and ₹300/kg bracket the BusinessLine
        (Sep 2025) and Namo (Nov 2025) quotes. ₹300, ₹450 and ₹600/kg bracket
        the black-mass quotes in those same sources. Yields are planning
        assumptions for loose consumer cells, not EV-pack teardowns. A pack with
        a heavy housing will miss the 45% black-mass yield.
      </Text>
    </Stack>
  );
}
