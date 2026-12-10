/**
 * The people on /contributors/. The repo is public: add someone only after they answered "Yes, show my name, role and
 * photo" on the contribute form (site.contributeForm), and only with what they agreed to show.
 */
export type Contributor = {
  name: string;
  role: string;
  /** GitHub username: the card links to the profile. */
  github?: string;
  /**
   * A square photo in public/contributors/, about 256 px (a GitHub photo: https://github.com/<user>.png?size=256).
   * Kept on the site, not loaded from GitHub, so the site still calls no third party. Without one, the card shows
   * initials.
   */
  photo?: string;
};

export const contributors: Contributor[] = [
  {
    name: "Siva Krishna",
    role: "Founder and maintainer",
    github: "sivakrishnacode",
    photo: "/contributors/sivakrishnacode.jpg",
  },
];

/** "Siva Krishna" → "SK", for a card without a photo. */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}
