// Change the words on the site here. Newest news goes first.
window.SITE = {
  // Put the server address between the quotes to show it on the page. Empty = "ask an admin".
  address: "",
  store: "https://infernalkingjr.github.io/chadwick-store/",

  news: [
    { date: "2026-12-21", title: "The death ban", text: "When the death ban is on, dying gets you banned for 2 days. Admins switch it on and off, so ask in chat before you do something risky." },
    { date: "2026-12-21", title: "Boats can be led with people inside", text: "Put a lead on a boat and pull it, even if your friends are sitting in it. This one is brand new, so tell an admin if it acts weird." },
    { date: "2026-12-21", title: "Smoother flying", text: "The big freezes from flying into brand new land should be much smaller now. If the game pulls you back for a moment, the land ahead is still loading." },
    { date: "2026-12-21", title: "Hardcore hearts", text: "Everyone has hardcore hearts now. It is only a new look. You still respawn like normal." },
    { date: "2026-12-20", title: "Spend your netherite", text: "A Netherite Trader now stands at spawn and takes netherite blocks for totems, god apples, an elytra, a heavy core and more. Feeling lucky? Throw netherite blocks at the lottery shrine next to the trader. Most throws win nothing, so don't bet what you need." },
    { date: "2026-12-20", title: "Store your inventory with /invensave", text: "Type /invensave to put everything you carry away safely. Type it again to get it back. It does not work during a fight." },
    { date: "2026-12-19", title: "A brand new spawn", text: "Spawn is now a huge white castle with a village around it. Please leave it standing!" },
    { date: "2026-12-18", title: "TVs in the game", text: "You can watch videos together on big screens. You need the Inferno TV mod to see them, so ask an admin for it." },
    { date: "2026-12-17", title: "Merchant City is open", text: "A new city full of streets to explore. The easiest way there is the metro." },
    { date: "2026-12-13", title: "The metro is running", text: "An underground train line links spawn and the big cities. Put a minecart on the track, sit down, press the button and hold W." },
    {
      date: "2026-12-13",
      title: "The capital city is open",
      text: "A walled city about 1,000 blocks wide now stands in the overworld, with a giant tower, two lion statues, a stadium and a train station. There is loot in the chests. The gate is on the east side at 3178 67 -3597.",
      img: "img/city-air.jpg",
      alt: "The capital city seen from the air, with its tower, lion statues, parks and city wall"
    },
    { date: "2026-12-13", title: "Two new giant cities", text: "The mafia city has a huge wall and five levels stacked on stone pillars. NullBase is a round black city, and you walk in through a giant skull. Where are they? Go exploring!" },
    { date: "2026-12-13", title: "The Underworld is open", text: "There is a new dimension under the Nether. Find a hole in the Nether floor with soul fire beside it and jump in. Look for ruins, graves and crystals. A portal near where you land takes you back." },
    { date: "2026-12-13", title: "The capital city is repaired", text: "The huge crater is gone. Over 2 million blocks are back: the houses, gardens, canal, red palace and tower. Please don't blow it up again!" },
    { date: "2026-12-13", title: "Test your mace skills", text: "Type /macehits start, then smash a dummy or a player. /macehits stop shows your hits, misses and best streak for elytra, trident and wind charge." },
    { date: "2026-12-13", title: "New item: the Teleport Rod", text: "Turn a fishing rod and ender pearls into a rod that brings you back. Stand where you want to return to and type /fstp create 5. 1 pearl = 1 teleport. Cast it, then pull it in." },
    { date: "2026-12-13", title: "Type /rules in the game", text: "The rules now show up in chat whenever you need them. They are also on this page." },
    { date: "2026-12-13", title: "Minecraft 26.4 works", text: "Updated your game? You can still join. Versions 26.2, 26.3 and 26.4 all work." },
    { date: "2026-12-13", title: "The store is open", text: "Get a [VIP] tag next to your name and help pay for the server." },
    { date: "2026-12-06", title: "Space Valkyria III landed in the End", text: "A whole space city floats in the End. Bring an elytra." },
    { date: "2026-12-05", title: "A castle at spawn", text: "Spawn has a white castle with green roofs now. Please leave it standing." }
  ],

  notAllowed: [
    ["No hacking", "No kill aura, fly hacks or anything like that. X-ray is ok."],
    ["No rage baiting", "Do not try to make people mad on purpose."],
    ["No running from PvP with an elytra", "If you fight, fight."],
    ["No lagging the server on purpose", "No lag machines or crash tricks."],
    ["No leaving the game to escape a fight", "That counts as running too."],
    ["No spawn killing", "Let people get away and gear up first."],
    ["No slurs, threats or bullying", "Trash talk about the game is fine."],
    ["No spamming chat", "Say it once."],
    ["No sharing private info", "No real names, addresses, photos or passwords."],
    ["No second accounts to dodge a ban or mute", "Both accounts get punished."],
    ["No griefing spawn", "Leave everything at spawn alone."],
    ["No begging for admin items", "Get your own stuff."]
  ],
  allowed: [
    ["Griefing, except at spawn", "So hide your base well."],
    ["Stealing and raiding", "Lock it up or lose it."],
    ["Traps", "Watch your step."],
    ["X-ray", "The only hack that is ok."],
    ["Duping", "As long as it does not lag the server."]
  ],

  // The bots people meet in the cities. Every other name comes from bots.js.
  regulars: [
    ["Sonrojado", "Lives in the capital city"],
    ["TheWitness", "Lives at spawn"]
  ],

  pictures: [
    { img: "img/mafia-city.jpg", title: "The mafia city", text: "Five levels on pillars behind a giant wall" },
    { img: "img/nullbase-gate.jpg", title: "The NullBase gate", text: "You walk in through the skull's mouth" },
    { img: "img/valkyria-inside.jpg", title: "Inside Space Valkyria III", text: "The tower in the middle of the space city" },
    { img: "img/valkyria.jpg", title: "Space Valkyria III", text: "The whole space city in the End" },
    { img: "img/castle.jpg", title: "Spawn castle", text: "The white castle near where you start" },
    { img: "img/city-lions.jpg", title: "The lion statues", text: "In front of the tower in the capital city" },
    { img: "img/friends-sitting.jpg", title: "Hanging out", text: "Four players on a couch in the End" },
    { img: "img/city-station.jpg", title: "The train station", text: "On the south side of the capital city" },
    { img: "img/friends-standing.jpg", title: "Group photo", text: "With one pig" }
  ]
};
