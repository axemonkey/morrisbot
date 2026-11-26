const { App } = require('@slack/bolt');
const responses = require('./data/responses');

// change this to configVars if running locally
const MorrisBot = new App({
	token: process.env.SLACK_TOKEN,
	signingSecret: process.env.SLACK_SIGNING_SECRET,
	appToken: process.env.SLACK_APP_TOKEN,
	socketMode: true,
});

const GENERAL_REGEXP = /morris|partridge|brass|today|paper|news|truth|information|war/gi;
const HEADLINE_REGEXP = /headline|story/gi;
const CHRIS_REGEXP = /chris|alan/gi;
const FACT_REGEXP = /fact|true/gi;
const WEATHER_REGEXP = /weather|rain|snow|sunshine|forecast|cold|hail|heat|sleet/gi;
const SPORT_REGEXP = /sport|football|tennis|golf|rugby|snooker|cycling|darts/gi;
const FINANCE_REGEXP = /finance|money|cash|euro|quid|pound|dollar|bunce/gi;
const ROLLCALL_REGEXP = /(rollcall|roll call)/gi;

const checkForRollcall = (text) => {
	if (text) {
		return ROLLCALL_REGEXP.test(text);
	}
	return false;
};

const checkForHeadline = (text) => {
	if (text) {
		return HEADLINE_REGEXP.test(text);
	}
	return false;
};

const checkForFact = (text) => {
	if (text) {
		return FACT_REGEXP.test(text);
	}
	return false;
};

const checkForChris = (text) => {
	if (text) {
		return CHRIS_REGEXP.test(text);
	}
	return false;
};

const checkForWeather = (text) => {
	if (text) {
		return WEATHER_REGEXP.test(text);
	}
	return false;
};

const checkForSport = (text) => {
	if (text) {
		return SPORT_REGEXP.test(text);
	}
	return false;
};

const checkForFinance = (text) => {
	if (text) {
		return FINANCE_REGEXP.test(text);
	}
	return false;
};

const checkForGeneral = (text) => {
	if (text) {
		return GENERAL_REGEXP.test(text);
	}
	return false;
};

const getResponse = (type) => {
	const responsesOfType = responses()[type];
	const pluckResponse = Math.floor(Math.random() * responsesOfType.length);
	return responsesOfType[pluckResponse];
};

MorrisBot.message(async ({ message, say }) => {
	if (checkForRollcall(message.text)) {
		const rollcallResponse = getResponse('general');
		await say(rollcallResponse);
	} else if (checkForFinance(message.text)) {
		const financeResponse = getResponse('finance');
		await say(financeResponse);
	} else if (checkForChris(message.text)) {
		const chrisResponse = getResponse('chris');
		await say(chrisResponse);
	} else if (checkForFact(message.text)) {
		const factResponse = getResponse('fact');
		await say(factResponse);
  } else if (checkForSport(message.text)) {
		const sportResponse = getResponse('sport');
		await say(sportResponse);
	} else if (checkForWeather(message.text)) {
		const weatherResponse = getResponse('weather');
		await say(weatherResponse);
	} else if (checkForHeadline(message.text)) {
		const headlineResponse = getResponse('headline');
		await say(headlineResponse);
	} else if (checkForGeneral(message.text)) {
		const generalResponse = getResponse('general');
		await say(generalResponse);
	}
});

console.log('Starting MorrisBot...');
MorrisBot.start(3004);
