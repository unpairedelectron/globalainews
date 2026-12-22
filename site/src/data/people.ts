// Real people only. Add someone here only with their consent and a true bio.
// Fictional or composite "staff" must never be added (Google misrepresentation
// policy, Google News transparency rules, AdSense policy).
export interface Person {
  slug: string;
  name: string;
  jobTitle: string;
  location: string;
  bio: string[];
  responsibilities: string[];
  sameAs?: string[];
  image?: string;
  mark?: 'अ'; // first letter of the name in Hindi, used as the author mark when there is no photo
}

export const PEOPLE: Record<string, Person> = {
  'aman-mishra': {
    slug: 'aman-mishra',
    name: 'Aman Mishra',
    mark: 'अ',
    jobTitle: 'Chief Editor',
    location: 'Pune, India',
    bio: [
      'Aman Mishra is Chief Editor of Global AI News and the named author of its articles. He is accountable for everything published under his byline: its editorial standards, its sourcing and its corrections.',
      'Articles are researched and drafted with AI tools and checked against their cited primary sources under the process set out in our editorial policy; each article’s methodology note says so. Where he has personally checked a piece against its sources, the byline shows the date of that check.',
    ],
    responsibilities: ['Editorial standards and corrections', 'Source and fact verification', 'Review of investigative explainers and policy analysis'],
  },
  'shiv-shakti-mishra': {
    slug: 'shiv-shakti-mishra',
    name: 'Shiv Shakti Mishra',
    jobTitle: 'Publisher',
    location: 'Pune, India',
    bio: [
      'Shiv Shakti Mishra is the publisher of Global AI News, based in Pune, Maharashtra. The publisher is responsible for the publication’s operation, advertising and legal policies.',
    ],
    responsibilities: ['Publishing and operations', 'Advertising and partnerships', 'Privacy and legal policies'],
  },
};

export function personByName(name?: string): Person | undefined {
  if (!name) return undefined;
  return Object.values(PEOPLE).find((p) => p.name.toLowerCase() === name.trim().toLowerCase());
}
