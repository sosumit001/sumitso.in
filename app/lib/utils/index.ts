// "Today", "3 weeks ago", "About a year ago"… for a date like 2026-12-19.
// Counted in whole UTC days, so the answer is the same wherever the site is
// built, and a date that's "tomorrow" in UTC still reads as today.
export function formatDate(date: string) {
    const day = (d: Date) => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    const target = new Date(date.includes('T') ? date : `${date}T00:00:00Z`);
    if (isNaN(target.getTime())) return '';

    const daysAgo = Math.max(0, Math.round((day(new Date()) - day(target)) / (1000 * 60 * 60 * 24)));
    const weeksAgo = Math.floor(daysAgo / 7);
    const monthsAgo = Math.floor(daysAgo / 30); // approximate month
    const yearsAgo = Math.floor(daysAgo / 365); // approximate year

    if (daysAgo === 0) return 'Today';
    if (daysAgo === 1) return 'Yesterday';
    if (daysAgo < 7) return `${daysAgo} days ago`;
    if (weeksAgo === 1) return 'A week ago';
    if (weeksAgo < 4) return `${weeksAgo} weeks ago`;
    if (monthsAgo <= 1) return 'A month ago';
    if (yearsAgo < 1) return monthsAgo >= 11 ? 'Nearly a year ago' : `${monthsAgo} months ago`;
    if (yearsAgo === 1) return 'About a year ago';
    return `More than ${yearsAgo} years ago`;
}
