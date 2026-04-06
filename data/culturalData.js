/**
 * ============================================================
 *  Cultura – Cultural Knowledge Base (culturalData.js)
 * ============================================================
 *
 *  AI Concept: RULE-BASED SYSTEM
 *  ─────────────────────────────
 *  This file acts as the "knowledge base" of our rule-based
 *  intelligent agent. Each entry maps a (Country, PlaceType)
 *  pair to a set of cultural guidelines.
 *
 *  Structure:
 *    culturalData[Country][PlaceType] → { dos, donts, mistakes, sensitive }
 *
 *  The agent uses simple IF-THEN rules:
 *    IF country = "India" AND place = "Temple"
 *    THEN return the corresponding guidance object.
 *
 * ============================================================
 */

const culturalData = {

  // ──────────────────────────────────────────────────
  //  🇮🇳  INDIA
  // ──────────────────────────────────────────────────
  India: {
    Temple: {
      dos: [
        "Remove shoes before entering the temple premises",
        "Dress modestly — cover shoulders and knees",
        "Maintain silence and a respectful demeanor inside",
        "Follow the queue and wait for your turn patiently",
        "Ask permission before taking photographs"
      ],
      donts: [
        "Do not point your feet toward deities or sacred objects",
        "Do not wear leather items inside many temples",
        "Avoid public displays of affection within the temple",
        "Do not touch idols or sacred items unless permitted",
        "Do not consume non-vegetarian food near temple areas"
      ],
      mistakes: [
        "Entering with shoes on — always look for the shoe rack",
        "Taking flash photography of ancient paintings or idols",
        "Speaking loudly or making phone calls during prayers",
        "Ignoring gender-specific entry rules at certain shrines"
      ],
      sensitive: [
        "Caste-based customs may influence some temple rules — observe without questioning",
        "Certain temples restrict entry to specific genders or faiths",
        "Political opinions about temple management are best avoided",
        "Avoid commenting on religious rituals you may not understand"
      ]
    },
    Restaurant: {
      dos: [
        "Wash hands before and after eating — most places provide a wash area",
        "Try eating with your right hand for traditional meals",
        "Compliment the food — it's a sign of respect to the host",
        "Tip around 10% at sit-down restaurants",
        "Respect vegetarian and non-vegetarian section separations"
      ],
      donts: [
        "Do not use your left hand for eating or passing food",
        "Avoid wasting food — take only what you can finish",
        "Don't demand beef or pork in areas where it's culturally sensitive",
        "Avoid criticizing the spice level in front of the cook",
        "Don't leave without paying — tipping is separate from the bill"
      ],
      mistakes: [
        "Asking for beef at a Hindu-majority restaurant",
        "Not removing shoes at traditional floor-seating restaurants",
        "Using cutlery at a South Indian banana-leaf meal — use hands",
        "Ignoring the water source — always drink bottled or filtered water"
      ],
      sensitive: [
        "Dietary restrictions are often tied to religion — respect them",
        "Alcohol is banned in certain states and dry days are observed",
        "Discussions about food purity can be culturally charged",
        "Avoid comparing Indian cuisine unfavorably with other cuisines"
      ]
    },
    "Public Place": {
      dos: [
        "Greet elders with 'Namaste' and a slight bow",
        "Dress conservatively, especially in smaller towns",
        "Bargain politely at street markets — it's expected",
        "Keep an eye on personal belongings in crowded areas",
        "Respect national symbols — stand for the national anthem"
      ],
      donts: [
        "Don't litter or spit in public areas",
        "Don't display large amounts of cash in public",
        "Avoid public arguments or confrontations",
        "Don't photograph military or government installations",
        "Avoid smoking in designated no-smoking zones"
      ],
      mistakes: [
        "Using the left hand for handshakes or gestures",
        "Staring at people or taking photos without consent",
        "Wearing revealing clothes in conservative rural areas",
        "Assuming everyone speaks English or Hindi"
      ],
      sensitive: [
        "Religion and caste are deeply personal — avoid assumptions",
        "Political discussions can get heated — stay neutral",
        "Poverty is visible — avoid being patronizing",
        "LGBTQ+ discussions may not be welcomed everywhere"
      ]
    },
    "Authority Interaction": {
      dos: [
        "Always carry valid photo ID and travel documents",
        "Be polite, patient, and cooperative with officials",
        "Address officers respectfully — 'Sir' or 'Madam' works well",
        "Keep photocopies of your passport and visa handy",
        "Follow traffic rules and carry your driving license"
      ],
      donts: [
        "Never try to bribe officials — it's illegal",
        "Don't argue aggressively with police or security",
        "Avoid photographing police stations or military areas",
        "Don't ignore summons or official requests",
        "Don't overstay your visa or violate permit conditions"
      ],
      mistakes: [
        "Not carrying ID — random checks are common",
        "Assuming all processes are fast — bureaucracy takes time",
        "Raising your voice to speed up processes — it backfires",
        "Losing patience at immigration counters"
      ],
      sensitive: [
        "Corruption allegations are sensitive — avoid public accusations",
        "Political opinions about law enforcement are best kept private",
        "Avoid discussing border disputes or territorial conflicts",
        "Foreign nationals may face extra scrutiny — stay calm"
      ]
    }
  },

  // ──────────────────────────────────────────────────
  //  🇯🇵  JAPAN
  // ──────────────────────────────────────────────────
  Japan: {
    Temple: {
      dos: [
        "Bow slightly before entering through the temple gate",
        "Purify your hands and mouth at the chōzuya (water pavilion)",
        "Walk on the sides of the path — the center is for the deity",
        "Observe silence and follow posted instructions",
        "Throw a coin, bow twice, clap twice, then bow once to pray"
      ],
      donts: [
        "Don't walk through the center of the torii gate",
        "Don't take photos where signage prohibits it",
        "Don't talk loudly or make phone calls in sacred areas",
        "Don't touch sacred ropes, bells, or objects carelessly",
        "Don't eat or drink inside temple halls"
      ],
      mistakes: [
        "Confusing Shinto shrines and Buddhist temples — rituals differ",
        "Skipping the purification ritual at the entrance",
        "Clapping at Buddhist temples (clapping is a Shinto practice)",
        "Tossing coins aggressively into the offering box"
      ],
      sensitive: [
        "Avoid discussing Japan's wartime religious history",
        "Some temples have areas restricted by gender — respect signage",
        "Don't compare Japanese religion to other faiths",
        "Avoid casual comments about 'spirits' or 'ghosts' in sacred spaces"
      ]
    },
    Restaurant: {
      dos: [
        "Say 'Itadakimasu' (I humbly receive) before eating",
        "Slurp your noodles — it shows you're enjoying the meal",
        "Return dishes to how they were when you're done",
        "Use the wet towel (oshibori) to clean hands only, not your face",
        "Say 'Gochisousama deshita' (thank you for the meal) when leaving"
      ],
      donts: [
        "Never tip — it can be considered rude in Japan",
        "Don't stick chopsticks upright in rice (funeral ritual)",
        "Don't pass food from chopstick to chopstick (also funeral)",
        "Don't pour soy sauce directly on rice",
        "Don't blow your nose at the table"
      ],
      mistakes: [
        "Tipping the server — they may chase you to return the money",
        "Rubbing disposable chopsticks together (implies they're cheap)",
        "Mixing wasabi into soy sauce at a sushi counter (use it on fish)",
        "Leaving a mess on the table — clean up after yourself"
      ],
      sensitive: [
        "Food waste is frowned upon — order only what you can eat",
        "Some restaurants are locals-only — respect signage",
        "Allergies may not be well-understood — carry an allergy card in Japanese",
        "Avoid comparing Japanese sushi to foreign versions"
      ]
    },
    "Public Place": {
      dos: [
        "Queue orderly and wait for your turn",
        "Keep your voice low on public transport",
        "Carry your trash with you — public bins are rare",
        "Walk on the left side of the sidewalk (Tokyo) or right (Osaka)",
        "Bow when greeting or thanking someone"
      ],
      donts: [
        "Don't eat or drink while walking",
        "Don't talk on the phone on trains or buses",
        "Don't litter — even cigarette ashes belong in portable ashtrays",
        "Don't jaywalk, even if no cars are coming",
        "Don't slouch or sit on the ground in public spaces"
      ],
      mistakes: [
        "Speaking loudly in trains — silence is expected",
        "Blocking paths while checking your phone",
        "Assuming everyone speaks English — learn basic Japanese",
        "Forgetting to return rental items (umbrellas, baskets)"
      ],
      sensitive: [
        "World War II topics should be handled with care",
        "The Ainu and Okinawan cultures have complex histories",
        "Avoid discussing nuclear weapons or Hiroshima/Nagasaki casually",
        "Tattoos in public baths (onsen) may still cause issues"
      ]
    },
    "Authority Interaction": {
      dos: [
        "Always carry your passport or residence card",
        "Bow when addressing an officer",
        "Be polite and answer questions clearly",
        "Follow instructions at immigration without hesitation",
        "Carry emergency numbers and embassy contact details"
      ],
      donts: [
        "Don't argue with police — remain calm and cooperative",
        "Don't jaywalk in front of officers — fines may apply",
        "Don't refuse to show ID when asked politely",
        "Don't assume officers speak English",
        "Don't run from police for any reason"
      ],
      mistakes: [
        "Forgetting your passport at the hotel — always carry it",
        "Not understanding that police detention can last 23 days legally",
        "Assuming traffic violations are minor — they are taken seriously",
        "Ignoring bicycle registration requirements"
      ],
      sensitive: [
        "The justice system differs from Western countries — respect it",
        "Drug offenses carry extremely severe penalties",
        "Avoid discussing politics with officials",
        "Foreign nationals may be questioned more — stay respectful"
      ]
    }
  },

  // ──────────────────────────────────────────────────
  //  🇦🇪  UAE (United Arab Emirates)
  // ──────────────────────────────────────────────────
  UAE: {
    Temple: {
      dos: [
        "Dress modestly — long sleeves and full-length clothing",
        "Remove shoes before entering a mosque",
        "Women should carry a headscarf for mosque visits",
        "Speak softly and maintain a peaceful demeanor",
        "Visit during non-prayer times or join guided tours"
      ],
      donts: [
        "Don't enter prayer halls during active prayer unless invited",
        "Don't bring food, drinks, or gum into the mosque",
        "Don't wear shorts, sleeveless tops, or tight clothing",
        "Don't take photos of worshippers without permission",
        "Don't walk in front of someone who is praying"
      ],
      mistakes: [
        "Visiting during Friday prayers without invitation",
        "Wearing perfume with alcohol content inside mosques",
        "Forgetting to silence your phone before entering",
        "Not using the designated entrance for non-Muslims"
      ],
      sensitive: [
        "Non-Muslims may not be allowed in all mosques — check beforehand",
        "Avoid discussing sectarian differences (Sunni/Shia)",
        "Religious conversion discussions are strictly off-limits",
        "Respect the call to prayer — don't play music over it"
      ]
    },
    Restaurant: {
      dos: [
        "Use your right hand for eating and passing dishes",
        "Accept offered food or drink — refusal may be impolite",
        "Dress smartly, especially in upscale restaurants",
        "Wait for the host to begin eating before you start",
        "Compliment the food and hospitality generously"
      ],
      donts: [
        "Don't order pork in Islamic restaurants — it's haram",
        "Don't consume alcohol in dry emirates or unlicensed venues",
        "Don't eat, drink, or smoke in public during Ramadan daylight hours",
        "Don't refuse Arabic coffee if offered — take at least one cup",
        "Don't criticize local food publicly"
      ],
      mistakes: [
        "Eating in public during Ramadan — it's illegal and disrespectful",
        "Assuming all restaurants serve alcohol — many don't",
        "Not realizing 'service charge' is included — extra tips are optional",
        "Ordering excessively and wasting food"
      ],
      sensitive: [
        "Ramadan rules apply to everyone, including tourists",
        "Alcohol is controlled — respect licensing laws",
        "Dietary laws are religiously significant — never mock them",
        "Photography of other diners without permission is frowned upon"
      ]
    },
    "Public Place": {
      dos: [
        "Dress modestly — shoulders and knees should be covered",
        "Respect prayer times — lower music and avoid loud activities",
        "Greet with 'As-salamu alaykum' (peace be upon you)",
        "Stand when the national anthem is played",
        "Follow signage and instructions at public venues"
      ],
      donts: [
        "Don't show excessive public displays of affection",
        "Don't take photos of government buildings or locals without consent",
        "Don't use offensive language or gestures",
        "Don't litter — hefty fines are enforced",
        "Don't discuss the royal family or politics critically"
      ],
      mistakes: [
        "Dressing too casually in malls or public areas",
        "Playing loud music during prayer times",
        "Using the left hand for greetings or gestures",
        "Posting photos of locals on social media without consent"
      ],
      sensitive: [
        "The royal family and government are highly respected — avoid criticism",
        "LGBTQ+ rights are very restricted — exercise extreme caution",
        "Religious discussions are sensitive — avoid debates",
        "Domestic laws may differ from your home country — know them"
      ]
    },
    "Authority Interaction": {
      dos: [
        "Always carry your passport and visa",
        "Address officials with 'Sir' or formal Arabic titles",
        "Comply with document checks calmly and promptly",
        "Respect dress code even at government offices",
        "Follow traffic rules strictly — radar cameras are everywhere"
      ],
      donts: [
        "Never disrespect or argue with an officer",
        "Don't attempt to bribe any official",
        "Don't take photos inside government buildings",
        "Don't overstay your visa — penalties are severe",
        "Don't use a VPN for illegal activities"
      ],
      mistakes: [
        "Ignoring traffic fines — they accumulate and can block your departure",
        "Not knowing that bouncing a cheque is a criminal offense",
        "Assuming Western legal standards apply",
        "Using social media to criticize government services"
      ],
      sensitive: [
        "Laws around social media posts are strict — be careful what you share",
        "Drug offenses carry extremely harsh penalties, including the death penalty",
        "Cybercrime laws are broad — VPN usage for illegal content is punishable",
        "Respect the legal system even if it differs from your expectations"
      ]
    }
  }
};
