// Awards and competitions shown on /projects. `project` links to a project id when there is one.
export interface Award {
	title: string;
	result: string;
	year?: number;
	project?: string;
	link?: string;
}

export const awards: Award[] = [
	{ title: 'Sui Overflow 2026 · Agentic Web track', result: '1st place', year: 2026, project: 'sup-wallet', link: 'https://sui.io/blog/sui-overflow-2026-winners' },
	{ title: '次世代醫療器材新創開發 ’26', result: '3rd place', year: 2026 },
	{ title: 'Sui Overflow 2025 · Payments & Wallets track', result: '3rd place', year: 2025, project: 'seawallet', link: 'https://sui.io/blog/2025-sui-overflow-hackathon-winners' },
	{ title: '數位憑證皮夾場景創新賽 2025', result: '3rd place', year: 2025 },
	{ title: '資安技能金盾獎', result: 'Finalist', year: 2022 },
];

export const competitions: Award[] = [
	{ title: 'Walrus Haulout', result: 'Participant', year: 2025 },
	{ title: '雙北程式設計節 · Spring & Autumn', result: 'Participant', year: 2025 },
	{ title: 'SITCON Hackathon', result: 'Participant', year: 2024 },
];
