// Restored tag archive pages (old seniorchecklist.com/tag/<slug>/ URLs with backlinks).
export interface LegacyTag {
  title: string;
  metaTitle: string;
  metaDescription: string;
  lastUpdated: string;
  html: string;
}

export const legacyTags: Record<string, LegacyTag> = {
  brookdale: {
    title: "Brookdale Locations",
    metaTitle: "Brookdale Locations and Senior Living Notes",
    metaDescription:
      "Notes on Brookdale Senior Living, the largest US senior housing operator, with profiles of its Orlando communities and a link to our full Brookdale review.",
    lastUpdated: "2021-06-18",
    html: `
<p>Established in 1978, Brookdale is the largest operator of senior housing in the United States, with hundreds of senior living communities and retirement communities across the country. Its staff serve residents at every level of care, from independent living to memory care.</p>
<p>Fees and services differ widely from one Brookdale community to the next, so always ask the community for its current pricing and care levels in writing. Our full <a href="/brookdale-senior-living-review">Brookdale Senior Living review</a> explains how the company is organized and what to ask on a tour.</p>
<h2>Brookdale Dr. Phillips in Orlando</h2>
<p>Brookdale Dr. Phillips offers specialized care and is a continuing care retirement community (CCRC). As your needs change, the dedicated staff works with you and your care team to customize services and keep pricing more manageable.</p>
<p>The community provides resort-style accommodations and amenities, from an in-house salon and barbershop to keypad entry and a fine dining hall. Fees also cover daily chores such as cooking, housekeeping, laundry, social activities and upkeep of common areas.</p>
<h2>Brookdale Conway Senior Living</h2>
<p>Brookdale Conway is one of the company's more affordable communities, especially for people who need memory care support. It does not have all the extras you would find at a five star community, but it offers 24/7 support as needed, an on-site beauty salon and barbershop, courtyards, a game room, keypad entry, a library and regular social events.</p>
<h2>Brookdale Wekiwa Springs</h2>
<p>Life at Brookdale Wekiwa Springs begins with a personal care assessment. The staff take time to listen to residents and build a personalized senior care program around their needs.</p>
<p>The community sits on 8 acres of landscaped grounds with lake views, a courtyard and walking trails. It specializes in assisted living, independent living and memory care for Alzheimer's and dementia, and it offers flexible short-term stays for seniors recovering from surgery or illness.</p>
`,
  },
};
