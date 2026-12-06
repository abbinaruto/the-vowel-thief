// words.js — the word bank for THE VOWEL THIEF.
// Every entry is an original clue written for this game. Words are plain
// everyday English; the clue plus the consonant skeleton must pin the word
// down, so each clue names one thing and one thing only.
// Shape: { w: "WORD", c: "CATEGORY", clue: "..." }

export const WORD_BANK = [
  // ---- 4 letters ----
  { w: "CAT", c: "ANIMAL", clue: "Pet that purrs and knocks things off tables" },
  { w: "DOG", c: "ANIMAL", clue: "Man's best friend, wags its tail" },
  { w: "LION", c: "ANIMAL", clue: "King of the jungle with a great mane" },
  { w: "BEAR", c: "ANIMAL", clue: "Big furry animal that loves honey" },
  { w: "WOLF", c: "ANIMAL", clue: "Wild animal that howls at the moon" },
  { w: "FROG", c: "ANIMAL", clue: "Green hopper that croaks near ponds" },
  { w: "DUCK", c: "ANIMAL", clue: "Bird that quacks and waddles" },
  { w: "FISH", c: "ANIMAL", clue: "Swims with fins and never blinks" },
  { w: "BIRD", c: "ANIMAL", clue: "Animal with wings that sings at dawn" },
  { w: "FOX", c: "ANIMAL", clue: "Clever orange hunter with a bushy tail" },
  { w: "OWL", c: "ANIMAL", clue: "Night bird with huge eyes that hoots" },
  { w: "PIG", c: "ANIMAL", clue: "Farm animal that rolls in mud" },
  { w: "COW", c: "ANIMAL", clue: "Farm animal that moos and gives milk" },
  { w: "EGG", c: "FOOD", clue: "You crack it into a pan for breakfast" },
  { w: "CAKE", c: "FOOD", clue: "Sweet birthday treat with candles on top" },
  { w: "SOUP", c: "FOOD", clue: "Hot liquid meal you eat with a spoon" },
  { w: "RICE", c: "FOOD", clue: "White grains served with almost everything" },
  { w: "MOON", c: "NATURE", clue: "It glows in the night sky and pulls the tides" },
  { w: "STAR", c: "NATURE", clue: "Tiny light that twinkles in the night sky" },
  { w: "RAIN", c: "NATURE", clue: "Water that falls from clouds" },
  { w: "SNOW", c: "NATURE", clue: "White flakes that fall in winter" },
  { w: "BOOK", c: "OBJECT", clue: "You open it to read a story" },
  { w: "KEY", c: "OBJECT", clue: "Small metal thing that unlocks a door" },
  { w: "SHIP", c: "PLACE", clue: "Big boat that sails across the sea" },
  { w: "KING", c: "JOB", clue: "He wears a crown and rules a kingdom" },
  { w: "COOK", c: "JOB", clue: "Person who makes your dinner in a kitchen" },

  // ---- 5 letters ----
  { w: "TIGER", c: "ANIMAL", clue: "Orange big cat with black stripes" },
  { w: "SNAKE", c: "ANIMAL", clue: "Long legless reptile that hisses" },
  { w: "MOUSE", c: "ANIMAL", clue: "Tiny grey animal that loves cheese" },
  { w: "HORSE", c: "ANIMAL", clue: "Animal you ride, it neighs and gallops" },
  { w: "EAGLE", c: "ANIMAL", clue: "Bird of prey with amazing eyesight" },
  { w: "PIZZA", c: "FOOD", clue: "Round flat food with cheese and toppings" },
  { w: "APPLE", c: "FOOD", clue: "Red fruit that keeps the doctor away" },
  { w: "BREAD", c: "FOOD", clue: "Baked loaf you slice for sandwiches" },
  { w: "HONEY", c: "FOOD", clue: "Sweet golden food made by bees" },
  { w: "MANGO", c: "FOOD", clue: "Sweet yellow tropical fruit with a big seed" },
  { w: "RIVER", c: "NATURE", clue: "Water that flows across the land to the sea" },
  { w: "OCEAN", c: "NATURE", clue: "Vast salty water covering most of Earth" },
  { w: "FOREST", c: "NATURE", clue: "Dense area full of trees" },
  { w: "CLOUD", c: "NATURE", clue: "White puff floating in the sky" },
  { w: "BEACH", c: "PLACE", clue: "Sandy shore where waves meet the land" },
  { w: "CASTLE", c: "PLACE", clue: "Stone fortress where kings once lived" },
  { w: "BRIDGE", c: "PLACE", clue: "Structure that lets you cross a river" },
  { w: "CHAIR", c: "OBJECT", clue: "You sit on it at a table" },
  { w: "TABLE", c: "OBJECT", clue: "Flat furniture with four legs you eat at" },
  { w: "CLOCK", c: "OBJECT", clue: "It hangs on the wall and tells the time" },
  { w: "PHONE", c: "OBJECT", clue: "You carry it everywhere and tap its screen" },
  { w: "PIANO", c: "OBJECT", clue: "Big instrument with black and white keys" },
  { w: "TEACHER", c: "JOB", clue: "Person who explains lessons at school" },
  { w: "DOCTOR", c: "JOB", clue: "Person who treats sick people" },
  { w: "PILOT", c: "JOB", clue: "Person who flies airplanes" },
  { w: "GUITAR", c: "OBJECT", clue: "Six-string instrument you strum" },

  // ---- 6 letters ----
  { w: "GIRAFFE", c: "ANIMAL", clue: "Tallest land animal with a very long neck" },
  { w: "MONKEY", c: "ANIMAL", clue: "Animal that swings from trees by its tail" },
  { w: "DOLPHIN", c: "ANIMAL", clue: "Smart sea mammal that jumps through waves" },
  { w: "PENGUIN", c: "ANIMAL", clue: "Flightless bird that waddles on ice" },
  { w: "BANANA", c: "FOOD", clue: "Yellow fruit monkeys love to peel" },
  { w: "ORANGE", c: "FOOD", clue: "Round citrus fruit you peel and eat" },
  { w: "CHEESE", c: "FOOD", clue: "Dairy food mice dream about" },
  { w: "COOKIE", c: "FOOD", clue: "Small sweet baked treat, often with chips" },
  { w: "CARROT", c: "FOOD", clue: "Orange vegetable rabbits love to crunch" },
  { w: "POTATO", c: "FOOD", clue: "Brown vegetable you mash or fry as chips" },
  { w: "VOLCANO", c: "NATURE", clue: "Mountain that erupts with lava" },
  { w: "DESERT", c: "NATURE", clue: "Dry sandy place with almost no rain" },
  { w: "ISLAND", c: "PLACE", clue: "Land surrounded by water on every side" },
  { w: "MARKET", c: "PLACE", clue: "Place where stalls sell food and goods" },
  { w: "SCHOOL", c: "PLACE", clue: "Building where children learn every day" },
  { w: "GARDEN", c: "PLACE", clue: "Place where flowers and vegetables grow" },
  { w: "ROCKET", c: "OBJECT", clue: "Vehicle that blasts off into space" },
  { w: "MIRROR", c: "OBJECT", clue: "You look into it to see yourself" },
  { w: "CAMERA", c: "OBJECT", clue: "Device that takes photographs" },
  { w: "JUNGLE", c: "NATURE", clue: "Wild green forest full of vines" },
  { w: "WINTER", c: "NATURE", clue: "Coldest season, snow and short days" },
  { w: "SUMMER", c: "NATURE", clue: "Hottest season, long sunny days" },
  { w: "SPRING", c: "NATURE", clue: "Season when flowers bloom again" },
  { w: "AUTUMN", c: "NATURE", clue: "Season when leaves turn orange and fall" },

  // ---- 7 letters ----
  { w: "ELEPHANT", c: "ANIMAL", clue: "Huge grey animal with a trunk and tusks" },
  { w: "LEOPARD", c: "ANIMAL", clue: "Spotted big cat that climbs trees" },
  { w: "PELICAN", c: "ANIMAL", clue: "Big water bird with a pouch for fish" },
  { w: "SPAGHETTI", c: "FOOD", clue: "Long thin pasta you twirl on a fork" },
  { w: "POPCORN", c: "FOOD", clue: "Popped corn you eat at the movies" },
  { w: "CUPCAKE", c: "FOOD", clue: "Tiny cake in a paper cup with frosting" },
  { w: "PINEAPPLE", c: "FOOD", clue: "Spiky tropical fruit with a sweet yellow inside" },
  { w: "BLUEBERRY", c: "FOOD", clue: "Tiny blue fruit that grows on bushes" },
  { w: "RAINBOW", c: "NATURE", clue: "Arc of colours that appears after rain" },
  { w: "THUNDER", c: "NATURE", clue: "Loud rumble that follows lightning" },
  { w: "LIBRARY", c: "PLACE", clue: "Quiet building full of books to borrow" },
  { w: "AIRPORT", c: "PLACE", clue: "Place where planes take off and land" },
  { w: "KITCHEN", c: "PLACE", clue: "Room where meals are cooked" },
  { w: "BALLOON", c: "OBJECT", clue: "It floats up when filled with air" },
  { w: "LANTERN", c: "OBJECT", clue: "Portable light you carry in the dark" },
  { w: "BACKPACK", c: "OBJECT", clue: "Bag you carry on your back to school" },
  { w: "TELESCOPE", c: "OBJECT", clue: "Tube that makes far stars look close" },
  { w: "PAINTER", c: "JOB", clue: "Artist who creates pictures with a brush" },
  { w: "FARMER", c: "JOB", clue: "Person who grows crops and raises animals" },
  { w: "DANCER", c: "JOB", clue: "Person who performs by moving to music" },
  { w: "SINGER", c: "JOB", clue: "Person who performs songs on stage" },
  { w: "FOOTBALL", c: "SPORT", clue: "Game played by kicking a ball into a goal" },
  { w: "BASKETBALL", c: "SPORT", clue: "Game where you shoot a ball through a hoop" },
  { w: "SWIMMING", c: "SPORT", clue: "Sport of racing through water" },

  // ---- 8 letters ----
  { w: "CROCODILE", c: "ANIMAL", clue: "Long-jawed river reptile with armoured skin" },
  { w: "HIPPOPOTAMUS", c: "ANIMAL", clue: "Huge river animal with a giant mouth" },
  { w: "BUTTERFLY", c: "ANIMAL", clue: "Insect with colourful wings that was once a caterpillar" },
  { w: "STRAWBERRY", c: "FOOD", clue: "Red heart-shaped berry with tiny seeds outside" },
  { w: "CHOCOLATE", c: "FOOD", clue: "Sweet brown treat made from cocoa beans" },
  { w: "SANDWICH", c: "FOOD", clue: "Filling held between two slices of bread" },
  { w: "MOUNTAIN", c: "NATURE", clue: "Very tall land that rises high into the sky" },
  { w: "WATERFALL", c: "NATURE", clue: "Water pouring down over a cliff" },
  { w: "STADIUM", c: "PLACE", clue: "Huge arena where crowds watch sports" },
  { w: "HOSPITAL", c: "PLACE", clue: "Building where doctors care for patients" },
  { w: "UMBRELLA", c: "OBJECT", clue: "You open it to stay dry in the rain" },
  { w: "CALENDAR", c: "OBJECT", clue: "It shows the days, weeks and months" },
  { w: "COMPUTER", c: "OBJECT", clue: "Machine you type on to work and play games" },
  { w: "KEYBOARD", c: "OBJECT", clue: "Board of keys you type letters on" },
  { w: "ASTRONAUT", c: "JOB", clue: "Person who travels into space" },
  { w: "FIREWORK", c: "OBJECT", clue: "It bursts into coloured sparks in the night sky" },

  // ---- 9+ letters ----
  { w: "KANGAROO", c: "ANIMAL", clue: "Australian animal that hops and carries babies in a pouch" },
  { w: "CHAMELEON", c: "ANIMAL", clue: "Lizard that changes colour to hide" },
  { w: "WATERMELON", c: "FOOD", clue: "Big green fruit with sweet red flesh inside" },
  { w: "CINNAMON", c: "FOOD", clue: "Sweet brown spice from tree bark" },
  { w: "HURRICANE", c: "NATURE", clue: "Giant spinning storm over warm oceans" },
  { w: "EARTHQUAKE", c: "NATURE", clue: "Sudden shaking of the ground" },
  { w: "SKYSCRAPER", c: "PLACE", clue: "Extremely tall building in a big city" },
  { w: "UNIVERSITY", c: "PLACE", clue: "Big school where adults study for degrees" },
  { w: "TELEPHONE", c: "OBJECT", clue: "Device you use to call people far away" },
  { w: "MICROSCOPE", c: "OBJECT", clue: "Instrument that makes tiny things look huge" },
  { w: "PHOTOGRAPH", c: "OBJECT", clue: "Picture taken with a camera" },
  { w: "ADVENTURE", c: "OBJECT", clue: "Exciting journey full of surprises" },
  { w: "TREASURE", c: "OBJECT", clue: "Hidden gold and jewels pirates hunt for" },
  { w: "CARPENTER", c: "JOB", clue: "Worker who builds things from wood" },
  { w: "LIBRARIAN", c: "JOB", clue: "Person who looks after books in a library" },
  { w: "CHAMPION", c: "SPORT", clue: "Winner who takes first place" },
  { w: "MARATHON", c: "SPORT", clue: "Very long running race of 42 kilometres" },
];

/** Vowels the thief steals. Y is a consonant here: it is never blanked. */
export const VOWELS = ["A", "E", "I", "O", "U"];

/** True when the letter is one of the stolen vowels. */
export function isVowel(letter) {
  return VOWELS.includes(letter);
}

/** The consonant skeleton of a word: vowels replaced by blanks. */
export function skeletonOf(word) {
  return [...word].map((ch) => (isVowel(ch) ? "" : ch));
}

/** Words of a given length, in bank order. */
export function wordsOfLength(len) {
  return WORD_BANK.filter((e) => e.w.length === len);
}

/** Words whose length sits inside [min, max]. */
export function wordsInRange(min, max) {
  return WORD_BANK.filter((e) => e.w.length >= min && e.w.length <= max);
}
