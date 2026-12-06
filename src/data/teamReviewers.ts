/**
 * People who work at MyAnmol. Google Places returns a review author's
 * display name and no review id we can select on, so a review is treated
 * as internal when that name matches someone here.
 * "Adhitya Menon" is included because that is the spelling on the Google review.
 */
const TEAM_REVIEWER_NAMES = [
  "Mahesh Bajaj",
  "Suresh Bajaj",
  "Mohit Bajaj",
  "Sandhya Bajaj",
  "Karthikeyan Sathyaseelan",
  "Yashma Muthanna",
  "Khusbhoo Bajaj",
  "Khushboo Bajaj",
  "Devansh Agarwal",
  "Madhu Shree C",
  "Raghavendra B",
  "Vinod N S",
  "Indhumathi G",
  "Pratap Kumar Behura",
  "Prachi Bajaj",
  "Monika Gupta",
  "Adithya Menon",
  "Adhitya Menon",
  "Adhi Sheshan D",
  "Silky Kedia",
  "Vidyadheesha HR",
  "Vinaya Kumari",
  "Vaibhavi Vishwanath",
];

function normalizeReviewerName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\b(cfa|cfp|ca)\b/g, "")
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function canonicalToken(token: string): string {
  if (token === "adhitya" || token === "aditya") return "adithya";
  return token;
}

function significantTokens(name: string): string[] {
  return normalizeReviewerName(name)
    .split(" ")
    .filter(Boolean)
    .map(canonicalToken)
    .filter((token, index) => !(index > 0 && token.length === 1));
}

function samePerson(author: string, member: string): boolean {
  const left = significantTokens(author);
  const right = significantTokens(member);
  if (left.length < 2 || right.length < 2) return false;
  const shorter = left.length <= right.length ? left : right;
  const longer = left.length <= right.length ? right : left;
  return shorter.every((token, index) => token === longer[index]);
}

export function isTeamReviewer(author: string): boolean {
  const name = normalizeReviewerName(author);
  if (!name) return false;

  for (const member of TEAM_REVIEWER_NAMES) {
    const teamName = normalizeReviewerName(member);
    if (name === teamName || samePerson(name, teamName)) return true;
  }
  return false;
}
