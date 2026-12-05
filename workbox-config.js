module.exports = {
	globDirectory: 'dist',
	globPatterns: [
		'**/*.{json,html,png,js}'
	],
	swDest: 'dist/sw.js',
	ignoreURLParametersMatching: [
		/^utm_/,
		/^fbclid$/
	]
};