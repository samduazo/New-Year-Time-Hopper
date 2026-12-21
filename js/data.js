const cities = [
  {
    name: "Auckland",
    country: "New Zealand",
    flag: "nz",
    utcOffset: 13,
    image: "images/auckland.png",
    facts: [
      "Sitting right near the International Date Line, Auckland is one of the first major cities on Earth to welcome the New Year.",
      "Fireworks launch directly off the 328-meter Sky Tower, serving as the world's first major televised New Year's show.",
      "Because it’s the middle of summer in New Zealand, locals celebrate with warm beach days and backyard BBQs instead of winter coats.",
      "Alongside January 1st, Māori communities celebrate Matariki—the Māori New Year marked by the winter rising of the Pleiades star cluster.",
      "During Matariki, families share feasts (kaihaukai) and make offerings to the stars to honor ancestors and set intentions for the year ahead."
    ]
  },
  {
    name: "Sydney",
    country: "Australia",
    flag: "au",
    utcOffset: 11,
    image: "images/sydney.png",
    facts: [
      "Sydney hosts an early \"9 PM Family Fireworks\" show so kids can celebrate before bedtime, followed by the main show at midnight.",
      "Over 8 tons of pyrotechnics are launched directly off the Sydney Harbour Bridge, synchronized to a live music broadcast.",
      "Celebrating in peak Australian summer means daytime New Year's Eve traditions revolve around beach trips, harbour picnics, and grilled seafood.",
      "Over 1 million people crowd the Sydney Harbour foreshore every year to watch the show in person.",
      "Watching Sydney's midnight broadcast is a major tradition for expats and global viewers looking for an early preview of the New Year."
    ]
  },
  {
    name: "Tokyo",
    country: "Japan",
    flag: "jp",
    utcOffset: 9,
    image: "images/tokyo.png",
    facts: [
      "At midnight, Buddhist temples perform Joya no Kane, ringing massive bells 108 times to cleanse 108 earthly desires.",
      "On New Year's Eve, people eat Toshikoshi Soba (\"year-crossing noodles\"), where the long buckwheat noodles symbolize a long life.",
      "Millions visit Shinto shrines during Hatsumode (the first shrine visit of the year) to pray for good luck and buy protective charms (omamori).",
      "Homes place kadomatsu (bamboo and pine arrangements) by their front doors to welcome spirits of good fortune.",
      "On New Year's morning, families eat Ozoni—a special regional soup made with grilled mochi rice cakes."
    ]
  },
  {
    name: "Manila",
    country: "Philippines",
    flag: "ph",
    utcOffset: 8,
    image: "images/manila.jpg",
    facts: [
      "Families gather at midnight for Media Noche, a lavish feast believed to bring abundance and unity for the coming year.",
      "Tables are stacked with 12 round fruits—one for each month—because circular shapes symbolize coins and financial prosperity.",
      "Wearing polka dots on New Year's Eve is a classic custom meant to attract wealth and good fortune.",
      "Kids jump as high as they can right at the stroke of midnight with the playful belief that it will help them grow taller.",
      "Making loud noises with torotot horns, pots, and fireworks is traditionally done to scare away bad spirits and negative energy."
    ]
  },
  {
    name: "Bangkok",
    country: "Thailand",
    flag: "th",
    utcOffset: 7,
    image: "images/bangkok.png",
    facts: [
      "Thailand actually celebrates New Year three times a year: Western New Year (Jan 1), Chinese New Year, and Songkran (Thai New Year) in April.",
      "During Songkran, pouring water symbolizes washing away bad luck and starting the year purified.",
      "Younger relatives practice Rod Nam Dam Hua, gently pouring scented water over elders' hands to ask for blessings and show respect.",
      "Before midnight, people deep-clean their homes and visit temples to make merit and welcome good fortune.",
      "Elders often tie sacred white cotton strings (sai sin) around younger family members' wrists for protection and luck in the new year."
    ]
  },
  {
    name: "Dubai",
    country: "United Arab Emirates",
    flag: "ae",
    utcOffset: 4,
    image: "images/dubai.png",
    facts: [
      "Dubai holds multiple Guinness World Records for its massive New Year's Eve fireworks and synchronized laser shows.",
      "At midnight, the 828-meter Burj Khalifa—the tallest building in the world—transforms into a giant LED light and pyrotechnic display.",
      "Celebrations blend huge public waterfront countdowns with large family feasts featuring roasted meats, hearty soups, and aromatic rice.",
      "Gold holds strong cultural symbolism tied to prosperity, making gold jewelry a popular New Year gift.",
      "Because Dubai is a global hub, many residents mix local festivities with New Year traditions from their home countries."
    ]
  },
  {
    name: "Cape Town",
    country: "South Africa",
    flag: "za",
    utcOffset: 2,
    image: "images/cape-town.png",
    facts: [
      "Because New Year's Eve falls in mid-summer in South Africa, locals often ring in midnight on beaches or overlooking Table Mountain.",
      "The V&A Waterfront hosts major live music and countdown gatherings drawing residents and travelers alike.",
      "Fireworks and harbor light displays around Table Bay are a popular focal point as midnight strikes.",
      "Many families kick off the holiday with daytime braais (barbecues) and coastal picnics before heading to evening events.",
      "Early January also overlaps with Cape Town's vibrant street-carnival culture, known for music, brass bands, and colorful parades."
    ]
  },
  {
    name: "London",
    country: "United Kingdom",
    flag: "gb",
    utcOffset: 0,
    image: "images/london.png",
    facts: [
      "Across Britain, first-footing is a superstition where the first person to enter your home after midnight determines your luck for the year.",
      "Traditional \"first-footers\" bring symbolic gifts like bread for food, salt for wealth, and coal for warmth.",
      "At midnight, crowds link arms in a circle to sing Auld Lang Syne as Big Ben chimes across the River Thames.",
      "In Yorkshire, locals say \"black rabbit\" right before midnight to usher out the old year, then switch to \"white rabbit\" at midnight for luck.",
      "Taking a freezing New Year's Day swim—like Scotland's famous Loony Dook—is a popular way to start January 1st wide awake."
    ]
  },
  {
    name: "São Paulo",
    country: "Brazil",
    flag: "br",
    utcOffset: -3,
    image: "images/sao-paulo.png",
    facts: [
      "Across Brazil, Réveillon (New Year's Eve) traditions center on wearing white for peace, harmony, and a clean slate.",
      "Many people also pick specific accent colors—like yellow for wealth, red for romance, or green for health—to set intentions.",
      "On nearby beaches, families toss white flowers into the ocean as offerings tied to Yemanjá, an orixá of the sea.",
      "Eating lentils or pomegranate seeds is a common custom aimed at inviting prosperity into the new year.",
      "Big avenue countdowns and rooftop gatherings keep celebrations going well past midnight into summer mornings."
    ]
  },
  {
    name: "New York City",
    country: "United States",
    flag: "us",
    utcOffset: -5,
    image: "images/new-york.png",
    facts: [
      "The Times Square Ball Drop started in 1907 after city officials banned fireworks and lowered an iron-and-wood ball instead.",
      "Today's Times Square ball is a 12-foot geodesic sphere weighing nearly 12,000 pounds and covered in over 2,600 Waterford crystals.",
      "Over 3,000 pounds of confetti are dropped over Times Square at midnight—much of it covered in handwritten wishes from visitors.",
      "The ball drop has only been paused twice in history: in 1942 and 1943 due to World War II wartime dimming restrictions.",
      "Right before midnight, John Lennon's \"Imagine\" is traditionally played live in Times Square as crowds count down the final seconds."
    ]
  }
];