# Black mass to salts: read in this order

The five PDFs in this folder are real journal files (they open in Preview or a browser). This note does not display them. Use the links below. Two further papers are free in a browser and were never saved here, because the publisher blocked the download.

| Read | Paper | Open in a browser | On disk | Core technique |
| --- | --- | --- | --- | --- |
| 1 | Lo Sardo and others, Processes, 2025 | https://www.mdpi.com/2227-9717/13/4/950 | `04-lo-sardo-2025-recycling-routes-review.pdf` | Map of the plant. Discharge, shredding, black mass, then pyrometallurgy, hydrometallurgy, or direct recycling. |
| 2 | Botelho Junior and others, Metals, 2021 | https://www.mdpi.com/2075-4701/11/12/1999 | `05-cobalt-recovery-critical-review-2021.pdf` | Why cobalt(III) in the cathode does not dissolve in acid until a reductant converts it to cobalt(II). Survey of acids and extractants. |
| 3 | Urbańska, Minerals, 2020 | https://www.mdpi.com/2075-163X/10/6/555 | `06-reducer-assisted-leaching-2020.pdf` | The leach itself. Sulphuric acid plus hydrogen peroxide, or an organic acid that is its own reductant. What changes when the reductant is removed. |
| 4 | Meshram, Virolainen, Abhilash and Sainio, Metals, 2022 | https://www.mdpi.com/2075-4701/12/6/1056 | `02-meshram-2022-cobalt-sulfate-solvent-extraction.pdf` | After the leach. D2EHPA pulls manganese out. Cyanex 272 pulls cobalt away from nickel. Evaporation makes cobalt sulphate. Precipitation with alkali fails because the metals fall out together. |
| 5 | Biswas and others, Metals, 2023 | https://www.mdpi.com/2075-4701/13/2/358 | `03-biswas-2023-sulfation-roasting-lco-black-mass.pdf` | A different front end. Sulphur dioxide and oxygen at about 850°C turn lithium and cobalt into sulphates that dissolve in water. Graphite left in the powder helps. Burning it off first hurts cobalt recovery. |
| 6 | Bhar, Ghosh and Martha, RSC Sustainability, 2023. Not saved as a file. | https://doi.org/10.1039/D3SU00086A | — | How a cell becomes black mass. Collection, discharge, dismantling, sieving. Written at IIT Hyderabad. Open access. |
| 7 | Kumar, Kaushal and others, Bulletin of Materials Science, 2025. Not saved as a file. | https://www.ias.ac.in/article/fulltext/boms/048/00/0010 | — | Hyderabad black mass. Roast, dissolve lithium in water as carbonate, then lime converts carbonate to lithium hydroxide. |

Direct PDF links, if the article page is awkward: add `/pdf` to any of the five MDPI addresses. Example: https://www.mdpi.com/2075-4701/12/6/1056/pdf

## The chemistry, in the order the plant runs

The cathode is already an oxide. In a phone battery it is mostly LiCoO2. Cobalt in that crystal is cobalt(III). Sulphuric acid can pull lithium out as Li+. Cobalt(III) oxide does not dissolve properly until something reduces it to cobalt(II). Hydrogen peroxide is that reductant. The leach that Meshram and Urbańska both run is:

2 LiCoO2 + 3 H2SO4 + H2O2 → Li2SO4 + 2 CoSO4 + 4 H2O + O2

Nickel and manganese in an NMC cathode need the same reduction. Nickel(III) and manganese(IV) become nickel(II) and manganese(II) sulphates. Lithium still dissolves more easily than cobalt, which is why one beaker can report nearly complete lithium recovery and a weaker cobalt number.

The liquor now holds every metal ion, plus iron, aluminium and copper from the foils. Adding sodium hydroxide raises the pH and the metals precipitate as hydroxides. Their hydroxide solubilities overlap, so they fall out together. That mixture is not a saleable sulphate. Meshram measured this and abandoned it.

Solvent extraction separates them one at a time. The extractant is dissolved in kerosene. It is an organic acid. At a chosen pH it swaps its hydrogen ion for one metal ion and carries that metal into the kerosene layer. The other metals stay in the water.

D2EHPA, a phosphoric acid, takes manganese first, at lower pH. A little cobalt goes with it and is scrubbed back with a manganese sulphate solution. Cyanex 272, a phosphinic acid, then takes cobalt and leaves nickel in the water. Loaded kerosene is stripped with sulphuric acid, which reverses the swap and returns a clean cobalt sulphate solution. Evaporation crystallises CoSO4·7H2O or, in Meshram’s case, the monohydrate. Nickel sulphate is crystallised from what remains, or extracted later at a higher pH. Lithium, which the extractants leave behind, is precipitated last with sodium carbonate as Li2CO3.

Roasting is the other way to make a sulphate. Biswas heats black mass in sulphur dioxide and oxygen near 850°C. The gas converts lithium and cobalt oxides into Li2SO4 and CoSO4, and those salts dissolve in plain water. Graphite in the powder reduces the oxide on the way, so cobalt sulphate forms faster. Remove the graphite first and cobalt recovery collapses. That is a gas-solid reaction, not the acid leach above.

## The process in one pass

A lithium-ion cell is a roll of coated foils. The cathode coating holds lithium, and either cobalt (LCO, typical of phones), or nickel, manganese and cobalt together (NMC). The anode coating is graphite. Aluminium foil carries the cathode. Copper foil carries the anode.

Shredding, sieving and magnetic separation strip off the steel case, the plastics, and much of the copper and aluminium. What remains is a black powder: cathode oxide plus graphite. That powder is black mass. It is the feed for a salt plant. It is not one chemical. A phone-battery lot and an NMC lot do not leach the same way.

The metals in the cathode are already oxidised. Sulphuric acid alone dissolves them slowly. A reductant, usually hydrogen peroxide, pulls cobalt and nickel down to a form the acid can dissolve. Lithium dissolves more easily than cobalt. That is why a paper can report 99% lithium and a much lower cobalt recovery from the same leach.

The leach liquor then holds lithium, nickel, cobalt, manganese, and the impurities that ruin a sale: iron, aluminium and copper. Raising the pH and precipitating everything at once does not give separate, pure salts. The metals come out together. Solvent extraction is the step that separates them. An organic reagent, dissolved in kerosene, grabs one metal at a controlled pH and leaves the others in the water. The loaded organic is then stripped with acid to give a clean solution of that one metal. Evaporation or precipitation turns the clean solution into a salt: cobalt sulphate, nickel sulphate, or lithium carbonate.

Purity is the product. A mixed sulphate can be cheap. A sulphate a cathode-precursor buyer will take has to be free of the other metals at the level of a few parts per million. The Meshram paper is the one that shows this with a real laptop-battery leach liquor and a measured cobalt sulphate.

Graphite does not dissolve in the acid leach. It stays in the filter cake. It is 15–25% of black mass and is worth nothing until someone shows it can be used again as anode. In a roasting process, the same graphite is not inert: it changes how cobalt converts. The Biswas paper is the demonstration.

## Read these five

1. `04-lo-sardo-2025-recycling-routes-review.pdf`
   Lo Sardo, Cacciatore, Cappuccino, Aiello and Napoli, Processes, 2025, 13, 950. https://doi.org/10.3390/pr13040950
   The map. Discharge, dismantling, black mass, pyrometallurgy, hydrometallurgy, direct recycling. Read this first and skip the sections on new battery chemistries.

2. `05-cobalt-recovery-critical-review-2021.pdf`
   Botelho Junior, Stopic, Friedrich, Tenório and Espinosa, Metals, 2021, 11, 1999. https://doi.org/10.3390/met11121999
   Why cobalt pays for the plant, and a table of leach conditions other groups have published. Use the table as a menu, not as a recipe for your lot.

3. `06-reducer-assisted-leaching-2020.pdf`
   Weronika Urbańska, Minerals, 2020, 10, 555. https://doi.org/10.3390/min10060555
   A single leaching study. It shows what changes when the reductant changes: inorganic, organic, or none. This is the experiment your first month in the lab should copy, on your own black mass.

4. `02-meshram-2022-cobalt-sulfate-solvent-extraction.pdf`
   Pratima Meshram, Sami Virolainen, Abhilash and Tuomo Sainio, Metals, 2022, 12, 1056. https://doi.org/10.3390/met12061056
   CSIR-NML. Laptop cathode powder, 58% cobalt, leached in 2 M sulphuric acid with hydrogen peroxide. Precipitation failed to separate the metals. Solvent extraction with D2EHPA and Cyanex 272 produced cobalt sulphate monohydrate reported at 99.9% purity. This is the paper that matches a sulphate plant. The feed is unusually rich in cobalt. Do not assume a mixed Indian black mass will behave the same.

5. `03-biswas-2023-sulfation-roasting-lco-black-mass.pdf`
   Jayasree Biswas and co-authors, Metals, 2023, 13, 358. https://doi.org/10.3390/met13020358
   Industrial LCO-rich black mass, about 27% cobalt. Roasting in sulphur dioxide and oxygen, then water leaching, recovered 99.51% of the lithium and 61.21% of the cobalt. Leaving the graphite in the powder more than tripled cobalt extraction versus burning the graphite off first. This is a roasting route, not the acid plant. It is the clearest published warning that black mass is a variable feed.

## Free to read in a browser, not saved as a file

The publisher blocked a direct PDF download.

- Madhushri Bhar, Shuvajit Ghosh, Satheesh Krishnamurthy, Y. Kaliprasad and Surendra K. Martha, “A review on spent lithium-ion battery recycling: from collection to black mass recovery,” RSC Sustainability, 2023, 1, 1150–1167. https://doi.org/10.1039/D3SU00086A
  Written at IIT Hyderabad. Start here if you want the Indian view of collection, discharge and making black mass, before any chemistry. Open access.

- Anoop S. Kumar and co-authors at C-MET Hyderabad, “Recovery of lithium hydroxide from discarded lithium-ion batteries,” Bulletin of Materials Science, 2025, 48:10. https://doi.org/10.1007/s12034-024-03356-4
  Full text is free on the Indian Academy of Sciences site: https://www.ias.ac.in/article/fulltext/boms/048/00/0010
  Hyderabad black mass, roasted, water-leached to lithium carbonate near 99%, then converted with lime to lithium hydroxide monohydrate reported at 99.8%. Read the impurity table. Calcium, aluminium, copper and iron are what a buyer will argue about.

## Paid papers worth requesting from a library

These are the Indian experimental papers behind the earlier shortlist. A university library or CSIR can supply them. The DOI is the request.

- Manis Kumar Jha and co-authors, Waste Management, 2013. Mobile-phone cathode, 2 M sulphuric acid plus hydrogen peroxide, 99.1% lithium, 70% cobalt. https://pubmed.ncbi.nlm.nih.gov/23773705/
- Rukshana Parween and co-authors, Separation and Purification Technology, 2025, 364, 132325. https://doi.org/10.1016/j.seppur.2025.132325
  The separation of iron, copper, nickel, cobalt, manganese and lithium from a real leach liquor.
- Amit Barnwal and co-authors, Separation and Purification Technology, 2026. https://doi.org/10.1016/j.seppur.2026.137059
  Nickel sulphate hexahydrate at 99.26% from industrial NMC111 leach liquor, mixer-settler, Versatic 10.
- Satyaswini Sahu and co-authors, ACS Sustainable Chemistry & Engineering, 2026. https://doi.org/10.1021/acssuschemeng.6c07076
  Mild-acid leach of black mass, oxalate precipitation, regenerated NMC622 that was cycled in a cell.
- Shally Gupta, Kamal Kishore Pant and Glen Corder, Journal of Cleaner Production, 2024. https://doi.org/10.1016/j.jclepro.2024.142624
- Nishu Choudhary and co-authors, Green Chemistry, 2025. https://doi.org/10.1039/d5gc00054h
  Room-temperature precipitation of the metals from mixed-chemistry waste, with the effluent recycled.
