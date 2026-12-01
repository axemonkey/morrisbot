const { App } = require('@slack/bolt');
const { responses } = require('./data/responses');

// change this to configVars if running locally
const MorrisBot = new App({
	token: process.env.SLACK_TOKEN,
	signingSecret: process.env.SLACK_SIGNING_SECRET,
	appToken: process.env.SLACK_APP_TOKEN,
	socketMode: true,
});

const rules = [
	{ pattern: /(rollcall|roll call)/i, category: 'general' },
	{ pattern: /finance|money|cash|euro|quid|pound|dollar|bunce/i, category: 'finance' },
	{ pattern: /chris|alan/i, category: 'chris' },
	{ pattern: /fact|true/i, category: 'fact' },
	{ pattern: /sport|football|tennis|golf|rugby|snooker|cycling|darts/i, category: 'sport' },
	{ pattern: /weather|rain|snow|sunshine|forecast|cold|hail|heat|sleet/i, category: 'weather' },
	{ pattern: /headline|story/i, category: 'headline' },
	{ pattern: /morris|partridge|brass|today|paper|news|truth|information/i, category: 'general' },
];

MorrisBot.message(async ({ message, say }) => {
	const { text } = message;
	if (!text) return;

	const rule = rules.find(({ pattern }) => pattern.test(text));
	if (!rule) return;

	const quotes = responses[rule.category];
	const quote = quotes[Math.floor(Math.random() * quotes.length)];
	await say(quote);
});

console.log('Starting MorrisBot...');
MorrisBot.start(3004);
