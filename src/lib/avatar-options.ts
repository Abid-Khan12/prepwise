export const AVATAR_STYLES = [
  "adventurer",
  "adventurer-neutral",
  "avataaars",
  "big-ears",
  "bottts",
  "croodles",
  "fun-emoji",
  "lorelei",
  "micah",
  "notionists",
  "open-peeps",
  "pixel-art",
] as const;

export type AvatarStyleName = (typeof AVATAR_STYLES)[number];

export function isAvatarStyleName(value: unknown): value is AvatarStyleName {
  return AVATAR_STYLES.includes(value as AvatarStyleName);
}

export function getAvatarUrl(style: AvatarStyleName, seed: string) {
  return `/api/avatars/${style}/${encodeURIComponent(seed)}`;
}
