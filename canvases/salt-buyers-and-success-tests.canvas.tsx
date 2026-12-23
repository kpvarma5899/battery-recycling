import {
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

type Sheet = "tell" | "products" | "limits" | "buyers";

export default function SaltBuyersAndSuccessTests() {
  const [sheet, setSheet] = useCanvasState<Sheet>("sheet", "tell");

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Salts we can sell, and the test that counts as success</H1>
        <Text tone="secondary">
          Hydrometallurgy of purchased lithium-ion black mass. One NMC lot and
          one LCO lot. Planning recoveries are lithium 90%, nickel 99%, cobalt
          99%. On the NMC assay already in the pilot note (lithium 4%, nickel
          10%, cobalt 8%), 2 tonnes of black mass a day is about 0.9 tonnes of
          nickel sulphate, 0.8 tonnes of cobalt sulphate and 0.4 tonnes of
          lithium carbonate. Those tonnes are a plan, not a lot certificate.
        </Text>
        <Row gap={8} wrap>
          <Pill active={sheet === "tell"} onClick={() => setSheet("tell")}>
            What to tell the college
          </Pill>
          <Pill active={sheet === "products"} onClick={() => setSheet("products")}>
            Products
          </Pill>
          <Pill active={sheet === "limits"} onClick={() => setSheet("limits")}>
            Pass and fail numbers
          </Pill>
          <Pill active={sheet === "buyers"} onClick={() => setSheet("buyers")}>
            Traders and buyers
          </Pill>
        </Row>
      </Stack>

      {sheet === "tell" ? <TellCollege /> : null}
      {sheet === "products" ? <Products /> : null}
      {sheet === "limits" ? <Limits /> : null}
      {sheet === "buyers" ? <Buyers /> : null}
    </Stack>
  );
}

function TellCollege() {
  return (
    <Stack gap={20}>
      <Callout tone="warning" title="One sentence for the principal investigator">
        The institute’s job is a written method and a salt that meets the
        number table. An NABL laboratory then repeats that table on a split
        of the same lot. A buyer then accepts or rejects that split in
        writing. Recovery without a salt inside the table is an unfinished
        campaign. A certificate the buyer has not tested is not a sale.
      </Callout>

      <Grid columns={3} gap={16}>
        <Stat value="Gate 1" label="College: method, recovery, own assay" />
        <Stat value="Gate 2" label="NABL lab: independent certificate" tone="info" />
        <Stat value="Gate 3" label="Buyer: written accept or reject" tone="success" />
      </Grid>

      <H2>Gate 1. The college, on both lots</H2>
      <Text>
        Minimum campaign: 1.0 kg of dry black mass for the NMC lot and 1.0 kg
        for the LCO lot, each with an assay before the leach. One campaign
        passes only when every line below is true. A miss on either chemistry
        is a miss for that chemistry. The other lot can still pass.
      </Text>
      <Table
        headers={["Item the college must hand over", "Pass", "Fail"]}
        striped
        rows={[
          [
            "Where the metal went",
            "Lithium in the carbonate at least 85% of lithium in the feed. Nickel in the nickel salt at least 95%. Cobalt in the cobalt salt at least 95%. Manganese reported, with no pass mark.",
            "A recovery stated for the leach liquor only, with no weighed salt at the end.",
          ],
          [
            "Iron, aluminium, copper",
            "Each salt meets the parts-per-million cap in the number table. The cake assay shows where the rest of those three went.",
            "Any of the three missing from the salt assay, or reported only as “low”.",
          ],
          [
            "Mass balance",
            "Lithium, nickel and cobalt each close between 95% and 105% across salt, cake, filtrate and samples.",
            "A balance outside that band, or a balance that ignores the cake.",
          ],
          [
            "Reagents and effluent",
            "Kilograms of acid, peroxide, extractant and soda ash, and litres of effluent, per kilogram of black mass.",
            "A flowsheet with no measured consumption.",
          ],
          [
            "The crystal",
            "Named hydrate: nickel sulphate hexahydrate, cobalt sulphate heptahydrate, lithium carbonate powder. Own ICP or AAS on a duplicate, every element in the table filled in, detection limit stated when the element is below it.",
            "A mixed hydroxide presented as a sulphate. “Not detected” with no detection limit.",
          ],
        ]}
      />
      <Text size="small" tone="tertiary">
        The 85% and 95% floors sit under the planning case of 90% lithium and
        99% nickel and cobalt. They are the campaign pass. They are not the
        price case. Particle size and magnetic impurities are Gate 3. The
        college is not failed for lacking a particle-size instrument.
      </Text>

      <H2>Gate 2. An outside laboratory</H2>
      <Text>
        Split every salt that passes Gate 1 into three: the college keeps one,
        the laboratory gets one, the buyer gets one. Same lot number on all
        three. The laboratory must be NABL-accredited to ISO/IEC 17025, and
        each element must sit inside the accredited scope. Ask SGS India,
        Intertek India and Bureau Veritas for a Hyderabad or Mumbai quote, and
        confirm scope before paying. A laboratory that cannot report sodium
        and sulphate on the same certificate is the wrong laboratory.
      </Text>
      <Table
        headers={["Rule", "What “pass” means"]}
        striped
        rows={[
          [
            "Methods on the certificate",
            "Metals by ICP-OES or ICP-MS. Nickel and cobalt assay by titration or ICP, reported both as metal percent and as the hydrate. Sulphate and chloride on the lithium salt by ion chromatography or gravimetry. Moisture on lithium carbonate by loss on drying.",
          ],
          [
            "Every element",
            "The certificate lists every element in the battery column or the industrial column, whichever grade is claimed. A blank cell fails the lot.",
          ],
          [
            "The number",
            "Pass when the reported value sits on the correct side of the limit. If the laboratory’s uncertainty range crosses the limit, mark the element “borderline” and withhold a clean pass.",
          ],
          [
            "One miss",
            "One element outside the claimed grade fails that grade for the whole lot. A second crystal from the same liquor may be submitted once. A second miss means the flowsheet changes. It does not produce a certificate.",
          ],
          [
            "Two grades, two verdicts",
            "A lot can pass industrial grade and fail battery grade. Write both verdicts on the certificate request. Do not let a laboratory stamp “battery grade” because the assay is 99%.",
          ],
        ]}
      />

      <H2>Gate 3. The buyer</H2>
      <Text>
        Send at least 100 g of each salt that has a Gate 2 certificate, with
        the certificate, a safety data sheet, the hydrate on the label, and a
        photograph of the crystals. Ask for a written line: accepted for a
        named use, accepted with a named deviation, or rejected with the
        element that failed. A meeting, a price enquiry, or a verbal “looks
        fine” is not a pass.
      </Text>
      <Table
        headers={["Verdict you can take to the college", "Evidence"]}
        columnAlign={["left", "left"]}
        striped
        rows={[
          [
            "Battery-grade success",
            "Gate 2 meets the battery column, and a trader or precursor buyer writes that the lot is accepted against that column or against their own tighter sheet.",
          ],
          [
            "Industrial success",
            "Gate 2 meets the industrial column, and a plating, catalyst, glass or grease buyer writes an acceptance or places a trial order. This is a real sale. It is the lower price.",
          ],
          [
            "Campaign finished, nothing sold",
            "Gate 1 passed and Gate 2 failed, or Gate 2 passed and every buyer rejected the split. Say so. Do not average it into a success.",
          ],
        ]}
      />

      <Callout tone="info" title="What the college is not asked to sign">
        An export permission, a REACH registration, or a carcinogenic
        classification. Nickel sulphate is the buyer’s rule in the European
        Union once a tonne a year moves. The institute signs the method and
        the campaign assay. The NABL laboratory signs the certificate. The
        buyer signs the acceptance.
      </Callout>
    </Stack>
  );
}

function Products() {
  return (
    <Stack gap={20}>
      <H2>What this flowsheet can actually make</H2>
      <Text>
        Feed is purchased black mass. The plant leaches, removes iron,
        aluminium and copper, then separates manganese, cobalt, nickel and
        lithium. Each row is a product only if the solid at the end matches
        the form. A mixed precipitate is a different product, with a different
        buyer.
      </Text>
      <Table
        headers={["Product", "Form", "From which feed", "Role", "When it counts as made"]}
        striped
        stickyHeader
        rows={[
          [
            "Cobalt sulphate",
            "CoSO4·7H2O, pink-red crystals",
            "NMC and LCO. LCO makes more of it.",
            "The margin",
            "Weighed heptahydrate, cobalt at or above the grade you claim",
          ],
          [
            "Nickel sulphate",
            "NiSO4·6H2O, blue-green crystals",
            "NMC. Thin on phone-battery LCO.",
            "Second cheque",
            "Weighed hexahydrate, nickel at or above the grade you claim",
          ],
          [
            "Lithium carbonate",
            "Li2CO3 white powder",
            "NMC, LCO, and LFP if you ever run it",
            "Real, and too small to carry the plant",
            "Precipitated with soda ash, washed, dried, assayed",
          ],
          [
            "Manganese sulphate or carbonate",
            "MnSO4 crystals, or MnCO3",
            "NMC. Absent in LCO.",
            "Recover it. Leave it out of the loan case.",
            "Assay reported. No pass mark in this programme.",
          ],
          [
            "Mixed nickel-cobalt-manganese hydroxide",
            "Wet or dried precipitate",
            "Any NMC campaign where solvent extraction is not steady",
            "Fallback a trader can pay on contained metal",
            "Ni, Co and Mn assayed, moisture stated. It is not a sulphate.",
          ],
          [
            "Lithium hydroxide monohydrate",
            "LiOH·H2O",
            "Only after carbonate, by a lime step",
            "Make it when a buyer asks",
            "A second campaign. Carbonate success does not include it.",
          ],
          [
            "Graphite concentrate",
            "Filter cake, carbon to be measured",
            "Every acid leach. Graphite does not dissolve.",
            "Residue until a buyer accepts a lot",
            "A named buyer accepts a carbon assay. Until then it is a cake.",
          ],
          [
            "Sodium sulphate",
            "From the soda-ash precipitation",
            "Every lithium carbonate campaign",
            "Small credit, or a disposal cost",
            "Kilograms per kilogram of black mass, sold or disposed, written down",
          ],
          [
            "Copper metal or sulphate",
            "Only if the black-mass assay still contains it",
            "Often already removed by the seller of black mass",
            "Side revenue",
            "Put it in the campaign report when the assay shows it",
          ],
        ]}
      />

      <H3>Streams that are costs</H3>
      <Text>
        Iron and aluminium hydroxide cake, gypsum, spent solvent, and the
        effluent volume. If you later shred whole cells, electrolyte solvent
        is a hazardous stream, not a product. Precursor powder (pCAM) and a
        regenerated cathode are a later factory: they need salts that have
        already passed Gate 3.
      </Text>

      <H3>LFP</H3>
      <Text>
        Lithium iron phosphate black mass can yield lithium carbonate and an
        iron-phosphate residue. It does not yield cobalt or a meaningful
        nickel sulphate. Keep it off the design case you give the college.
        Run it only as an extra lot if a lithium buyer asks to see one.
      </Text>

      <Divider />
      <Text size="small" tone="tertiary">
        Daily tonnes are the NMC planning case in the one-page pilot proposal
        of 23 December 2026. Salt mass is recovered metal divided by the metal
        share of the hydrate: nickel about 22.3% of the hexahydrate, cobalt
        about 21% of the heptahydrate, lithium about 18.8% of the carbonate.
      </Text>
    </Stack>
  );
}

function Limits() {
  return (
    <Stack gap={20}>
      <H2>Two grades, written so a campaign can pass one and fail the other</H2>
      <Text>
        Battery grade is the column a trader has already signed, and the
        Chinese battery-carbonate standard where it is tighter on lithium.
        Industrial grade is a published technical carbonate, plus an offer
        spec for plating salts. If a buyer sends their own sheet, their sheet
        replaces the column for Gate 3 only. Gate 2 still reports both.
      </Text>

      <H3>Cobalt sulphate heptahydrate</H3>
      <Text size="small" tone="tertiary">
        Battery column: Traxys–Li-Cycle refined-products agreement, 24
        September 2020, Appendix for CoSO4·7H2O, filed with the US SEC. The
        contract says the customer may tighten these numbers before
        production. A 2025 Coremax / Uranus battery sheet is tighter on
        copper (3 ppm), sodium (20 ppm) and several others, and asks cobalt
        above 21%. Use Traxys as the college target. Attach the buyer’s sheet
        when it arrives.
      </Text>
      <Table
        headers={["Element", "Battery pass", "Industrial pass (offer to a chemical buyer)"]}
        columnAlign={["left", "right", "right"]}
        striped
        rows={[
          ["CoSO4·7H2O", "≥ 99.50%", "Cobalt metal ≥ 20.5%"],
          ["Ni", "< 100 ppm", "≤ 1,000 ppm"],
          ["Fe", "< 5 ppm", "≤ 50 ppm"],
          ["Cu", "< 5 ppm", "≤ 20 ppm"],
          ["Mn", "< 10 ppm", "Report"],
          ["Li", "< 5 ppm", "Report"],
          ["Na", "< 5 ppm", "Report"],
          ["Ca", "< 5 ppm", "Report"],
          ["Mg", "< 10 ppm", "Report"],
          ["Zn", "< 10 ppm", "Report"],
          ["Al", "< 10 ppm", "Report"],
          ["Cr", "< 5 ppm", "Report"],
          ["Cd", "< 20 ppm", "Report"],
          ["Cl", "< 5 ppm", "Report"],
          ["Water insolubles", "Report", "≤ 0.05%"],
        ]}
      />

      <H3>Nickel sulphate hexahydrate</H3>
      <Text size="small" tone="tertiary">
        Battery column: same Traxys agreement, nickel sulphate hexahydrate.
        Coremax battery grade, issued 2 July 2024, is much tighter on copper
        (1 ppm), manganese (2 ppm), iron (3 ppm) and sodium (50 ppm), and asks
        nickel above 22.3%. Traxys allows cobalt up to 650 ppm. A precursor
        plant often will not. Gate 3 uses the buyer’s cobalt limit when they
        send it.
      </Text>
      <Table
        headers={["Element", "Battery pass", "Industrial pass (offer to a plating buyer)"]}
        columnAlign={["left", "right", "right"]}
        striped
        rows={[
          ["NiSO4·6H2O", "≥ 99.50%", "Nickel metal ≥ 22.0%"],
          ["Co", "< 650 ppm", "Report"],
          ["Fe", "< 5 ppm", "≤ 50 ppm"],
          ["Cu", "< 5 ppm", "≤ 20 ppm"],
          ["Mn", "< 5 ppm", "Report"],
          ["Li", "< 5 ppm", "Report"],
          ["Na", "< 5 ppm", "Report"],
          ["Ca", "< 5 ppm", "Report"],
          ["Mg", "< 5 ppm", "Report"],
          ["Zn", "< 5 ppm", "Report"],
          ["Al", "< 5 ppm", "Report"],
          ["Si", "< 5 ppm", "Report"],
          ["Cr", "< 5 ppm", "Report"],
          ["Cl", "< 10 ppm", "Report"],
          ["Water insolubles", "Report", "≤ 0.10%"],
        ]}
      />

      <H3>Lithium carbonate</H3>
      <Text size="small" tone="tertiary">
        Battery column takes the tighter of Traxys (24 September 2020) and
        YS/T 582-2013, the Chinese battery-grade lithium carbonate standard.
        Water is from YS/T 582-2013 (≤ 0.25%); Traxys does not list it, and a
        wet powder fails every buyer. Industrial column is GB/T 11075-2013,
        grade Li2CO3-1. Particle size (YS/T 582: d10 ≥ 1 µm, d50 3–8 µm, d90
        9–15 µm) and magnetic impurities (≤ 3 ppm) are Gate 3. Report them
        when the laboratory can. A missing particle-size line does not fail
        Gate 2.
      </Text>
      <Table
        headers={["Element", "Battery pass", "Industrial pass, GB/T 11075 Li2CO3-1"]}
        columnAlign={["left", "right", "right"]}
        striped
        rows={[
          ["Li2CO3", "≥ 99.5%", "≥ 99.0%"],
          ["Na", "≤ 250 ppm", "≤ 1,500 ppm"],
          ["SO4", "≤ 500 ppm", "≤ 3,500 ppm"],
          ["Ca", "≤ 35 ppm", "≤ 400 ppm"],
          ["Fe", "≤ 10 ppm", "≤ 35 ppm"],
          ["Cl", "≤ 30 ppm", "≤ 200 ppm"],
          ["Mg", "≤ 10 ppm", "Report"],
          ["K", "≤ 10 ppm", "Report"],
          ["Ni", "≤ 5 ppm", "Report"],
          ["Co", "≤ 5 ppm", "Report"],
          ["Cu", "≤ 3 ppm", "Report"],
          ["Mn", "≤ 3 ppm", "Report"],
          ["Zn", "≤ 3 ppm", "Report"],
          ["Al", "≤ 10 ppm", "Report"],
          ["Pb", "≤ 3 ppm", "Report"],
          ["Si", "≤ 30 ppm", "Report"],
          ["Cr", "≤ 5 ppm", "Report"],
          ["Moisture", "≤ 0.25%", "≤ 0.3%"],
          ["Acid insolubles", "Report", "≤ 0.015%"],
        ]}
      />

      <Callout tone="neutral" title="Manganese, graphite, mixed hydroxide">
        Manganese has no pass mark in this programme. If you make carbonate,
        the Traxys industrial sheet asks MnCO3 at least 60%, iron under 5 ppm
        and copper under 5 ppm. Graphite in that same contract is 70–80%
        carbon, which is an industrial concentrate, not anode material. Mixed
        hydroxide passes Gate 1 only as a fallback: nickel, cobalt, manganese
        and moisture on the certificate, and a trader’s written payable. It
        cannot be stamped as sulphate.
      </Callout>

      <Text size="small" tone="tertiary">
        Sources: Traxys North America LLC and Li-Cycle, Refined Products
        Marketing Agreement, 24 September 2020, SEC exhibit. YS/T 582-2013
        battery-grade lithium carbonate. GB/T 11075-2013 industrial lithium
        carbonate, grade Li2CO3-1, as published by Jiangsu Baichuan. Coremax
        nickel sulphate battery grade, version 8, 2 July 2024, and Coremax /
        Uranus cobalt sulphate battery grade, 16 June 2025, as the tighter
        sheets a precursor buyer may impose later. A Zhejiang group draft
        (T/ZZB, 2024) would cut nickel in cobalt sulphate to 5 ppm. Leave that
        draft out of the college target unless a named buyer adopts it.
      </Text>
    </Stack>
  );
}

function Buyers() {
  return (
    <Stack gap={20}>
      <H2>Who to call, in the order a first lot can actually move</H2>
      <Text>
        The first outside party who can take an unqualified lot is a trader.
        A precursor plant pays the battery price after its own laboratory has
        passed Gate 3. Competitors who already make these salts are listed at
        the bottom so the college approach does not go to them as customers.
      </Text>

      <H3>Traders who buy salts</H3>
      <Table
        headers={["Who", "What to offer", "How to reach them", "Success with them"]}
        striped
        stickyHeader
        rows={[
          [
            "Traxys, New York",
            "Cobalt sulphate, nickel sulphate, lithium carbonate. Off-spec material as well, at a lower price. Manganese carbonate and graphite only after you have a carbon or manganese assay.",
            "Notice addresses on their 25 March 2024 allocation agreement: cobalt desk trafficcobalt@traxys.com, Alan Docter alan.docter@traxys.com, legal notices legalnotices@traxys.com. Office: 299 Park Avenue, 38th floor, New York, NY 10171. Ask for battery-metals trading and attach the Gate 2 certificate.",
            "A written bid against the Traxys column, or a written rejection naming the element. Their 2020 contract took 100% of a plant’s salts and charged a marketing fee of 5% on the sulphates and 3% on lithium and graphite. That fee was one contract. Yours will be negotiated.",
          ],
          [
            "Glencore, metals marketing",
            "Mixed hydroxide and battery-grade lithium carbonate. Separate sulphates once qualified. They process black mass themselves in Canada and Norway, so the salt is what you sell them from India. Black mass export is prohibited.",
            "Glencore metals marketing. Jyothish George, Head of Marketing, Metals and Bulks, is the executive named on the Nth Cycle term sheet of 22 September 2026, which covers offtake of mixed hydroxide and battery-grade lithium carbonate. Write through glencore.com and ask for that desk. Attach the certificate.",
            "A written payable on contained nickel, cobalt and lithium, or a rejection. A term sheet is a later step, after a trial lot.",
          ],
          [
            "Trafigura",
            "Lithium carbonate first. Sulphates only with a certificate.",
            "Trafigura announced a multi-year lithium carbonate offtake with Ascend Elements on 12 November 2025. Write through trafigura.com to battery-metals marketing. There is no public personal address worth using.",
            "A written request for a sample, then a written accept or reject of the split.",
          ],
        ]}
      />

      <H3>Indian buyers for a first domestic lot</H3>
      <Table
        headers={["Who", "What they can take", "Contact that is public", "What to ask for"]}
        striped
        stickyHeader
        rows={[
          [
            "Grauer & Weil (Growel), Mumbai",
            "Nickel sulphate for electroplating baths. They formulate plating chemicals and have shipped nickel sulphate (HS 2833 24). This is the industrial column, not the battery column.",
            "Growel Corporate, Akurli Road, Kandivli East, Mumbai 400101. +91 22 66993000. corporatecommunications@growel.com. Ask to be passed to procurement. The communications desk is not the buyer.",
            "Their plating-grade sheet, and a trial of 25 kg if Gate 2 meets the industrial nickel column.",
          ],
          [
            "Asian Group, Mumbai",
            "A reseller, not a consumer. They stock imported Zenith nickel sulphate at minimum 22.3% nickel, in Bhiwandi, for plating, batteries and catalysts. They buy Indian material only when it matches that assay at a discount to the import.",
            "201 Symphony, Nehru Road, Vile Parle East, Mumbai 400057. sales@asiangroup.co.in. +91 22 6757 6757. WhatsApp +91 9322222396.",
            "The spec their plating customers already accept, and a price against Zenith. Treat a price as a data point. A purchase order is the pass.",
          ],
          [
            "Altmin, Hyderabad",
            "Lithium carbonate only, for LFP cathode work. They also sell LFP and LMFP. They are not an NMC sulphate customer. Useful because the plant and their R&D are both in Hyderabad.",
            "Office: 3rd floor, Tower C, Phoenix Primea, Financial District, Nanakramguda, Hyderabad 500032. Plant and R&D: ARCI, RCI Road, Balapur, Hyderabad 500005. contact@altmin.in. +91 9908539162 or +91 7037047979.",
            "A 100 g lithium carbonate sample against the battery column, after Gate 2. Ask which elements they will retest.",
          ],
          [
            "Himadri Speciality Chemical, and GFCL EV (Gujarat Fluorochemicals)",
            "Lithium carbonate for LFP cathode programmes that are far larger than this pilot. Your carbonate tonnage is a sample, not their feedstock.",
            "Approach commercial teams after Gate 2, carbonate only. Use the published company channel. Do not lead with nickel or cobalt.",
            "A sample request that names their impurity sheet. Their sheet then becomes the Gate 3 lithium column for that buyer.",
          ],
          [
            "Micronutrient blenders (Coromandel, Aries Agro and peers)",
            "Manganese sulphate for fertiliser, if you crystallise it. This outlet does not pay for nickel or cobalt purity.",
            "Ask each blender’s purchase desk for the Fertiliser Control Order spec they buy against.",
            "A specification and a small trial. Leave this out of the college success line.",
          ],
        ]}
      />

      <H3>End users you reach through a trader</H3>
      <Text>
        CNGR, Ecopro Materials, POSCO Future M and Eco&Dream buy sulphates and
        lithium salts into precursor. Umicore, LG Energy Solution, Samsung SDI
        and SK On buy qualified precursor and cathode. A 100 g lot from a
        college campaign does not open those accounts. Traxys, Glencore or
        Trafigura is the door. Send the Korean or Chinese name only after a
        trader asks where you want the lot placed.
      </Text>

      <H3>Same product, not a customer</H3>
      <Table
        headers={["Company", "Why they are on this list", "Useful question, if any"]}
        striped
        rows={[
          [
            "Vedanta Nico, Cuncolim, Goa",
            "India’s nickel and cobalt sulphate producer. Sales desk Nico.Sales@vedanta.co.in. They already export nickel sulphate. Selling them your sulphate asks a producer to buy his own product.",
            "None for offtake. Their existence is the proof a Korean buyer will take Indian sulphate after qualification.",
          ],
          [
            "Rubamin, Halol and Vadodara",
            "Recycles batteries and spent catalyst. Already sells cobalt sulphate, cobalt carbonate, nickel sulphate, manganese sulphate and lithium carbonate. connect@rubamin.com is a public address. They are a competitor.",
            "Which catalyst customers take cobalt carbonate when it misses battery grade, and what that spec is. That is market information. It is not an order.",
          ],
          [
            "Lohum, Attero, BatX, RecycleKaro",
            "They refine their own scrap into salts or black mass. A sample sent to them is a sample sent to a competitor.",
            "None until you are buying black mass from the market and need a rejected-lot clause. That is a purchase contract, not a sale.",
          ],
        ]}
      />

      <Callout tone="warning" title="What to put in the first email">
        Lot chemistry (NMC or LCO), kilograms offered, hydrate, Gate 2
        certificate, and the grade you claim. Ask for their impurity sheet and
        a written accept or reject. Leave price for the second letter. Black
        mass is not attached and not offered: export of lithium-ion black mass
        under 8549 1400 is prohibited.
      </Callout>

      <Text size="small" tone="tertiary">
        Contacts were taken from the companies’ own sites and from the SEC
        exhibits and press notes cited above, checked December 2026. A notice
        address on a 2024 contract can move. If a message bounces, use the
        company switchboard and ask for battery-metals trading or procurement.
        Prices, marketing fees and offtake shares belong to those published
        contracts. They are not an offer to this plant.
      </Text>
    </Stack>
  );
}
