// Yardage figures are in yards. Where a pattern gives grams, they were converted using the
// skein length stated in the pattern. "min" = smallest size, "max" = largest size.
window.PATTERNS = [
{ id:"raglan-kids", name:"Kids' Basic Top-Down Raglan Sweater", designer:"Catherine McMillan (Urchin Knits)", type:"Kids", file:"2017-07-24_Raglan_Child.indd.pdf",
  summary:"Seamless top-down raglan with ribbed neck and a fold-up cuff that grows with the child.",
  sizes:"Kids 2, 4, 6, 8, 10 yrs (chest 22–29 in)", gauge:"≈ 20 sts = 4 in on US 6", needles:"US 6 and one size smaller (US 5), 16–24 in circular + DPNs",
  construction:"Top-down, seamless", options:[
  { label:"", yarns:[{role:"Yarn", weight:"Worsted", min:410, max:780, desc:"Malabrigo Rios (210 yd/skein) or Cascade 220 Superwash (220 yd/100 g)"}] } ] },

{ id:"cable-crush", name:"Cable Crush Hoodie", designer:"Knitatude", type:"Sweater", level:"Intermediate", file:"CABLE CRUSH HOODIE.pdf",
  summary:"Cropped, boxy batwing-style hoodie with big cables front and back and an i-cord drawstring.",
  sizes:"XS – 5XL (9 sizes)", gauge:"15 sts × 20 rows = 4 in, stockinette, US 10", needles:"US 10 (6 mm) and US 8 (5 mm) circulars, 24–40 in",
  construction:"Bottom-up, in the round, then flat; hood picked up at neck", options:[
  { label:"", yarns:[{role:"Yarn", weight:"Worsted", min:1000, max:1820, desc:"Lion Brand Wool-Ease (6–10 balls) or any category 4 worsted"}] } ] },

{ id:"champagne", name:"Champagne Cardigan", designer:"PetiteKnit", type:"Cardigan", file:"Champagne_Cardigan_ENGLISH.pdf",
  summary:"Oversized top-down raglan cardigan with a deep V-neck, short-row neck shaping and double-knit button bands.",
  sizes:"XS – 5XL (bust 44½–68 in finished, ≈11 in ease)", gauge:"18 sts × 28 rows = 10 cm, stockinette, 4.5 mm (US 7)", needles:"4.5 mm (US 7) circulars 16–40 in; 3 mm (US 2½) 40 in",
  construction:"Top-down raglan, 4 buttons (22–24 mm)", options:[
  { label:"Option 1 – held together", yarns:[
     {role:"Main", weight:"Worsted", min:1180, max:1770, desc:"Double Sunday by Sandnes Garn (500–750 g, 118 yd/50 g)"},
     {role:"Held with", weight:"Lace", min:1160, max:1856, desc:"Tynn Silk Mohair by Sandnes Garn (125–200 g, 232 yd/25 g)"}] },
  { label:"Option 2", yarns:[{role:"Yarn", weight:"Worsted", min:1233, max:1918, desc:"Heavy Merino by Knitting for Olive (450–700 g, 137 yd/50 g)"}] },
  { label:"Option 3", yarns:[{role:"Yarn", weight:"Worsted", min:1180, max:1770, desc:"Atlas by Sandnes Garn (500–750 g, 118 yd/50 g)"}] } ] },

{ id:"frankie", name:"Frankie Blouse", designer:"PetiteKnit", type:"Top", file:"Frankie_Blouse_ENGLISH.pdf",
  summary:"Striped top-down raglan blouse in two held-together strands of silk mohair, with short rows at the back neck.",
  sizes:"XXS – 5XL (bust 32¼–59 in)", gauge:"21 sts × 31 rows = 10 cm, stockinette, 4 mm (US 6)", needles:"4 mm (US 6) and 3.5 mm (US 4), circulars + DPNs",
  construction:"Top-down raglan, 4 rounds main / 2 rounds stripe", held:true, options:[
  { label:"Two strands held together", yarns:[
     {role:"Main color", weight:"Lace", min:1160, max:2088, desc:"Silk Mohair by Isager / Tynn Silk Mohair by Sandnes / Tilia by Filcolana (125–225 g, ≈232 yd/25 g)"},
     {role:"Stripe color", weight:"Lace", min:464, max:928, desc:"Same yarn (50–100 g)"}] } ] },

{ id:"carla-scarf", name:"Reversible Carla Scarf", designer:"Gift pattern", type:"Scarf", level:"Easy", file:"GIFT-PATTERN.pdf",
  summary:"Easy reversible textured scarf with a ruffled end and pom-poms. Baby, kid and adult lengths.",
  sizes:"Short 55×6 in · Medium 65×7.4 in · Long 75×7.4 in", gauge:"20 sts × 30 rows = 4 in, stockinette, US 7", needles:"US 7 (4.5 mm)",
  construction:"Flat, cast on at the ruffle", options:[
  { label:"", yarns:[{role:"Yarn", weight:"Worsted", min:440, max:660, desc:"Cascade 220 Superwash (220 yd/100 g) – 2 balls short, 3 balls medium/long"}] } ] },

{ id:"ivy", name:"Ivy Blouse", designer:"PetiteKnit", type:"Top", file:"Ivy_Blouse_ENGLISH.pdf",
  summary:"Delicate seamless top-down blouse with shoulder, sleeve then raglan increases. Two strands of silk mohair throughout.",
  sizes:"XXS – 5XL (bust 32¼–59¾ in)", gauge:"23 sts × 33 rows = 10 cm, stockinette, 3.5 mm (US 4)", needles:"3.5 mm (US 4) circulars + DPNs",
  construction:"Top-down, seamless", held:true, options:[
  { label:"Two strands held together", yarns:[{role:"Yarn", weight:"Lace", min:1720, max:3140, desc:"Deluxe Silk Mohair by Krea Deluxe (140–240 g), Soft Silk Mohair by Knitting for Olive, Tynn Silk Mohair by Sandnes or Isager Silk Mohair"}] } ] },

{ id:"last-minute-wristwarmers", name:"Last Minute Wrist Warmers", designer:"Paula Strickt", type:"Hand warmers", file:"LAST MINUTE Handstulpen[20969]_EN.pdf",
  summary:"Quick DPN wrist warmers with a thumb gusset. One 50 g ball is plenty.",
  sizes:"S (M) L – hand circumference 6.3–9.1 in", gauge:"23 sts × 32 rows = 10 cm, stockinette", needles:"DPNs 3.5 mm (US 4) and 4.0 mm (US 6)",
  construction:"In the round, DPNs", options:[
  { label:"", yarns:[{role:"Yarn", weight:"DK", min:137, max:137, desc:"Rowan Alpaca Soft DK or Pascuali Tibetan (50 g, 125 m)"}] } ] },

{ id:"mara-vest", name:"MARA Vest", designer:"Paula Strickt", type:"Vest", file:"MARA_Vest_English.pdf",
  summary:"Quick-knit V-neck vest with deep armholes on big needles. Top-down, tubular-bind-off ribbing.",
  sizes:"S – XXL (chest 37.8–47.2 in, 5–8 cm ease)", gauge:"see pattern (8 mm needles)", needles:"8 mm (US 11) and 6.5 mm (US 10½) circulars",
  construction:"Top-down, flat then in the round", options:[
  { label:"Option 1", yarns:[{role:"Yarn", weight:"Super bulky", min:437, max:547, desc:"Sweet Sheep by Knitloop (400–500 g, 100 m/100 g)"}] },
  { label:"Option 2", yarns:[{role:"Yarn", weight:"Super bulky", min:394, max:591, desc:"Merino 50 by Lang Yarns (400–600 g, 90 m/100 g)"}] } ] },

{ id:"monday", name:"Monday Sweater", designer:"PetiteKnit", type:"Sweater", file:"Monday_Sweater_ENGLISH.pdf",
  summary:"Roomy top-down raglan sweater with a folded double neckband and short rows to raise the back neck.",
  sizes:"XS – 5XL (chest 41¼–65¼ in, 6–8 in ease)", gauge:"21 sts × 28 rows = 10 cm, stockinette, 4 mm (US 6)", needles:"3.5 mm (US 4) and 4 mm (US 6), circulars + DPNs",
  construction:"Top-down raglan", options:[
  { label:"Option 1", yarns:[{role:"Yarn", weight:"Fingering", min:1200, max:2185, desc:"Pelsuld 8/2 by Hjelholt (300–500 g, 400 m/100 g) or Merino Singles by Sysleriget"}] },
  { label:"Option 2 – held together", yarns:[
     {role:"Main", weight:"Fingering", min:1120, max:2056, desc:"Sunday by Sandnes Garn (250–400 g, 257 yd/50 g) or Tynn Peer Gynt (224 yd/50 g)"},
     {role:"Held with", weight:"Lace", min:1160, max:2088, desc:"Soft Silk Mohair / Silk Mohair / Tynn Silk Mohair / Tilia (125–225 g)"}] } ] },

{ id:"muki-wfh", name:"WFH Set (top & shorts)", designer:"MukiCrafts", type:"Set", level:"Intermediate", file:"MukiCrafts_WFH.pdf",
  summary:"A knitted lounge set — top and in-the-round shorts — in cotton.",
  sizes:"XS – 3XL", gauge:"20 sts × 28 rows = 4 in, stockinette, US 4", needles:"US 4 (3.5 mm) circular 24 in + DPNs; crochet hook for provisional cast-on",
  construction:"Top-down shorts, in the round", options:[
  { label:"", yarns:[{role:"Yarn", weight:"DK", min:1012, max:1713, desc:"Rowan Chenille cotton or any DK (422–714 g depending on size)"}] } ] },

{ id:"oslo-hat", name:"Oslo Hat 3.0", designer:"PetiteKnit", type:"Hat", file:"Oslo_Hue_3.0_ENGELSK.pdf",
  summary:"Classic folded-brim stockinette hat, baby through adult.",
  sizes:"Baby, child, junior S/L, adult S/M/L (head 18½–24¾ in)", gauge:"23 sts × 32 rows = 10 cm, stockinette, 3 mm (US 2½)", needles:"3 mm (US 2½) 16 in circular + DPNs",
  construction:"Bottom-up, in the round", options:[
  { label:"Option 1 – held together", yarns:[
     {role:"Main", weight:"Fingering", min:230, max:514, desc:"Sunday by Sandnes (257 yd/50 g) or Arwetta by Filcolana (230 yd/50 g)"},
     {role:"Held with", weight:"Lace", min:232, max:464, desc:"Tilia / Brushed Lace / Silk Mohair (25–50 g)"}] },
  { label:"Option 2", yarns:[{role:"Yarn", weight:"Worsted", min:236, max:354, desc:"Double Sunday by Sandnes Garn (100–150 g, 118 yd/50 g)"}] } ] },

{ id:"cindy-top", name:"Cindy Top", designer:"kolibri by johanna", type:"Top", file:"Pattern_CindyTop.pdf",
  summary:"Short fitted sleeveless crop top with a round neck, decorative knot and applied i-cord edging.",
  sizes:"XS – 5XL (bust 84–138 cm finished)", gauge:"18 sts × 28 rows = 10 cm, 2 strands held together, 4 mm", needles:"4 mm circular + DPNs",
  construction:"Top-down, in one piece", held:true, options:[
  { label:"Two strands held together", yarns:[{role:"Yarn", weight:"Lace", min:819, max:1640, desc:"Pure Silk by Knitting for Olive (150–300 g, 250 m/50 g)"}] } ] },

{ id:"jacques-top", name:"Jacques Top", designer:"kolibri by johanna", type:"Top", file:"Pattern_JacquesTop.pdf",
  summary:"Short, sporty summer top with a round neck, ribbed details and contrasting stripes.",
  sizes:"XS – 5XL (bust 85–128+ cm finished)", gauge:"26 sts × 46 rows = 10 cm, stockinette, 3 mm", needles:"3 mm circular",
  construction:"Top-down, in one piece", options:[
  { label:"", yarns:[
     {role:"Main color", weight:"Fingering", min:482, max:964, desc:"Tynn Line by Sandnes Garn (100–200 g, 220 m/50 g)"},
     {role:"Contrast", weight:"Lace", min:273, max:819, desc:"Pure Silk by Knitting for Olive (50–150 g, 250 m/50 g)"}] } ] },

{ id:"jean-sweater", name:"Jean Sweater", designer:"kolibri by johanna", type:"Sweater", file:"Pattern_JeanSweater.pdf",
  summary:"Classic raglan with a wave-lace pattern in two contrasting colors, worked with two strands held together.",
  sizes:"XS/S, M/L, XL/2XL, 3XL/4XL", gauge:"22 sts × 34 rows = 10 cm, wave lace", needles:"4 mm and 3.5 mm circulars + DPNs",
  construction:"Top-down raglan, one piece", held:true, options:[
  { label:"Merino + brushed alpaca held together", yarns:[
     {role:"Main – merino", weight:"Fingering", min:738, max:1230, desc:"Organic Soft Merino by Kaos Yarn (150–250 g, 225 m/50 g)"},
     {role:"Main – alpaca", weight:"Lace", min:369, max:615, desc:"Organic Brushed Alpaca by Kaos Yarn (75–125 g, 225 m/25 g)"},
     {role:"Contrast – merino", weight:"Fingering", min:492, max:984, desc:"Organic Soft Merino (100–200 g)"},
     {role:"Contrast – alpaca", weight:"Lace", min:246, max:492, desc:"Organic Brushed Alpaca (50–100 g)"}] } ] },

{ id:"theo-sweater", name:"Theo Sweater", designer:"kolibri by johanna", type:"Sweater", file:"Pattern_TheoSweater_inch.pdf",
  summary:"Fitted cropped crew-neck sweater with a colour change across body and sleeves, two colors of mohair held double.",
  sizes:"XXS – 5XL", gauge:"19 sts × 30 rows = 4×4 in, double-stranded, 4.5 mm (US 7)", needles:"4.5 mm (US 7) and 3.5 mm (US 4)",
  construction:"Top-down, double-stranded", held:true, options:[
  { label:"Two colors, held together", yarns:[
     {role:"Contrast 1", weight:"Lace", min:919, max:1608, desc:"Kid Seta by Gepard Garn (100–175 g, 210 m/25 g)"},
     {role:"Contrast 2", weight:"Lace", min:919, max:1608, desc:"Kid Seta by Gepard Garn (100–175 g)"}] } ] },

{ id:"bumhugger-bolero", name:"The Bumhugger Bolero", designer:"Knitatude", type:"Cardigan", level:"Advanced beginner", file:"The Bumhugger Bolero.pdf",
  summary:"Oversized chunky bolero/shrug knit flat and joined with a three-needle bind-off.",
  sizes:"S, M/L, XL/2XL/3XL (bust 32–46 in)", gauge:"11 sts × 13 rows = 4 in, stockinette, US 15", needles:"US 15 (10 mm) 32 in circular + DPNs; US 8 DPNs",
  construction:"Flat, three-needle bind-off", options:[
  { label:"", yarns:[{role:"Yarn", weight:"Worsted", min:655, max:1048, desc:"Lion Brand Chainette (5–7 balls) or category 4 worsted held to gauge"}] } ] }
];
