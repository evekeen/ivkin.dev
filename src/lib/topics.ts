export const TONES = ['blue', 'pink', 'teal', 'yellow'] as const;

export type Tone = (typeof TONES)[number];

export type PostTone = Tone | 'plain';

export interface Topic {
  name: string;
  topicTag: string;
  tags: readonly string[];
  tone: Tone;
}

export const TOPICS: readonly Topic[] = [
  { name: 'AI', topicTag: 'ai', tags: ['ai', 'mcp', 'infrastructure', 'redis', 'aws', 'cinema'], tone: 'blue' },
  { name: 'Startups', topicTag: 'startup', tags: ['startup', 'yc', 'exit'], tone: 'pink' },
  { name: 'Hackathons', topicTag: 'hackathon', tags: ['hackathon', 'mit', 'vr'], tone: 'teal' },
  { name: 'Ace Trace', topicTag: 'acetrace', tags: ['acetrace', 'ios', 'tracking'], tone: 'yellow' },
];

export function topicsForTags(tags: readonly string[]): Topic[] {
  return TOPICS.filter((topic) => topic.tags.some((tag) => tags.includes(tag)));
}

export function topicByTopicTag(tag: string): Topic | undefined {
  return TOPICS.find((topic) => topic.topicTag === tag);
}

export function topicContainingTag(tag: string): Topic | undefined {
  return TOPICS.find((topic) => topic.tags.includes(tag));
}

export function toneAt(index: number): Tone {
  const tone = TONES[index % TONES.length];
  if (!tone) {
    throw new Error(`No tone at index ${index}`);
  }
  return tone;
}
