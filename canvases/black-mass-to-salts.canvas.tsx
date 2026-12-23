import {
  Callout,
  Divider,
  H1,
  H2,
  H3,
  Stack,
  Stat,
  Table,
  Text,
  computeDAGLayout,
  useHostTheme,
} from "cursor/canvas";

const NODE_W = 232;
const NODE_H = 48;

const LABELS: Record<string, string> = {
  bm: "Black mass",
  leach: "Leach: 2 M H2SO4 + H2O2, 75–80°C",
  filt: "Filter",
  graph: "Graphite residue, 70–80% C",
  fe: "Iron out: air, pH 3.5, 60°C",
  fecake: "Iron cake. Discard",
  cu: "Copper: LIX 84, pH 2.5–3",
  cusalt: "Copper sulphate",
  mn: "Manganese: D2EHPA",
  mnsalt: "Manganese salt",
  co: "Cobalt: Cyanex 272, pH 5–5.5",
  cosalt: "Cobalt sulphate",
  ni: "Nickel: Versatic 10, pH 6.8",
  nisalt: "Nickel sulphate hexahydrate",
  li: "Lithium: Na2CO3, pH 12, 90°C",
  licarb: "Lithium carbonate",
};

function Flowchart() {
  const theme = useHostTheme();
  const layout = computeDAGLayout({
    nodes: Object.keys(LABELS).map((id) => ({ id })),
    edges: [
      { from: "bm", to: "leach" },
      { from: "leach", to: "filt" },
      { from: "filt", to: "graph" },
      { from: "filt", to: "fe" },
      { from: "fe", to: "fecake" },
      { from: "fe", to: "cu" },
      { from: "cu", to: "cusalt" },
      { from: "cu", to: "mn" },
      { from: "mn", to: "mnsalt" },
      { from: "mn", to: "co" },
      { from: "co", to: "cosalt" },
      { from: "co", to: "ni" },
      { from: "ni", to: "nisalt" },
      { from: "ni", to: "li" },
      { from: "li", to: "licarb" },
    ],
    direction: "vertical",
    nodeWidth: NODE_W,
    nodeHeight: NODE_H,
    rankGap: 32,
    nodeGap: 20,
    padding: 8,
  });

  return (
    <svg
      width="100%"
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="img"
      aria-label="Flow from black mass to separate salts"
    >
      {layout.edges.map((e) => (
        <line
          key={`${e.from}-${e.to}`}
          x1={e.sourceX}
          y1={e.sourceY}
          x2={e.targetX}
          y2={e.targetY}
          stroke={theme.stroke.primary}
          strokeWidth={1.25}
        />
      ))}
      {layout.nodes.map((n) => {
        const side = n.id.endsWith("salt") || n.id === "graph" || n.id === "fecake" || n.id === "licarb" || n.id === "cusalt";
        return (
          <g key={n.id}>
            <rect
              x={n.x}
              y={n.y}
              width={NODE_W}
              height={NODE_H}
              rx={4}
              fill={side ? theme.fill.tertiary : theme.bg.elevated}
              stroke={side ? theme.stroke.tertiary : theme.accent.primary}
            />
            <text
              x={n.x + NODE_W / 2}
              y={n.y + NODE_H / 2 + 4}
              textAnchor="middle"
              fill={theme.text.primary}
              fontSize={11}
              fontFamily="inherit"
            >
              {LABELS[n.id]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function BlackMassToSalts() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Black mass to salts, and then to metal</H1>
        <Text tone="secondary">
          The sulphate plant. One leach dissolves the cathode oxides. Six
          separations follow, in an order set by pH and by the impurity limits
          on the salt. Numbers are the published set-points of the papers named
          in each row. They are the starting point for a campaign on your own
          assay, not a guarantee for every lot.
        </Text>
      </Stack>

      <Callout tone="warning" title="Why the order cannot be rearranged">
        Iron, copper, manganese, cobalt and nickel come out of the same
        solution. A battery-salt contract holds iron and copper under about 5
        parts per million. If iron is still in the liquor when cobalt is
        extracted, the cobalt salt fails that test. If cobalt is still in the
        liquor when nickel is extracted, the nickel salt fails it. Lithium is
        left until last because the extractants do not pick it up at the pH
        used for the other metals, and because lithium carbonate comes out of
        a hot solution only after the others are gone.
      </Callout>

      <Stack gap={8}>
        <H2>The plant in one picture</H2>
        <Text>
          Outlined boxes are the liquor moving forward. Filled boxes are a
          product leaving the line. Graphite never dissolves. Iron leaves as a
          cake you discard. Copper, manganese, cobalt, nickel and lithium each
          leave as their own salt.
        </Text>
        <Flowchart />
        <Text size="small" tone="tertiary">
          Leach temperature from Jha, Waste Management, 2013 (75°C) and Meshram,
          Metals, 2022 (80°C). Iron, copper and lithium set-points from Parween,
          Separation and Purification Technology, 2025. Cobalt extractant and pH
          from Jha’s NML flowsheet and Meshram. Nickel extractant, pH and
          crystallisation from Barnwal, Separation and Purification Technology,
          2026.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>The leach, and why those quantities</H2>
        <Text>
          The cathode crystal is LiCoO2 in phone cells, or a nickel-manganese-cobalt
          oxide in NMC. Cobalt and nickel sit in a high oxidation state. Sulphuric
          acid alone attacks that crystal slowly. A reductant pulls cobalt(III)
          and nickel(III) down to the divalent ions that dissolve. Hydrogen
          peroxide is the reductant because its only products are water and
          oxygen. Sodium bisulphite also reduces the oxides, and it is in the
          published leach tables, but it leaves sodium in the liquor. The nickel
          sulphate contract limits sodium to under 5 ppm, and the lithium
          carbonate contract limits it to under 300 ppm. Peroxide does not add
          that impurity.
        </Text>
        <Text>
          For lithium cobalt oxide the stoichiometry is 2 LiCoO2 + 3 H2SO4 +
          H2O2 → 2 CoSO4 + Li2SO4 + 4 H2O + O2. That is 1.5 moles of sulphuric
          acid and 0.5 moles of peroxide per mole of LiCoO2. NMC uses the same
          count per mole of cathode oxide, because the metals are in the same
          oxidation state. The published operating point is not that minimum.
          It is 2 molar sulphuric acid and 5 to 10 percent peroxide by volume,
          at 50 to 100 grams of solids per litre. The excess acid is there
          because graphite, binder, aluminium and copper also consume acid, and
          because free acid must remain or the dissolved metals hydrolyse back
          out. At 100 grams per litre of pure LiCoO2, 2 molar acid is only a
          modest excess over the 1.5 molar demand. Real black mass is half
          graphite and binder, so the same 2 molar acid is a large excess, which
          is what you want on a dirty feed.
        </Text>
        <Table
          headers={["Set-point", "Published value", "Why it is that value", "Source"]}
          striped
          rows={[
            [
              "Acid",
              "2 M H2SO4",
              "Supplies the sulphate that the product salts are made of. Hydrochloric acid would work as a leach and would then fail the salt spec: chloride is limited to 5 ppm in cobalt sulphate and 50 ppm in lithium carbonate. Nitric acid leaves nitrate and a NOx gas.",
              "Jha 2013. Meshram 2022. Barnwal leach at Metso, also 2 M.",
            ],
            [
              "Reductant",
              "5% H2O2 by volume (Jha). 10% (Meshram and the NML flowsheet)",
              "Half a mole of peroxide per mole of cathode oxide is the reaction. The extra peroxide is consumed by decomposition and by copper and iron. Below this, cobalt recovery collapses. Jha reported 70% cobalt with 5% peroxide and 99% lithium in the same hour.",
              "Jha, Waste Management, 2013. NML eprint flowsheet.",
            ],
            [
              "Temperature",
              "75°C for 60 minutes. Meshram used 80°C for 4 hours. Metso’s NMC leach, used by Barnwal, was 50°C.",
              "Lithium dissolution is limited by the chemical step. Cobalt dissolution is limited by diffusion through the reacted layer, so it wants heat and time. Peroxide decomposes faster as the temperature rises, so the leach is held in the seventies rather than boiled. The 50°C Metso point used a higher solids loading and a longer, already-optimised leach.",
              "Jha 2013. Meshram 2022. Barnwal 2026, citing the Metso leach.",
            ],
            [
              "Solids loading",
              "100 g/L (Jha). 50 g/L (Meshram). 200 g/L (Metso / Barnwal)",
              "Low solids give a complete leach and an easy filter. High solids shrink the tanks and raise the metal concentration for solvent extraction. Push the solids until cobalt recovery falls, then stop.",
              "Same three papers.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Separate in this order</H2>
        <Text>
          After the filter, the liquor holds iron, aluminium, copper, manganese,
          cobalt, nickel and lithium, all as sulphates. Graphite, binder and
          any undissolved oxide stay on the filter. That residue is the
          graphite concentrate. The Traxys contract treats 70–80% carbon as the
          industrial grade. It is not anode grade.
        </Text>
        <Table
          headers={["Step", "Do this", "Why this, and why now"]}
          striped
          stickyHeader
          rows={[
            [
              "1. Iron",
              "Sparge air at 60°C for 30 minutes and hold pH 3.5. Parween’s liquor had only 0.03 g/L iron and it was still removed first.",
              "Iron(II) stays dissolved until a high pH. Air oxidises it to iron(III), and iron(III) hydroxide drops out near pH 3, before copper, cobalt and nickel hydrolyse. Leave it in and every later extractant loads iron. The cake is a waste, not a product.",
            ],
            [
              "2. Copper",
              "10% LIX 84-IC, organic-to-aqueous ratio 1, equilibrium pH 2.5 to 3, two stages, 15 minutes contact. Strip the loaded organic with acid to make copper sulphate.",
              "The oxime grabs copper at a pH where cobalt and nickel stay in the water. Jha’s earlier sheet used pH 2.5. Parween used pH 3. Both are the same idea. Raise the pH before this step and aluminium and some cobalt fall into the iron cake and are lost.",
            ],
            [
              "3. Manganese",
              "D2EHPA. Scrub the loaded organic with 20 g/L manganese sulphate, then strip with 2 M sulphuric acid.",
              "D2EHPA takes manganese at a lower pH than cobalt, so manganese can be removed first. It also takes a little cobalt. The manganese sulphate scrub pushes that cobalt back into the water and keeps the manganese on the organic. Meshram showed that a plain caustic precipitation could not make this cut.",
            ],
            [
              "4. Cobalt",
              "Cyanex 272 at equilibrium pH 5 to 5.5. Scrub co-extracted nickel with a cobalt sulphate solution. Strip with 2 M sulphuric acid. Meshram needed two strip stages at 35°C and an organic-to-aqueous ratio of 1.",
              "On this phosphinic acid, cobalt extracts about two pH units below nickel. That gap is the whole reason Cyanex 272 is used. Parween’s later sheet used Ionquest 290, a reagent of the same family, at pH 5 for cobalt. The scrub exists so nickel does not report to the cobalt salt. The cobalt contract allows only 100 ppm nickel in one published spec, and 5 ppm iron.",
            ],
            [
              "5. Nickel",
              "0.9 M Versatic 10 in Isopar L, pH 6.8, organic-to-aqueous ratio 1. Equilibrium in about 3 minutes. Two mixer-settler stages extract essentially all the nickel. Strip with 0.2 M sulphuric acid, two stages, same phase ratio.",
              "Versatic 10 is a poor separator of cobalt from nickel. It is used after cobalt is gone. Parween instead took nickel on Ionquest 290 at pH 7, after cobalt at pH 5. Either reagent works once cobalt is no longer in the liquor. Doing nickel first would put cobalt into the nickel crystal. The nickel spec holds cobalt, in that Traxys sheet, under 650 ppm, and iron and copper under 5 ppm.",
            ],
            [
              "6. Lithium",
              "The raffinate now holds lithium and sodium. Add sodium carbonate at pH 12, 90°C, 30 minutes. Parween precipitated about 99.9% of the lithium this way.",
              "Lithium carbonate is less soluble in hot water than in cold water, which is the reverse of most salts. Heating is what makes the precipitation complete. It is done last because sodium carbonate at pH 12 would also drop any cobalt or nickel still present, and those metals would sit inside the lithium salt. The carbonate spec allows 300 ppm sodium and only 5 ppm nickel.",
            ],
          ]}
        />
        <Text size="small" tone="tertiary">
          Parween, Separation and Purification Technology, 2025, vol. 364,
          132325. Meshram, Virolainen, Abhilash and Sainio, Metals, 2022, 12,
          1056. Jha, NML flowsheet, eprints 8388. Barnwal and co-authors,
          Separation and Purification Technology, 2026, doi 10.1016/j.seppur.2026.137059.
          Impurity ceilings are the Traxys–Li-Cycle appendix of 24 September 2020.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>Crystallise the salt the contract names</H2>
        <Text>
          Solvent extraction delivers a clean sulphate solution. Crystallisation
          chooses which solid hydrate comes out. The buyer names the hydrate.
        </Text>
        <Table
          headers={["Salt", "What was actually crystallised", "Condition", "Why"]}
          striped
          rows={[
            [
              "Nickel sulphate",
              "NiSO4·6H2O at 99.26% , argued to be usable as a cathode precursor",
              "35°C, stated pressure 0.1 MPa, after the Versatic strip",
              "The hexahydrate is the precursor form. A cool crystallisation keeps that hydrate. Barnwal, 2026.",
            ],
            [
              "Cobalt sulphate",
              "Meshram produced the monohydrate, CoSO4·H2O, at a reported 99.9% purity. The Traxys contract asks for the heptahydrate, CoSO4·7H2O, at 99.5% or better.",
              "Strip liquor crystallised after two stages of 2 M acid at 35°C",
              "Both solids are cobalt sulphate. The hydrate is set by how hard and how hot you evaporate. Match the crystal to the contract, or the buyer treats it as the wrong product.",
            ],
            [
              "Lithium",
              "Carbonate from the hot sodium carbonate precipitation. Hydroxide is a further step.",
              "C-MET: roast black mass at 800°C for 60 minutes with added carbon, water-leach at room temperature, solid-to-liquid 1:10, then react the carbonate with lime at 90°C for 3 hours.",
              "The roast makes lithium carbonate water-soluble and leaves the transition metals behind. That is a different plant from the single sulphuric leach. Use it only if the buyer has asked for hydroxide. C-MET reported 99.8% hydroxide, with calcium still in the impurity list.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>From a pure salt to a pure metal</H2>
        <Text>
          A highly purified metal is not a different leach. It is the same
          sulphate, after the impurity cuts above, plated out of that solution
          by electrowinning, or crystallised and sold as the salt. Copper,
          cobalt and nickel metal are plated from their purified sulphate
          baths. Lithium is not electrowon from water in this plant. It leaves
          as carbonate or hydroxide.
        </Text>
        <Text>
          The reason to plate is a buyer who wants cathode metal for plating or
          alloy and will pay more than the sulphate buyer. The reason to stop
          at the salt is the one in your model: precursor plants buy nickel
          sulphate and cobalt sulphate, not nickel metal. Plating an impure
          solution locks the impurities into the cathode. The solvent-extraction
          train is the purification, whether the last step is a crystalliser or
          an electrowinning cell. CSIR-CECRI’s electrometallurgy group is the
          place for the cell. The published NML and IMMT flowsheets stop at the
          salt.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>The other published route, and when it is the wrong one</H2>
        <H3>Sulphation roasting, then water</H3>
        <Text>
          Biswas roasted industrial LCO-rich black mass in 10% sulphur dioxide,
          10% oxygen, balance argon, at 850°C for 60 minutes, then leached in
          water. Lithium extraction was 99.51%. Cobalt was 61.21%. Leaving the
          graphite in the powder more than tripled cobalt extraction versus
          burning the graphite off first, because the carbon changes the
          sulphate-forming reactions. A 2025 follow-up showed cobalt extraction
          swinging from batch to batch because iron oxide in the black mass
          catalysed the roast. Water then dissolves lithium sulphate and part
          of the cobalt sulphate. You still have a separation problem, and you
          have added an 850°C gas reactor. That is why the base plant is the
          sulphuric leach.
        </Text>
        <H3>What fails if a step is skipped</H3>
        <Table
          headers={["If you skip", "What happens"]}
          striped
          rows={[
            ["Peroxide", "Lithium still dissolves. Cobalt recovery falls. Jha’s pair of numbers is 99% lithium and 70% cobalt even with peroxide. Without it, cobalt is worse."],
            ["Iron removal", "Iron reports into the cobalt and nickel salts and breaks the 5 ppm limit."],
            ["The manganese scrub", "Cobalt follows manganese out of the plant and the cobalt yield drops."],
            ["Cobalt before nickel", "The nickel sulphate contains cobalt above the contract."],
            ["Hot lithium precipitation", "Lithium stays in the brine. You have paid for the leach and you do not have the carbonate."],
            ["A new black-mass lot, same set-points", "Biswas measured cobalt recovery changing sharply between two industrial lots under the same roast. Re-run the pH and the peroxide on each lot."],
          ]}
        />
      </Stack>

      <Callout tone="info" title="What to hand a laboratory">
        One NMC lot and one LCO lot. Leach both at 2 M sulphuric acid, 10%
        peroxide, 80°C, 100 grams per litre, one hour. Assay the liquor. Then
        walk pH from 3.5 for iron, to about 3 for copper on LIX 84, then
        manganese on D2EHPA, cobalt on Cyanex 272 near pH 5.5, nickel near pH
        6.8, and lithium carbonate at 90°C. The campaign is done when each
        salt’s impurity table meets the Traxys ceilings, not when the recovery
        percentage looks high.
      </Callout>
    </Stack>
  );
}
