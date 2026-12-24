export const email = 'admin@kyaralabs.com';
export const github = 'https://github.com/Kyaralabs';

export const tavernStats = { users: '217K', characters: '20K', messagesPerDay: '725K' };

export const projects = [
	{
		name: 'Character Tavern',
		id: 'tavern',
		color: '#ffb9cf',
		type: 'AI roleplay platform',
		description: 'In November 2023, I started rebuilding a character catalog to learn TypeScript. People wanted to create characters, so I built the Studio. Then they wanted to talk to them, so I built chat. Today the community makes the entire library, and volunteers help moderate it.',
		detail: 'I built AutoMemory into Character Tavern so a character can remember a promise you made in chapter one. It summarizes long chats and brings relevant details back into the conversation.',
		tools: ['SvelteKit', 'Bun', 'PostgreSQL', 'Meilisearch', 'Hetzner'],
		link: 'https://character-tavern.com/about',
		label: 'Read the full story'
	},
	{
		name: 'OniTavern',
		id: 'oni',
		color: '#ffac90',
		type: 'Open source',
		description: 'OniTavern is my open-source fork of SillyTavern. I want people to be able to host their own AI roleplay setup and get straight to their first chat.',
		detail: 'I’m rebuilding the interface in Svelte around an API-first design. You can already try the new interface alongside the original using the same characters and chats.',
		tools: ['Svelte', 'Vite', 'Hono', 'AGPL'],
		link: 'https://github.com/kyaralabs/OniTavern',
		label: 'View on GitHub'
	},
	{
		name: 'Decisive Era',
		id: 'era',
		color: '#98e2ca',
		type: 'Strategy game',
		description: 'A playable alternate-history strategy game. You make the decisions, a deterministic engine resolves them, and an AI storyteller narrates the outcome.',
		detail: 'Keeping the rules separate from the narration lets me experiment with the voice of the story while the game stays consistent.',
		tools: ['Game engine', 'AI storytelling'],
		link: 'https://decisive-era.com',
		label: 'Play the prototype'
	},
	{
		name: 'KyaraHQ',
		id: 'hq',
		color: '#a5d9ff',
		type: 'Personal tools',
		description: 'My personal dashboard brings tasks and business information together. I built a command-line interface so my coding agents can read and update it too.',
		detail: 'It’s one of the tools I make for my own workflow, alongside a handful of small desktop utilities.',
		tools: ['Cloudflare Workers', 'D1', 'CLI']
	}
];

export type Project = (typeof projects)[number];
