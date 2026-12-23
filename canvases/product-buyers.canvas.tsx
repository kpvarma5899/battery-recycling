import {
  Callout,
  Divider,
  H1,
  H2,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function ProductBuyers() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>What this plant can sell, and who buys it</H1>
        <Text tone="secondary">
          Hydrometallurgy of lithium-ion black mass. One metal can leave as a
          battery salt, a cheaper industrial salt, or a mixed intermediate.
          The buyer and the price change with that choice. Figures below are
          for 1,000 tonnes a year of NMC black mass at the assay already used
          in the plant model: lithium 4%, nickel 10%, cobalt 8%, manganese 5%.
        </Text>
      </Stack>

      <Callout tone="warning" title="Underwrite year one on the middle price, not the battery price">
        A precursor plant will not pay the Shanghai battery-salt price until it
        has qualified your lot. That takes samples, a certificate of analysis,
        and often six to eighteen months. In 2025 only about 10% of salts
        recovered from Indian black mass were pure enough for batteries, and
        the country made about 500 tonnes of battery-grade recycled salts in
        total. Li-Cycle’s own Rochester design was cut back from four separate
        salts to lithium carbonate plus a mixed nickel-cobalt-manganese
        hydroxide, because the separate sulphates were the harder plant. Sell
        the mixed hydroxide and technical salts first. Treat battery-grade
        sulphate as the contract you earn.
      </Callout>

      <Stack gap={8}>
        <H2>Salt tonnes a 1,000-tonne NMC line can make</H2>
        <Text>
          Recovery used is the planning case already in the model: lithium
          90%, nickel 99%, cobalt 99%, manganese 95%. Salt mass is metal
          divided by the metal share of the salt. This is a planning tonne,
          not a lot certificate.
        </Text>
        <Table
          headers={["Product", "Tonnes a year", "Share of salt revenue at full China prices", "What fails the sale"]}
          columnAlign={["left", "right", "left", "left"]}
          striped
          rows={[
            ["Cobalt sulphate", "About 380", "The margin. LCO makes more of it. LFP makes none.", "Iron, copper or nickel above a few parts per million"],
            ["Nickel sulphate", "About 440", "Second metal on NMC. Thin on phone-battery LCO.", "Cobalt left in the nickel, or sodium from the precipitant"],
            ["Lithium carbonate", "About 190", "Real, and too small to carry the plant", "Sulphate, sodium, calcium. Hydroxide needs a second step"],
            ["Manganese salt", "About 50 tonnes of metal", "Do not borrow against it", "Battery grade is a premium. Fertiliser grade is the default"],
          ]}
        />
        <Text size="small" tone="tertiary">
          India’s whole domestic nickel sulphate market is about 2,000 tonnes a
          year, Vedanta Nicomet, FY25. This one line would be about a fifth of
          that market. Lithium carbonate of 190 tonnes is a trial contract for
          a cathode plant, not a gigafactory fill.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>Every product, in the order it matters to cash</H2>
        <Table
          headers={["Product", "Form a buyer recognises", "Spec that gets the high price", "If you miss the spec", "Price role"]}
          striped
          stickyHeader
          rows={[
            [
              "Cobalt sulphate",
              "CoSO4·7H2O crystals",
              "At least 99.5%. Iron, copper, lithium under 5 ppm. Nickel under 100 ppm. Traxys–Li-Cycle contract, 2020.",
              "Cobalt carbonate or hydroxide for catalyst and chemical buyers. Rubamin’s existing customers take these. Electroplating grade is cheaper still.",
              "Pays for the plant on NMC and LCO",
            ],
            [
              "Nickel sulphate",
              "NiSO4·6H2O crystals",
              "At least 99.5%. Iron and copper under 5 ppm. Manganese under 5 ppm. Cobalt allowed higher, under 650 ppm, in that same contract.",
              "Nickel hydroxide, carbonate or oxide. Vedanta is adding these. Electroplating sulphate is the Indian market today.",
              "Second cheque on NMC",
            ],
            [
              "Lithium carbonate",
              "Li2CO3 powder",
              "Battery grade at least 99.5%, loss on drying under 0.2%, sodium under 300 ppm, sulphate under 500 ppm. Technical grade is 99%.",
              "Technical carbonate for glass and grease. Or stop at lithium sulphate solution and let a lithium refiner finish it.",
              "Necessary. Not sufficient.",
            ],
            [
              "Lithium hydroxide",
              "LiOH·H2O",
              "The salt high-nickel cathodes use. C-MET Hyderabad reported 99.8% from black mass, with calcium, aluminium, copper and iron still in the impurity line.",
              "Sell carbonate instead. Hydroxide is a second plant step, lime causticisation, not a free upgrade.",
              "Ask only after a buyer requests it",
            ],
            [
              "Lithium phosphate",
              "Li3PO4",
              "IMMT’s bench product, then converted toward LFP cathode. Circle8 lists it for reprocessing into LFP.",
              "A niche. LFP black mass does not carry this refinery.",
              "Do not build the plant for it",
            ],
            [
              "Manganese sulphate or carbonate",
              "MnSO4, or MnCO3 at least 60%",
              "Battery precursor grade is tight. The Traxys manganese spec is an industrial carbonate, not a battery salt.",
              "Fertiliser and animal feed. Primobius sells manganese sulphate that way.",
              "Recover it. Do not lend against it.",
            ],
            [
              "Mixed hydroxide",
              "Ni-Co-Mn hydroxide precipitate, often shipped wet",
              "No battery-salt ppm table. A refiner pays on contained metal, minus treatment.",
              "This is the product if solvent extraction is not steady. Li-Cycle’s 2024 redesign made it the main product beside lithium carbonate.",
              "Year-one fallback. Lower price, real buyer.",
            ],
            [
              "Copper",
              "Foil, cathode, or copper sulphate",
              "Scrap or LME-linked metal. Sulphate is a fungicide and chemical, a worse price than metal.",
              "If you buy black mass, copper is often already gone. If you shred, it is steady side revenue.",
              "Side revenue only if it is still in the feed",
            ],
            [
              "Aluminium",
              "Foil, or aluminium hydroxide",
              "Scrap remelter. Hydroxide is a reclaim product, not a metal price.",
              "Often removed before black mass is sold.",
              "Do not put it in the base case",
            ],
            [
              "Graphite",
              "Concentrate at 70–80% carbon",
              "That is the industrial spec in the Traxys contract. Battery anode needs another purification, toward 99.95% carbon, and a cell test.",
              "Refractory, foundry, lubricant. Rubamin says mixed-battery graphite is hard to make circular.",
              "Zero until a named buyer accepts a lot",
            ],
            [
              "Sodium sulphate",
              "Glauber’s salt, called mangcho in Korean plants",
              "Detergent, textile, pulp and paper. Seongil Hi-Tech crystallises it because they cannot discharge the brine.",
              "If you cannot sell it, zero-liquid discharge makes it a disposal cost.",
              "Small credit, or a cost. Model both.",
            ],
            [
              "Ammonium sulphate",
              "Fertiliser crystals",
              "Only if ammonia is the precipitant, as at Primobius.",
              "Not produced if you precipitate with soda ash.",
              "Ignore unless the flowsheet uses ammonia",
            ],
            [
              "Iron sludge, gypsum, mixed hydroxides",
              "Filter cake",
              "No specification a battery buyer wants. Ascend sends similar cakes to a reclaimer.",
              "Hazardous-waste disposal.",
              "A cost",
            ],
            [
              "Electrolyte solvent",
              "Mixed carbonate solvent",
              "No settled buyer. Ascend is still looking. The default is fuel blending as hazardous waste.",
              "Do not collect it unless you shred cells yourself.",
              "Not a product in year one",
            ],
            [
              "Precursor powder",
              "NMC hydroxide, pCAM",
              "A cathode plant qualifies the powder, not a trader. Twelve to eighteen months.",
              "You must already have separate pure sulphates.",
              "A later plant, not this one",
            ],
            [
              "Regenerated cathode",
              "NMC or LCO powder that cycles in a cell",
              "Cell maker qualification. Sahu’s IMMT work reached a cycled NMC622. That is a materials programme.",
              "Fails if the lot chemistry swings.",
              "Not the salt refinery",
            ],
          ]}
        />
        <Text size="small" tone="tertiary">
          Salt specifications are the minimums in the Traxys–Li-Cycle refined-products
          agreement of 24 September 2020, filed with the US SEC. Final ppm limits
          in that contract are reset to the end customer before production. The
          2024 restatement moved the Rochester plant from four salts to lithium
          carbonate plus mixed hydroxide. Rubamin’s product list is from Bhuwan
          Purohit, EVreporter, 10 April 2025. Vedanta volumes are the FY25
          Nicomet review.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Buyers outside India</H2>
        <Text>
          Black mass itself cannot be the export. From 10 November 2026 the
          Directorate General of Foreign Trade prohibits export of lithium-ion
          black mass under code 85491400. Refined salts can still leave. The
          practical first export door is a trader who already sells to precursor
          plants, not a direct contract with a gigafactory.
        </Text>
        <Table
          headers={["Buyer", "Where", "What they take", "Why they are on the list"]}
          striped
          stickyHeader
          rows={[
            [
              "Traxys",
              "New York, sells worldwide",
              "Cobalt sulphate, nickel sulphate, lithium carbonate, manganese carbonate, graphite concentrate",
              "Signed to take 100% of a hydromet plant’s output and resell it. Marketing fee in that contract was 5% on the sulphates and 3% on lithium and graphite. They also carry the buyer’s credit.",
            ],
            [
              "Glencore",
              "Global trader and refiner",
              "Mixed hydroxide, black-mass intermediates, and a share of refined salts",
              "In the 2024 Li-Cycle allocation, Glencore could take half of the refined material directly. A trader-refiner is the buyer when your salt is not yet qualified.",
            ],
            [
              "CNGR",
              "China, also Morocco through COBCO",
              "Precursor, and the sulphates that feed it. World’s largest precursor maker, about a fifth of NCM and NCA precursor.",
              "Samsung SDI’s cathode subsidiary buys a large share of its precursor from CNGR. You would sell CNGR salts or mixed hydroxide, not cathode powder.",
            ],
            [
              "Ecopro Materials, Eco&Dream, POSCO Future M",
              "South Korea",
              "Nickel, cobalt and manganese sulphates, and lithium salts, into precursor",
              "Seongil Hi-Tech names Ecopro, POSCO Future M, Umicore and CNGR as customers of its recycled carbonate and sulphates. Korea Zinc’s Chemco refinery is being built to eat mixed hydroxide and black mass and make nickel sulphate. Vedanta already exports Indian nickel sulphate to Korean EV-battery makers, without naming the account.",
            ],
            [
              "Umicore",
              "Belgium, Finland, China",
              "Precursor and cathode. Buys precursor from CNGR and Eco&Dream for contracts in North America and Asia.",
              "A cathode company, not a spot buyer of a first 20-tonne sulphate lot. Relevant once a trader or a Korean precursor plant has qualified you.",
            ],
            [
              "LG Energy Solution, LG Chem, Samsung SDI, SK On",
              "Korea, and their US and Europe plants",
              "Cathode and qualified precursor, not crude sulphate from an unknown refiner",
              "They are the end demand. The purchase order sits with their precursor supplier. EU and other recycled-content rules are why they will eventually pay for a traced salt.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Buyers in India, outside your gate</H2>
        <Table
          headers={["Buyer", "What they can take from you", "Status"]}
          striped
          rows={[
            [
              "Electroplaters and chemical distributors",
              "Nickel sulphate and cobalt salts that miss battery ppm limits",
              "This is the real domestic nickel sulphate market. Vedanta puts it at 2,000 tonnes a year and says it holds about 40% of it. Battery demand is extra, not the base.",
            ],
            [
              "Rubamin, Halol",
              "Not a buyer of your finished sulphate. A competitor that already makes cobalt carbonate, hydroxide and sulphate, plus nickel sulphate, manganese sulphate and lithium carbonate from black mass.",
              "Their 40-year catalyst customers are the model for who buys cobalt when it is not battery grade. They have been sending battery samples for a year.",
            ],
            [
              "Vedanta Nicomet",
              "Competitor on nickel sulphate, and the proof that Korean battery makers will take Indian sulphate",
              "Do not plan to sell them your battery-grade nickel. They already export it.",
            ],
            [
              "Altmin, Hyderabad",
              "Lithium carbonate or lithium phosphate, if you ever make iron-phosphate cathode feed",
              "100 kg a day LFP pilot. Material has gone to Amara Raja, Exide and Ola for validation. A neighbour, and a small lithium customer, not an NMC customer.",
            ],
            [
              "Himadri Speciality Chemical",
              "Lithium carbonate for LFP cathode. Anode plants are the long-term graphite customer.",
              "LFP cathode aimed at 40,000 tonnes a year in a later phase. Anode plant of 200 tonnes a year started April 2026 and is in customer qualification. Your 190 tonnes of carbonate is a sample programme against that scale.",
            ],
            [
              "GFCL EV, Gujarat Fluorochemicals",
              "Lithium carbonate for LFP cathode",
              "LFP plant commissioned. Sample approvals in progress. Same lithium logic as Himadri.",
            ],
            [
              "Sudeep Advanced Materials, Gujarat",
              "Not your nickel or cobalt. They make iron-phosphate precursor for Altmin.",
              "Shows the domestic precursor buyer exists for LFP, which is the chemistry this plant should not be built on.",
            ],
            [
              "Lohum and Vidyuta Materials, Greater Noida",
              "Possible NMC cathode customer later. Today Lohum refines its own scrap.",
              "They are building NMC cathode capability. A future offtake only after your salt is qualified. Not year-one revenue.",
            ],
            [
              "Amara Raja, Exide, Ola, and later Agratas",
              "Cells, not salts. They qualify cathode powder from Altmin and others.",
              "They become your customer only if you move downstream to precursor or cathode. That is a different factory.",
            ],
          ]}
        />
        <Text size="small" tone="tertiary">
          Domestic cathode status from The Battery Magazine, 14 December 2026,
          Himadri’s 28 January 2026 earnings call, Benchmark Mineral Intelligence’s
          November 2025 site note on Altmin, and EVreporter’s November 2026
          survey of Indian cathode plants. The black-mass export ban and the
          10% battery-grade figure are from the Financial Express, 16 November
          2026, citing IEEFA and RecycleKaro.
        </Text>
      </Stack>

      <Callout tone="info" title="The revenue model in one line">
        Cobalt sulphate is the profit on NMC and LCO. Nickel sulphate is the
        second cheque, and India can absorb only part of it before you must
        export. Lithium is a real but small cheque. Manganese, copper and
        graphite are credits after a buyer exists. Iron sludge and brine are
        costs. The first outside buyer who will take unsorted quality is a
        trader, Traxys or Glencore, or a Korean refiner buying mixed hydroxide.
        The buyer who pays the full salt price is a precursor plant, and only
        after your certificate matches their ppm list.
      </Callout>
    </Stack>
  );
}
