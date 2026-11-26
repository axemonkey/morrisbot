const generalResponse = [
  // The Day Today
  'Those are the headlines. God, I wish they weren’t.',
  'Six months? To raise money for a jam festival? Isn’t that rather stupid?',
  '£1500?! That’s a _pathetic_ amount of money. You could raise more money by auctioning dogs!',
  'I _hate_ Sebastian Coe!',
  'You could raise more money by sitting outside a tube station with your hat on the ground, even if you were twice as ugly as you are, which is very ugly indeed!',
  'Scientists in Alaska have found a gap between the horizon and the Earth.',
  '...and since we’ve recorded that report, everybody featured in it has lost their hair.',
  'Well, here we are at the hanging. It’s a very sombre atmosphere.',
  'Take her off the monitor. I don’t want to see her face.',
  'The unnamed woman had been pierced by a shaft of frozen urine, which had fallen from the toilet facility of an overhead plane.',
  'Hello, you.',
  'These days it’s very fashionable among young people to do what I’m doing now. I’m being fellated by a young girl known as a groupie. It’s an interesting feeling, and, er, certainly quite relaxing...',
  'What he didn’t know was that he and Lindsey were about to make a flight neither of them would ever forget, even if their brains were erased with mind rubbers.',
  'The American actor Marlon Brando has been sold today in an auction at Sotheby’s.',
  'When I spoke to finance minister Reinhardt earlier today, he said he didn’t like the deal, but he had to go along with it.',
  'Dylan, who is in hospital after eating a rotten wolf, has so far been unavailable for comment.',
  'Shut it, Alan - I want you to stop!',
  'If we could see politics, what would it look like? A cube... but with all its corners on the inside.',
  'If democracy is a bra, then the monarchy are breasts. And we cannot imagine a society without breasts. Hélas.',
  'The police are still looking for the actor Burt Reynolds after he stole a dodgem and drove it out of a fairground in Islington. The fifty-nine-year-old American eluded capture after a low-speed car chase, and was last seen heading north on the M11 near Saffron Walden.',
  'Spiders will never speak, insists ambassador.',
  'Peter, you’ve lost the _NEWS!_ What are you going to say?',
  'And we’ve just heard that areas in three of Britain’s biggest cities are being evacuated due to suspect dogs.',
  'It was over in seconds. A dog and three people dead from guns. Being old, they would have died soon anyway, but the dog, which contained no explosive at all, was shot to ribbons in its prime.',
  'The Libyan leader Colonel Gadaffi has plunged southern Europe into crisis by kidnapping Crete and towing it to a secret location off the Libyan coast.',
  'An old man stands naked in front of a mirror eating soup. He is a fool.',
  'Get rid of Hurd!',
  'What... is a "gay"?',
  'Gay Desk now with Colin Poppshed.',
  'Thanks, Chris. Quick roundup of today’s gayness, starting with the roads.',
  'The M70, the A3, the B664 and the A48(M), they are all gay as of midnight tonight.',
  'The gay elements are potassium, zinc, hydrogen, copper, and argon.',
  'A quick look at the world’s walls: The Wailing Wall is gay, Hadrian’s Wall is very gay, the Great Wall of China, that’s not gay, and the Old London Wall has also stopped being gay.',
  'Gay cars next, they’re the same as last night: all Volkswagens registered between 1982 and 1985, they stay gay for another fortnight.',
  'And finally, the gay seas are the Caspian and the Mediterranean... so, see you there. Chris?',
  'Thanks, Colin. He’s not gay, by the way. We wouldn’t employ a homosexual.',
  'Coming up: Clinton welcomed home after machine-gunning 400 buffalo.',
  'And how’s a cobweb going to dig you out of your numerical mess?',
  'Peter, you’re lying in a news grave. Do you know what’s written on your headstone?',
  'Those are the headlines. Happy now?',
  'As City markets crashed and flew off, the government tried to stabilise the economy with an emergency currency based on the Queen’s eggs, several thousand of which were removed from her ovaries in 1953 and held in reserve.',
  'It’s been revealed that the junior treasury minister Michael Portillo carries a sawn-off shotgun to constituency meetings, corners children in parks and chews their cheeks, and has frequent sexual intercourse with stray animals, claiming, "As long as it’s got a backbone, I’ll do it." That story we reported last week, and have since discovered it to be untrue.',
  'I’m Rosy May. Tread not on the forest leaves, for you tread on my face.',
  'A man sees God in his car. He crashes.',
  'That’s it! Yes, it’s WAR!',
  'From now on, _The Day Today_ will be providing the most immediate coverage of any war ever fought.On the front line and in your face, Dônnnald Bethl’hem.',
  'Standing by, Douglas Hurd.',
  '_The Day Today_ smart bombs have nose-mounted cameras. This is smart bomb Steven, and that is Susanna Gekkaloys.',
  'I’ll be reporting from inside the fight.',
  'There’s the soldier. It goes in through the mouth. Down through the oesophagus, into the stomach, and there’s theexplosion.',
  'Absolutely bang! That’s _The Day Today_, bringing you another tear on the face of the World’s mother! Alan, sport.',
  'Now fact me ’til I fart!',
  'In just seven hours, the first of thirty full-size duplicate Japans will be switched on, and all clocks will be reset to 00000.',
  'When I drive my car, I am not driving. I am participating in a conspiracy called "traffic". I will walk.',
  'As I swilled the last traces of toothpaste from my mouth this morning, a soldier’s head flew past the window, shouting the word "victory".',
  'The prince has been preparing for his ordeal for the last two months, by attending practice prison in a Rolls-Royce factory, sharing his cell with an old school friend.',

  'The junior Minister for Health, Mr. Douglas Wenbys, resigned today following revelations of irregular accounting and racist dances at his home constituency of Trey.',
  'Coming up: Bosnian old woman.',

  // On the Hour
  'The organisers of the 200-mile Malvern-to-Mapstead Whale Walk have fallen at the first hurdle. That’s because whales can’t walk, and find almost any form of motion on land beyond their capabilities.',
  'Later: who pays for our cheese? But first, the unspeakably awful world of police corruption.',
];

const weatherResponse = [
  // The Day Today
  'A strong and highly long-lasting day tomorrow, with hail aimed vertically downward from above, and there’ll be a thirty percent chance.',
  'Devon and Cornwall should have some fairly heavy and prolonged showers, a bit like jagged metal piercing old flesh.',
  'Let’s revolve the weather collar now 70 degrees to the Midlands, where I was first bereaved.',
  'And there’ll be a large cack of heavy cloud covering the area, but it should stay dry enough for you to dance outside until our lord Beelzebub calls upon us.',
  'Now, if we revolve the throat circle back to the West Country, and you can see there’ll be several gits of bad weather across most of the sky.',
  'Some rain, but no more severe than soft porn.',
  'Starting in the southeast, where it’ll be a misty day tomorrow with a droplet density of about 50,000 per spherical inch. That’s roughly as if the mist were hugging the ground like an over-affectionate and rather damp dog.',
  'It’ll be a warm day tomorrow, about 20. That’s the sort of warmth you might feel on a January morning, walking into a heated drawing room after chopping some wood.',
  'The summary then: breezes.',
  'Over the Midlands now, it’ll be warm at first, but turning cocky later, around 12, and there should be some cloud around in the shape of a whore.',
  'In Scotland, loud thunderstorms in the evening but the sun should come through later, so it’ll be a bit like being woken up in the night by strange men shining powerful torches in your eyes.',
  'In summary then: dispassionate.',
];


const factResponse = [
  // The Day Today
  '_The Day Today:_ Slamming the wasps from the pure apple of truth.',
  '_The Day Today:_ Aware that while the world looks round, it is in fact a cube. And from this we know that Fact times Importance equals NEWS.',
  'This is Britain, and in this glittering sea, this perfect fusion of man and mineral, we know that conflict will always perish in the brotherhood of flags.',
  'A FACT: alone and tumbling through infospace. Without help, it could vanish forever... because only _The Day Today_ can make it a NEWS.',
  '_The Day Today_: Because fact into doubt won’t go.',
  '_The Day Today_: Bagpiping fact into news.',

  // On the Hour
  '_On the Hour_: Disaster Plus.',
];

const chrisResponse = [
  'Chris.',
  'Hellwyn.',
  'Thanks, Chris.',
  'Alan.',
];

const sportResponse = [
  // The Day Today
  'Carrying bikes on the top of a car is _not_ a sportsmanlike way to run this race.',
  'Two to look out for, number one there - "Zeinab Badawi’s Twenty Hotels", and number three, "Two Headed Sex Beast".',
  '*TWAT!* That was _liquid_ football.',
  'And... SHIT! Did you see that? He must have a foot like a traction engine!',
  'Eat my goal!',
  'The goalie has got football pie all over his shirt.',
  'Richmond Arithmetic versus Nottingham Marjorie - match postponed due to bent pitch.',
  'This is Sports Desk, I’m Alan Partridge, and it’s a special desk of sport now as we look back on some of the sporting highlights of the last sporting season. So lie down, relax, and let the sports commence.',
  'You join me in the helicopter now, as we look down on these cyclists that look somehow like cattle in a mad way, but cattle on bikes.',
  'Jockey folklore says that if you cock up the Queen Henry, you might as well ride the Derby on a cow. Which would of course be a complete waste of time.',
  'The going today, of course, moist to tricky.',
  'Diabetic Charlie at 3-to-1 favourite, Two-Headed Sex Beast at 4-to-1, and at 20-to-1 Mrs. Boothroyd’s Holiday Dancer.',
];

const financeResponse = [
  // The Day Today
  'There were large profit slumps for SecuriVag and United HaHa, down 6.4 joining Collins Perhaps Units on a lower third rung.',
  'There was better news for Edge Ledge Wedge Budge, who mustered 2.41, up 88 very slightly, but OxyMacGee flew back a ninth, despite a creeping bid from Connected Breathdumps, at four.',
  'On the currency markets, how did the Pound fare? A quick glance at the currency cat... not too well, I’m afraid. There’s a disconcerting 47° slope against the Dollar, Yen and Deutschmark, and if we project in four months the Pound leg is effectively amputated, leading to a rogue leg with no hip constituency at all.',
  'Overall then for tomorrow’s markets, Good Evening. Slightly fractious in the 9s and 7s.',
  'And it was a rather cowy night for the pound: it stood at 3.79 against the German Bordello, that’s up .5 against the Portuguese Starling and down a hundred against the Bitch.',
  'Here at home, from tomorrow the new Bank of England five pound note comes into circulation. The notes, which feature the head of Iggy Pop, can only be used once.',
  'On now to the money markets, and a quick look at the International Finance Arse.',
  'As you can see, the US and Japanese cheeks started off with a gap of 2.4, but increased trading forced the two together to form a unified arse at around lunchtime, which held for the rest of the day.',
  'In summary, then: oh no. Chris?',
  'Earlier there was confusion in the markets when France and Spain swapped their currencies, and trading remained succulent for the rest of the day.',


  // On the Hour
  'Sterling today: seven, two, fifty, and five.',
];

const headlineResponse = [
  // The Day Today
  'Bottomley refreshed after three days on cross.',
  'Branson’s clockwork dog crosses Atlantic floor.',
  'Sacked chimney-sweep pumps boss full of mayonnaise.',
  'David Owen emerges shattered from Oliver Reed... _"I don’t think I’ve ever seen anything quite such... so totally wanton and ghastly... mess, terrible..."_',
  'Portillo’s wife defends crack habit... _"It’s cheap. Very cheap."_',
  '"Aristocrat’s Dung Saves Village from Flood," that’s in _The Mail_.',
  '_Today_: "Drowned Italian Wins Eurovision."',
  '_The Express_ go with "Lord Mayor’s Pirouette in Fire Chief Wife Decapitation," grisly but gripping.',
  '_The Sun_: "Robin Cock!"',
  '_The Daily Star_: "“Feel My Nose and Put My Specs There,” Roars Drunken Major."',
  'Portillo’s teeth removed to boost Pound.',
  'Exploded cardinal preaches sermon from fish tank.',
  'Where now for man raised by puffins?',
  '"Arafat Ablaze in Kerosene Oyster Hell", that’s in _The Telegraph_.',
  'Teenage boy roasts himself in sacrifice to Chris Kelly.',
  'Heseltine fading fast.',
  '...and the headmaster suspended for using big faced child as a satellite dish.',
  '_Today_: "“You Could Blow Notes Across the Holes in His Head,” Says Sinatra Doc."',
  '_The Herald Tribune_ go with "“Boiled Dog Could Do Maths,” Claims Experimenter".',
  '_The European_: "Elastic Song Strangles Hucknall".',
  'And _The Independent_ go with "“Portillo’s Face Felt Like Guts,” Says Girl".',
  'NATO annuled after delegate swallows treaty.',
  '"I’m so sorry," yells exploding cleaner.',
  'Bearded cleric in oily chin insertion',
  'Euro MPs’ new headsets play the sound of screaming women.',
  'Bryan Ferry bathmat poisonous say lab.',
  '...and bouncing elephantiasis woman destroys central Portsmouth.',
  '_The Daily Mail_: "Child Made of Paint Wins By-election".',
  'Fist-headed man destroys church.',
  'Car drives past window in town. ',
  '...and Leicester man wins right to eat sister.',
  '_The Independent_: "Bank of England Recovers from Swollen Chairman Unusualness."',
  '_The Telegraph_ go with "Simon Rattle Lost in Cress."',
  '_The Daily Mail_, pretty keen on "Lassoed Bat Wins Booker," they devote four pages to that.',
  '_The Mirror_ rather upset: "Fleetwood Mac Buried in Dog Avalanche."',
  'And _Today_ ride with "Old Woman Killed by Little Glass Planet" - that’s a story there by Andrew Penman.',
  'Due to a printing error, tomorrow’s _Guardian_ is full of water.',
  'Woman describes her parrot’s kidnap hell.',

  // On the Hour
  '"More oxygen needed," says France',
  'Will all paper be continuous?',
  '"Anorak Tuesday under threat," declares private.',
];

const responses = {
	generalResponse,
  headlineResponse,
  weatherResponse,
  sportResponse,
  financeResponse,
  factResponse,
	chrisResponse,
};

function buildResponses() {
	const allResponses = [];

	allResponses.general = [];
	responses.generalResponse.forEach((generalResp) => {
		allResponses.general.push(generalResp);
	});
	allResponses.headline = [];
	responses.headlineResponse.forEach((headlineResp) => {
		allResponses.headline.push(headlineResp);
  });
	allResponses.fact = [];
	responses.factResponse.forEach((factResp) => {
		allResponses.fact.push(factResp);
  });
	allResponses.chris = [];
	responses.chrisResponse.forEach((chrisResp) => {
		allResponses.chris.push(chrisResp);
  });
	allResponses.weather = [];
	responses.weatherResponse.forEach((weatherResp) => {
		allResponses.weather.push(weatherResp);
  });
	allResponses.sport = [];
	responses.sportResponse.forEach((sportResp) => {
		allResponses.sport.push(sportResp);
  });
	allResponses.finance = [];
	responses.financeResponse.forEach((financeResp) => {
		allResponses.finance.push(financeResp);
	});

	// console.dir(allResponses);
	return allResponses;
}

module.exports = function () {
	const responses = buildResponses();
	return responses;
};
