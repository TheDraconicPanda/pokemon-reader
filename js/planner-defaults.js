// Existing SoulSilver / Mando goals, preserved from the original Planner.
export const TEAM = [
  { id:"kingdra", name:"Kingdra", origin:"Horsea", role:"Special attacker and water traversal", ability:"Swift Swim", nature:"Modest (+Special Attack, −Attack; preferred) · Timid (+Speed, −Attack; alternative)", moves:[["Surf","Final set · locked"],["Ice Beam","Coverage"],["Dragon Pulse","Clair's TM59 reward"],["Rain Dance","Final set · weather control"]], temporary:["Whirlpool"], evs:[["Special Attack",252],["Speed",252],["HP",4]], note:"Whirlpool temporarily replaces Rain Dance during exploration." },
  { id:"typhlosion", name:"Typhlosion", origin:"Cyndaquil", role:"Fast special attacker; answers Venusaur", ability:"Blaze", nature:"Timid (+Speed, −Attack; preferred) · Modest (+Special Attack, −Attack; alternative)", moves:[["Flamethrower","Priority 1 · reliable Fire STAB"],["Swift","Priority 2 · reliable neutral special damage"],["Eruption","Priority 3 · level 57, strongest at full HP"],["SolarBeam","Priority 4 · provisional after removing Cut; two-turn attack without sun"]], temporary:["Cut"], evs:[["Special Attack",252],["Speed",252],["HP",4]], note:"Starter is permanently retained regardless of IVs. Cut occupies the fourth slot during exploration. Actual Hidden Power is Rock, power 33, so it is excluded. Keep Rain Dance on Kingdra; SolarBeam is situational without Sunny Day. Existing Special Attack and Speed EV training is complete (252 each)." },
  { id:"machamp", name:"Machamp", origin:"Machop", role:"Physical attacker; Fighting coverage for Snorlax", ability:"No Guard", nature:"Adamant (+Attack, −Special Attack)", moves:[["DynamicPunch","Fighting STAB · preferred"],["Stone Edge","Postgame TM71 · 80 BP"],["Payback","Coverage"],["Fourth move — undecided","Choose one distinct move; Cross Chop is an alternative to DynamicPunch, not an extra slot"]], temporary:["Rock Climb","Strength"], evs:[["Attack",252],["HP",252],["Special Defense",4]], note:"No Guard makes Rock Climb reliable during exploration. Both HMs are temporary." },
  { id:"dragonite", name:"Dragonite", origin:"Dratini", role:"Physical setup sweeper; answers Pikachu", ability:"Inner Focus", nature:"Adamant (+Attack, −Special Attack; preferred) · Jolly (+Speed, −Special Attack; alternative)", moves:[["Dragon Dance","Teach as Dragonair at level 53"],["Earthquake","TM26 reserved"],["Dragon Claw","TM02 · Route 27"],["Fly","Final set · locked"]], temporary:["Waterfall"], evs:[["Attack",252],["Speed",252],["HP",4]], note:"Waterfall is exploration-only. Dragon Dance should be learned before evolving Dragonair at level 55." },
  { id:"ampharos", name:"Ampharos", origin:"Mareep", role:"Special Electric coverage; answers Lapras and Blastoise", ability:"Static", nature:"Modest (+Special Attack, −Attack)", moves:[["Thunderbolt","Repeatable Game Corner TM"],["Signal Beam","Coverage"],["Focus Blast","Coverage"],["Thunder Wave","Utility"]], temporary:[], evs:[["Special Attack",252],["HP",252],["Defense",4]], note:"No HM assigned." },
  { id:"gengar", name:"Gengar", origin:"Gastly", role:"Fast special attacker and broad coverage", ability:"Levitate", nature:"Timid (+Speed, −Attack; preferred) · Modest (+Special Attack, −Attack; alternative)", moves:[["Shadow Ball","TM30 reserved"],["Sludge Bomb","TM36 · Route 43"],["Focus Blast","Coverage"],["Thunderbolt","Repeatable Game Corner TM"]], temporary:["Rock Smash"], evs:[["Special Attack",252],["Speed",252],["HP",4]], note:"Rock Smash is temporary. Trading is available for the evolution." }
];
export const HMS = [
  { move:"Surf", owner:"Kingdra", status:"Final set", why:"Strong special STAB; remains in the Red configuration." },
  { move:"Whirlpool", owner:"Kingdra", status:"Temporary", why:"Exploration access; replace Rain Dance while travelling." },
  { move:"Fly", owner:"Dragonite", status:"Final set", why:"Travel convenience; planned to remain in the final set." },
  { move:"Waterfall", owner:"Dragonite", status:"Temporary", why:"Exploration access; remove for Red." },
  { move:"Rock Climb", owner:"Machamp", status:"Temporary", why:"No Guard removes its accuracy concern in this plan; remove for Red." },
  { move:"Strength", owner:"Machamp", status:"Temporary", why:"Useful exploration move; remove for Red." },
  { move:"Cut", owner:"Typhlosion", status:"Temporary", why:"Sacrifice/navigation slot; remove for Red." },
  { move:"Rock Smash", owner:"Gengar", status:"Temporary", why:"Exploration access; remove for Red." },
  { move:"Flash", owner:"Unassigned", status:"Situational", why:"Not assigned; only teach if a specific route requires it." }
];
export const BENCH = [
  { id:"metagross", name:"Metagross", role:"Durable physical attacker with Steel typing.", note:"Potentially overlaps Dragonite/Machamp. Beldum acquisition is awkward; Meteor Mash is learned by Metang at level 48." },
  { id:"roserade", name:"Roserade", role:"Special Grass/Poison specialist.", note:"Budew evolves through daytime friendship; evolve Roselia with a Shiny Stone after learning any desired pre-evolution moves." },
  { id:"electivire", name:"Electivire", role:"Physical Electric coverage.", note:"Competes with Ampharos for the Electric role. Electabuzz evolves by trading while holding an Electirizer." }
];
export const EV_LOCATIONS = {
  "HP":"Slowpoke Well (Slowpoke)",
  "Attack":"Route 42 surfing (Goldeen / Seaking)",
  "Defense":"Route 45 (Geodude / Graveler)",
  "Special Attack":"Route 35 grass (Psyduck / Golduck)",
  "Special Defense":"Surf Route 27 (Tentacool / Tentacruel)",
  "Speed":"Sprout Tower daytime or Diglett's Cave (Rattata / Diglett)"
};


// Platinum campaign goals. These are separate from the established SoulSilver / Mando plan.
export const PLATINUM_TEAM = [
  { id:"empoleon", name:"Empoleon", origin:"Piplup", role:"Bulky special attacker and primary Water HM user", ability:"Torrent", nature:"Modest (+Special Attack, −Attack)", moves:[["Surf","Strong special STAB and required traversal"],["Ice Beam","Coverage"],["Flash Cannon","Steel STAB"],["Open slot — undecided","To be finalized during the campaign"]], temporary:["Waterfall","Strength","Rock Smash"], evs:[["Special Attack",252],["HP",252],["Defense",4]], note:"Keep the starter as a permanent team member." },
  { id:"staraptor", name:"Staraptor", origin:"Starly", role:"Fast physical attacker and Flying traversal", ability:"Intimidate", nature:"Jolly (+Speed, −Special Attack)", moves:[["Brave Bird","Flying STAB"],["Close Combat","Fighting coverage"],["Return","Reliable physical STAB"],["Open slot — undecided","To be finalized during the campaign"]], temporary:["Fly","Defog"], evs:[["Attack",252],["Speed",252],["HP",4]], note:"Defog is a temporary field move; Fly is retained for convenience." },
  { id:"roserade", name:"Roserade", origin:"Budew", role:"Fast special Grass attacker", ability:"Natural Cure", nature:"Timid (+Speed, −Attack)", moves:[["Grass Knot","Grass STAB"],["Sludge Bomb","Poison STAB"],["Giga Drain","Recovery and Grass coverage"],["Open slot — undecided","To be finalized during the campaign"]], temporary:["Cut"], evs:[["Special Attack",252],["Speed",252],["HP",4]], note:"Evolve Budew through friendship during daytime, then Roselia with a Shiny Stone." },
  { id:"garchomp", name:"Garchomp", origin:"Gible", role:"Physical sweeper and Ground coverage", ability:"Sand Veil", nature:"Jolly (+Speed, −Special Attack)", moves:[["Earthquake","Ground STAB"],["Dragon Claw","Dragon STAB"],["Crunch","Coverage"],["Open slot — undecided","To be finalized during the campaign"]], temporary:["Rock Climb"], evs:[["Attack",252],["Speed",252],["HP",4]], note:"Gible is obtained in Wayward Cave; Rock Climb is an exploration move." },
  { id:"magmortar", name:"Magmortar", origin:"Magby", role:"Special Fire attacker with broad coverage", ability:"Flame Body", nature:"Timid (+Speed, −Attack)", moves:[["Flamethrower","Reliable Fire STAB"],["Thunderbolt","Coverage"],["Psychic","Coverage"],["Open slot — undecided","To be finalized during the campaign"]], temporary:[], evs:[["Special Attack",252],["Speed",252],["HP",4]], note:"Import Magby from SoulSilver as Magby; evolve to Magmar by level, then trade while holding a Magmarizer to obtain Magmortar." },
  { id:"electivire", name:"Electivire", origin:"Elekid", role:"Physical Electric attacker with Ice coverage", ability:"Motor Drive", nature:"Jolly (+Speed, −Special Attack)", moves:[["Thunder Punch","Electric STAB"],["Ice Punch","Coverage"],["Brick Break","Fighting coverage"],["Open slot — undecided","To be finalized during the campaign"]], temporary:[], evs:[["Attack",252],["Speed",252],["HP",4]], note:"Import Elekid from SoulSilver as Elekid; evolve to Electabuzz by level, then trade while holding an Electirizer to obtain Electivire." }
];
export const PLATINUM_HMS = [
  { move:"Surf", owner:"Empoleon", status:"Final set", why:"Strong special STAB and essential traversal." },
  { move:"Waterfall", owner:"Empoleon", status:"Temporary", why:"Required for late-game traversal." },
  { move:"Strength", owner:"Empoleon", status:"Temporary", why:"Useful exploration move." },
  { move:"Rock Smash", owner:"Empoleon", status:"Temporary", why:"Required for exploration; remove when no longer needed." },
  { move:"Fly", owner:"Staraptor", status:"Travel utility", why:"Convenient fast travel." },
  { move:"Defog", owner:"Staraptor", status:"Temporary", why:"Field utility; remove after the fog routes." },
  { move:"Cut", owner:"Roserade", status:"Temporary", why:"Exploration access; remove after required routes." },
  { move:"Rock Climb", owner:"Garchomp", status:"Temporary", why:"Late-game exploration access." }
];
export const PLATINUM_BENCH = [
  { id:"luxray", name:"Luxray", role:"Electric physical attacker.", note:"Alternative if the imported Electivire is unavailable." },
  { id:"mamoswine", name:"Mamoswine", role:"Ice/Ground physical attacker.", note:"Optional alternative for additional Ice coverage." },
  { id:"lucario", name:"Lucario", role:"Fighting/Steel mixed attacker.", note:"Optional alternative if the party needs a different Fighting role." }
];
