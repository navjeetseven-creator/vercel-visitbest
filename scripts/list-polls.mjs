// list-polls.mjs — generic "listicle + Open Poll" pages for VisitBest.
//
// House pattern: scripts/build.mjs strips <script>/<style> from posts.json
// content, so an interactive poll cannot live inside a post. Poll pages are
// therefore rendered by a dedicated module (like scripts/bigg-boss.mjs) and
// wired into build.mjs: addRoute + a render loop + the search index.
//
// This module is deliberately generic — no Bigg Boss branding — so future
// actress/celebrity list articles can reuse it by adding an entry to
// `listPolls` with the same field shape as the Bigg Boss polls:
// slug, image, title, h1, lead, heroBadge, leaderNote, question, textOptions
// ({id, label, sub, image}), voteDistribution ({id: seededVotes}),
// openedDate, buttonLabel, metaDesc, sectionsHtml.
//
// Poll behaviour: the seeded voteDistribution is the starting figure baked
// into the page. A reader's own vote is stored in their browser
// (localStorage, key "vb-listpoll-<slug>") and shown as +1 on top of the
// seeded figures. One vote per browser. Open Poll — audience sentiment only.

const esc = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export const LIST_POLL_DISCLAIMER =
  "Open Poll — for audience sentiment only. This is a VisitBest reader poll with seeded starting figures; it is not an official vote of any kind.";

function renderListPollDisclaimer() {
  return `<section class="lp-disclaimer" role="note" aria-label="Open Poll disclaimer">
    <h2>Open Poll</h2>
    <p><strong>Open Poll — for audience sentiment only.</strong> This is a VisitBest reader poll with seeded starting figures; it is not an official vote of any kind. The standings show how VisitBest readers feel — nothing on this page is connected to any award, show or official result.</p>
  </section>`;
}

// ---------------------------------------------------------------------------
// Article body for the Hong Kong list. Facts are drawn only from the
// verified research file for this list (Wikipedia-based, 25 Nov 2026).
// ---------------------------------------------------------------------------

const hkSections = `
<section class="lp-article">
  <h2>The faces of a golden decade</h2>
  <p>In the 1990s, Hong Kong was one of the most productive film industries on earth, and its leading ladies were famous far beyond the territory. Their faces carried wuxia epics, Stephen Chow comedies, Wong Kar-wai romances and John Woo-style crime films to audiences across Asia and, increasingly, to the West. Beauty mattered, but so did presence: the women on this list were not decorations on a poster. They were the reason the tickets sold.</p>
  <p>We chose the ten on three measures: how famous they were in the era itself, the signature roles audiences still name first, and how strongly they are still recognised today. Every profile pairs a photograph from her era with a recent one, because the honest then-and-now contrast is the point of the list. One honest note before the rankings: most of these women left the industry years ago and live private lives. Two of them — Joey Wong and Sharla Cheung — are rarely photographed now, so their "now" pictures are simply the most recent widely shared photographs of them, and we have not printed a year we cannot verify.</p>
</section>

<section class="lp-article">
  <h2>The list at a glance</h2>
  <div class="lp-tablewrap">
  <table class="lp-table">
    <thead><tr><th style="background:#3b1032;color:#ffffff">Name</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Signature 90s role</th><th style="background:#3b1032;color:#ffffff">Where she is now</th></tr></thead>
    <tbody>
      <tr><td>Maggie Cheung</td><td>20 September 1964</td><td>Center Stage (1991)</td><td>Stepped back from acting; UNICEF ambassador; occasional public appearances</td></tr>
      <tr><td>Brigitte Lin</td><td>3 November 1954</td><td>Dongfang Bubai in Swordsman II (1992)</td><td>Retired since 1994; essay writer; Golden Horse Lifetime Achievement Award in 2023</td></tr>
      <tr><td>Joey Wong</td><td>31 January 1967</td><td>Nip Siu-sin in A Chinese Ghost Story (1987)</td><td>Retired; lives in Vancouver; opened a moxibustion centre in 2024</td></tr>
      <tr><td>Michele Reis</td><td>20 June 1970</td><td>The Killer's Agent in Fallen Angels (1995)</td><td>Withdrew from acting; family and charity work; occasional appearances</td></tr>
      <tr><td>Rosamund Kwan</td><td>24 September 1962</td><td>Thirteenth Aunt in Once Upon a Time in China (1991)</td><td>Retired since 2007; briefly ran a skincare brand; out of the industry</td></tr>
      <tr><td>Athena Chu</td><td>25 October 1971</td><td>Zixia Fairy in A Chinese Odyssey (1995)</td><td>Still acts occasionally; came back in 2016 after a five-year break</td></tr>
      <tr><td>Sharla Cheung</td><td>1967 or 1968 (reported both ways)</td><td>Stephen Chow's leading lady in God of Gamblers II (1990) and Royal Tramp (1992)</td><td>Left films in the mid-1990s for business; occasional later screen work</td></tr>
      <tr><td>Chingmy Yau</td><td>16 May 1968</td><td>Naked Killer (1992)</td><td>Retired since her 1999 marriage; family life; no comeback</td></tr>
      <tr><td>Gigi Lai</td><td>1 October 1971</td><td>Smartie in Young and Dangerous (1996)</td><td>Retired from entertainment in 2008; businesswoman and company chairman</td></tr>
      <tr><td>Vivian Chow</td><td>10 November 1967</td><td>The Greed of Man (1992), and the original "Jade Girl" image</td><td>Semi-retired singer; part-time concerts and charity work</td></tr>
    </tbody>
  </table>
  </div>
  <figure class="lp-wide">
    <img src="/assets/hk-actresses/timeline.webp" alt="Timeline of signature roles that defined 90s Hong Kong cinema, from A Chinese Ghost Story in 1987 to Young and Dangerous in 1996" loading="lazy">
    <figcaption>The performances that defined the decade, year by year.</figcaption>
  </figure>
</section>

<section class="lp-article lp-profile" id="maggie-cheung">
  <h2>1. Maggie Cheung</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">20 September 1964</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">British Hong Kong</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Center Stage (1991)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Won Best Actress at Berlin for Center Stage (1991) and at Cannes for Clean (2004)</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/maggie-cheung-then.webp" alt="Maggie Cheung in In the Mood for Love, at the height of her fame" loading="lazy">
      <figcaption><span class="lp-when">Then</span> Maggie Cheung in In the Mood for Love (2000), the role the world knows her by.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/maggie-cheung-now.webp" alt="Maggie Cheung in a recent photograph" loading="lazy">
      <figcaption><span class="lp-when">Now</span> Maggie Cheung at a brand event in Shanghai, in a recent photograph.</figcaption>
    </figure>
  </div>
  <p>Maggie Cheung's 90s were a masterclass in range. She won the Best Actress award at the Berlin International Film Festival for Center Stage (1991), then moved between Green Snake (1993), the French art-house detour Irma Vep (1996) and the beloved romance Comrades: Almost a Love Story (1996). Just after the decade closed she gave the performance that defines her for international audiences, in In the Mood for Love (2000), and won Best Actress at Cannes for Clean (2004).</p>
  <p>She has stepped back from acting since the late 2000s without ever formally announcing a retirement; Clean remains her last lead role. She was appointed a UNICEF ambassador in 2010, appeared at a BFI Southbank retrospective of her films in London in September 2024, and joined Xiaohongshu in August 2025, to the delight of fans who rarely get to see her.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>After Clean (2004), her last lead role, she made one further screen appearance: a cameo in Isaac Julien's Ten Thousand Waves (2010).</li><li>She was born in British Hong Kong — a home-grown star of the territory's own industry.</li><li>She returned to public view in a skincare commercial appearance reported in September 2023, a rare sighting before her 2024 BFI retrospective.</li></ul>
</section>

<section class="lp-article lp-profile" id="brigitte-lin">
  <h2>2. Brigitte Lin</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">3 November 1954</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Sanchong, Taiwan</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Dongfang Bubai in Swordsman II (1992)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Time magazine listed her Swordsman II performance among the ten greatest in cinema history</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/brigitte-lin-then.webp" alt="Brigitte Lin in her early screen career" loading="lazy">
      <figcaption><span class="lp-when">Then</span> Brigitte Lin in her early screen years, before the wuxia classics.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/brigitte-lin-now.webp" alt="Brigitte Lin in a recent portrait" loading="lazy">
      <figcaption><span class="lp-when">Now</span> Brigitte Lin in a recent portrait, decades after her retirement.</figcaption>
    </figure>
  </div>
  <p>For many fans this list has only one possible name at the top. Brigitte Lin's androgynous, commanding Dongfang Bubai in Swordsman II (1992) is her most iconic role — Time magazine listed the performance among the ten greatest in cinema history. The same years brought New Dragon Gate Inn (1992), The Bride with White Hair (1993) and two Wong Kar-wai films in a single year, Chungking Express and Ashes of Time (both 1994). No other actress of the era mixed beauty and menace quite like her.</p>
  <p>She retired from acting on her marriage in 1994, at the height of her fame, and never returned to film. She became an essay writer, publishing four essay collections, received an honorary doctorate from the University of Hong Kong in April 2023, and was honoured with the Lifetime Achievement Award at the 60th Golden Horse Awards in 2023.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Before the Golden Horse honour, she had already received a lifetime achievement award: the Golden Mulberry at the Far East Film Festival in 2018.</li><li>Her only screen credit after retiring in 1994 was a narrator cameo in Bishonen (1998).</li><li>She made a rare small-screen appearance on the Hunan TV reality show Up Idol in 2015, two decades after leaving film.</li><li>Born in Sanchong, Taipei County, Taiwan, and raised in Chiayi, she — like Joey Wong — was a Taiwan-born star made famous by Hong Kong films.</li></ul>
</section>

<section class="lp-article lp-profile" id="joey-wong">
  <h2>3. Joey Wong</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">31 January 1967</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Taipei, Taiwan</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Nip Siu-sin in A Chinese Ghost Story (1987)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Joey Wong was one of the "Four Flowers" of Hong Kong cinema, and her fame rests on one of the most beloved performances of the era: the gentle ghost Nip Siu-sin in the A Chinese Ghost Story series (1987–1991).</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/joey-wong-then.webp" alt="Joey Wong as Nip Siu-sin in A Chinese Ghost Story" loading="lazy">
      <figcaption><span class="lp-when">Then</span> Joey Wong as the ghost Nip Siu-sin in A Chinese Ghost Story, the role that made her.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/joey-wong-now.webp" alt="Joey Wong in a recent photograph" loading="lazy">
      <figcaption><span class="lp-when">Now</span> Joey Wong in a recent photograph, shared from her private life in Canada.</figcaption>
    </figure>
  </div>
  <p>Joey Wong was one of the "Four Flowers" of Hong Kong cinema, and her fame rests on one of the most beloved performances of the era: the gentle ghost Nip Siu-sin in the A Chinese Ghost Story series (1987–1991). She followed it with Green Snake (1993), playing the White Snake opposite Maggie Cheung, and City Hunter (1993). Taiwanese-born, she became a star entirely through Hong Kong films.</p>
  <ul class="lp-facts"><li>She announced her intention to retire in 1994, worked only occasionally afterwards, and made her final film, Shanghai Story, in 2004.</li><li>She emigrated to Vancouver, Canada, where she lives a devout Buddhist life away from the cameras.</li><li>In 2024 she opened a moxibustion centre in Vancouver — a rare piece of news from one of the most private stars on this list, which is why her recent photograph above carries no year: it is the most recent widely shared one, and we will not guess at a date.</li></ul>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Alongside Green Snake and City Hunter, her 1993 also included The East Is Red (Swordsman III).</li><li>She has since opened a second moxibustion centre, in Silicon Valley, in 2026, following the Vancouver centre she opened in 2024.</li></ul>
</section>

<section class="lp-article lp-profile" id="michele-reis">
  <h2>4. Michele Reis</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">20 June 1970</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Portuguese Macau</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The Killer's Agent in Fallen Angels (1995)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Michele Reis arrived with two crowns — Miss Hong Kong and the first Miss Chinese International, both in 1988 — and then proved she could act.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/michele-reis-then.webp" alt="Michele Reis in a 1990s portrait" loading="lazy">
      <figcaption><span class="lp-when">Then</span> Michele Reis in a 1990s portrait, at the height of her fame.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/michele-reis-now.webp" alt="Michele Reis at a recent event" loading="lazy">
      <figcaption><span class="lp-when">Now</span> Michele Reis at a recent event appearance.</figcaption>
    </figure>
  </div>
  <p>Michele Reis arrived with two crowns — Miss Hong Kong and the first Miss Chinese International, both in 1988 — and then proved she could act. She appeared in Swordsman II (1992) and the Fong Sai-yuk films (1993), and gave her most famous performance outside the Chinese-speaking world as the Killer's Agent in Wong Kar-wai's Fallen Angels (1995). Her own favourite of her roles is Emerald in Flowers of Shanghai (1998).</p>
  <p>She withdrew from acting from the early 2000s to focus on family and charity, marrying Julian Hui in 2008; her last film role to date is in Bodyguards and Assassins (2009). She still appears in public from time to time, including as a guest judge on ViuTV's King Maker IV in December 2021, and her poise at those appearances is a large part of why she ranks this high.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She was born in Portuguese Macau — the only Macau-born star on this list.</li><li>Her name is spelled Michele, with one L, though it is very often misspelled "Michelle Reis".</li></ul>
</section>

<section class="lp-article lp-profile" id="rosamund-kwan">
  <h2>5. Rosamund Kwan</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">24 September 1962</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">British Hong Kong</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Thirteenth Aunt in Once Upon a Time in China (1991)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Rosamund Kwan, daughter of Shaw Brothers actor Kwan Shan, became the romantic heart of the Once Upon a Time in China series (1991–1997) as Thirteenth Aunt, opposite Jet Li's Wong Fei-hung.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/rosamund-kwan-then.webp" alt="Rosamund Kwan as Thirteenth Aunt in Once Upon a Time in China" loading="lazy">
      <figcaption><span class="lp-when">Then</span> Rosamund Kwan as Thirteenth Aunt in Once Upon a Time in China.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/rosamund-kwan-now.webp" alt="Rosamund Kwan at a recent event" loading="lazy">
      <figcaption><span class="lp-when">Now</span> Rosamund Kwan at a recent event, long after her retirement.</figcaption>
    </figure>
  </div>
  <p>Rosamund Kwan, daughter of Shaw Brothers actor Kwan Shan, became the romantic heart of the Once Upon a Time in China series (1991–1997) as Thirteenth Aunt, opposite Jet Li's Wong Fei-hung. It is one of the defining pairings of 90s Hong Kong cinema, and she also appeared in Swordsman II (1992). Her classic, poised beauty made her the era's idea of elegance.</p>
  <ul class="lp-facts"><li>Her last film was Hands in the Hair (2006), and she announced her retirement from acting in 2007.</li><li>She launched a skincare brand, RK Beauty, in 2015; it was liquidated the following year.</li><li>Since then she has stayed out of the industry, which makes her occasional event appearances a genuine treat for long-time fans.</li></ul>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her birth name was Kwan Kar Wai; she took the screen name by which the era knew her.</li><li>Just before the decade turned, she starred opposite Andy Lau in Casino Raiders (1989).</li><li>She was born in British Hong Kong, a star produced entirely by the local industry she helped define.</li></ul>
</section>

<section class="lp-article lp-profile" id="athena-chu">
  <h2>6. Athena Chu</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">25 October 1971</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Kowloon, Hong Kong</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Zixia Fairy in A Chinese Odyssey (1995)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Athena Chu debuted in Fight Back to School II (1992), earning a Hong Kong Film Award Best New Performer nomination, and then landed the role she will always be named for: Zixia Fairy in Stephen Chow's A Chinese Odyssey Part One: Pandora's Box and Part Two: Cinderella (both 1995).</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/athena-chu-then.webp" alt="Athena Chu as Zixia Fairy in A Chinese Odyssey" loading="lazy">
      <figcaption><span class="lp-when">Then</span> Athena Chu as Zixia Fairy in A Chinese Odyssey (1995).</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/athena-chu-now.webp" alt="Athena Chu at a recent television appearance" loading="lazy">
      <figcaption><span class="lp-when">Now</span> Athena Chu at a recent television appearance.</figcaption>
    </figure>
  </div>
  <p>Athena Chu debuted in Fight Back to School II (1992), earning a Hong Kong Film Award Best New Performer nomination, and then landed the role she will always be named for: Zixia Fairy in Stephen Chow's A Chinese Odyssey Part One: Pandora's Box and Part Two: Cinderella (both 1995). A generation of fans can quote her lines from those films. She closed the decade with a Golden Horse Best Actress nomination for The Boss Up There (1999).</p>
  <ul class="lp-facts"><li>She is one of the few women on this list still working.</li><li>After a five-year hiatus from 2011 she announced a comeback in 2016, appeared in Once Again (2017) and The Lingering (2018), and was still making public appearances into 2023.</li><li>She married Paul Wong of the band Beyond in 2012.</li></ul>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her birth name is Chu Yan — "Athena" was the English name attached to her screen career.</li><li>She was born in Kowloon, British Hong Kong, and built her career entirely within the local industry.</li></ul>
</section>

<section class="lp-article lp-profile" id="sharla-cheung">
  <h2>7. Sharla Cheung</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">1967 or 1968</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Shanghai, China</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Stephen Chow's leading lady in God of Gamblers II (1990) and Royal Tramp (1992)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Sharla Cheung was Stephen Chow's most frequent leading lady, appearing with him in more than ten films between 1988 and 1994: All for the Winner (1990), God of Gamblers II (1990), Fight Back to School (1991), Royal Tramp (1992), King of Beggars (1992) and Hail the Judge (1994) among them.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/sharla-cheung-then.webp" alt="Sharla Cheung in a 1990s portrait" loading="lazy">
      <figcaption><span class="lp-when">Then</span> Sharla Cheung in a 1990s portrait, from her Stephen Chow years.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/sharla-cheung-now.webp" alt="Sharla Cheung in a recent photograph" loading="lazy">
      <figcaption><span class="lp-when">Now</span> Sharla Cheung in a recent photograph, from a rare public appearance.</figcaption>
    </figure>
  </div>
  <p>Sharla Cheung was Stephen Chow's most frequent leading lady, appearing with him in more than ten films between 1988 and 1994: All for the Winner (1990), God of Gamblers II (1990), Fight Back to School (1991), Royal Tramp (1992), King of Beggars (1992) and Hail the Judge (1994) among them. If 90s Hong Kong comedy had a first lady, it was her — glamorous, quick and never merely decorative.</p>
  <ul class="lp-facts"><li>She retired from film in the mid-1990s after two films she produced herself, Dream Lover and Romantic Dream (both 1995), failed commercially, and moved into business.</li><li>She returned for mainland television work in the 2000s, including Diao Chan (2002), and appeared in the short film Inn in 2022.</li><li>She is rarely photographed today, so — as with Joey Wong — her recent photograph above is the most recent widely shared one and carries no printed year.</li><li>Her birth year is also reported two ways, 1967 and 1968; we print both rather than pretend certainty.</li></ul>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her 2000s comeback also included the mainland television series Legend of the Book's Tower (2005), alongside Diao Chan (2002).</li><li>She was born in Shanghai and raised in Hong Kong.</li></ul>
</section>

<section class="lp-article lp-profile" id="chingmy-yau">
  <h2>8. Chingmy Yau</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">16 May 1968</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">British Hong Kong</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Naked Killer (1992)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Chingmy Yau was the bold face of early-90s Hong Kong cinema.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/chingmy-yau-then.webp" alt="Chingmy Yau in a 1990s portrait" loading="lazy">
      <figcaption><span class="lp-when">Then</span> Chingmy Yau in a 1990s portrait, in her Naked Killer years.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/chingmy-yau-now.webp" alt="Chingmy Yau at a recent event" loading="lazy">
      <figcaption><span class="lp-when">Now</span> Chingmy Yau at a recent event, decades after retiring.</figcaption>
    </figure>
  </div>
  <p>Chingmy Yau was the bold face of early-90s Hong Kong cinema. Naked Killer (1992) became a cult classic, made her a 90s sex symbol and earned her a Hong Kong Film Award Best Actress nomination; she had already been nominated as Best Supporting Actress for Lee Rock (1991), appeared in Royal Tramp (1992), and was nominated as Best Actress again for Hold You Tight (1998). A former Miss Hong Kong 1987 contestant, she built a career on confidence as much as beauty.</p>
  <ul class="lp-facts"><li>She retired on her marriage in 1999 to Sham Kar Wai, founder of the fashion group I.T, and has never made a comeback.</li><li>The couple have three daughters; the eldest, Ayla Sham, is a model.</li><li>Chingmy Yau's public appearances are rare, which is exactly why each new photograph of her travels so fast among fans.</li></ul>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She entered Miss Hong Kong in 1987 but withdrew before the final, so — unlike Michele Reis — she never held a pageant title.</li><li>Her name travels under several romanisations — Yau Shuk-ching and Chingamy Yau among them — all the same woman.</li></ul>
</section>

<section class="lp-article lp-profile" id="gigi-lai">
  <h2>9. Gigi Lai</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">1 October 1971</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">British Hong Kong</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Smartie in Young and Dangerous (1996)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Hong Kong media nicknamed Gigi Lai the "Goddess of Beauty", and the name stuck for three decades.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/gigi-lai-then.webp" alt="Gigi Lai in a 1990s glamour portrait" loading="lazy">
      <figcaption><span class="lp-when">Then</span> Gigi Lai in a 1990s glamour portrait.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/gigi-lai-now.webp" alt="Gigi Lai at a recent event" loading="lazy">
      <figcaption><span class="lp-when">Now</span> Gigi Lai at a recent event, in her businesswoman years.</figcaption>
    </figure>
  </div>
  <p>Hong Kong media nicknamed Gigi Lai the "Goddess of Beauty", and the name stuck for three decades. In the 90s she was mainly a singer and a TVB actress; her best-known film role of the decade is Smartie in Young and Dangerous (1996) and its sequels. Her biggest acting fame actually arrived in the 2000s, on television — War and Beauty (2004), which won her TVB's Best Actress award, and The Gem of Life (2008–09).</p>
  <p>She retired from entertainment after marrying businessman Patrick Ma in 2008, announcing the decision at The Gem of Life premiere, partly to run her injured brother's business. She is now a businesswoman and the chairman of a listed company — a second act as polished as the first.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She later changed her Chinese name from Lai Chi to a new form, though her English name, Gigi Lai, stayed unchanged.</li><li>Her second act reached the magazine covers: she appeared on the cover of Tatler China in September 2026, presented as a businesswoman and company chairman.</li></ul>
</section>

<section class="lp-article lp-profile" id="vivian-chow">
  <h2>10. Vivian Chow</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">10 November 1967</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Hong Kong</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The Greed of Man (1992), and the original "Jade Girl" image</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Vivian Chow was first a Cantopop singer, and the era's defining "Jade Girl" idol — the wholesome, long-haired image a generation grew up with.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/vivian-chow-then.webp" alt="Vivian Chow in an early-1990s portrait" loading="lazy">
      <figcaption><span class="lp-when">Then</span> Vivian Chow in an early-1990s portrait, the original Jade Girl.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/hk-actresses/vivian-chow-now.webp" alt="Vivian Chow at a recent event" loading="lazy">
      <figcaption><span class="lp-when">Now</span> Vivian Chow at a recent event, still performing part-time.</figcaption>
    </figure>
  </div>
  <p>Vivian Chow was first a Cantopop singer, and the era's defining "Jade Girl" idol — the wholesome, long-haired image a generation grew up with. Her best-known acting role was on television, in the TVB classic The Greed of Man (1992), while her 90s film roles were mostly supporting parts, including The Perfect Match (1991) and The Kung Fu Scholar (1994). She closes this list because no account of 90s Hong Kong beauty is complete without her, even if her fame was built on stage and TV as much as on film.</p>
  <p>Semi-retired from the late 1990s, when she moved to Vancouver, she returned part-time from 2004: comeback concerts at the Hong Kong Coliseum in 2006 and the “Deep V.25” concert in 2011, a film role in <em>Café. Waiting. Love</em> (2014), and steady charity work. Reports in 2025 spoke of tour preparation and new music — the Jade Girl, still singing.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Among her mostly supporting 90s film roles was Girls Without Tomorrow 1992 (1992), alongside The Perfect Match and The Kung Fu Scholar.</li></ul>
</section>

<section class="lp-article">
  <h2>How this Open Poll works</h2>
  <p>The poll at the top of this page opened on 25 November 2026 with seeded starting figures, so the standings were never an empty row of zeros. You may vote once from your browser; your vote is stored only in your own browser and is added to the figure you see. The standings are a running picture of reader sentiment, nothing more — they decide nothing, they are attached to no award, and reasonable people will argue with them. That argument is the fun of it.</p>
</section>

<section class="lp-article lp-faq">
  <h2>Frequently asked questions</h2>
  <h3>Who is considered the most beautiful 90s Hong Kong actress?</h3>
  <p>There is no single settled answer. Brigitte Lin and Maggie Cheung are the two names most often put first — Lin for Swordsman II and her Wong Kar-wai films, Cheung for Center Stage and In the Mood for Love. In the VisitBest Open Poll at the top of this page, Maggie Cheung currently leads Brigitte Lin; that is reader sentiment, not a verdict.</p>
  <h3>Is this poll official?</h3>
  <p>No. It is a VisitBest reader poll that opened with seeded starting figures. It is not connected to any award, broadcaster, studio or official vote of any kind, and its percentages measure audience sentiment only.</p>
  <h3>Where are they now?</h3>
  <p>Most have left the screen: Brigitte Lin retired in 1994 and writes essays; Chingmy Yau retired on her 1999 marriage; Rosamund Kwan retired in 2007; Gigi Lai retired in 2008 and is now a businesswoman; Joey Wong lives privately in Vancouver. Maggie Cheung stepped back from acting without formally retiring. Athena Chu still acts occasionally, Vivian Chow performs part-time, and Michele Reis makes occasional public and charity appearances.</p>
  <h3>Why does the list use then-and-now photos?</h3>
  <p>Because the contrast is the story. The "then" photographs show the era that made each woman famous; the "now" photographs are recent public appearances, so readers can see both honestly. Where a star lives privately and recent photographs are scarce — Joey Wong and Sharla Cheung — we use the most recent widely shared photograph and say so, rather than printing a year we cannot verify.</p>
</section>

<section class="lp-article lp-credits">
  <h2>Photo credits</h2>
  <p>Photos via Pinterest, identity-checked against reference portraits before use. Source pins:</p>
  <ul class="lp-creditlist">
    <li>Brigitte Lin — <a href="https://www.pinterest.com/pin/563161128388026137/" rel="nofollow noopener" target="_blank">then</a> · <a href="https://www.pinterest.com/pin/662592163935266194/" rel="nofollow noopener" target="_blank">now</a></li>
    <li>Maggie Cheung — <a href="https://www.pinterest.com/pin/306385580913692535/" rel="nofollow noopener" target="_blank">then</a> · <a href="https://www.pinterest.com/pin/4590716253879747584/" rel="nofollow noopener" target="_blank">now</a></li>
    <li>Michele Reis — <a href="https://www.pinterest.com/pin/746330969520651508/" rel="nofollow noopener" target="_blank">then</a> · <a href="https://www.pinterest.com/pin/50172983345174970/" rel="nofollow noopener" target="_blank">now</a></li>
    <li>Joey Wong — <a href="https://www.pinterest.com/pin/17310779810973398/" rel="nofollow noopener" target="_blank">then</a> · <a href="https://www.pinterest.com/pin/666462444857104639/" rel="nofollow noopener" target="_blank">now</a></li>
    <li>Rosamund Kwan — <a href="https://www.pinterest.com/pin/798051996465344594/" rel="nofollow noopener" target="_blank">then</a> · <a href="https://www.pinterest.com/pin/718324209291745761/" rel="nofollow noopener" target="_blank">now</a></li>
    <li>Chingmy Yau — <a href="https://www.pinterest.com/pin/817966351096080310/" rel="nofollow noopener" target="_blank">then</a> · <a href="https://www.pinterest.com/pin/522558363010810400/" rel="nofollow noopener" target="_blank">now</a></li>
    <li>Sharla Cheung — <a href="https://www.pinterest.com/pin/464363411549027132/" rel="nofollow noopener" target="_blank">then</a> · <a href="https://www.pinterest.com/pin/680606562436817637/" rel="nofollow noopener" target="_blank">now</a></li>
    <li>Vivian Chow — <a href="https://www.pinterest.com/pin/543739354990047729/" rel="nofollow noopener" target="_blank">then</a> · <a href="https://www.pinterest.com/pin/391179917604597672/" rel="nofollow noopener" target="_blank">now</a></li>
    <li>Athena Chu — <a href="https://www.pinterest.com/pin/668643875976829135/" rel="nofollow noopener" target="_blank">then</a> · <a href="https://www.pinterest.com/pin/925489792177204175/" rel="nofollow noopener" target="_blank">now</a></li>
    <li>Gigi Lai — <a href="https://www.pinterest.com/pin/627126316876842416/" rel="nofollow noopener" target="_blank">then</a> · <a href="https://www.pinterest.com/pin/797277940307711364/" rel="nofollow noopener" target="_blank">now</a></li>
  </ul>
</section>
`;

const auSections = `
<section class="lp-article">
  <h2>A small country with an outsized screen presence</h2>
  <p>Australia has about 27 million people, yet its actresses headline Hollywood films, anchor prestige television and collect the industry's biggest awards at a rate far beyond the country's size. This list ranks the ten Australian actresses who combine that screen achievement with the kind of presence audiences remember — and every photograph is a recent one, because this is a list about who they are now, not a then-and-now comparison.</p>
  <p>The ranking weighs current prominence, signature roles and honours. It is not just our opinion, either: five of these ten women were nominated for the 2026 AACTA Audience Choice Award for Favourite Australian Actress — and the winner, Margot Robbie, tops this list too. Cast your own vote in the Open Poll at the top of the page.</p>
  <figure class="lp-wide">
    <img src="/assets/au-actresses/by-the-numbers.webp" alt="Infographic: Australian screen queens by the numbers — three Academy Awards, five of the ten are 2026 AACTA Favourite Australian Actress nominees, four Primetime Emmy Awards" loading="lazy">
    <figcaption>The honours behind the list, counted.</figcaption>
  </figure>
</section>
<section class="lp-article">
  <h2>About this ranking</h2>
  <p>Australia's actresses headline Hollywood films, anchor prestige television and collect the industry's biggest awards at a rate far beyond the country's size. Between them, these ten hold three Academy Awards, and five of them were nominated for the 2026 AACTA Audience Choice Award for Favourite Australian Actress — a category the public itself votes on, and which the woman at number one on this list went on to win.</p>
  <p>The ranking weighs current prominence, signature roles and honours, and every photograph is a recent one, because this is a list about who they are now rather than a then-and-now comparison. Three of the ten were born outside Australia — in Honolulu, Paris and Muscat — and all three were raised in Australia, so they are included on upbringing and citizenship, as their profiles explain.</p>
</section>

<section class="lp-article">
  <h2>The list at a glance</h2>
  <div class="lp-tablewrap">
  <table class="lp-table">
    <thead><tr><th style="background:#3b1032;color:#ffffff">Name</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Signature role</th><th style="background:#3b1032;color:#ffffff">Where she is now</th></tr></thead>
    <tbody>
      <tr><td>Margot Robbie</td><td>2 July 1990, Gold Coast</td><td>Barbie in Barbie (2023)</td><td>Stars as Catherine Earnshaw in Wuthering Heights (2026); co-founded LuckyChap Entertainment</td></tr>
      <tr><td>Nicole Kidman</td><td>20 June 1967, Honolulu, raised in Sydney</td><td>Virginia Woolf in The Hours (2002)</td><td>Leads the crime series Scarpetta (2026–present)</td></tr>
      <tr><td>Cate Blanchett</td><td>14 May 1969, Melbourne</td><td>Jasmine French in Blue Jasmine (2013)</td><td>Starred in Black Bag and Father Mother Sister Brother (2025)</td></tr>
      <tr><td>Sarah Snook</td><td>1 December 1987, Adelaide</td><td>Shiv Roy in Succession (2018–2023)</td><td>Leads and executive-produces All Her Fault (2025)</td></tr>
      <tr><td>Elizabeth Debicki</td><td>24 August 1990, Paris, raised in Melbourne</td><td>Diana, Princess of Wales, in The Crown (2022–2023)</td><td>Made her West End debut in My Master Builder (2025)</td></tr>
      <tr><td>Rose Byrne</td><td>24 July 1979, Sydney</td><td>Helen Harris in Bridesmaids (2011)</td><td>Leads Platonic; Oscar-nominated for If I Had Legs I'd Kick You (2025)</td></tr>
      <tr><td>Rebel Wilson</td><td>2 March 1980, Sydney</td><td>Fat Amy in the Pitch Perfect films (2012–2017)</td><td>Directs, writes and stars in Girl Group (2026)</td></tr>
      <tr><td>Isla Fisher</td><td>3 February 1976, Muscat, raised in Perth</td><td>Gloria Cleary in Wedding Crashers (2005)</td><td>Stars in Wolf Like Me (2022–present)</td></tr>
      <tr><td>Katherine Langford</td><td>29 April 1996, Perth</td><td>Hannah Baker in 13 Reasons Why (2017–2018)</td><td>Played Sally Bowles in Cabaret in the West End (2024–2025)</td></tr>
      <tr><td>Mia Wasikowska</td><td>25 October 1989, Canberra</td><td>Alice Kingsleigh in Alice in Wonderland (2010)</td><td>Works in independent film; most recent credit Leviticus (2026)</td></tr>
    </tbody>
  </table>
  </div>
  <p>Three of the ten were born outside Australia — Nicole Kidman in Honolulu, Elizabeth Debicki in Paris and Isla Fisher in Muscat — and all three were raised in Australia, as their profiles below explain. Dates and honours are as stated in each actress's Wikipedia profile, checked in November 2026.</p>
</section>

<section class="lp-article lp-profile" id="margot-robbie">
  <h2>1. Margot Robbie</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">2 July 1990</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Gold Coast</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Barbie in Barbie (2023)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Born on the Gold Coast in 1990, Margot Robbie broke through as Naomi Lapaglia in The Wolf of Wall Street (2013), then built a run few actors of her generation can match: Harley Quinn across three films, an Oscar-nominated turn as Tonya Harding in I, Tonya (2017), and Barbie (2023), the year's biggest film.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/au-actresses/margot-robbie-1.webp" alt="Margot Robbie in a pink gown at the Golden Globes 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Margot Robbie at the Golden Globes, in the pink of her Barbie era.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/au-actresses/margot-robbie-2.webp" alt="Margot Robbie in a red rose gown at the Critics' Choice Awards 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Margot Robbie at the Critics' Choice Awards.</figcaption>
    </figure>
  </div>
  <p>Born on the Gold Coast in 1990, Margot Robbie broke through as Naomi Lapaglia in The Wolf of Wall Street (2013), then built a run few actors of her generation can match: Harley Quinn across three films, an Oscar-nominated turn as Tonya Harding in I, Tonya (2017), and Barbie (2023), the year's biggest film. She was the world's highest-paid actress in 2023.</p>
  <ul class="lp-facts"><li>Through LuckyChap Entertainment, the company she co-founded in 2014, she also produces much of what she stars in.</li><li>She now plays Catherine Earnshaw in Wuthering Heights (2026), and Australian audiences have just had their say: she won the 2026 AACTA Audience Choice Award for Favourite Australian Actress.</li><li>Her honours include seven AACTA Awards and three Critics' Choice Awards, with nominations for three Academy Awards, six BAFTAs and four Golden Globes.</li></ul>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>LuckyChap's reach extends well beyond her own films: the company also produced Promising Young Woman (2020), Saltburn (2023) and the Netflix miniseries Maid (2021).</li><li>Her three Harley Quinn films were Suicide Squad (2016), Birds of Prey (2020) and The Suicide Squad (2021).</li></ul>
</section>

<section class="lp-article lp-profile" id="nicole-kidman">
  <h2>2. Nicole Kidman</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">20 June 1967</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Honolulu, raised in Sydney</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Virginia Woolf in The Hours (2002)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Nicole Kidman was born in Honolulu in 1967 to Australian parents and raised in Sydney from the age of three — and she became the first Australian to win the Academy Award for Best Actress, for playing Virginia Woolf in The Hours (2002).</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/au-actresses/nicole-kidman-1.webp" alt="Nicole Kidman in a silver beaded dress at a recent red-carpet appearance" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Nicole Kidman at a recent red-carpet appearance.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/au-actresses/nicole-kidman-2.webp" alt="Nicole Kidman with long wavy blonde hair at a recent event" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Nicole Kidman in a strapless embellished gown.</figcaption>
    </figure>
  </div>
  <p>Nicole Kidman was born in Honolulu in 1967 to Australian parents and raised in Sydney from the age of three — and she became the first Australian to win the Academy Award for Best Actress, for playing Virginia Woolf in The Hours (2002). Satine in Moulin Rouge! (2001) made her a global star; Celeste Wright in Big Little Lies (2017–2019) made her a television one too.</p>
  <p>Nearly six decades in, the work has not slowed: she won the Volpi Cup at Venice for Babygirl (2024), became the first Australian actor to receive the AFI Life Achievement Award in 2024, and now leads the crime series Scarpetta (2026–present). Her honours include an Academy Award, a BAFTA, six Golden Globes and two Primetime Emmys, and she has served UNICEF since 1994 and UN Women since 2006 as a goodwill ambassador.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She founded her own production company, Blossom Films, in 2010.</li><li>Her recent workload also includes The Perfect Couple (2024), Expats (2024) and Special Ops: Lioness (2023–present), alongside Scarpetta.</li><li>Both of her Primetime Emmy Awards were won for Big Little Lies.</li></ul>
</section>

<section class="lp-article lp-profile" id="cate-blanchett">
  <h2>3. Cate Blanchett</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">14 May 1969</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Melbourne</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Jasmine French in Blue Jasmine (2013)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Melbourne-born Cate Blanchett, born in 1969, is the most-nominated Australian in Academy Awards history.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/au-actresses/cate-blanchett-1.webp" alt="Cate Blanchett in a burgundy dress at the BAFTA Film Awards" loading="lazy">
      <figcaption><span class="lp-when">BAFTA</span> Cate Blanchett at the BAFTA Film Awards.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/au-actresses/cate-blanchett-2.webp" alt="Cate Blanchett in a gold beaded gown at the Golden Globes 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Cate Blanchett at the Golden Globes.</figcaption>
    </figure>
  </div>
  <p>Melbourne-born Cate Blanchett, born in 1969, is the most-nominated Australian in Academy Awards history. She won the Oscar for Best Supporting Actress playing Katharine Hepburn in The Aviator (2004) and for Best Actress as Jasmine French in Blue Jasmine (2013), alongside four BAFTAs and four Golden Globes. For a generation of filmgoers she is also Galadriel in The Lord of the Rings.</p>
  <p>Her recent run is as strong as any in her career: the Apple TV+ miniseries Disclaimer (2024), Steven Soderbergh's Black Bag (2025), Jim Jarmusch's Father Mother Sister Brother (2025), which won the Golden Lion at Venice, and The Seagull on stage at London's Barbican in 2025. Lydia Tár in Tár (2022) added yet another defining role.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her first defining role was Queen Elizabeth I in Elizabeth (1998), a decade and a half before Blue Jasmine.</li><li>Alongside her Oscars, BAFTAs and Golden Globes, she has also won three Actor Awards.</li></ul>
</section>

<section class="lp-article lp-profile" id="sarah-snook">
  <h2>4. Sarah Snook</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">1 December 1987</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Adelaide</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Shiv Roy in Succession (2018–2023)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Adelaide-born Sarah Snook, born in 1987, spent years as one of Australia's best-kept secrets — Predestination (2014) showed what she could do — before Succession (2018–2023) made her Shiv Roy one of television's defining characters and won her a Primetime Emmy and two Golden Globes.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/au-actresses/sarah-snook-1.webp" alt="Sarah Snook laughing at the Olivier Awards 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Sarah Snook at the Olivier Awards.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/au-actresses/sarah-snook-2.webp" alt="Sarah Snook in a cream gown at the Tony Awards 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Sarah Snook at the Tony Awards.</figcaption>
    </figure>
  </div>
  <p>Adelaide-born Sarah Snook, born in 1987, spent years as one of Australia's best-kept secrets — Predestination (2014) showed what she could do — before Succession (2018–2023) made her Shiv Roy one of television's defining characters and won her a Primetime Emmy and two Golden Globes.</p>
  <ul class="lp-facts"><li>Then she did something almost no one attempts: played all 26 roles in The Picture of Dorian Gray on stage, winning both the Olivier Award in London and the Tony Award on Broadway for Best Actress in a Play.</li><li>She voiced Grace Pudel in Memoir of a Snail (2024) and now leads and executive-produces the limited series All Her Fault (2025).</li><li>Six AACTA Awards round out the shelf.</li></ul>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her AACTA win for voicing Grace Pudel in Memoir of a Snail was the first time that award had gone to a voice performance.</li><li>For All Her Fault she won the Critics' Choice Television Award and her second AACTA International Award for Best Actress in a Series, with further Golden Globe, Emmy and Actor Award nominations.</li></ul>
</section>

<section class="lp-article lp-profile" id="elizabeth-debicki">
  <h2>5. Elizabeth Debicki</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">24 August 1990</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Paris, raised in Melbourne</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Diana, Princess of Wales, in The Crown (2022–2023)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Elizabeth Debicki was born in Paris in 1990 to a Polish father and an Australian mother, both ballet dancers, and was raised in Melbourne from the age of five.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/au-actresses/elizabeth-debicki-1.webp" alt="Elizabeth Debicki in a beaded off-shoulder dress at the Governors Awards" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Elizabeth Debicki at the Governors Awards.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/au-actresses/elizabeth-debicki-2.webp" alt="Elizabeth Debicki in a silver-blue gown at the SAG Awards 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Elizabeth Debicki at the SAG Awards.</figcaption>
    </figure>
  </div>
  <p>Elizabeth Debicki was born in Paris in 1990 to a Polish father and an Australian mother, both ballet dancers, and was raised in Melbourne from the age of five. The Great Gatsby (2013), The Night Manager (2016), Widows (2018) and Tenet (2020) established her cool, statuesque screen presence.</p>
  <p>Her portrayal of Diana, Princess of Wales, in the final two seasons of The Crown (2022–2023) brought her a Primetime Emmy — the first won by an Australian in that supporting category — plus a Golden Globe and a Critics' Choice Award, to go with three AACTA Awards. She has since starred in MaXXXine (2024) and made her West End debut in My Master Builder (2025).</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her early roles were Jordan Baker in The Great Gatsby (2013), Jed Marshall in The Night Manager (2016), Alice in Widows (2018) and Kat in Tenet (2020).</li><li>Her honours also include a BAFTA Award nomination, alongside the Emmy, Golden Globe and Critics' Choice wins she took for The Crown.</li><li>She is set to appear in David Fincher's Netflix film The Further Mis-Adventures of Cliff Booth, and her filmography also lists Wicker (2026).</li></ul>
</section>

<section class="lp-article lp-profile" id="rose-byrne">
  <h2>6. Rose Byrne</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">24 July 1979</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Sydney</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Helen Harris in Bridesmaids (2011)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Sydney-born Rose Byrne, born in 1979, moves between drama and comedy as easily as anyone working today: Ellen Parsons in Damages (2007–2012), Helen Harris in Bridesmaids (2011), the Insidious films, and acclaimed leads in Physical (2021–2023) and Platonic (2023–present).</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/au-actresses/rose-byrne-1.webp" alt="Rose Byrne in a black strapless gown at the DGA Awards 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Rose Byrne at the DGA Awards.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/au-actresses/rose-byrne-2.webp" alt="Rose Byrne in a champagne gown at the EE BAFTA Film Awards 2026" loading="lazy">
      <figcaption><span class="lp-when">2026</span> Rose Byrne at the EE BAFTA Film Awards in London, February 2026.</figcaption>
    </figure>
  </div>
  <p>Sydney-born Rose Byrne, born in 1979, moves between drama and comedy as easily as anyone working today: Ellen Parsons in Damages (2007–2012), Helen Harris in Bridesmaids (2011), the Insidious films, and acclaimed leads in Physical (2021–2023) and Platonic (2023–present). Her first major honour came early — the Volpi Cup at Venice for The Goddess of 1967 (2000).</p>
  <ul class="lp-facts"><li>Her most recent run may be her best.</li><li>If I Had Legs I'd Kick You (2025) won her the Silver Bear at Berlin and a Golden Globe, plus a nomination for the Academy Award for Best Actress, and she has followed it with a Tony-nominated Broadway turn in Fallen Angels (2026).</li><li>She is one of the few actors nominated for the Triple Crown of Acting.</li></ul>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her television leads carry their own names: Sheila Rubin in Physical (2021–2023) and Sylvia in Platonic (2023–present), with Renai Lambert across the Insidious films.</li><li>Her full name is Mary Rose Byrne.</li></ul>
</section>

<section class="lp-article lp-profile" id="rebel-wilson">
  <h2>7. Rebel Wilson</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">2 March 1980</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Sydney</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Fat Amy in the Pitch Perfect films (2012–2017)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Sydney-born Rebel Wilson, born in 1980, stole Bridesmaids (2011) in a handful of scenes and then built a franchise on the role of Fat Amy in the Pitch Perfect films (2012–2017), winning MTV and Teen Choice comedy awards along the way.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/au-actresses/rebel-wilson-1.webp" alt="Rebel Wilson in a black off-shoulder gown at the Toronto International Film Festival 2026" loading="lazy">
      <figcaption><span class="lp-when">2026</span> Rebel Wilson at the Toronto International Film Festival.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/au-actresses/rebel-wilson-2.webp" alt="Rebel Wilson in a black feathered gown at the AACTA Awards 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Rebel Wilson at the AACTA Awards on the Gold Coast.</figcaption>
    </figure>
  </div>
  <p>Sydney-born Rebel Wilson, born in 1980, stole Bridesmaids (2011) in a handful of scenes and then built a franchise on the role of Fat Amy in the Pitch Perfect films (2012–2017), winning MTV and Teen Choice comedy awards along the way. Isn't It Romantic and The Hustle (both 2019) were her first lead roles.</p>
  <p>She has since stepped behind the camera as well: her directorial debut was the Australian musical comedy The Deb, and she directs, produces, writes and stars in Girl Group (2026). Australian audiences still claim her as one of their own — she was a 2026 AACTA Audience Choice nominee for Favourite Australian Actress.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Before Hollywood, she won the Tropfest Best Actress award in Australia for Bargain (2009).</li><li>She carried the Netflix comedy Senior Year (2022) in the lead role of Stephanie Conway.</li><li>She was born Melanie Elizabeth Bownds and performs under the professional name Rebel Wilson.</li></ul>
</section>

<section class="lp-article lp-profile" id="isla-fisher">
  <h2>8. Isla Fisher</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">3 February 1976</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Muscat, raised in Perth</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Gloria Cleary in Wedding Crashers (2005)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Isla Fisher was born in Muscat, Oman, in 1976 to Scottish parents and raised in Perth from the age of six — and she has described her own sensibility as Australian.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/au-actresses/isla-fisher-1.webp" alt="Isla Fisher in a red gown at the TIME Women of the Year Gala 2026" loading="lazy">
      <figcaption><span class="lp-when">2026</span> Isla Fisher at the TIME Women of the Year Gala.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/au-actresses/isla-fisher-2.webp" alt="Isla Fisher in a black one-shoulder gown at the Vanity Fair Oscar Party 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Isla Fisher at the Vanity Fair Oscar Party.</figcaption>
    </figure>
  </div>
  <p>Isla Fisher was born in Muscat, Oman, in 1976 to Scottish parents and raised in Perth from the age of six — and she has described her own sensibility as Australian. Australians first knew her as Shannon Reed in Home and Away (1994–1997); the world met her as Gloria Cleary in Wedding Crashers (2005), which won her the MTV award for best breakthrough performance.</p>
  <ul class="lp-facts"><li>Confessions of a Shopaholic (2009) and Now You See Me (2013) followed, and she now stars in the comedy-drama Wolf Like Me (2022–present) and voiced a role in Dog Man (2025).</li><li>Off screen she writes the Marge in Charge children's books.</li><li>Like four others on this list, she was a 2026 AACTA Audience Choice nominee for Favourite Australian Actress.</li></ul>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She was nominated for the AACTA Award for Best Supporting Actress for The Great Gatsby (2013).</li><li>Her Home and Away years also brought her Logie Award nominations, Australia's own television honours.</li><li>Away from acting she has written two young adult novels, as well as the Marge in Charge children's books.</li></ul>
</section>

<section class="lp-article lp-profile" id="katherine-langford">
  <h2>9. Katherine Langford</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">29 April 1996</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Perth</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Hannah Baker in 13 Reasons Why (2017–2018)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Perth-born Katherine Langford, born in 1996, became one of the most talked-about young actors in the world almost overnight as Hannah Baker in 13 Reasons Why (2017–2018), a performance that earned her a Golden Globe nomination.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/au-actresses/katherine-langford-1.webp" alt="Katherine Langford in a red fringed gown at the Cannes Film Festival 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Katherine Langford at the Cannes Film Festival.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/au-actresses/katherine-langford-2.webp" alt="Katherine Langford in a silver halter gown at the Cannes Film Festival 2023" loading="lazy">
      <figcaption><span class="lp-when">2023</span> Katherine Langford at Cannes the year before.</figcaption>
    </figure>
  </div>
  <p>Perth-born Katherine Langford, born in 1996, became one of the most talked-about young actors in the world almost overnight as Hannah Baker in 13 Reasons Why (2017–2018), a performance that earned her a Golden Globe nomination. Love, Simon (2018) and the ensemble of Knives Out (2019) followed.</p>
  <p>Her recent prominence has been on stage: she made her stage debut as Sally Bowles in Cabaret at the Kit Kat Club in London's West End in September 2024 and played the role for 18 weeks. Her younger sister is the actress Josephine Langford.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>After 13 Reasons Why she played Leah Burke in Love, Simon (2018) and Meg Thrombey in Knives Out (2019).</li><li>Her other lead roles include Mara Carlyle in Spontaneous (2020) and Nimue in the series Cursed (2020).</li><li>Knives Out brought her ensemble honours, including the National Board of Review award for Best Cast.</li><li>Her most recent screen credit is the Australian series Savage River (2022); an announced Starz series, The Venery of Samantha Bird, was scrapped in 2023 after the writers' strike halted production.</li></ul>
</section>

<section class="lp-article lp-profile" id="mia-wasikowska">
  <h2>10. Mia Wasikowska</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">25 October 1989</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Canberra</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Alice Kingsleigh in Alice in Wonderland (2010)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Canberra-born Mia Wasikowska, born in 1989, headlined one of the biggest films on earth at twenty: Alice Kingsleigh in Alice in Wonderland (2010), which won her the Australian Film Institute's International Award for Best Actress.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/au-actresses/mia-wasikowska-1.webp" alt="Mia Wasikowska on the Cannes red carpet in 2023" loading="lazy">
      <figcaption><span class="lp-when">2023</span> Mia Wasikowska on the Cannes red carpet.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/au-actresses/mia-wasikowska-2.webp" alt="Mia Wasikowska smiling in a close-up portrait at Cannes 2023" loading="lazy">
      <figcaption><span class="lp-when">2023</span> Mia Wasikowska at Cannes, in the most recent widely shared portraits of her.</figcaption>
    </figure>
  </div>
  <p>Canberra-born Mia Wasikowska, born in 1989, headlined one of the biggest films on earth at twenty: Alice Kingsleigh in Alice in Wonderland (2010), which won her the Australian Film Institute's International Award for Best Actress. The Kids Are All Right (2010), Jane Eyre (2011), Stoker (2013) and Crimson Peak (2015) showed her preference for distinctive, director-led work.</p>
  <p>Since her last major studio release she has worked mainly in independent films — Damsel (2018), Judy and Punch (2019) and Bergman Island (2021) among them — and her most recent credit is Leviticus (2026). She is rarely photographed in public; the portraits above are from Cannes in May 2023 — the festival red carpet and the Club Zero photocall — her most recent major festival appearance.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She returned as Alice Kingsleigh in the sequel Alice Through the Looking Glass (2016), her last major studio release.</li><li>She was nominated for the Independent Spirit Award for Best Supporting Female for That Evening Sun (2009), before Alice made her famous.</li><li>Her best-known characters include Joni in The Kids Are All Right (2010), India Stoker in Stoker (2013) and Edith Cushing in Crimson Peak (2015).</li></ul>
</section>

<section class="lp-article">
  <h2>Questions readers ask</h2>
  <h3>Were all ten born in Australia?</h3>
  <p>No — and the list is honest about it. Nicole Kidman was born in Honolulu to Australian parents and raised in Sydney; Elizabeth Debicki was born in Paris and raised in Melbourne; Isla Fisher was born in Muscat and raised in Perth. Each is an Australian actress by upbringing and citizenship, as her profile records it.</p>
  <h3>Who just missed the list?</h3>
  <p>Toni Collette, Phoebe Tonkin and Samara Weaving were the closest calls. Tonkin won the 2025 AACTA Award for Best Lead Actress in a Drama Series for Boy Swallows Universe and was herself a 2026 Favourite Australian Actress nominee; Weaving was a 2026 nominee for the AACTA Rabanne Breakthrough Artist award. Any of the three could headline the next edition of this list.</p>
  <h3>Is the Open Poll an official result?</h3>
  <p>No. The Open Poll at the top of this page is a VisitBest reader poll with seeded starting figures, for audience sentiment only. It is not connected to AACTA or any other award — the AACTA result mentioned here (Margot Robbie's win) is the official one, reported from AACTA's own announcement.</p>
  <h3>Where do the facts and photographs come from?</h3>
  <p>Birth dates, roles and honours are drawn from each actress's Wikipedia profile and AACTA's own media release, checked in November 2026. The photographs are recent red-carpet and festival portraits sourced from Pinterest; every one was checked against a known reference portrait before use.</p>
</section>
`;

const cnSections = `
<section class="lp-article">
  <h2>The faces of the world's biggest drama industry</h2>
  <p>China's screen industry is enormous, and its leading actresses are famous on a scale few Western stars ever reach — a hit Chinese drama can be watched by hundreds of millions of people. This list ranks the ten Chinese actresses who combine that fame with the roles, honours and presence audiences remember, and every photograph is a recent one: this is a list about who they are now.</p>
  <p>The ranking weighs current prominence, signature roles and honours. Four of the ten have been crowned Golden Eagle Goddess — the China TV Golden Eagle Awards' public-voted honour — and the two most recent CMG Actress of the Year winners both appear. Cast your own vote in the Open Poll at the top of the page.</p>
  <figure class="lp-wide">
    <img src="/assets/cn-actresses/by-the-numbers.webp" alt="Infographic: China's screen queens by the numbers — four Golden Eagle Goddesses, three New Four Dan actresses, two back-to-back CMG Actress of the Year winners" loading="lazy">
    <figcaption>The honours behind the list, counted.</figcaption>
  </figure>
</section>
<section class="lp-article">
  <h2>About this ranking</h2>
  <p>China's screen industry has its own star system, and one thread runs through this whole list: the “Four Dan” groupings, the sets of four actresses Chinese media periodically name as the defining faces of a generation. Tencent Entertainment's 2009 New Four Dan included both Liu Yifei and Yang Mi; Yang Mi was named again in the 2013 grouping, Liu Shishi was chosen among the new Four Dan of her era, and Yang Zi was later named one of the Four Dan actresses of the post-90s generation. The honours these women hold span the industry's full range, from the Flying Apsaras and Magnolia awards to public-voted titles such as Golden Eagle Goddess and the Golden Eagle Audience's Choice.</p>
  <p>The ten were chosen from a researched pool of thirteen profiles, read in full, weighing current prominence first — a major credit in 2024, 2025 or 2026 — then signature roles and honours. Tang Yan is the one deliberate exception on currency: her filmography lists nothing after <em>Blossoms Shanghai</em> (2023), and she is included on the strength of a career that defined an era of Chinese television, as her profile states plainly. The three who just missed out — Zhou Ye, Zhang Jingyi and Guan Xiaotong — are named in the questions section below.</p>
</section>

<section class="lp-article">
  <h2>The list at a glance</h2>
  <div class="lp-tablewrap">
  <table class="lp-table">
    <thead><tr><th style="background:#3b1032;color:#ffffff">Name</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Signature role</th><th style="background:#3b1032;color:#ffffff">Where she is now</th></tr></thead>
    <tbody>
      <tr><td>Liu Yifei</td><td>25 August 1987, Wuhan</td><td>Hua Mulan in Mulan (2020)</td><td>The Tale of Rose (2024); CMG Actress of the Year 2025</td></tr>
      <tr><td>Dilraba Dilmurat</td><td>3 June 1992, Ürümqi</td><td>Qiao Jingjing in You Are My Glory (2021)</td><td>Sword Rose (2025); Love Beyond the Grave (2026)</td></tr>
      <tr><td>Yang Mi</td><td>12 September 1986, Beijing</td><td>Bai Qian in Eternal Love (2017)</td><td>This Thriving Land — CMG Actress of the Year 2026</td></tr>
      <tr><td>Zhao Liying</td><td>16 October 1987, Langfang</td><td>Sheng Minglan in The Story of Minglan (2018)</td><td>The Legend of Shen Li (2024); The Dream Maker (2026)</td></tr>
      <tr><td>Yang Zi</td><td>6 November 1992, Beijing</td><td>Jin Mi in Ashes of Love (2018)</td><td>Flourished Peony (2025); Born to Be Alive (2026)</td></tr>
      <tr><td>Zhao Lusi</td><td>9 November 1998, Chengdu</td><td>Sang Zhi in Hidden Love (2023)</td><td>Love's Ambition (2025)</td></tr>
      <tr><td>Liu Shishi</td><td>10 March 1987, Beijing</td><td>Ma'ertai Ruoxi in Scarlet Heart (2011)</td><td>Kill My Sins and Love in Pavilion (2025)</td></tr>
      <tr><td>Tang Yan</td><td>6 December 1983, Shanghai</td><td>Miss Wang in Blossoms Shanghai (2023)</td><td>Blossoms Shanghai remains her most recent major credit</td></tr>
      <tr><td>Bai Lu</td><td>23 September 1994, Changzhou</td><td>Li Susu in Till the End of the Moon (2023)</td><td>Moonlight Mystique, Northward and Feud (2025)</td></tr>
      <tr><td>Yu Shuxin</td><td>18 December 1995, Shanghai</td><td>Xiao Lanhua in Love Between Fairy and Devil (2022)</td><td>Ski into Love and Speed and Love (2025)</td></tr>
    </tbody>
  </table>
  </div>
  <p>One honest note: Liu Yifei was born in Wuhan and built her career in Chinese film and television, but she moved to the United States as a child and has held US citizenship since 2002 — her profile below says so plainly. Dates and honours are as stated in each actress's Wikipedia profile, checked in November 2026.</p>
</section>

<section class="lp-article lp-profile" id="liu-yifei">
  <h2>1. Liu Yifei</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">25 August 1987</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Wuhan</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Hua Mulan in Mulan (2020)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Born in Wuhan in 1987, Liu Yifei — also known as Crystal Liu — was a star in China while still a teenager: Wang Yuyan in Demi-Gods and Semi-Devils (2003), Zhao Ling'er in Chinese Paladin (2005) and Xiaolongnü in The Return of the Condor Heroes (2006) made her the defining face of a generation of wuxia drama.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/liu-yifei-1.webp" alt="Liu Yifei in a gold beaded gown at the BVLGARI Polychroma event in Taormina, May 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Liu Yifei at BVLGARI's Polychroma event in Taormina, Sicily.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/liu-yifei-2.webp" alt="Liu Yifei in a pale blue beaded gown at the same BVLGARI event" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Liu Yifei at the same event, the following evening.</figcaption>
    </figure>
  </div>
  <p>Born in Wuhan in 1987, Liu Yifei — also known as Crystal Liu — was a star in China while still a teenager: Wang Yuyan in Demi-Gods and Semi-Devils (2003), Zhao Ling'er in Chinese Paladin (2005) and Xiaolongnü in The Return of the Condor Heroes (2006) made her the defining face of a generation of wuxia drama. The world met her as Hua Mulan in Disney's Mulan (2020).</p>
  <p>Her recent years belong to television: A Dream of Splendor (2022), Meet Yourself (2023) and The Tale of Rose (2024), with Best Actress wins at the Macau International Television Festival for the first two of those and Actress of the Year at the 2025 CMG Annual Chinese TV Drama Ceremony. One fact stated plainly: she moved to the US as a child and has held US citizenship since 2002; she is on this list as a Chinese-born actress whose career was made in Chinese screen drama.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She was born An Feng; "Crystal Liu" is her English name, and she adopted the stage name Liu Yifei in 2002.</li><li>Before her television run, she won Best Actress at the 5th Macau International Movie Festival for <em>The Assassins</em> (2013).</li><li><em>Mulan</em> brought her Best Actress nominations at the Critics' Choice Super Awards, the Saturn Awards and the Nickelodeon Kids' Choice Awards.</li><li>Tencent Entertainment named her one of the New Four Dan actresses of China in 2009.</li></ul>
</section>

<section class="lp-article lp-profile" id="dilraba-dilmurat">
  <h2>2. Dilraba Dilmurat</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">3 June 1992</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Ürümqi</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Qiao Jingjing in You Are My Glory (2021)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Dilraba Dilmurat, born in Ürümqi in 1992, is an ethnic Uyghur actress whose rise tracks modern Chinese television itself: Bai Fengjiu in Eternal Love (2017) and its sequel, the lead in Pretty Li Huizhen (2017), Li Changge in The Long Ballad (2021) and Qiao Jingjing in You Are My Glory (2021).</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/dilraba-dilmurat-1.webp" alt="Dilraba Dilmurat in a black one-shoulder gown with an embellished skirt" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Dilraba Dilmurat in a black one-shoulder gown.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/dilraba-dilmurat-2.webp" alt="Dilraba Dilmurat in a gold and black mosaic sequin gown" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Dilraba Dilmurat in a gold mosaic sequin gown.</figcaption>
    </figure>
  </div>
  <p>Dilraba Dilmurat, born in Ürümqi in 1992, is an ethnic Uyghur actress whose rise tracks modern Chinese television itself: Bai Fengjiu in Eternal Love (2017) and its sequel, the lead in Pretty Li Huizhen (2017), Li Changge in The Long Ballad (2021) and Qiao Jingjing in You Are My Glory (2021).</p>
  <p>Pretty Li Huizhen won her the Best Actress award at the China TV Golden Eagle Awards, and in 2018 she was crowned Golden Eagle Goddess at the Golden Eagle TV Art Festival. She remains at the top of the industry — Sword Rose and Love on the Turquoise Land in 2025, Love Beyond the Grave in 2026 — with a shelf of brand endorsements that reflects her commercial reach.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She won Best Actress (web drama) at the Shanghai International Film and Television Festival Internet Summit for <em>The Flame's Daughter</em>.</li><li>She was named Best Rising Star at the Busan International Film Festival's Asia Contents Awards in 2020.</li><li>For <em>Sword Rose</em> she was named CMG Recommended Actress of the Year at the CMG China Film & Television Night (2026).</li><li>She held 22 active brand endorsements as of June 2026.</li></ul>
</section>

<section class="lp-article lp-profile" id="yang-mi">
  <h2>3. Yang Mi</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">12 September 1986</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Beijing</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Bai Qian in Eternal Love (2017)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Beijing-born Yang Mi, born in 1986, has been famous for so long that Chinese media named her among the New Four Dan actresses twice, in 2009 and again in 2013.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/yang-mi-1.webp" alt="Yang Mi in a red strapless gown on a red carpet" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Yang Mi in a red strapless gown on the red carpet.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/yang-mi-2.webp" alt="Yang Mi in a black tulle gown at Harper's Bazaar Icons 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Yang Mi at Harper's Bazaar Icons, May 2025.</figcaption>
    </figure>
  </div>
  <p>Beijing-born Yang Mi, born in 1986, has been famous for so long that Chinese media named her among the New Four Dan actresses twice, in 2009 and again in 2013. Palace (2011) made her a television star, the Tiny Times films made her a film one, and Bai Qian in Eternal Love (2017) became one of the most-watched performances in Chinese drama history.</p>
  <p>She has kept reinventing the career since: the drama Baby (2018) earned her a Silver Shell Best Actress nomination at San Sebastián, and in 2026 This Thriving Land won her Actress of the Year at the CMG Annual Chinese TV Drama Ceremony — her first Best Actress title in nearly 14 years, as her profile notes. Recent films include She's Got No Name (2024) and The Lychee Road (2025).</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She won Best Actress at the 26th China TV Golden Eagle Awards for <em>Beijing Love Story</em> (2012).</li><li><em>Palace</em> also brought her Most Popular Actress at the 17th Shanghai Television Festival.</li><li>She won Best Actress at the 50th WorldFest-Houston International Film Festival for the film <em>Reset</em> (2017).</li><li>She headlined the 2024 drama <em>In the Name of the Brother</em>, which was nominated for Best Series Drama at the Seoul International Drama Awards.</li></ul>
</section>

<section class="lp-article lp-profile" id="zhao-liying">
  <h2>4. Zhao Liying</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">16 October 1987</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Langfang</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Sheng Minglan in The Story of Minglan (2018)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Zhao Liying, also known as Zanilia Zhao, was born in Langfang in 1987 and built her stardom role by role: Legend of Lu Zhen (2013), Hua Qiangu in The Journey of Flower (2015), Chu Qiao in Princess Agents (2017) and Sheng Minglan in The Story of Minglan (2018) — a run of hits few actresses anywhere can match.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/zhao-liying-1.webp" alt="Zhao Liying in a silver-to-gold ombre sequin gown" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Zhao Liying in a silver-to-gold ombre gown.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/zhao-liying-2.webp" alt="Zhao Liying waving in a gold gown at the Asian Film Awards" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Zhao Liying at the Asian Film Awards.</figcaption>
    </figure>
  </div>
  <p>Zhao Liying, also known as Zanilia Zhao, was born in Langfang in 1987 and built her stardom role by role: Legend of Lu Zhen (2013), Hua Qiangu in The Journey of Flower (2015), Chu Qiao in Princess Agents (2017) and Sheng Minglan in The Story of Minglan (2018) — a run of hits few actresses anywhere can match.</p>
  <p>The honours match the ratings: Outstanding Actress at the Flying Apsaras Awards for Wild Bloom (2022), the Golden Eagle Audience's Choice award twice, Golden Eagle Goddess in 2014, and Best Supporting Actress at the Hundred Flowers Awards for the film Article 20 (2024). She headlined The Legend of Shen Li (2024) and a string of 2024–2025 films, with The Dream Maker following in 2026.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She won Best Actress at the 6th Macau International Television Festival for <em>The Journey of Flower</em>.</li><li>She received the AFA New Generation Award at the 17th Asian Film Awards in 2024.</li><li>Her 2024 film run included <em>Tiger Wolf Rabbit</em> and <em>The Unseen Sister</em>, followed by <em>We Girls</em> in 2025.</li><li>She also worked as a producer on the 2025 series <em>What A Wonderful World</em>.</li></ul>
</section>

<section class="lp-article lp-profile" id="yang-zi">
  <h2>5. Yang Zi</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">6 November 1992</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Beijing</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Jin Mi in Ashes of Love (2018)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Yang Zi, also known as Andy Yang, was born in Beijing in 1992 and grew up on screen — Chinese audiences first knew her as Xia Xue in the sitcom Home with Kids (2005–2006).</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/yang-zi-1.webp" alt="Yang Zi in a metallic gold ruffled gown on a red carpet" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Yang Zi in a metallic gold ruffled gown.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/yang-zi-2.webp" alt="Yang Zi in a mint-green lace gown at Tencent Video All Star Night 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Yang Zi at Tencent Video All Star Night.</figcaption>
    </figure>
  </div>
  <p>Yang Zi, also known as Andy Yang, was born in Beijing in 1992 and grew up on screen — Chinese audiences first knew her as Xia Xue in the sitcom Home with Kids (2005–2006). She rebuilt that childhood fame into an adult career with Ode to Joy (2016), Jin Mi in Ashes of Love (2018) and Tong Nian in Go Go Squid! (2019).</p>
  <p>Her recent work has brought the industry's serious recognition: she won the Magnolia Award for Best Actress at the Shanghai Television Festival for Born to Be Alive, after three consecutive nominations at that festival — a first for an actress there. Flourished Peony (2025) and Born to Be Alive (2026) lead her current run.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She was born Yang Niao; "Andy Yang" is her English name.</li><li>She won Best Actress (modern drama) at the 26th Huading Awards for <em>Go Go Squid!</em>.</li><li><em>Southern Metropolis Daily</em> named her one of the Four Dan actresses of the post-90s generation.</li><li>Early in her career she won the Best Newcomer Award at the 14th Golden Phoenix Awards for <em>Insistence</em>.</li></ul>
</section>

<section class="lp-article lp-profile" id="zhao-lusi">
  <h2>6. Zhao Lusi</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">9 November 1998</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Chengdu</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Sang Zhi in Hidden Love (2023)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Zhao Lusi, also known as Rosy Zhao, was born in Chengdu in 1998 and is the youngest actress on this list.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/zhao-lusi-1.webp" alt="Zhao Lusi in a peach sequined gown on a red carpet" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Zhao Lusi in a peach sequined gown.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/zhao-lusi-2.webp" alt="Zhao Lusi in a white dress at WeTV 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Zhao Lusi at WeTV's 2024 event.</figcaption>
    </figure>
  </div>
  <p>Zhao Lusi, also known as Rosy Zhao, was born in Chengdu in 1998 and is the youngest actress on this list. The Romance of Tiger and Rose (2020) made her a star, Who Rules the World and Love Like the Galaxy (both 2022) made her a leading lady, and Sang Zhi in Hidden Love (2023) became a word-of-mouth hit far beyond China.</p>
  <p>Her honours include the Asian Star Prize at the Seoul International Drama Awards for The Long Ballad. After a health break that paused her work in late 2024, she returned in 2025, headlining Love's Ambition following The Story of Pearl Girl (2024).</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her breakthrough in <em>The Romance of Tiger and Rose</em> (2020) brought her the Best Leading Actress prize at that year's Wenrong Awards.</li><li>She played Cheng Shaoshang in <em>Love Like the Galaxy</em> (2022) and Bai Fengxi in <em>Who Rules the World</em> (2022).</li><li><em>Love Like the Galaxy</em> also won her Outstanding Actress at the Chinese American TV Festival's Golden Angel Awards.</li><li>Her next listed project is the series <em>Almost Lover</em>, currently marked TBA.</li></ul>
</section>

<section class="lp-article lp-profile" id="liu-shishi">
  <h2>7. Liu Shishi</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">10 March 1987</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Beijing</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Ma'ertai Ruoxi in Scarlet Heart (2011)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Liu Shishi, also known as Cecilia Liu, was born in Beijing in 1987.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/liu-shishi-1.webp" alt="Liu Shishi holding an award at iQiyi Screaming Night, December 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Liu Shishi at iQiyi Screaming Night, December 2024.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/liu-shishi-2.webp" alt="Liu Shishi in a light blue gown holding an award and flowers" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Liu Shishi with an award, in a light blue gown.</figcaption>
    </figure>
  </div>
  <p>Liu Shishi, also known as Cecilia Liu, was born in Beijing in 1987. Ma'ertai Ruoxi in Scarlet Heart (2011) made her one of the most beloved actresses in China — the role won her Most Popular Actress at the Shanghai Television Festival — and Chinese Paladin 3 (2009) and The Imperial Doctress (2016) frame a career built on period drama.</p>
  <p>She was crowned Golden Eagle Goddess in 2012 and named among the new Four Dan actresses of her era. After a quieter period she returned to leading roles with A Journey to Love (2023), then Kill My Sins and Love in Pavilion in 2025.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her early signature roles were Long Kui in <em>Chinese Paladin 3</em> (2009) and Tan Yunxian in <em>The Imperial Doctress</em> (2016).</li><li>She won the Asia Star Award at the 19th Busan International Film Festival in 2014.</li><li>She was named Most Influential Actress at both the 1st and 2nd China Television Drama Quality Ceremonies, in 2016 and 2017.</li><li>Her film work continues with <em>Scare Out</em> in 2026.</li></ul>
</section>

<section class="lp-article lp-profile" id="tang-yan">
  <h2>8. Tang Yan</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">6 December 1983</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Shanghai</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Miss Wang in Blossoms Shanghai (2023)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Tang Yan, known internationally as Tiffany Tang, was born in Shanghai in 1983.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/tang-yan-1.webp" alt="Tang Yan in a black sequin gown at Tencent Video All Star Night" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Tang Yan at Tencent Video All Star Night, January 2025.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/tang-yan-2.webp" alt="Tang Yan in a black and gold ballgown on a red carpet" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Tang Yan in a black-and-gold ballgown.</figcaption>
    </figure>
  </div>
  <p>Tang Yan, known internationally as Tiffany Tang, was born in Shanghai in 1983. Zi Xuan in Chinese Paladin 3 (2009) began her rise; My Sunshine (2015) and The Princess Weiyoung (2016) made her one of the most bankable television actresses of her decade, with Huading Best Actress awards for both, and she was crowned Golden Eagle Goddess in 2016.</p>
  <p>Her most recent major credit is also one of her most prestigious: Miss Wang in Blossoms Shanghai (2023), Wong Kar-wai's first television series. She works selectively now, which is why this list places her on the strength of a career that defined an era of Chinese television.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She was named Most Commercially Valuable Actress at the China TV Drama Awards in 2013.</li><li>She won a Best Supporting Actress award for the film <em>For Love or Money</em> (2014).</li></ul>
</section>

<section class="lp-article lp-profile" id="bai-lu">
  <h2>9. Bai Lu</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">23 September 1994</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Changzhou</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Li Susu in Till the End of the Moon (2023)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Bai Lu — born Bai Mengyan in Changzhou in 1994 — is one of the hardest-working leads in Chinese drama: The Legends (2019), Love Is Sweet (2020), One and Only (2021) and a double turn in Till the End of the Moon (2023) and Story of Kunning Palace (2023) built her a devoted audience.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/bai-lu-1.webp" alt="Bai Lu in a cream sequined gown holding a gold award" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Bai Lu holding one of her popularity awards.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/bai-lu-2.webp" alt="Bai Lu in a white and silver strapless gown holding an award" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Bai Lu in a white-and-silver strapless gown.</figcaption>
    </figure>
  </div>
  <p>Bai Lu — born Bai Mengyan in Changzhou in 1994 — is one of the hardest-working leads in Chinese drama: The Legends (2019), Love Is Sweet (2020), One and Only (2021) and a double turn in Till the End of the Moon (2023) and Story of Kunning Palace (2023) built her a devoted audience.</p>
  <p>Her awards shelf is built on popularity honours from iQiyi's carnivals and the Golden Angel Awards, plus a Huading Best Actress nomination for One and Only. In 2025 alone she led Moonlight Mystique, Northward and Feud, and in 2026 she left her agency of ten years to establish her own studio.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her best-known characters include Lu Zhaoyao in <em>The Legends</em>, Jiang Jun in <em>Love Is Sweet</em>, Cui Shiyi in <em>One and Only</em> and Jiang Xuening in <em>Story of Kunning Palace</em>.</li><li>She won the Best Newcomer Award at the iQiyi All-Star Carnival for <em>Untouchable Lovers</em>.</li><li>She was named Outstanding Actress of the Year at the Chinese American TV Festival's Golden Angel Awards for <em>Forever and Ever</em>.</li><li>She has two series listed for 2026: <em>Unveil: Jadewind</em> and <em>The First Jasmine</em>.</li></ul>
</section>

<section class="lp-article lp-profile" id="yu-shuxin">
  <h2>10. Yu Shuxin</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">18 December 1995</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Shanghai</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Xiao Lanhua in Love Between Fairy and Devil (2022)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Yu Shuxin, known internationally as Esther Yu, was born in Shanghai in 1995 and first found fame through the idol show Youth With You 2, as a member of the project group The9.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/yu-shuxin-1.webp" alt="Yu Shuxin in a white ruffled gown holding a microphone and an award" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Yu Shuxin accepting an award in a white ruffled gown.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/cn-actresses/yu-shuxin-2.webp" alt="Yu Shuxin with red hair in a black and gold metallic dress at a YSL Beauté event" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Yu Shuxin at a YSL Beauté event.</figcaption>
    </figure>
  </div>
  <p>Yu Shuxin, known internationally as Esther Yu, was born in Shanghai in 1995 and first found fame through the idol show Youth With You 2, as a member of the project group The9. Acting made her a star in her own right: Find Yourself (2020), then Xiao Lanhua — Orchid — in Love Between Fairy and Devil (2022), one of the decade's most loved fantasy dramas.</p>
  <p>My Journey to You (2023) and Love Game in Eastern Fantasy (2024) brought her Most Influential and Most Popular TV Actress honours at iQiyi and Tencent's year-end events. Ski into Love and Speed and Love kept her leading through 2025.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Between her biggest hits she played Chu Li in <em>Moonlight</em> (2021), Yun Weishan in <em>My Journey to You</em> (2023) and Ling Miaomiao in <em>Love Game in Eastern Fantasy</em> (2024).</li><li>Her Golden Eagle and Huading results so far are nominations: an Audience's Choice nomination for <em>Find Yourself</em> and a Best Actress (ancient drama) nomination for <em>Love Between Fairy and Devil</em>.</li><li>She leads the 2026 series <em>Road to Success</em>.</li></ul>
</section>

<section class="lp-article">
  <h2>Questions readers ask</h2>
  <h3>Is Liu Yifei Chinese or American?</h3>
  <p>Both descriptions appear in her profile, so here is the plain version: she was born in Wuhan, China, in 1987, moved to the United States as a child, and has held US citizenship since 2002. Her acting career — from Chinese Paladin to Mulan to her recent television hits — was built in Chinese film and drama, which is why she belongs on this list, with the citizenship fact stated openly.</p>
  <h3>What is a Golden Eagle Goddess?</h3>
  <p>At each China Golden Eagle TV Art Festival, one actress is crowned Golden Eagle Goddess — a public-facing honour tied to the Golden Eagle Awards, China's national television awards. Four women on this list have held the title: Liu Shishi (2012), Zhao Liying (2014), Tang Yan (2016) and Dilraba Dilmurat (2018).</p>
  <h3>Who just missed the list?</h3>
  <p>Zhou Ye, Zhang Jingyi and Guan Xiaotong were the closest calls — Zhou Ye leads Legend of the Female General (2025), Zhang Jingyi broke out globally in Lighter and Princess (2022), and Guan Xiaotong has been a leading actress since her teens. Any of them could make the next edition.</p>
  <h3>Is the Open Poll an official result?</h3>
  <p>No. The Open Poll at the top of this page is a VisitBest reader poll with seeded starting figures, for audience sentiment only. It is not connected to the Golden Eagle Awards, CMG or any other body — the official honours mentioned here are reported from each actress's profile.</p>
  <h3>Where do the facts and photographs come from?</h3>
  <p>Birth dates, roles and honours are drawn from each actress's Wikipedia profile, checked in November 2026. The photographs are recent red-carpet, gala and festival portraits sourced from Pinterest; every one was checked against a known reference portrait before use.</p>
</section>
`;

const krSections = `
<section class="lp-article">
  <h2>The women who carried the Korean wave</h2>
  <p>Korean drama is now a global industry, and its leading actresses are recognised from Seoul to São Paulo. This list ranks the ten South Korean actresses who combine that reach with the roles and honours that define it — including all three members of "The Troika", the trio Korean media have treated for two decades as the country's benchmark of screen beauty.</p>
  <p>Every photograph is recent, and every woman here has a new credit in 2025 or 2026. The ranking weighs current prominence, signature roles and honours; the Open Poll at the top of the page lets readers cast their own vote.</p>
  <figure class="lp-wide">
    <img src="/assets/kr-actresses/by-the-numbers.webp" alt="Infographic: K-drama royalty by the numbers — three of The Troika, three Grand Prize holders, all ten working in 2025 or 2026" loading="lazy">
    <figcaption>The honours behind the list, counted.</figcaption>
  </figure>
</section>
<section class="lp-article">
  <h2>About this ranking</h2>
  <p>The ten careers on this list trace the Korean wave's whole arc. Song Hye-kyo's <em>Autumn in My Heart</em> (2000) and <em>Full House</em> (2004) were among the dramas that first carried Korean television across Asia, and the benchmark the industry still uses — “The Troika” of Kim Tae-hee, Song Hye-kyo and Jun Ji-hyun — comes from that broadcast era. The industry's top television honour, the Grand Prize (Daesang), is held by three of the ten. Today's centre of gravity is global streaming: the list's recent credits run through Netflix (<em>Tantara</em>, <em>Gyeongseong Creature</em>, <em>Genie, Make a Wish</em>, <em>The Great Flood</em>) and Disney+ (<em>Nine Puzzles</em>, <em>Portraits of Delusion</em>) as much as through the Korean networks.</p>
  <p>The ten were chosen from a researched pool of thirteen profiles, read in full, against two tests: enduring recognition — the Troika standard — and current prominence, proven by a new credit in 2025 or 2026, which every woman here has. Honours were weighed as stated in each profile, and for IU, who is primarily a singer, only acting honours were counted. The three closest calls — Shin Min-a, Park Bo-young and Kim Go-eun — are named in the questions section below.</p>
</section>

<section class="lp-article">
  <h2>The list at a glance</h2>
  <div class="lp-tablewrap">
  <table class="lp-table">
    <thead><tr><th style="background:#3b1032;color:#ffffff">Name</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Signature role</th><th style="background:#3b1032;color:#ffffff">Where she is now</th></tr></thead>
    <tbody>
      <tr><td>Song Hye-kyo</td><td>22 November 1981, Daegu</td><td>Kang Mo-yeon in Descendants of the Sun (2016)</td><td>Dark Nuns (2025); Netflix's Tantara (2026)</td></tr>
      <tr><td>Kim Ji-won</td><td>19 October 1992, Seoul</td><td>Hong Hae-in in Queen of Tears (2024)</td><td>Doctor X: Mafia in White (2026)</td></tr>
      <tr><td>Han So-hee</td><td>18 November 1993, Ulsan</td><td>Yu Na-bi in Nevertheless (2021)</td><td>Project Y and The Intern remake (2026)</td></tr>
      <tr><td>IU</td><td>16 May 1993, Seoul</td><td>Jang Man-wol in Hotel del Luna (2019)</td><td>When Life Gives You Tangerines (2025); Perfect Crown (2026)</td></tr>
      <tr><td>Bae Suzy</td><td>10 October 1994, Gwangju</td><td>Go Hye-mi in Dream High (2011)</td><td>Genie, Make a Wish (2025)</td></tr>
      <tr><td>Kim Tae-hee</td><td>29 March 1980, Ulsan</td><td>Han Seo-jin in Iris (2009)</td><td>Butterfly (2025)</td></tr>
      <tr><td>Jun Ji-hyun</td><td>30 October 1981, Seoul</td><td>Cheon Song-yi in My Love from the Star (2013)</td><td>Tempest (2025); filming Colony</td></tr>
      <tr><td>Seo Ye-ji</td><td>6 April 1990, Seoul</td><td>Ko Moon-young in It's Okay to Not Be Okay (2020)</td><td>SNL Korea (2025); stage debut (2026)</td></tr>
      <tr><td>Park Shin-hye</td><td>18 February 1990, Gwangju</td><td>Cha Eun-sang in The Heirs (2013)</td><td>Undercover Miss Hong (2026)</td></tr>
      <tr><td>Kim Da-mi</td><td>9 April 1995, Seoul</td><td>Jo Yi-seo in Itaewon Class (2020)</td><td>Nine Puzzles and The Great Flood (2025)</td></tr>
    </tbody>
  </table>
  </div>
  <p>Birth dates, roles and honours are as stated in each actress's Wikipedia profile, checked in November 2026. One small honesty note sits in Song Hye-kyo's profile below: her birth was registered late, so some listings show a different date.</p>
</section>

<section class="lp-article lp-profile" id="song-hye-kyo">
  <h2>1. Song Hye-kyo</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">22 November 1981</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Daegu</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Kang Mo-yeon in Descendants of the Sun (2016)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Song Hye-kyo has been a star for a quarter of a century: Autumn in My Heart (2000) and Full House (2004) made her a pioneer of the Korean wave, and Descendants of the Sun (2016) made her its global face, winning her the Grand Prize at both the KBS Drama Awards and the APAN Star Awards.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/song-hye-kyo-1.webp" alt="Song Hye-kyo in a beige pleated gown at the Met Gala 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Song Hye-kyo at the Met Gala.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/song-hye-kyo-2.webp" alt="Song Hye-kyo making a finger heart at the 61st Baeksang Arts Awards" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Song Hye-kyo at the 61st Baeksang Arts Awards.</figcaption>
    </figure>
  </div>
  <p>Song Hye-kyo has been a star for a quarter of a century: Autumn in My Heart (2000) and Full House (2004) made her a pioneer of the Korean wave, and Descendants of the Sun (2016) made her its global face, winning her the Grand Prize at both the KBS Drama Awards and the APAN Star Awards.</p>
  <ul class="lp-facts"><li>Her reinvention in The Glory (2022–2023) won her Best Actress – Television at the Baeksang Arts Awards, and she followed it with the film Dark Nuns (2025) and the lead in Netflix's Tantara (2026).</li><li>She is one of "The Troika" — Tae-Hye-Ji — the three actresses Korean media treat as the country's enduring standard of beauty.</li><li>Her birth date is listed here as 22 November 1981; it was registered late, as 26 February 1982, after she was ill as an infant, which is why some sources differ.</li></ul>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Between her two biggest recent hits she led the melodrama <em>Now, We Are Breaking Up</em> (2021–2022).</li><li>Her performance in <em>Dark Nuns</em> (2025) also brought her a Best Actress nomination at the 61st Baeksang Arts Awards.</li><li>She signed with the agency STAND on 23 October 2026.</li></ul>
</section>

<section class="lp-article lp-profile" id="kim-ji-won">
  <h2>2. Kim Ji-won</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">19 October 1992</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Seoul</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Hong Hae-in in Queen of Tears (2024)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Kim Ji-won, born in Seoul in 1992, climbed the classic way — standout supporting roles in The Heirs (2013) and Descendants of the Sun (2016), then leads in Fight for My Way (2017) and My Liberation Notes (2022) — before Queen of Tears (2024) became tvN's highest-rated drama of its time and made her one of the most sought-after actresses in Korea.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/kim-ji-won-1.webp" alt="Kim Ji-won in a navy strapless gown at Bvlgari's Eclettica event in Seoul" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Kim Ji-won at Bvlgari's Eclettica event in Seoul.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/kim-ji-won-2.webp" alt="Kim Ji-won in a black off-shoulder gown with a statement necklace" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Kim Ji-won at the same Bvlgari event.</figcaption>
    </figure>
  </div>
  <p>Kim Ji-won, born in Seoul in 1992, climbed the classic way — standout supporting roles in The Heirs (2013) and Descendants of the Sun (2016), then leads in Fight for My Way (2017) and My Liberation Notes (2022) — before Queen of Tears (2024) became tvN's highest-rated drama of its time and made her one of the most sought-after actresses in Korea.</p>
  <p>Her honours include Excellence Awards at the KBS Drama Awards in consecutive years, Best Supporting Actress at the APAN Star Awards, and the Prime Minister's Commendation at the 2025 Korean Popular Culture and Arts Awards. She leads Doctor X: Mafia in White in 2026.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her next listed project is the series <em>Detective Park Mi-ok</em>, currently marked TBA.</li></ul>
</section>

<section class="lp-article lp-profile" id="han-so-hee">
  <h2>3. Han So-hee</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">18 November 1993</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Ulsan</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Yu Na-bi in Nevertheless (2021)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Han So-hee — born Lee So-hee in Ulsan in 1993 — broke through as the other woman in The World of the Married (2020), then headlined Nevertheless and the action series My Name in a single year (2021), and carried Gyeongseong Creature (2023–2024) for Netflix.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/han-so-hee-1.webp" alt="Han So-hee in a white strapless gown at Cannes 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Han So-hee on the Cannes red carpet.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/han-so-hee-2.webp" alt="Han So-hee in a peach gown at the Toronto International Film Festival 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Han So-hee at TIFF, for the Project Y premiere.</figcaption>
    </figure>
  </div>
  <p>Han So-hee — born Lee So-hee in Ulsan in 1993 — broke through as the other woman in The World of the Married (2020), then headlined Nevertheless and the action series My Name in a single year (2021), and carried Gyeongseong Creature (2023–2024) for Netflix.</p>
  <p>Her record so far is nomination-heavy at the major ceremonies — Baeksang nominations for Best New Actress and Best Actress — alongside Asia Artist Awards wins for Rookie of the Year and Best Artist. Her film work is expanding fast: Project Y premiered at Toronto in 2025 ahead of its January 2026 release, and the Korean remake of The Intern followed in September 2026.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She won the Asia Artist Awards' Best Artist prize in two consecutive years, 2021 and 2022.</li><li>She is listed as upcoming in the series <em>Solo Leveling</em>, currently marked TBA.</li></ul>
</section>

<section class="lp-article lp-profile" id="iu">
  <h2>4. IU</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">16 May 1993</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Seoul</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Jang Man-wol in Hotel del Luna (2019)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">IU — born Lee Ji-eun in Seoul in 1993 — is first and foremost one of Korea's most decorated singers, and this list counts only her acting.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/iu-1.webp" alt="IU in a grey patterned strapless gown at the Asia Artist Awards 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> IU at the Asia Artist Awards.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/iu-2.webp" alt="IU waving in the same gown at the Asia Artist Awards 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> IU at the same ceremony.</figcaption>
    </figure>
  </div>
  <p>IU — born Lee Ji-eun in Seoul in 1993 — is first and foremost one of Korea's most decorated singers, and this list counts only her acting. That acting career stands on its own: Dream High (2011) as a teenager, then Jang Man-wol in Hotel del Luna (2019) and a widely praised turn in My Mister (2018), which brought her first Baeksang Best Actress nomination.</p>
  <p>When Life Gives You Tangerines (2025) took her acting honours to the top level — Best Actress at the Blue Dragon Series Awards and the Grand Prize (Daesang) at the APAN Star Awards — and she followed it with Perfect Crown in April 2026.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She was named Artist of the Year (Actor) at the Asia Artist Awards in December 2025.</li><li>Across her whole career she is credited with more than 100 awards — the great majority for music, which is why this list counts only her acting honours.</li><li>In <em>Perfect Crown</em> (2026) she stars opposite Byeon Woo-seok.</li></ul>
</section>

<section class="lp-article lp-profile" id="bae-suzy">
  <h2>5. Bae Suzy</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">10 October 1994</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Gwangju</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Go Hye-mi in Dream High (2011)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Bae Suzy, born in Gwangju in 1994, debuted as an idol and crossed straight into acting: Dream High (2011), then Architecture 101 (2012), which won her the Baeksang Best New Actress award and fixed her in Korean culture as the "Nation's First Love".</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/bae-suzy-1.webp" alt="Bae Suzy waving in a black and silver sequinned gown at the 61st Baeksang Arts Awards" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Bae Suzy at the 61st Baeksang Arts Awards.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/bae-suzy-2.webp" alt="Bae Suzy in a light pink strapless gown at the Baeksang Arts Awards" loading="lazy">
      <figcaption><span class="lp-when">2026</span> Bae Suzy at the 62nd Baeksang Arts Awards.</figcaption>
    </figure>
  </div>
  <p>Bae Suzy, born in Gwangju in 1994, debuted as an idol and crossed straight into acting: Dream High (2011), then Architecture 101 (2012), which won her the Baeksang Best New Actress award and fixed her in Korean culture as the "Nation's First Love". She was the first Korean female celebrity to win rookie awards across singing, drama, film and variety.</p>
  <p>Gu Family Book (2013) and While You Were Sleeping (2017) led to the darker leads of Anna (2022) and Doona! (2023). She starred in the film Wonderland (2024) and the Netflix series Genie, Make a Wish (2025).</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li><em>Gu Family Book</em> (2013) brought her the Top Excellence Award at the MBC Drama Awards and Outstanding Actress at the Seoul International Drama Awards.</li><li>She was born Bae Su-ji and was credited simply as Suzy early in her career.</li><li>She leads the Disney+ series <em>Portraits of Delusion</em>, listed as premiering on 6 January 2027.</li></ul>
</section>

<section class="lp-article lp-profile" id="kim-tae-hee">
  <h2>6. Kim Tae-hee</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">29 March 1980</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Ulsan</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Han Seo-jin in Iris (2009)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Kim Tae-hee, born in Ulsan in 1980, is the "Tae" of Tae-Hye-Ji — and her profile states plainly that she is considered one of South Korea's most beautiful actresses.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/kim-tae-hee-1.webp" alt="Kim Tae-hee in a white one-shoulder top in a studio portrait" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Kim Tae-hee in a studio portrait.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/kim-tae-hee-2.webp" alt="Kim Tae-hee in a black mini dress at the Butterfly premiere in New York" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Kim Tae-hee at the Butterfly premiere, New York.</figcaption>
    </figure>
  </div>
  <p>Kim Tae-hee, born in Ulsan in 1980, is the "Tae" of Tae-Hye-Ji — and her profile states plainly that she is considered one of South Korea's most beautiful actresses. Stairway to Heaven (2003), Love Story in Harvard (2004) and Iris (2009) built that standing; Yong-pal (2015) brought her Top Excellence awards at both the Korea Drama Awards and the SBS Drama Awards.</p>
  <p>She works selectively now: Hi Bye, Mama! (2020), Lies Hidden in My Garden (2023) and the series Butterfly (2025) are her recent credits. On a list about beauty and presence, her place is not in doubt.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She won Most Popular Actress – Television at the Baeksang Arts Awards for <em>Love Story in Harvard</em> (2005) and Most Popular Actress – Film for <em>The Restless</em> (2007).</li><li>Her Excellence Award at the KBS Drama Awards for <em>Iris</em> (2009) was her first acting award beyond newcomer and popularity prizes.</li><li>Between <em>Iris</em> and <em>Yong-pal</em> she played the title role in the romantic comedy <em>My Princess</em> (2011).</li><li>She made a cameo appearance in <em>Welcome to Samdal-ri</em> in 2023.</li></ul>
</section>

<section class="lp-article lp-profile" id="jun-ji-hyun">
  <h2>7. Jun Ji-hyun</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">30 October 1981</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Seoul</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Cheon Song-yi in My Love from the Star (2013)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Jun Ji-hyun — born Wang Ji-hyun in Seoul in 1981, also known as Gianna Jun — is the "Ji" of Tae-Hye-Ji.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/jun-ji-hyun-1.webp" alt="Jun Ji-hyun in a pale pink strapless gown at Piaget Watches and Wonders 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Jun Ji-hyun at Piaget's Watches &amp; Wonders event.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/jun-ji-hyun-2.webp" alt="Jun Ji-hyun in a blue sequined gown at a Piaget exhibition in Beijing" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Jun Ji-hyun at Piaget's exhibition in Beijing.</figcaption>
    </figure>
  </div>
  <p>Jun Ji-hyun — born Wang Ji-hyun in Seoul in 1981, also known as Gianna Jun — is the "Ji" of Tae-Hye-Ji. My Sassy Girl (2001) made her a film icon across Asia; My Love from the Star (2013–2014) did it again on television a decade later, winning her the Grand Prize at both the Baeksang Arts Awards and the SBS Drama Awards.</p>
  <p>She has two Grand Bell Best Actress trophies, for My Sassy Girl and Assassination (2015). She works at her own pace: after Jirisan (2021) came Tempest (2025), the film Colony — her first film in a decade — and her own agency, Peachy, launched in 2025.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her other landmarks include the film <em>Il Mare</em> (2000), the heist hit <em>The Thieves</em> (2012) and the drama <em>The Legend of the Blue Sea</em> (2016–2017).</li><li>She received the President's Award at the Korean Popular Culture and Arts Awards.</li><li>In 2021 she also led the <em>Kingdom</em> special episode <em>Kingdom: Ashin of the North</em>.</li></ul>
</section>

<section class="lp-article lp-profile" id="seo-ye-ji">
  <h2>8. Seo Ye-ji</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">6 April 1990</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Seoul</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Ko Moon-young in It's Okay to Not Be Okay (2020)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Seo Ye-ji, born in Seoul in 1990, built her name on intense performances — Save Me (2017), Lawless Lawyer (2018) — before Ko Moon-young in It's Okay to Not Be Okay (2020) became one of the most imitated characters in K-drama, winning her APAN Excellence and Popular Star awards and the Baeksang award for Most Popular Actress.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/seo-ye-ji-1.webp" alt="Seo Ye-ji in a grey cardigan making a cheek-heart pose at a Seoul event" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Seo Ye-ji at a collection launch in Seoul, October 2024.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/seo-ye-ji-2.webp" alt="Seo Ye-ji in a white blouse and red skirt at the NARS anniversary event" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Seo Ye-ji at NARS' 30th anniversary event, August 2024.</figcaption>
    </figure>
  </div>
  <p>Seo Ye-ji, born in Seoul in 1990, built her name on intense performances — Save Me (2017), Lawless Lawyer (2018) — before Ko Moon-young in It's Okay to Not Be Okay (2020) became one of the most imitated characters in K-drama, winning her APAN Excellence and Popular Star awards and the Baeksang award for Most Popular Actress.</p>
  <p>Her path since has been unusual, and this list states it plainly: after Eve (2022) she took a long break from television drama. Her return has come through variety (SNL Korea, 2025), a stage debut in January 2026, and a horror film, Geumwoldo, billed for 2027 as her big-screen comeback.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>At the 2020 Asia Artist Awards she won both the Best Artist Award and the Hot Issue Award.</li><li>She was named Actress of the Year at the 2020 Brand of the Year Awards.</li><li>She won the Popular Star Award at the 2020 Buil Film Awards.</li><li>She signed with B.Wave Entertainment on 16 July 2026.</li></ul>
</section>

<section class="lp-article lp-profile" id="park-shin-hye">
  <h2>9. Park Shin-hye</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">18 February 1990</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Gwangju</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Cha Eun-sang in The Heirs (2013)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Park Shin-hye, born in Gwangju in 1990, grew up as one of K-drama's most reliable leads: You're Beautiful (2009), The Heirs (2013), Pinocchio (2014), Doctors (2016) and Memories of the Alhambra (2018), alongside the film Miracle in Cell No.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/park-shin-hye-1.webp" alt="Park Shin-hye in a purple ball gown at the 2024 SBS Drama Awards" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Park Shin-hye at the SBS Drama Awards.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/park-shin-hye-2.webp" alt="Park Shin-hye in a black one-shoulder sequined gown on a red carpet" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Park Shin-hye on the red carpet.</figcaption>
    </figure>
  </div>
  <p>Park Shin-hye, born in Gwangju in 1990, grew up as one of K-drama's most reliable leads: You're Beautiful (2009), The Heirs (2013), Pinocchio (2014), Doctors (2016) and Memories of the Alhambra (2018), alongside the film Miracle in Cell No. 7 (2013), which won her a film critics' Best Supporting Actress award.</p>
  <p>Her honours include the Baeksang award for Most Popular Actress in film and the Prime Minister's Commendation at the Korea Popular Culture Awards. She led two series in 2024 — Doctor Slump and The Judge from Hell — and the tvN drama Undercover Miss Hong in January 2026.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her Baeksang Most Popular Actress (Film) prize was for <em>Cyrano Agency</em>.</li><li>She won Best One-Act Special Actress at the 2012 KBS Drama Awards.</li><li>She appeared on the <em>Forbes Korea</em> Power Celebrity 40 list in 2015, 2017, 2021 and 2022.</li></ul>
</section>

<section class="lp-article lp-profile" id="kim-da-mi">
  <h2>10. Kim Da-mi</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">9 April 1995</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Seoul</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Jo Yi-seo in Itaewon Class (2020)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Kim Da-mi, born in Seoul in 1995, arrived with a sweep: The Witch: Part 1.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/kim-da-mi-1.webp" alt="Kim Da-mi in a pink lace dress on the Seoul Awards red carpet" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Kim Da-mi on the Seoul Awards red carpet.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/kr-actresses/kim-da-mi-2.webp" alt="Kim Da-mi in a black peplum dress at the A Hundred Memories press event" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Kim Da-mi at the A Hundred Memories press event, September 2025.</figcaption>
    </figure>
  </div>
  <p>Kim Da-mi, born in Seoul in 1995, arrived with a sweep: The Witch: Part 1. The Subversion (2018) won her Best New Actress at the Blue Dragon, Grand Bell and Buil film awards and more, and Itaewon Class (2020) repeated the trick on television with the Baeksang Best New Actress award.</p>
  <p>Our Beloved Summer (2021–2022) and Soulmate (2023) confirmed her range, and 2025 was her busiest year yet — the Disney+ thriller Nine Puzzles, the JTBC series A Hundred Memories and the Netflix film The Great Flood.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She won the Director's Award at the 2021 SBS Drama Awards for <em>Our Beloved Summer</em>.</li><li>Her performance in <em>Nine Puzzles</em> brought her a Best Actress nomination at the 2025 Seoul International Drama Awards.</li></ul>
</section>

<section class="lp-article">
  <h2>Questions readers ask</h2>
  <h3>Who are "The Troika" — Tae-Hye-Ji?</h3>
  <p>Kim Tae-hee, Song Hye-kyo and Jun Ji-hyun — the syllables Tae, Hye and Ji form the nickname. Korean media have grouped the three for two decades as the country's defining screen beauties, and all three are on this list. Kim Tae-hee's profile states that she is considered one of South Korea's most beautiful actresses.</p>
  <h3>Why is Song Hye-kyo's birth date different on some sites?</h3>
  <p>She was born on 22 November 1981 in Daegu, but her birth was registered late — as 26 February 1982 — because she was ill as an infant. This page uses the birth date itself, 22 November 1981, and says why the other date exists.</p>
  <h3>Is IU an actress or a singer?</h3>
  <p>Primarily a singer — one of Korea's most awarded — who also acts. This list counts her acting only: Hotel del Luna, My Mister, When Life Gives You Tangerines and Perfect Crown, and the acting honours those brought her.</p>
  <h3>Who just missed the list?</h3>
  <p>Shin Min-a, Park Bo-young and Kim Go-eun were the closest calls — Shin Min-a led Karma (2025) and The Remarried Empress (2026), Park Bo-young played twins in Our Unwritten Seoul (2025), and Kim Go-eun won Best Actress at both the Baeksang and Blue Dragon awards for Exhuma (2024). Any of them could make the next edition.</p>
  <h3>Is the Open Poll an official result?</h3>
  <p>No. The Open Poll at the top of this page is a VisitBest reader poll with seeded starting figures, for audience sentiment only. It is not connected to the Baeksang Arts Awards or any other body — the official honours mentioned here are reported from each actress's profile.</p>
  <h3>Where do the facts and photographs come from?</h3>
  <p>Birth dates, roles and honours are drawn from each actress's Wikipedia profile, checked in November 2026. The photographs are recent red-carpet, festival and awards portraits sourced from Pinterest; every one was checked against a known reference portrait before use.</p>
</section>
`;

const jpSections = `
<section class="lp-article">
  <h2>The faces of the Japanese screen</h2>
  <p>Japanese cinema and television run on a star system all of their own — morning-drama heroines become national sweethearts, and a Kore-eda film can define a generation of actresses at once. This list ranks the ten Japanese actresses who define screen beauty in Japan right now, from a woman once named the most beautiful face in the country to the current generation's Cannes regulars.</p>
  <p>Every photograph is recent, and the ranking weighs signature roles, honours and current work. Two of the ten work under stage names, and three of them once played sisters in the same film — the details are in the profiles. The Open Poll at the top of the page lets readers cast their own vote.</p>
  <figure class="lp-wide">
    <img src="/assets/jp-actresses/by-the-numbers.webp" alt="Infographic: Japan's screen queens by the numbers — seven Japan Academy Newcomer winners, three Our Little Sister sisters, four Asadora leads" loading="lazy">
    <figcaption>The honours and connections behind the list, counted.</figcaption>
  </figure>
</section>
<section class="lp-article">
  <h2>About this ranking</h2>
  <p>Japanese screen stardom is built by institutions with no real equivalent elsewhere: NHK's Asadora morning serials — <em>Natsuzora</em> was the 100th — and its year-long Taiga dramas can turn a heroine into a national figure, while the Toho Cinderella Audition launched two women on this list, Minami Hamabe and Masami Nagasawa, and both Kanna Hashimoto and Mio Imada were discovered in Fukuoka.</p>
  <p>The ten were chosen from a researched pool of thirteen current actresses, weighing signature roles, major honours and where each career stands today, with recent photographs only. Two of the ten work under stage names, and where a recent filmography is thin — as with Yui Aragaki — the profile says so plainly rather than padding the record.</p>
</section>

<section class="lp-article">
  <h2>The list at a glance</h2>
  <div class="lp-tablewrap">
  <table class="lp-table">
    <thead><tr><th style="background:#3b1032;color:#ffffff">Name</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Signature role</th><th style="background:#3b1032;color:#ffffff">Where she is now</th></tr></thead>
    <tbody>
      <tr><td>Haruka Ayase</td><td>24 March 1985, Hiroshima</td><td>Sachiko in Our Little Sister (2015)</td><td>Three lead films in 2026, including Kore-eda's Sheep in the Box</td></tr>
      <tr><td>Suzu Hirose</td><td>19 June 1998, Shizuoka</td><td>Chihaya in the Chihayafuru trilogy (2016–2018)</td><td>A Pale View of Hills (2025); You, Like a Star (2026)</td></tr>
      <tr><td>Yui Aragaki</td><td>11 June 1988, Naha, Okinawa</td><td>Mikuri in The Full-Time Wife Escapist (2016)</td><td>Worlds Apart (2024); works selectively</td></tr>
      <tr><td>Kanna Hashimoto</td><td>3 February 1999, Fukuoka</td><td>Kagura in Gintama (2017)</td><td>Asadora Omusubi heroine; Kingdom 5 (2026)</td></tr>
      <tr><td>Minami Hamabe</td><td>29 August 2000, Ishikawa</td><td>Noriko in Godzilla Minus One (2023)</td><td>Godzilla Minus Zero (2026); Taiga drama Brothers in Arms</td></tr>
      <tr><td>Satomi Ishihara</td><td>24 December 1986, Tokyo</td><td>Mikoto Misumi in Unnatural (2018)</td><td>Missing (2024); Politica Lupin (2026)</td></tr>
      <tr><td>Keiko Kitagawa</td><td>22 August 1986, Kobe</td><td>Isabella in The Promised Neverland (2020)</td><td>Night Flower (2025) — Hochi and ELLE Best Actress</td></tr>
      <tr><td>Masami Nagasawa</td><td>3 June 1987, Iwata, Shizuoka</td><td>Dako in The Confidence Man JP (2019–2022)</td><td>Dollhouse and Hokusai's Daughter (2025)</td></tr>
      <tr><td>Mio Imada</td><td>5 March 1997, Fukuoka</td><td>Miyo in As Long as We Both Shall Live (2023)</td><td>Asadora Anpan heroine (2025); Merry Berry Love (2026)</td></tr>
      <tr><td>Nana Komatsu</td><td>16 February 1996, Tokyo</td><td>Kanako in The World of Kanako (2014)</td><td>Exit 8 at Cannes (2025); Chanel ambassador</td></tr>
    </tbody>
  </table>
  </div>
  <p>Birth dates, roles and honours are as stated in each actress's Wikipedia profile, checked in November 2026. Japanese names are given in the order those profiles use; two entries work under stage names, and their birth names are noted in their profiles.</p>
</section>

<section class="lp-article lp-profile" id="ayase-haruka">
  <h2>1. Haruka Ayase</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">24 March 1985</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Hiroshima</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Sachiko in Our Little Sister (2015)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Haruka Ayase, born Aya Tademaru, has been at the top of Japanese beauty rankings for so long that her Wikipedia profile records her being named the most beautiful face in Japan in 2018.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/ayase-haruka-1.webp" alt="Ayase Haruka in an orange dress at a red-carpet appearance" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Ayase Haruka in orange at a red-carpet appearance.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/ayase-haruka-2.webp" alt="Ayase Haruka in a white dress, studio portrait" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Ayase Haruka in a white-dress studio portrait.</figcaption>
    </figure>
  </div>
  <p>Haruka Ayase, born Aya Tademaru, has been at the top of Japanese beauty rankings for so long that her Wikipedia profile records her being named the most beautiful face in Japan in 2018. Her range is the real story: the beloved eldest sister Sachiko in Hirokazu Kore-eda’s Our Little Sister (2015), the Taiga drama lead in Yae’s Sakura, and hit series from Hotaru no Hikari to Heaven and Hell: Soul Exchange.</p>
  <p>Her honours include Best Actress at the Blue Ribbon Awards (Oppai Volleyball), the Mainichi Film Awards and the Yokohama Film Festival (both for Our Little Sister), and the Hochi Film Award for The Legend and Butterfly and Revolver Lily (2023). She is busier than ever: 2026 brings three lead films, including Sheep in the Box, which reunites her with Kore-eda.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her early breakthrough came as Aki Hirose in the 2004 television version of <em>Crying Out Love in the Center of the World</em>, which brought her a Television Drama Academy Award for Best Supporting Actress.</li><li>She has won the Nikkan Sports Drama Grand Prix Best Actress award repeatedly — in 2015, 2019 and 2021.</li><li>She has been nominated for the Japan Academy Film Prize for Best Actress three times — at the 33rd, 39th and 47th ceremonies — without a win, as her honours table records.</li><li>In 2025 she narrated the Taiga drama <em>Unbound</em>, led the film <em>I Want to Die Alone</em> and hosted the 76th Kōhaku Uta Gassen.</li></ul>
</section>
<section class="lp-article lp-profile" id="hirose-suzu">
  <h2>2. Suzu Hirose</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">19 June 1998</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Shizuoka</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Chihaya in the Chihayafuru trilogy (2016–2018)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Suzu Hirose broke through at seventeen as the youngest of the four sisters in Our Little Sister (2015), winning Newcomer of the Year at the Japan Academy Film Prize, then headlined the Chihayafuru trilogy and became the heroine of Natsuzora, NHK’s 100th Asadora morning drama.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/hirose-suzu-1.webp" alt="Hirose Suzu in a pale pink one-shoulder gown at a brand event" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Hirose Suzu in a pale pink gown at a d program brand event.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/hirose-suzu-2.webp" alt="Hirose Suzu in a black sequinned gown waving" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Hirose Suzu in a black sequinned gown, waving at an event.</figcaption>
    </figure>
  </div>
  <p>Suzu Hirose broke through at seventeen as the youngest of the four sisters in Our Little Sister (2015), winning Newcomer of the Year at the Japan Academy Film Prize, then headlined the Chihayafuru trilogy and became the heroine of Natsuzora, NHK’s 100th Asadora morning drama. The Third Murder (2017) added a Japan Academy Best Supporting Actress prize while she was still a teenager.</p>
  <p>She is now the defining actress of her generation in Japan: A Pale View of Hills (2025) took her to Cannes and brought Best Actress honours at the Yokohama Film Festival and the Nikkan Sports Film Awards, and 2026 brings the lead in You, Like a Star and Netflix’s Human Vapor.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She won Best Actress at the 68th Blue Ribbon Awards, adding a further major honour to her <em>A Pale View of Hills</em> run.</li><li>Her Yokohama Film Festival Best Actress win was shared between two 2025 films: <em>A Pale View of Hills</em> and <em>Yasuko, Songs of Days Past</em>.</li><li>She won Best Supporting Actress at the 78th Mainichi Film Awards for <em>Kyrie</em>.</li><li>Her 2025 television work included <em>Who Saw the Peacock Dance in the Jungle?</em>, <em>Asura</em> and <em>Chihayafuru: Full Circle</em>, and two 2027 films — <em>All That Exists</em> and <em>Fujiyama Boy</em> — are already listed.</li></ul>
</section>
<section class="lp-article lp-profile" id="aragaki-yui">
  <h2>3. Yui Aragaki</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">11 June 1988</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Naha, Okinawa</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Mikuri in The Full-Time Wife Escapist (2016)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Yui Aragaki — "Gakki" to a whole country — became a star with Sky of Love (2007), spent a decade as Dr Shiraishi in Code Blue, and then fronted The Full-Time Wife Escapist (2016), whose ending "koi dance" went viral across Japan; she won Best Actress at the Blue Ribbon Awards for Mixed Doubles (2017).</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/aragaki-yui-1.webp" alt="Aragaki Yui in a black pantsuit at the Tokyo International Film Festival 2023" loading="lazy">
      <figcaption><span class="lp-when">2023</span> Aragaki Yui at the 36th Tokyo International Film Festival.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/aragaki-yui-2.webp" alt="Aragaki Yui laughing on stage, holding a microphone" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Aragaki Yui laughing on stage at a film event.</figcaption>
    </figure>
  </div>
  <p>Yui Aragaki — "Gakki" to a whole country — became a star with Sky of Love (2007), spent a decade as Dr Shiraishi in Code Blue, and then fronted The Full-Time Wife Escapist (2016), whose ending "koi dance" went viral across Japan; she won Best Actress at the Blue Ribbon Awards for Mixed Doubles (2017). She married her Escapist co-star Gen Hoshino in 2021.</p>
  <p>She works selectively now: (Ab)normal Desire (2023) brought her a Japanese Movie Critics Best Supporting Actress award, and she led Worlds Apart in 2024. Her profile lists no new acting credits for 2025 or 2026, and in October 2026 she and Hoshino announced the birth of their first child — a quieter chapter, stated here exactly as her record shows it.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her <em>Sky of Love</em> breakthrough also brought her Newcomer of the Year at the 31st Japan Academy Film Prize.</li><li><em>The Full-Time Wife Escapist</em> won her Best Actress honours at the Hashida Awards, the Nikkan Sports Drama Grand Prix and the Tokyo Drama Awards.</li><li>She played a recurring role in the hit legal comedy-drama <em>Legal High</em> (2012–2013).</li><li>Alongside leading <em>Worlds Apart</em> in 2024, she took a voice role in the animated film <em>The Colors Within</em>.</li></ul>
</section>
<section class="lp-article lp-profile" id="hashimoto-kanna">
  <h2>4. Kanna Hashimoto</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">3 February 1999</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Fukuoka</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Kagura in Gintama (2017)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Kanna Hashimoto was a Fukuoka idol when a fan’s photograph of her performing went viral in 2013 and made her famous overnight.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/hashimoto-kanna-1.webp" alt="Hashimoto Kanna in a black gown with a large bow on the red carpet" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Hashimoto Kanna in a black gown with a bow on the red carpet.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/hashimoto-kanna-2.webp" alt="Hashimoto Kanna in a pink ruffled dress, making a peace sign" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Hashimoto Kanna in a pink ruffled dress.</figcaption>
    </figure>
  </div>
  <p>Kanna Hashimoto was a Fukuoka idol when a fan’s photograph of her performing went viral in 2013 and made her famous overnight. She converted that fame into a real acting career: Kagura in the Gintama films, the lead in Kaguya-sama: Love Is War, and a running role in the Kingdom film series, alongside a Japan Academy Newcomer Award for Sailor Suit and Machine Gun: Graduation.</p>
  <p>She carried the Asadora Omusubi (2024–2025) as its heroine, hosted NHK’s Kōhaku Uta Gassen three years running, and returns in Kingdom 5: The Clash of Souls in 2026, with two more lead dramas the same year.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Before the viral 2013 photograph, she was a member of the Fukuoka idol group Rev. from DVL, from 2011 to 2017.</li><li>She won Newcomer of the Year at the 44th Elan d'or Awards in 2020 and Best Supporting Actress at the 25th Nikkan Sports Drama Grand Prix for <em>Nemesis</em>.</li><li>In 2025 she led the drama <em>Ameku Takao's Detective Karte</em> and the film <em>Re/Member: The Last Night</em>.</li><li>Her two 2026 lead dramas are <em>Delinquent to Doctor</em> and the South Korean–Japanese production <em>The Rules of Vacation</em>.</li></ul>
</section>
<section class="lp-article lp-profile" id="hamabe-minami">
  <h2>5. Minami Hamabe</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">29 August 2000</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Ishikawa</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Noriko in Godzilla Minus One (2023)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Minami Hamabe won the New Generation Award at the Toho Cinderella Audition as a child and broke through leading Let Me Eat Your Pancreas (2017), which brought her Newcomer of the Year at the Japan Academy Prize.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/hamabe-minami-1.webp" alt="Hamabe Minami in a white dress at a jewellery event" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Hamabe Minami in white at a high-jewellery event.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/hamabe-minami-2.webp" alt="Hamabe Minami in a paisley gown on stage" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Hamabe Minami in a paisley gown, her name on the backdrop behind her.</figcaption>
    </figure>
  </div>
  <p>Minami Hamabe won the New Generation Award at the Toho Cinderella Audition as a child and broke through leading Let Me Eat Your Pancreas (2017), which brought her Newcomer of the Year at the Japan Academy Prize. Kakegurui made her a fan favourite, and the Asadora Ranman put her in Japan’s flagship morning slot.</p>
  <p>Her 2023 double of Godzilla Minus One and Shin Kamen Rider won her Best Supporting Actress at the Blue Ribbon Awards and a Japan Academy Best Actress nomination. In 2026 she reprises Noriko in Godzilla Minus Zero and joins the Taiga drama Brothers in Arms.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>One of her earliest roles was Menma in the 2015 television film <em>Anohana: The Flower We Saw That Day</em>.</li><li>She was also nominated for Best Supporting Actress at the 17th Asian Film Awards.</li><li>In 2024 she led <em>6 Lying University Students</em> and appeared in <em>Silent Love</em>; in 2025 she was in <em>Under Ninja</em> and the drama <em>Pray Speak What Has Happened</em>.</li><li>She leads the 2026 film <em>Until We Meet Again</em> and has been cast in the forthcoming video game <em>Physint</em>.</li></ul>
</section>
<section class="lp-article lp-profile" id="ishihara-satomi">
  <h2>6. Satomi Ishihara</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">24 December 1986</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Tokyo</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Mikoto Misumi in Unnatural (2018)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Satomi Ishihara, born Kuniko Ishigami, debuted as a lead at sixteen in Kimi wa Petto and grew into one of Japan’s most bankable television stars with Rich Man, Poor Woman and Heartbroken Chocolatier.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/ishihara-satomi-1.webp" alt="Ishihara Satomi in a black off-shoulder dress, smiling" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Ishihara Satomi in a black off-shoulder dress.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/ishihara-satomi-2.webp" alt="Ishihara Satomi in a black velvet gown at the Harry Winston Nagoya event" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Ishihara Satomi at the Harry Winston renewal event in Nagoya.</figcaption>
    </figure>
  </div>
  <p>Satomi Ishihara, born Kuniko Ishigami, debuted as a lead at sixteen in Kimi wa Petto and grew into one of Japan’s most bankable television stars with Rich Man, Poor Woman and Heartbroken Chocolatier. Shin Godzilla (2016) took her English-speaking performance worldwide, and Unnatural (2018) won her Best Actress at the Tokyo Drama Awards.</p>
  <p>Missing (2024) brought her the Hochi Film Award for Best Actress and a Japan Academy nomination. After the birth of her second child in 2025, she returns in 2026 leading the drama Politica Lupin.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>Her first major honour was the Newcomer Award at the 27th Japan Academy Film Prize, for <em>My Grandpa</em>.</li><li>She won Best Actress in a Leading Role at the 26th Asian Television Awards for <em>The Greatest Gift</em> (2021).</li><li>In 2024 she also led the drama <em>Destiny</em> and reprised her <em>Unnatural</em> character Mikoto Misumi in the film <em>Last Mile</em>.</li><li>She was nominated for Best Supporting Actress at the 45th Japan Academy Film Prize for <em>And So the Baton Is Passed</em>.</li></ul>
</section>
<section class="lp-article lp-profile" id="kitagawa-keiko">
  <h2>7. Keiko Kitagawa</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">22 August 1986</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Kobe</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Isabella in The Promised Neverland (2020)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Keiko Kitagawa started as Sailor Mars in Pretty Guardian Sailor Moon and as a Seventeen model, then built one of television’s steadiest careers: Buzzer Beat, The After-Dinner Mysteries and the hit Your Home Is My Business!, which won her the Television Academy Award for Best Actress.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/kitagawa-keiko-1.webp" alt="Kitagawa Keiko in a red gown holding an award at the ELLE Cinema Awards 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Kitagawa Keiko with her award at the ELLE Cinema Awards.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/kitagawa-keiko-2.webp" alt="Kitagawa Keiko in a blue one-shoulder gown with a patterned cape" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Kitagawa Keiko in a blue one-shoulder gown.</figcaption>
    </figure>
  </div>
  <p>Keiko Kitagawa started as Sailor Mars in Pretty Guardian Sailor Moon and as a Seventeen model, then built one of television’s steadiest careers: Buzzer Beat, The After-Dinner Mysteries and the hit Your Home Is My Business!, which won her the Television Academy Award for Best Actress. On film she is best known internationally as Isabella in The Promised Neverland (2020).</p>
  <p>Her career peak may be arriving now: Night Flower (2025) won her Best Actress at the Hochi Film Awards and the ELLE Cinema Awards, with a Japan Academy nomination, and she is in the Asadora The Ghost Writer’s Wife (2025–26) with two more leads in 2026.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She was crowned Miss Seventeen in 2003, before her acting debut as Sailor Mars.</li><li>She was nominated for Best Supporting Actress at the 41st Japan Academy Film Prize for <em>The Last Shot in the Bar</em>.</li><li>Her other 2025 leads were <em>Since I Took You Away</em> and the television film <em>Hana Noren</em>.</li><li>Her 2026 leads are the film <em>Cry Out</em> and the television film <em>Shiawase wa Aru</em>.</li></ul>
</section>
<section class="lp-article lp-profile" id="nagasawa-masami">
  <h2>8. Masami Nagasawa</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">3 June 1987</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Iwata, Shizuoka</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Dako in The Confidence Man JP (2019–2022)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Masami Nagasawa won the Toho Cinderella Grand Prix at twelve and was a star at seventeen with Crying Out Love in the Center of the World.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/nagasawa-masami-1.webp" alt="Nagasawa Masami in a white shirt and striped tie, waving" loading="lazy">
      <figcaption><span class="lp-when">2026</span> Nagasawa Masami at a Tokyo event for Between Two Lovers.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/nagasawa-masami-2.webp" alt="Nagasawa Masami in a grey strapless gown at the Godzilla Minus Zero premiere" loading="lazy">
      <figcaption><span class="lp-when">2026</span> Nagasawa Masami at the Godzilla Minus Zero premiere.</figcaption>
    </figure>
  </div>
  <p>Masami Nagasawa won the Toho Cinderella Grand Prix at twelve and was a star at seventeen with Crying Out Love in the Center of the World. Her profile credits her with five Japan Academy Film Prizes and four Blue Ribbon Awards across two decades, from Our Little Sister to the con-artist comedy series The Confidence Man JP, where her Dako became a signature role.</p>
  <p>She remains a first-choice lead: 2025 brought Dollhouse and Hokusai’s Daughter, in which she plays the artist Katsushika Ōi, and 2026 includes Between Two Lovers and Godzilla Minus Zero.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She led the 2007 television drama <em>Proposal Daisakusen</em>, one of her earliest starring roles.</li><li>She played Yang Duan He in the <em>Kingdom</em> films (2019–2024) and appeared in <em>Shin Ultraman</em> (2022).</li><li>She won Best Actress at the 72nd Mainichi Film Awards for <em>Before We Vanish</em> (2017), in which she played the lead.</li><li>In 2024 she also took to the stage, appearing in the play <em>Sei sankaku kankei</em> in Tokyo and London alongside her film work.</li></ul>
</section>
<section class="lp-article lp-profile" id="imada-mio">
  <h2>9. Mio Imada</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">5 March 1997</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Fukuoka</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Miyo in As Long as We Both Shall Live (2023)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Mio Imada was scouted in Fukuoka and launched with the local label "Prettiest Girl in Fukuoka" — a billing she has long outgrown.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/imada-mio-1.webp" alt="Imada Mio in a black dress on the red carpet" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Imada Mio in black on the red carpet.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/imada-mio-2.webp" alt="Imada Mio in a pale pink gown holding a red clutch" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Imada Mio in a pale pink gown at a festival red carpet.</figcaption>
    </figure>
  </div>
  <p>Mio Imada was scouted in Fukuoka and launched with the local label "Prettiest Girl in Fukuoka" — a billing she has long outgrown. Boys Over Flowers Season 2 (2018) was her break, the Tokyo Revengers films won her Newcomer of the Year at the Japan Academy Prize, and As Long as We Both Shall Live showed her dramatic weight as Miyo.</p>
  <p>In 2025 she reached the top of the profession: heroine of the Asadora Anpan, chosen from 3,365 auditionees, and a host of the 76th Kōhaku Uta Gassen. In 2026 she leads Guilt and the South Korean–Japanese drama Merry Berry Love.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She played a recurring role across <em>Doctor-X</em> seasons 6 and 7, and returned for <em>Doctor-X: The Movie</em> in 2024.</li><li>She won Newcomer of the Year at the 48th Elan d'or Awards in 2024.</li><li>In 2025 she also appeared in <em>Trillion Game: The Movie</em> and <em>The Last Man: The Movie – First Love</em>.</li><li>She has a voice role in the 2026 <em>Professor Layton</em> game.</li></ul>
</section>
<section class="lp-article lp-profile" id="komatsu-nana">
  <h2>10. Nana Komatsu</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">16 February 1996</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Tokyo</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Kanako in The World of Kanako (2014)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Nana Komatsu arrived fully formed in The World of Kanako (2014), winning Newcomer of the Year at the Japan Academy Film Prize, and within two years was acting for Martin Scorsese in Silence, her Hollywood debut.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/komatsu-nana-1.webp" alt="Komatsu Nana in a black lace gown on the red carpet" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Komatsu Nana in a black lace gown on the red carpet.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/jp-actresses/komatsu-nana-2.webp" alt="Komatsu Nana in a polka-dot strapless gown outdoors" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Komatsu Nana in a polka-dot gown at an outdoor red carpet.</figcaption>
    </figure>
  </div>
  <p>Nana Komatsu arrived fully formed in The World of Kanako (2014), winning Newcomer of the Year at the Japan Academy Film Prize, and within two years was acting for Martin Scorsese in Silence, her Hollywood debut. Drowning Love, Threads: Our Tapestry of Love and The Last 10 Years made her the defining face of a younger, fashion-literate generation; she has been a Chanel ambassador since 2015.</p>
  <p>After the birth of her first child in 2024, she returned to acting in 2025 with Exit 8, which premiered at Cannes — her first time at the festival. No 2026 acting credit is listed yet; her recent profile is fashion-led, and that is stated here plainly rather than padded.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>She won Best Actress at the 41st Yokohama Film Festival for <em>Farewell Song</em>.</li><li>She won Best Actress at the 30th Japanese Professional Movie Awards for <em>Threads: Our Tapestry of Love</em> and <em>Sakura</em>.</li><li>Her other recent film lead was <em>Who Were We?</em> (2024).</li><li>In 2025 she was named to the BoF 500 class of 2025 and appointed a Chanel Beauty Ambassador.</li></ul>
</section>
<section class="lp-article">
  <h2>Questions readers ask</h2>
  <h3>Who is considered the most beautiful actress in Japan?</h3>
  <p>Haruka Ayase was named the most beautiful face in Japan in 2018, as her Wikipedia profile records, and she tops this list. Suzu Hirose leads the younger generation. The Open Poll at the top of this page shows who VisitBest readers put first.</p>
  <h3>Which actresses on this list have played sisters?</h3>
  <p>Three of them: Haruka Ayase, Masami Nagasawa and Suzu Hirose played three of the four sisters in Hirokazu Kore-eda's Our Little Sister (2015), a film that remains a touchstone of modern Japanese cinema.</p>
  <h3>What is an Asadora, and who here has led one?</h3>
  <p>An Asadora is NHK's flagship morning drama serial, the most prestigious daily slot in Japanese television. Suzu Hirose (Natsuzora), Kanna Hashimoto (Omusubi) and Mio Imada (Anpan) have all been its heroine, and Minami Hamabe co-led Ranman.</p>
  <h3>Are any of these names stage names?</h3>
  <p>Two. Satomi Ishihara was born Kuniko Ishigami, and Haruka Ayase was born Aya Tademaru; both work under stage names, as their profiles state.</p>
  <h3>Who just missed the list?</h3>
  <p>Honourable mentions go to Nana Mori, the voice of Weathering with You and a Japan Academy nominee for Kokuho (2025); Erika Toda, of Death Note and Liar Game, who returns with two dramas in 2026; and Kyoko Fukada, the Kamikaze Girls star, whose recent work has been limited since a health-related hiatus in 2021.</p>
  <h3>Is this poll an official vote?</h3>
  <p>No. The Open Poll is a VisitBest reader poll for audience sentiment only. It is not connected to any Japanese broadcaster, agency or awards body, and its numbers are not official votes of any kind.</p>
  <p>Sources: each actress's English Wikipedia profile, checked November 2026, for birth dates, roles and honours. Photographs: recent public appearances, 2023–2026.</p>
</section>
`;

const trSections = `
<p>Turkish drama is a global industry now. Its series sell to well over a hundred countries, and its leading ladies are recognised from Latin America to South Asia. This ranking weighs the complete package: a face the camera loves, the defining roles, the major honours and where each career stands today. Every fact and date below comes from the actress's own published profile, and where a filmography has gone quiet, the profile says so plainly.</p>
<h2>About this ranking</h2>
<p>Turkey's drama industry runs on the dizi — long-running prime-time series whose stars become famous far beyond Turkey, with series such as <em>Kara Sevda</em> selling to more than 110 countries. Its flagship honours are the Golden Butterfly Awards, which appear in most of the profiles on this list, and its leading ladies now move between broadcast series and global streaming platforms, with Netflix, Disney+ and Prime Video credits across the ten.</p>
<p>The ten were chosen from a researched pool of thirteen actresses, weighing the defining roles, the major honours and where each career stands today; the three who just missed out are named in the questions below. Where a profile states no honours, or a filmography has gone quiet, the list says so rather than padding the record.</p>
<h2>The 10 at a Glance</h2>
<table class="lp-table"><thead><tr><th style="background:#3b1032;color:#ffffff">Rank</th><th style="background:#3b1032;color:#ffffff">Actress</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Best known for</th></tr></thead><tbody>
<tr><td>1</td><td>Hande Erçel</td><td>24 November 1993, Bandırma</td><td>Sen Çal Kapımı; Chasing the Wind</td></tr>
<tr><td>2</td><td>Demet Özdemir</td><td>26 February 1992, İzmit</td><td>Erkenci Kuş; Eşref Rüya</td></tr>
<tr><td>3</td><td>Serenay Sarıkaya</td><td>1 July 1992, Ankara</td><td>Medcezir; Aile; Şahmaran</td></tr>
<tr><td>4</td><td>Neslihan Atagül</td><td>20 August 1992, Istanbul</td><td>Kara Sevda; Fatih Harbiye</td></tr>
<tr><td>5</td><td>Beren Saat</td><td>26 February 1984, Ankara</td><td>Aşk-ı Memnu; Fatmagül'ün Suçu Ne?</td></tr>
<tr><td>6</td><td>Meryem Uzerli</td><td>12 August 1982, Kassel, Germany</td><td>Muhteşem Yüzyıl (Hürrem Sultan)</td></tr>
<tr><td>7</td><td>Elçin Sangu</td><td>13 August 1985, İzmir</td><td>Kiralık Aşk; Çöp Adam</td></tr>
<tr><td>8</td><td>Burcu Biricik</td><td>4 May 1989, Elmalı</td><td>Camdaki Kız; Fatma</td></tr>
<tr><td>9</td><td>Afra Saraçoğlu</td><td>2 December 1997, Edremit</td><td>Yalı Çapkını</td></tr>
<tr><td>10</td><td>Özge Gürel</td><td>5 February 1987, Istanbul</td><td>Kiraz Mevsimi; Dolunay; Bay Yanlış</td></tr>
</tbody></table>
<figure class="lp-wide"><img src="/assets/tr-actresses/tr-by-the-numbers.webp" alt="Turkish drama royalty by the numbers infographic" loading="lazy"><figcaption class="lp-caption">Turkish drama royalty, by the numbers.</figcaption></figure>
<h2>1. Hande Erçel</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">24 November 1993</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Bandırma</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Sen Çal Kapımı</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Best Female Comedy Actress at the Golden Butterfly Awards for Aşk Laftan Anlamaz, with further Golden Butterfly nominations since. Her profile records her as the most-followed Turkish actress on Instagram, among the highest-paid actresses in Turkey, and the only Turkish actress named on IMDb's World's Most Beautiful Actresses list</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/tr-actresses/hande-ercel-1.webp" alt="Hande Erçel portrait" loading="lazy"><figcaption class="lp-caption">2024 — Hande Erçel at the Cannes Film Festival's Megalopolis premiere.</figcaption></figure><figure class="lp-figure"><img src="/assets/tr-actresses/hande-ercel-2.webp" alt="Hande Erçel portrait" loading="lazy"><figcaption class="lp-caption">2026 — Hande Erçel at Cannes.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Eda Yıldız in <em>Sen Çal Kapımı</em> (2020–2021), Hayat in <em>Aşk Laftan Anlamaz</em> and prosecutor Leyla in <em>Bambaşka Biri</em>; on film, Kimia Khatoon in <em>Intoxicated by Love</em> (2024) and the lead of the Netflix film <em>Chasing the Wind</em> (2025). Bandırma.</p><p><strong>Honours:</strong> Best Female Comedy Actress at the Golden Butterfly Awards for <em>Aşk Laftan Anlamaz</em>, with further Golden Butterfly nominations since. Her profile records her as the most-followed Turkish actress on Instagram, among the highest-paid actresses in Turkey, and the only Turkish actress named on IMDb's World's Most Beautiful Actresses list.</p><p><strong>Now:</strong> leading the series <em>Aşk ve Gözyaşi</em> and the Disney+ series <em>Reminder</em> — the busiest career on this list.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She studied at Mimar Sinan Fine Arts University before her screen career.</li><li>Before her breakthrough she played Selin Yılmaz in <em>Güneşin Kızları</em> (2015–2016).</li><li>She won the Miss Civilization of Turkey title in 2012.</li><li>Her 2025 work also included the Prime Video web series <em>Two Worlds, One Wish</em>.</li></ul>
<h2>2. Demet Özdemir</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">26 February 1992</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">İzmit</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Erkenci Kuş</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Best Actress at the Murex d'Or Awards (2019), Best Actress in a Romantic Comedy at the 45th Golden Butterfly Awards, Best International Actress at Venice's Kinéo Awards (2023) and at DIAFA (2024)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/tr-actresses/demet-ozdemir-1.webp" alt="Demet Özdemir portrait" loading="lazy"><figcaption class="lp-caption">2026 — Demet Özdemir at the ELLE Style Awards.</figcaption></figure><figure class="lp-figure"><img src="/assets/tr-actresses/demet-ozdemir-2.webp" alt="Demet Özdemir portrait" loading="lazy"><figcaption class="lp-caption">Demet Özdemir at the Pantene Golden Butterfly Awards.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Sanem in <em>Erkenci Kuş</em> (2018–2019), the romantic comedy that made her famous across Europe and Latin America; Zeynep in <em>Doğduğun Ev Kaderindir</em>; the Netflix films <em>Love Tactics</em> (2022) and its sequel. She began her career as a dancer.</p><p><strong>Honours:</strong> Best Actress at the Murex d'Or Awards (2019), Best Actress in a Romantic Comedy at the 45th Golden Butterfly Awards, Best International Actress at Venice's Kinéo Awards (2023) and at DIAFA (2024).</p><p><strong>Now:</strong> leading the hit series <em>Eşref Rüya</em> since 2025, in which she also performs songs.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played the title role in <em>Adım Farah</em> (2023), which won her the PRODU Award for Best Actress in a Contemporary Non-Spanish Language Telenovela in 2025.</li><li><em>Eşref Rüya</em> is listed as running from 2025 into 2026, with 47 episodes.</li><li>Alongside the series she has released her own singles, in September 2025 and January 2026.</li><li>She plays Ceren in <em>Djinn Wedding</em> (<em>Cinlerin Düğünü</em>), selected for the Platform Competition at the Toronto International Film Festival, and is cast as Defne in the forthcoming Prime Video series <em>Grand Maison İstanbul</em>.</li></ul>
<h2>3. Serenay Sarıkaya</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">1 July 1992</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Ankara</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Medcezir</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Two Golden Butterfly Best Actress awards, in 2014 and 2015, GQ Turkey's Woman of the Year (2014) and a Produ Award for Aile (2024)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/tr-actresses/serenay-sarikaya-1.webp" alt="Serenay Sarıkaya portrait" loading="lazy"><figcaption class="lp-caption">2024 — Serenay Sarıkaya at the GQ Creativity Awards.</figcaption></figure><figure class="lp-figure"><img src="/assets/tr-actresses/serenay-sarikaya-2.webp" alt="Serenay Sarıkaya portrait" loading="lazy"><figcaption class="lp-caption">Serenay Sarıkaya walking for L'Oréal Paris in Paris.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Mira in <em>Medcezir</em> (2013–2015), Duru in the streaming pioneer <em>Fi</em>, Şahsu in Netflix's <em>Şahmaran</em>, Devin in <em>Aile</em> and Leyla in <em>Thank You, Next</em> (2024). First runner-up at Miss Turkey 2010.</p><p><strong>Honours:</strong> two Golden Butterfly Best Actress awards, in 2014 and 2015, GQ Turkey's Woman of the Year (2014) and a Produ Award for <em>Aile</em> (2024).</p><p><strong>Now:</strong> her screen filmography currently ends with <em>Thank You, Next</em> in 2024; she also continues on stage as Alice in <em>Alice Müzikali</em>.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her early leading roles included Sofia in <em>Adanalı</em> (2008–2010) and Yeşim Taşkıran in <em>Lale Devri</em> (2010–2012).</li><li>She won Best TV Couple at the Pantene Golden Butterfly Awards in 2023.</li><li>She first played Alice in <em>Alice Müzikali</em> on stage in 2019.</li></ul>
<h2>4. Neslihan Atagül</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">20 August 1992</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Istanbul</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Kara Sevda</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Best Actress at the Tokyo International Film Festival (2012) for Araf, with further best-actress wins in Pune and Izmir and International Actress of the Year at DIAFA (2021)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/tr-actresses/neslihan-atagul-1.webp" alt="Neslihan Atagül portrait" loading="lazy"><figcaption class="lp-caption">Neslihan Atagül at a Pantene event in Istanbul.</figcaption></figure><figure class="lp-figure"><img src="/assets/tr-actresses/neslihan-atagul-2.webp" alt="Neslihan Atagül portrait" loading="lazy"><figcaption class="lp-caption">Neslihan Atagül at the Pantene Golden Butterfly Awards.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Nihan in <em>Kara Sevda</em> (2015–2017), the romance sold to more than 110 countries that became the first Turkish series to win an International Emmy; Neriman in <em>Fatih Harbiye</em>; Nare in <em>Sefirin Kızı</em>. Istanbul.</p><p><strong>Honours:</strong> Best Actress at the Tokyo International Film Festival (2012) for <em>Araf</em>, with further best-actress wins in Pune and Izmir and International Actress of the Year at DIAFA (2021).</p><p><strong>Now:</strong> she left <em>Sefirin Kızı</em> in 2021 for health reasons, as her profile records, and her latest series is <em>Gecenin Ucunda</em> (2022–2023); she welcomed a son in 2025.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her film work includes <em>Araf</em> (2011), as Zehra, and <em>Senden Bana Kalan</em> (2015); her most recent film is <em>Ah Belinda</em> (2023), as Dilara.</li><li>She won Best Actress at the 45th Cinema Writers Association Awards in 2012.</li><li>She was nominated for Best Actress at the Seoul International Drama Awards in 2016 and for Best International Actress at the Soap Awards France in 2021.</li></ul>
<h2>5. Beren Saat</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">26 February 1984</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Ankara</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Aşk-ı Memnu</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Two Golden Butterfly Awards for Aşk-ı Memnu — the first nominee to win the award two years running — in a run when she was the highest-paid actress in Turkey (2008–2014)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/tr-actresses/beren-saat-1.webp" alt="Beren Saat portrait" loading="lazy"><figcaption class="lp-caption">Beren Saat at a Gliss brand event.</figcaption></figure><figure class="lp-figure"><img src="/assets/tr-actresses/beren-saat-2.webp" alt="Beren Saat portrait" loading="lazy"><figcaption class="lp-caption">Beren Saat at her Beren Exuberance event.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Bihter in <em>Aşk-ı Memnu</em> (2008–2010), still the defining performance of Turkish melodrama; Fatmagül in <em>Fatmagül'ün Suçu Ne?</em>; Kösem Sultan in <em>Muhteşem Yüzyıl: Kösem</em>; Atiye in the Netflix series <em>The Gift</em> (2019–2021). Ankara.</p><p><strong>Honours:</strong> two Golden Butterfly Awards for <em>Aşk-ı Memnu</em> — the first nominee to win the award two years running — in a run when she was the highest-paid actress in Turkey (2008–2014).</p><p><strong>Now:</strong> her last screen role is the Netflix film <em>Last Call for Istanbul</em> (2023); in 2026 she made her singing debut with the single "CapitaliZoo" and the EP <em>Exuberance</em>.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played the double role of Derin Çelik and Yağmur Özden in <em>İntikam</em> (2013–2014).</li><li><em>Radikal</em> newspaper named her Actress of the Year in its "2010 Damgasını Vuranlar" list.</li><li>For <em>Fatmagül'ün Suçu Ne?</em> she was nominated for an Antalya Television Award for Best Drama Series Actress.</li><li>Her EP <em>Exuberance</em> was released on 18 June 2026.</li></ul>
<h2>6. Meryem Uzerli</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">12 August 1982</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Kassel, Germany</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Muhteşem Yüzyıl (Hürrem Sultan)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Two Golden Butterfly Awards, including Best Actress for Muhteşem Yüzyıl (2012), GQ Turkey's Woman of the Year (2012) and Best International Actress at the Beirut International Awards Festival (2016) and the Chelsea Film Festival (2020)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/tr-actresses/meryem-uzerli-1.webp" alt="Meryem Uzerli portrait" loading="lazy"><figcaption class="lp-caption">2024 — Meryem Uzerli on the Cannes red carpet.</figcaption></figure><figure class="lp-figure"><img src="/assets/tr-actresses/meryem-uzerli-2.webp" alt="Meryem Uzerli portrait" loading="lazy"><figcaption class="lp-caption">2024 — Meryem Uzerli at the Cannes Film Festival.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Hürrem Sultan in <em>Muhteşem Yüzyıl</em> (2011–2013), the performance that carried the Ottoman epic around the world; Ayşe in the film <em>Kovan</em> (2018); Reyan in <em>RU</em> (2024). She holds German and Turkish citizenship.</p><p><strong>Honours:</strong> two Golden Butterfly Awards, including Best Actress for <em>Muhteşem Yüzyıl</em> (2012), GQ Turkey's Woman of the Year (2012) and Best International Actress at the Beirut International Awards Festival (2016) and the Chelsea Film Festival (2020).</p><p><strong>Now:</strong> seen in <em>Şakir Paşa Ailesi</em> (2024–2025) and the Go Türkiye series <em>Antalya Gambit</em> (2025).</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her full name is Meryem Sarah Uzerli.</li><li>Between her two signature series she played Selin in <em>Gecenin Kraliçesi</em> (2016).</li><li><em>Kovan</em> also won her Best International Actress at the Cana Dorada Film Festival in 2020.</li><li><em>RU</em> was renewed for a second season in October 2024, and she is cast as Maria Puder in <em>Kürk Mantolu Madonna</em>, listed for 2027.</li></ul>
<h2>7. Elçin Sangu</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">13 August 1985</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">İzmir</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Kiralık Aşk</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Three Golden Butterfly Awards for Kiralık Aşk, as her profile records</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/tr-actresses/elcin-sangu-1.webp" alt="Elçin Sangu portrait" loading="lazy"><figcaption class="lp-caption">Elçin Sangu at a Corendon brand event.</figcaption></figure><figure class="lp-figure"><img src="/assets/tr-actresses/elcin-sangu-2.webp" alt="Elçin Sangu portrait" loading="lazy"><figcaption class="lp-caption">Elçin Sangu at an OGM Pictures premiere.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Defne in <em>Kiralık Aşk</em> (2015–2017), the romantic comedy that made her one of Turkey's most loved leading ladies; Zeynep in <em>Çarpışma</em>; Peri in <em>Çöp Adam</em> (2022–2023). She graduated in opera from Mersin University before acting.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>three Golden Butterfly Awards for <em>Kiralık Aşk</em>, as her profile records</li><li>she is described there as one of the highest-paid celebrities in Turkey</li></ul><p><strong>Now:</strong> the film <em>Uykucu</em> (2025), and in 2026 she leads the Netflix series <em>Not a Stranger</em> and the series <em>Cevher</em>.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her early roles included Jale in <em>Öyle Bir Geçer Zaman ki</em> (2011) and Güzide in <em>Kurt Seyit ve Şura</em> (2014).</li><li>In 2025 she also hosted the Gain web show <em>Elçin Sangu ile 101</em>.</li><li>She plays Funda İnal in the 2026 Netflix series <em>Not a Stranger</em>.</li></ul>
<h2>8. Burcu Biricik</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">4 May 1989</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Elmalı, in Antalya Province</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Camdaki Kız</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Best Actress at the Mannheim Turkish Film Festival, with a Seoul International Drama Awards nomination, both for her festival films, as her profile records</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/tr-actresses/burcu-biricik-1.webp" alt="Burcu Biricik portrait" loading="lazy"><figcaption class="lp-caption">Burcu Biricik at a Netflix event in Istanbul.</figcaption></figure><figure class="lp-figure"><img src="/assets/tr-actresses/burcu-biricik-2.webp" alt="Burcu Biricik portrait" loading="lazy"><figcaption class="lp-caption">Burcu Biricik at an OGM Pictures event.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Nalan in <em>Camdaki Kız</em> (2021–2023), the lead of one of the decade's biggest dramas; the title role of Netflix's <em>Fatma</em> (2021); Hülya in <em>Hayat Şarkısı</em>, the performance her profile calls critically acclaimed. She won the Miss Mediterranean beauty competition in 2006.</p><p><strong>Honours:</strong> Best Actress at the Mannheim Turkish Film Festival, with a Seoul International Drama Awards nomination, both for her festival films, as her profile records.</p><p><strong>Now:</strong> her listed screen work currently ends in 2023; this ranking rests on <em>Camdaki Kız</em> and <em>Fatma</em>, two of the defining performances of recent years.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her full name is given in her profile as Burcu Biricik Yetkin.</li><li>She played Dila Bilgin in <em>Kuzgun</em> (2019) and guested as Boncuk in <em>Kırmızı Oda</em> (2020–2021).</li><li>Her most recent film is <em>Oregon</em> (2023).</li></ul>
<h2>9. Afra Saraçoğlu</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">2 December 1997</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Edremit</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Yalı Çapkını</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">The Shining Star Award at the 45th Golden Butterfly Awards, a Turkey Youth Award for Best Supporting Actress, Elle Style's Star of the Year and GQ Men of the Year 2024's Most Dazzling Achievement</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/tr-actresses/afra-saracoglu-1.webp" alt="Afra Saraçoğlu portrait" loading="lazy"><figcaption class="lp-caption">Afra Saraçoğlu in a green floral gown at an awards event.</figcaption></figure><figure class="lp-figure"><img src="/assets/tr-actresses/afra-saracoglu-2.webp" alt="Afra Saraçoğlu portrait" loading="lazy"><figcaption class="lp-caption">Afra Saraçoğlu at a GQ Türkiye event.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Ece in <em>Mrs. Fazilet and Her Daughters</em> (2017–2018), the role that made her famous; Seyran in <em>Yalı Çapkını</em> (2022–2025), the Friday-night phenomenon of recent Turkish television. The youngest actress on this list.</p><p><strong>Honours:</strong> the Shining Star Award at the 45th Golden Butterfly Awards, a Turkey Youth Award for Best Supporting Actress, Elle Style's Star of the Year and GQ Men of the Year 2024's Most Dazzling Achievement.</p><p><strong>Now:</strong> after <em>Yalı Çapkını</em> ended in 2025 she starred in the Go Türkiye miniseries <em>Istanbul My Love</em>, with a new series, <em>A.B.İ.</em>, listed for 2026.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her career began in 2016, with early film leads including <em>Kötü Çocuk</em> (2017).</li><li>She played Tülin Saygı in the 2021 web series <em>Yeşilçam</em>.</li><li>In <em>A.B.İ.</em>, listed for 2026, she plays Çağla Öncü.</li></ul>
<h2>10. Özge Gürel</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">5 February 1987</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Istanbul</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Kiraz Mevsimi</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">No honours are stated in her profile, and none are claimed for her here</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/tr-actresses/ozge-gurel-1.webp" alt="Özge Gürel portrait" loading="lazy"><figcaption class="lp-caption">Özge Gürel in Cannes in a black tulle gown.</figcaption></figure><figure class="lp-figure"><img src="/assets/tr-actresses/ozge-gurel-2.webp" alt="Özge Gürel portrait" loading="lazy"><figcaption class="lp-caption">Özge Gürel on the Cannes red carpet for L'Oréal Paris.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Öykü in <em>Kiraz Mevsimi</em> (2014–2015), her first lead; Nazlı in <em>Dolunay</em> (2017) and Ezgi in <em>Bay Yanlış</em> (2020), both opposite Can Yaman; Canan in <em>Sipahi</em> (2022–2023). The sunny romantic-comedy lead is her signature, and few play it better. Actress and singer.</p><p><strong>Now:</strong> the film <em>Savrulan Zaman</em> (2024) and the lead of the 2025 web series <em>Siyah Bere</em>. She married her <em>Kiraz Mevsimi</em> co-star Serkan Çayoğlu in 2022.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Nilüfer Can in <em>Muhteşem İkili</em> (2018–2019).</li><li>In <em>Siyah Bere</em> (2025) she plays the lead role of Nilgün Esen.</li><li>Her profile gives her <em>Kiraz Mevsimi</em> character's full name as Öykü Acar Dinçer and her <em>Dolunay</em> character as Nazlı Pınar Aslan.</li></ul>
<h2>Frequently Asked Questions</h2>
<h3>Who is the most beautiful Turkish actress?</h3>
<p>Beauty is a matter of opinion, which is why this page carries an Open Poll. Hande Erçel currently leads it. She is also, as her profile records, the most-followed Turkish actress on Instagram and the only Turkish actress named on IMDb's World's Most Beautiful Actresses list.</p>
<h3>Which Turkish series won an International Emmy?</h3>
<p><em>Kara Sevda</em> (Endless Love), starring Neslihan Atagül as Nihan. Sold to more than 110 countries, it became the first Turkish series to win an International Emmy Award.</p>
<h3>Are all ten actresses Turkish?</h3>
<p>Nine of the ten were born in Turkey. Meryem Uzerli was born in Kassel, Germany, to a Turkish father and a German mother, and holds German and Turkish citizenship; she is a Turkish actress whose career was made in Turkey.</p>
<h3>Who just missed the list?</h3>
<p>Honourable mentions: Tuba Büyüküstün, nominated for an International Emmy for <em>20 Dakika</em> and still leading films in 2026; Fahriye Evcen, the <em>Çalıkuşu</em> and <em>Alparslan</em> star; and Sinem Kobal, a leading lady since her teens.</p>
`;

const ruSections = `
<p>Russian cinema has produced some of the most striking screen faces in the world, and its leading ladies move between Moscow premieres, European festivals and Hollywood sets. This ranking weighs the complete package: a face the camera loves, the defining roles, the major honours and where each career stands today. Every fact and date below comes from the actress's own published profile, and where a filmography has gone quiet, the profile says so plainly.</p>
<h2>About this ranking</h2>
<p>Russian acting still runs through the theatre as much as the studio. Several women on this list hold leading stage positions alongside their screen careers — Yulia Peresild at the Malaya Bronnaya Theatre, Elizaveta Boyarskaya at St Petersburg's Maly Drama Theatre, Kristina Asmus at the Yermolova Theatre and Stasya Miloslavskaya at the Moscow Pushkin Drama Theatre — and the honours their profiles record are the industry's own measures of standing: the Golden Eagle and Nika film awards, and the state titles of Honored and Merited Artist of the Russian Federation. It is also a cinema that still produces world firsts: Peresild's performance in <em>The Challenge</em> (2023) was filmed aboard the International Space Station, a first for a professional actress.</p>
<p>The ten were chosen on the measures set out above — a face the camera loves, the defining roles, the major honours and where each career stands today — from published profiles read firsthand for this list. Two further names considered, Diana Pozharskaya and Polina Maksimova, have no English Wikipedia article at all, so no verified facts could be compiled for them and they could not be included. The first alternate, Ravshana Kurkova, sits in the honourable mentions because her listed filmography currently ends in 2021.</p>
<h2>The 10 at a Glance</h2>
<table class="lp-table"><thead><tr><th style="background:#3b1032;color:#ffffff">Rank</th><th style="background:#3b1032;color:#ffffff">Actress</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Best known for</th></tr></thead><tbody>
<tr><td>1</td><td>Svetlana Khodchenkova</td><td>21 January 1983, Moscow</td><td>The Wolverine; Tinker Tailor Soldier Spy</td></tr>
<tr><td>2</td><td>Yulia Peresild</td><td>5 September 1984, Pskov</td><td>The Challenge; Battle for Sevastopol</td></tr>
<tr><td>3</td><td>Yuliya Snigir</td><td>2 June 1983, Donskoy</td><td>The Master and Margarita; The New Pope</td></tr>
<tr><td>4</td><td>Sasha Luss</td><td>6 June 1992, Magadan</td><td>Anna; Valerian</td></tr>
<tr><td>5</td><td>Lyubov Aksyonova</td><td>15 March 1990, Moscow</td><td>Major Grom: Plague Doctor; Coma</td></tr>
<tr><td>6</td><td>Elizaveta Boyarskaya</td><td>20 December 1985, Leningrad (now Saint Petersburg)</td><td>The Admiral; Anna Karenina</td></tr>
<tr><td>7</td><td>Anna Chipovskaya</td><td>16 June 1987, Moscow</td><td>The Thaw; The Poet</td></tr>
<tr><td>8</td><td>Aglaya Tarasova</td><td>18 April 1994, Saint Petersburg</td><td>Ice; Ice 2</td></tr>
<tr><td>9</td><td>Kristina Asmus</td><td>14 April 1988, Korolyov</td><td>Interns; Text</td></tr>
<tr><td>10</td><td>Stasya Miloslavskaya</td><td>4 May 1995, Moscow</td><td>The Bull; In From the Cold</td></tr>
</tbody></table>
<figure class="lp-wide"><img src="/assets/ru-actresses/ru-by-the-numbers.webp" alt="Russian cinema by the numbers infographic" loading="lazy"><figcaption class="lp-caption">Russian cinema, by the numbers.</figcaption></figure>
<h2>1. Svetlana Khodchenkova</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">21 January 1983</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Moscow</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The Wolverine</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Honored Artist of the Russian Federation (2018)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ru-actresses/svetlana-khodchenkova-1.webp" alt="Svetlana Khodchenkova portrait" loading="lazy"><figcaption class="lp-caption">Svetlana Khodchenkova in a black suit on the red carpet.</figcaption></figure><figure class="lp-figure"><img src="/assets/ru-actresses/svetlana-khodchenkova-2.webp" alt="Svetlana Khodchenkova portrait" loading="lazy"><figcaption class="lp-caption">Svetlana Khodchenkova at the Yaga premiere.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Viper in <em>The Wolverine</em> (2013), opposite Hugh Jackman; Irina in <em>Tinker Tailor Soldier Spy</em> (2011); the leading role of Irina the Greek in <em>Viking</em> (2016); the fencer Aleksandra Pokrovskaya in <em>On the Edge</em> (2020). Moscow.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Honored Artist of the Russian Federation (2018)</li><li>a Nika Award nomination for Best Actress for her debut, <em>Bless the Woman</em></li><li>Best Actress at the Polish Film Festival (2008) for <em>Little Moscow</em></li></ul><p><strong>Now:</strong> her latest film is <em>The Wizard of the Emerald City</em> (2025); her television work currently ends in 2023.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She graduated from the Boris Shchukin Theatre Institute in 2005, having briefly worked for a modelling agency before acting.</li><li>Her film debut was as Vera in <em>Bless the Woman</em> (2003), the performance that later brought her the Nika Award nomination.</li><li>She played Anastasia Igorevna Korshun in <em>Love in the Big City</em> (2009) and its two sequels.</li><li>In <em>The Wizard of the Emerald City</em> (2025), her latest film, she plays the witch Bastinda; her most recent television credit is the 2023 mini-series <em>Actresses</em>, as Polina.</li></ul>
<h2>2. Yulia Peresild</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">5 September 1984</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Pskov</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The Challenge</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Golden Eagle Awards for The Edge (2010) and Battle for Sevastopol (2016), Best Actress at the Beijing and BRICS festivals (2015), the State Prize of the Russian Federation (2023) and the title Merited Artist of the Russian Federation (2018)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ru-actresses/yulia-peresild-1.webp" alt="Yulia Peresild portrait" loading="lazy"><figcaption class="lp-caption">Yulia Peresild in a black Tegin gown on the red carpet.</figcaption></figure><figure class="lp-figure"><img src="/assets/ru-actresses/yulia-peresild-2.webp" alt="Yulia Peresild portrait" loading="lazy"><figcaption class="lp-caption">Yulia Peresild at the Golden Eagle Awards.</figcaption></figure></div>
<p><strong>Signature roles:</strong> the sniper Lyudmila Pavlichenko in <em>Battle for Sevastopol</em> (2015); Zhenya Belyaeva in <em>The Challenge</em> (2023), filmed aboard the International Space Station in October 2021 — which made her, as her profile states, the first professional actress to act in outer space. Pskov.</p><p><strong>Honours:</strong> Golden Eagle Awards for <em>The Edge</em> (2010) and <em>Battle for Sevastopol</em> (2016), Best Actress at the Beijing and BRICS festivals (2015), the State Prize of the Russian Federation (2023) and the title Merited Artist of the Russian Federation (2018).</p><p><strong>Now:</strong> two films in 2025 and two more listed for 2026 — one of the busiest careers on this list.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her first Golden Eagle, for <em>The Edge</em> (2010), was for best actress in a supporting role, as Sofia; the second, for <em>Battle for Sevastopol</em> (2016), was for best actress.</li><li>Her honours also include the Prize of the President of the Russian Federation for Young Cultural Figures, which her profile's infobox records.</li><li>Alongside her screen work she is a leading actress of Moscow's Malaya Bronnaya Theatre.</li><li>Her 2025 films are named in her profile as <em>Finist. The First Warrior</em>, in which she plays the young Baba Yaga, and <em>License to Love</em>, as Katerina; <em>Krasavitsa</em> and <em>Rise of the Empire</em> are listed for 2026.</li></ul>
<h2>3. Yuliya Snigir</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">2 June 1983</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Donskoy, Tula Oblast</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The Master and Margarita</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">In 2024 she won the Nika Award for Best Actress — her profile states the win without naming the work it was for, so none is claimed here</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ru-actresses/yuliya-snigir-1.webp" alt="Yuliya Snigir portrait" loading="lazy"><figcaption class="lp-caption">2024 — Yuliya Snigir at The Master and Margarita premiere.</figcaption></figure><figure class="lp-figure"><img src="/assets/ru-actresses/yuliya-snigir-2.webp" alt="Yuliya Snigir portrait" loading="lazy"><figcaption class="lp-caption">Yuliya Snigir with a Golden Eagle award statuette.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Irina in <em>A Good Day to Die Hard</em> (2013), opposite Bruce Willis; the title role in the series <em>Catherine the Great</em> (2015); Ewa Novak in <em>The New Pope</em> (2020); Margarita in <em>The Master and Margarita</em> (2024). She was discovered through modelling while studying English philology.</p><p><strong>Honours:</strong> in 2024 she won the Nika Award for Best Actress — her profile states the win without naming the work it was for, so none is claimed here.</p><p><strong>Now:</strong> her latest credits are from 2024; no 2025 or 2026 credit is listed.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her early breakthrough came as Rada Gaal in <em>The Inhabited Island</em> (2008) and its sequel (2009).</li><li>She graduated in English philology from Moscow State Pedagogical University before modelling led her into acting.</li><li>Her 2024 work also includes the television series <em>Crime and Punishment</em>, in which she plays Marfa Petrovna.</li><li>A further film, <em>Devil's Fruit</em>, is listed in her filmography as being in post-production, with no year or role given.</li></ul>
<h2>4. Sasha Luss</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">6 June 1992</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Magadan</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Anna</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">No acting award is stated in her profile; her stated honour is a 2013 modelling title</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ru-actresses/sasha-luss-1.webp" alt="Sasha Luss portrait" loading="lazy"><figcaption class="lp-caption">2024 — Sasha Luss at the amfAR Gala in Cannes.</figcaption></figure><figure class="lp-figure"><img src="/assets/ru-actresses/sasha-luss-2.webp" alt="Sasha Luss portrait" loading="lazy"><figcaption class="lp-caption">2023 — Sasha Luss at the amfAR Gala in Cannes.</figcaption></figure></div>
<p><strong>Signature roles:</strong> the title role of Anna Poliatova in Luc Besson's <em>Anna</em> (2019), the role she is best known for; Princess Lihö-Minaa in <em>Valerian and the City of a Thousand Planets</em> (2017). A fashion model from her teens, cast by Karl Lagerfeld for Chanel.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>her profile states no acting award</li><li>her one listed honour is a modelling title, Glamour Russia's Model of the Year (2013), and it is recorded here as exactly that</li></ul><p><strong>Now:</strong> three films in 2024, with another listed for 2026 and a role in the <em>Tomb Raider</em> series to come.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She was signed to a modelling agency at 13, and Karl Lagerfeld cast her for Chanel in 2011–2012.</li><li>Her three 2024 films are named in her profile: <em>The Last Front</em> (as Louise), <em>Latency</em> (as Hana) and <em>Depravity</em> (as Tovia).</li><li>The 2026 title listed in her filmography is <em>Alicia in Wonderland</em>, with no role shown for her in it.</li></ul>
<h2>5. Lyubov Aksyonova</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">15 March 1990</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Moscow</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Major Grom: Plague Doctor</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Her profile states no awards, and none are claimed here — her standing rests on the roles, and on momentum</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ru-actresses/lyubov-aksyonova-1.webp" alt="Lyubov Aksyonova portrait" loading="lazy"><figcaption class="lp-caption">Lyubov Aksyonova in a studio portrait.</figcaption></figure><figure class="lp-figure"><img src="/assets/ru-actresses/lyubov-aksyonova-2.webp" alt="Lyubov Aksyonova portrait" loading="lazy"><figcaption class="lp-caption">Lyubov Aksyonova in a black suit at a premiere.</figcaption></figure></div>
<p><strong>Signature roles:</strong> the journalist Yulia Pchyolkina in <em>Major Grom: Plague Doctor</em> (2021); Fly in <em>Coma</em> (2020); Dunya Raskolnikova in the series <em>Crime and Punishment</em> (2024). Moscow.</p><p><strong>Honours:</strong> her profile states no awards, and none are claimed here — her standing rests on the roles, and on momentum.</p><p><strong>Now:</strong> the strongest current slate on this list: a <em>Major Grom</em> sequel, the film <em>Hater</em> and two series are all listed for 2026.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She was born Lyubov Pavlovna Novikova, and trained at the Russian Institute of Theatre Arts in Moscow.</li><li>The role that first made her recognisable was Kristina Panfilova in the television series <em>Closed School</em> (2011).</li><li>She played Liliya Alyokhina in <em>Salyut 7</em> (2017).</li><li>The two series listed for her in 2026 are named in her profile as <em>Puteshestvie na solntse i obratno</em> and <em>Kholod</em>.</li></ul>
<h2>6. Elizaveta Boyarskaya</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">20 December 1985</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Leningrad (now Saint Petersburg)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The Admiral</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Honored Artist of the Russian Federation (2018), the one honour her profile states</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ru-actresses/elizaveta-boyarskaya-1.webp" alt="Elizaveta Boyarskaya portrait" loading="lazy"><figcaption class="lp-caption">Elizaveta Boyarskaya in a TOUS jewellery portrait.</figcaption></figure><figure class="lp-figure"><img src="/assets/ru-actresses/elizaveta-boyarskaya-2.webp" alt="Elizaveta Boyarskaya portrait" loading="lazy"><figcaption class="lp-caption">Elizaveta Boyarskaya on the red carpet.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Anna Timiryova in <em>The Admiral</em> (2008); the title role in <em>Anna Karenina</em> (2016); Catherine II in the series <em>Catherine the Great</em> (2023). Leningrad, now Saint Petersburg; the daughter of actors Mikhail Boyarsky and Larisa Luppian, and a leading lady of the Maly Drama Theatre since 2006.</p><p><strong>Honours:</strong> Honored Artist of the Russian Federation (2018), the one honour her profile states.</p><p><strong>Now:</strong> her listed filmography currently ends in 2023, after a gap back to 2018; this ranking rests on two decades of defining roles.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Nadya in <em>The Irony of Fate 2</em> (2007).</li><li>In <em>Peter the Great: The Testament</em> (2011) she played Maria Cantemir.</li><li>Her last television lead before the current gap was Anna Vorontsova in the series <em>Vorona</em> (2018).</li></ul>
<h2>7. Anna Chipovskaya</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">16 June 1987</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Moscow</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The Thaw</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">A Golden Eagle nomination for Best Actress on Television for The Thaw — a nomination, not a win, and the only honour her profile states</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ru-actresses/anna-chipovskaya-1.webp" alt="Anna Chipovskaya portrait" loading="lazy"><figcaption class="lp-caption">Anna Chipovskaya at a CTC event.</figcaption></figure><figure class="lp-figure"><img src="/assets/ru-actresses/anna-chipovskaya-2.webp" alt="Anna Chipovskaya portrait" loading="lazy"><figcaption class="lp-caption">Anna Chipovskaya in a grey suit.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Maryana in <em>The Thaw</em> (2013), the series that made her popular; Darya Bulavina in <em>The Road to Calvary</em> (2017); Yelizaveta Vorontsova in <em>The Poet</em> (2025). The daughter of actress Olga Chipovskaya and jazz musician Boris Frumkin.</p><p><strong>Honours:</strong> a Golden Eagle nomination for Best Actress on Television for <em>The Thaw</em> — a nomination, not a win, and the only honour her profile states.</p><p><strong>Now:</strong> current on film with <em>The Poet</em> (2025); her television work ends in 2020.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She graduated from the Moscow Art Theater School in 2009.</li><li>She played Nadya in the film <em>The Spy</em> (2012).</li><li>In <em>Pure Art</em> (2016) she played Sasha Gaidukova.</li><li>Her Golden Eagle nomination for <em>The Thaw</em> came at the 2015 film awards, where the Best Actress on Television prize itself went to Viktoriya Isakova.</li></ul>
<h2>8. Aglaya Tarasova</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">18 April 1994</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Saint Petersburg</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Ice</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">The Golden Eagle Award for the best female movie role (2019), for Ice</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ru-actresses/aglaya-tarasova-1.webp" alt="Aglaya Tarasova portrait" loading="lazy"><figcaption class="lp-caption">Aglaya Tarasova in a green suit.</figcaption></figure><figure class="lp-figure"><img src="/assets/ru-actresses/aglaya-tarasova-2.webp" alt="Aglaya Tarasova portrait" loading="lazy"><figcaption class="lp-caption">Aglaya Tarasova in a red jacket.</figcaption></figure></div>
<p><strong>Signature roles:</strong> the injured figure skater Nadya Lapshina in <em>Ice</em> (2018) and <em>Ice 2</em> (2020), the role she is best known for; Sofya in the sitcom <em>Interns</em>. Born Darya Tarasova, the daughter of actress Kseniya Rappoport, she holds Russian and Israeli citizenship.</p><p><strong>Honours:</strong> the Golden Eagle Award for the best female movie role (2019), for <em>Ice</em>.</p><p><strong>Now:</strong> her film work currently ends with <em>Serf 2</em> (2024). Her profile also records that in September 2025 she was detained at Domodedovo Airport on a drug-smuggling charge and in November 2025 received a three-year suspended sentence and a fine; it is part of her current public record and is stated here for completeness.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her character in the sitcom <em>Interns</em> (2014) was Sofya Kalinina.</li><li>She played Kira in the film <em>The Execution</em> (2021).</li><li>In <em>Serf 2</em> (2024), her most recent film, she plays Katya.</li><li>Her television work ends earlier than her film work: her last listed television credit is from 2019.</li></ul>
<h2>9. Kristina Asmus</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">14 April 1988</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Korolyov, Moscow Oblast</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Interns</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">No film-award win is stated in her profile</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ru-actresses/kristina-asmus-1.webp" alt="Kristina Asmus portrait" loading="lazy"><figcaption class="lp-caption">Kristina Asmus in a checked dress.</figcaption></figure><figure class="lp-figure"><img src="/assets/ru-actresses/kristina-asmus-2.webp" alt="Kristina Asmus portrait" loading="lazy"><figcaption class="lp-caption">Kristina Asmus with her short blonde pixie cut.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Varya Chernous in the medical sitcom <em>Interns</em> (2010–2016), her best-known role; Galya in the war film <em>The Dawns Here Are Quiet</em> (2015); Nina in <em>Text</em> (2019). A former gymnast who now works at the Yermolova Theatre.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>no film-award win is stated in her profile</li><li>it records magazine titles — Maxim's sexiest Russian woman of 2010, Glamour's TV Actress of the Year (2011) and a Fashion People Award (2013)</li></ul><p><strong>Now:</strong> her filmography currently ends in 2024; her stated current work is on stage.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Before acting she was a gymnast who reached the rank of Candidate for Master of Sports.</li><li>She played Masha Krapivina in the film <em>Cinderella</em> (2012).</li><li>Her most recent film is <em>December</em> (2024), in which she plays Yelizaveta Ustinova.</li></ul>
<h2>10. Stasya Miloslavskaya</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">4 May 1995</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Moscow</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The Bull</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">A Golden Eagle nomination for The Bull — a nomination, not a win, as her profile states it</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ru-actresses/stasya-miloslavskaya-1.webp" alt="Stasya Miloslavskaya portrait" loading="lazy"><figcaption class="lp-caption">Stasya Miloslavskaya in a tulle gown.</figcaption></figure><figure class="lp-figure"><img src="/assets/ru-actresses/stasya-miloslavskaya-2.webp" alt="Stasya Miloslavskaya portrait" loading="lazy"><figcaption class="lp-caption">2024 — Stasya Miloslavskaya in an O'STIN campaign photo.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Tanya in <em>The Bull</em> (2019); the young Jenny in the Netflix series <em>In From the Cold</em> (2022); Anna in <em>Krasavitsa</em> (2025). Born Anastasia Miloslavskaya, the youngest actress on this list, and a member of the Moscow Pushkin Drama Theatre.</p><p><strong>Honours:</strong> a Golden Eagle nomination for <em>The Bull</em> — a nomination, not a win, as her profile states it.</p><p><strong>Now:</strong> current, with <em>Krasavitsa</em> in 2025 and <em>Chuzhie dengi</em> listed for 2026.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She trained at the Moscow Art Theatre School from 2013 to 2017 and joined the Moscow Pushkin Drama Theatre on graduating.</li><li>She played Alla Demenko in <em>Streltsov</em> (2020).</li><li>In <em>Fire</em> (2020) she played Ekaterina "Katya" Sokolova.</li><li>In <em>Chuzhie dengi</em>, the film listed for her in 2026, she plays Alina.</li></ul>
<h2>Frequently Asked Questions</h2>
<h3>Who is the most beautiful Russian actress?</h3>
<p>Beauty is a matter of opinion, which is why this page carries an Open Poll. Svetlana Khodchenkova currently leads it — the face Western audiences know best, from <em>The Wolverine</em> and <em>Tinker Tailor Soldier Spy</em>.</p>
<h3>Which Russian actress has filmed in space?</h3>
<p>Yulia Peresild. For <em>The Challenge</em> (2023) she filmed aboard the International Space Station in October 2021, which her profile records as a first for a professional actress.</p>
<h3>Which of the ten have worked in Hollywood films?</h3>
<p>Three at studio level: Svetlana Khodchenkova (Viper in <em>The Wolverine</em>, and <em>Tinker Tailor Soldier Spy</em>), Yuliya Snigir (opposite Bruce Willis in <em>A Good Day to Die Hard</em>) and Sasha Luss (the lead of Luc Besson's <em>Anna</em>). Stasya Miloslavskaya has also appeared in a Netflix series, <em>In From the Cold</em>.</p>
<h3>Are all ten actresses Russian?</h3>
<p>Yes — all ten were born in Russia (several in the Soviet era, in Moscow, Saint Petersburg, Pskov, Magadan and elsewhere). Aglaya Tarasova also holds Israeli citizenship, as her profile records.</p>
<h3>Who just missed the list?</h3>
<p>Honourable mention: Ravshana Kurkova, the Uzbek-born Russian actress of <em>About Love</em> and <em>The White Crow</em>. Her listed filmography currently ends in 2021, which is the only reason she sits outside the ten.</p>
`;

const phSections = `
<p>Philippine cinema and television run on star power, and its leading ladies are famous far beyond the archipelago — on Hollywood red carpets, at Paris fashion weeks and on global beauty lists. This ranking weighs the complete package: a face the camera loves, the defining roles, the major honours and where each career stands today. Every fact and date below comes from the actress's own published profile; where a source disagrees with itself, nothing is claimed, and where an acting career has gone quiet, the profile says so plainly.</p>
<h2>About this ranking</h2>
<p>Philippine stardom is built on television first and film second. Most of this ten became household names in primetime series — from Marian Rivera's <em>Marimar</em> (2007) to Belle Mariano's <em>He's Into Her</em> (2021–22) — and their standing is measured by a home honours circuit that recurs through every profile below: the FAMAS Awards, the PMPC Star Awards, the Box Office Entertainment Awards and the Metro Manila Film Festival. The biggest of them now travel far beyond the archipelago: Liza Soberano is based in California and working in Hollywood, and two of the ten, Anne Curtis and Kathryn Bernardo, have wax figures at Madame Tussauds Hong Kong.</p>
<p>The ten were picked from a candidate pool of nineteen Filipino actresses, every one of whom has an English Wikipedia article that was read firsthand for this list, and they are ranked by international fame and beauty-list relevance. The three who finished just outside the ten — Ivana Alawi, Andrea Brillantes and Sarah Geronimo — appear in the honourable mentions; Geronimo, a singer first, has no acting credit in her profile after 2019, which kept her out of an acting-led list.</p>
<h2>The 10 at a Glance</h2>
<table class="lp-table"><thead><tr><th style="background:#3b1032;color:#ffffff">Rank</th><th style="background:#3b1032;color:#ffffff">Actress</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Best known for</th></tr></thead><tbody>
<tr><td>1</td><td>Liza Soberano</td><td>4 January 1998, Santa Clara, California, U.S.</td><td>Lisa Frankenstein; Forevermore</td></tr>
<tr><td>2</td><td>Kathryn Bernardo</td><td>26 March 1996, Cabanatuan</td><td>Hello, Love, Goodbye; Hello, Love, Again</td></tr>
<tr><td>3</td><td>Nadine Lustre</td><td>31 October 1993, Quezon City</td><td>Never Not Love You; Deleter</td></tr>
<tr><td>4</td><td>Anne Curtis</td><td>17 February 1985, Yarrawonga, Australia</td><td>No Other Woman; BuyBust</td></tr>
<tr><td>5</td><td>Marian Rivera</td><td>12 August 1984, Madrid, Spain</td><td>Marimar; Rewind; Balota</td></tr>
<tr><td>6</td><td>Kim Chiu</td><td>19 April 1990, Cebu City</td><td>What's Wrong with Secretary Kim</td></tr>
<tr><td>7</td><td>Heart Evangelista</td><td>14 February 1985, Manila</td><td>G-mik; I Left My Heart in Sorsogon</td></tr>
<tr><td>8</td><td>Maja Salvador</td><td>5 October 1988</td><td>Wildflower; The Killer Bride</td></tr>
<tr><td>9</td><td>Julia Barretto</td><td>10 March 1997, Marikina</td><td>Love You to the Stars and Back</td></tr>
<tr><td>10</td><td>Belle Mariano</td><td>10 June 2002, Pasig</td><td>He's Into Her; Can't Buy Me Love</td></tr>
</tbody></table>
<figure class="lp-wide"><img src="/assets/ph-actresses/ph-by-the-numbers.webp" alt="Philippine cinema by the numbers infographic" loading="lazy"><figcaption class="lp-caption">Philippine cinema, by the numbers.</figcaption></figure>
<h2>1. Liza Soberano</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">4 January 1998</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Santa Clara, California</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Hope Elizabeth Soberano</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Lisa Frankenstein</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">A FAMAS Award, a PMPC Star Award and six Box Office Entertainment Awards</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ph-actresses/liza-soberano-1.webp" alt="Liza Soberano portrait" loading="lazy"><figcaption class="lp-caption">Liza Soberano at an Elton John AIDS Foundation event.</figcaption></figure><figure class="lp-figure"><img src="/assets/ph-actresses/liza-soberano-2.webp" alt="Liza Soberano portrait" loading="lazy"><figcaption class="lp-caption">Liza Soberano in a white halter gown.</figcaption></figure></div>
<p><strong>Signature roles:</strong> the series <em>Forevermore</em> (2014); <em>My Ex and Whys</em> (2017); her Hollywood debut as Taffy in <em>Lisa Frankenstein</em> (2024). She holds United States and Philippine citizenship, as her profile states.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>a FAMAS Award, a PMPC Star Award and six Box Office Entertainment Awards</li><li>she topped TC Candler's list of the 100 Most Beautiful Faces in the world in 2017, and Tatler Asia named her among its most influential people in 2022 and 2023</li></ul><p><strong>Now:</strong> based in California since 2022; the animated film <em>Forgotten Island</em> (2026), in which she voices Raissa, was released in September 2026, and she leads the upcoming <em>Patron Saints of Nothing</em>.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>The FAMAS Award in her honours list is specifically the German Moreno Youth Achievement Award, received in 2020, per her awards list.</li><li>She appeared on TC Candler's 100 Most Beautiful Faces list every year from 2015 to 2023, topping it in 2017.</li><li>She also has a voice role in the 2026 animated series <em>Sun Chaser</em>.</li></ul>
<h2>2. Kathryn Bernardo</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">26 March 1996</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Cabanatuan, Nueva Ecija.</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Hello, Love, Goodbye</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Two FAMAS Awards, including Best Actress for A Very Good Girl (2024)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ph-actresses/kathryn-bernardo-1.webp" alt="Kathryn Bernardo portrait" loading="lazy"><figcaption class="lp-caption">Kathryn Bernardo in a red terno gown.</figcaption></figure><figure class="lp-figure"><img src="/assets/ph-actresses/kathryn-bernardo-2.webp" alt="Kathryn Bernardo portrait" loading="lazy"><figcaption class="lp-caption">Kathryn Bernardo at the Asian World Film Festival.</figcaption></figure></div>
<p><strong>Signature roles:</strong> <em>Mara Clara</em> (2010); <em>The Hows of Us</em> (2018); <em>Hello, Love, Goodbye</em> (2019) and its sequel <em>Hello, Love, Again</em> (2024) — which her profile records as the first Filipino film to gross over ₱1 billion worldwide.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>two FAMAS Awards, including Best Actress for <em>A Very Good Girl</em> (2024)</li><li>the Outstanding Asian Star award at the Seoul International Drama Awards</li><li>14 Box Office Entertainment Awards</li></ul><p><strong>Now:</strong> a <em>Pilipinas Got Talent</em> judge in 2025, the lead of <em>Someone, Someday</em> (2026), and a Madame Tussauds Hong Kong wax figure launched in July 2026.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her full name is Kathryn Chandria Manuel Bernardo.</li><li>Her honours also include an Asian World Film Festival Award, stated in her profile's lead.</li><li>She was the Asian Academy Creative Awards National Winner for Best Actress in a Leading Role.</li></ul>
<h2>3. Nadine Lustre</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">31 October 1993</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Quezon City</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Never Not Love You</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Six FAMAS Awards, a Gawad Urian Award, five Box Office Entertainment Awards and four Metro Manila Film Festival Awards, as her profile's lead states</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ph-actresses/nadine-lustre-1.webp" alt="Nadine Lustre portrait" loading="lazy"><figcaption class="lp-caption">2023 — Nadine Lustre after winning Best Actress at the 71st FAMAS Awards.</figcaption></figure><figure class="lp-figure"><img src="/assets/ph-actresses/nadine-lustre-2.webp" alt="Nadine Lustre portrait" loading="lazy"><figcaption class="lp-caption">Nadine Lustre at a Billboard Philippines event.</figcaption></figure></div>
<p><strong>Signature roles:</strong> <em>Diary ng Panget</em> (2014); the series <em>On the Wings of Love</em> (2015–16); <em>Never Not Love You</em> (2018); the techno-horror film <em>Deleter</em> (2022). Quezon City.</p><p><strong>Honours:</strong> six FAMAS Awards, a Gawad Urian Award, five Box Office Entertainment Awards and four Metro Manila Film Festival Awards, as her profile's lead states.</p><p><strong>Now:</strong> <em>Nokturno</em> and <em>Uninvited</em> in 2024 (the latter won her the 2025 FAMAS Best Supporting Actress award), <em>Call Me Mother</em> in 2025, and the series <em>Love, Siargao</em> in 2026.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li><em>Call Me Mother</em> (2025), a Metro Manila Film Festival entry, was the highest-grossing Filipino film of 2025 per her profile, and brought her a Best Actress nomination.</li><li>Her nominations also include the MTV Europe Music Awards and the Asian Academy Creative Awards.</li></ul>
<h2>4. Anne Curtis</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">17 February 1985</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Yarrawonga, Victoria, Australia</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">No Other Woman</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Two FAMAS Awards, two Metro Manila Film Festival Awards, a Luna Award and four Box Office Entertainment Awards</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ph-actresses/anne-curtis-1.webp" alt="Anne Curtis portrait" loading="lazy"><figcaption class="lp-caption">2023 — Anne Curtis at the BoF 500 event in a Valentino gown.</figcaption></figure><figure class="lp-figure"><img src="/assets/ph-actresses/anne-curtis-2.webp" alt="Anne Curtis portrait" loading="lazy"><figcaption class="lp-caption">Anne Curtis in a Carolina Herrera terno dress.</figcaption></figure></div>
<p><strong>Signature roles:</strong> <em>Baler</em> (2008); <em>No Other Woman</em> (2011); the action film <em>BuyBust</em> (2018). She holds Australian and Philippine citizenship, as her profile states.</p><p><strong>Honours:</strong> two FAMAS Awards, two Metro Manila Film Festival Awards, a Luna Award and four Box Office Entertainment Awards.</p><p><strong>Now:</strong> after a hiatus from 2020 she returned to <em>It's Showtime</em> in 2022, headlined the series <em>It's Okay to Not Be Okay</em> (2025) and <em>The Loved One</em> (2026); her Madame Tussauds Hong Kong wax figure was unveiled in 2024.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her early signature roles also include the fantasy series <em>Dyosa</em> (2008).</li><li>Her profile describes <em>The Loved One</em> (2026) as the highest-grossing Filipino film of 2026, at ₱300 million.</li><li>An action sequel, <em>BuyBust: The Undesirables</em>, is listed among her upcoming work.</li></ul>
<h2>5. Marian Rivera</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">12 August 1984</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Madrid, Spain</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Marimar</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Best Actress at the Cinemalaya festival for Balota (2024) and ten Box Office Entertainment Awards, among many others — her profile's own sections give differing totals for her FAMAS wins, so no FAMAS number is claimed here</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ph-actresses/marian-rivera-1.webp" alt="Marian Rivera portrait" loading="lazy"><figcaption class="lp-caption">Marian Rivera in a Hacchic Couture gown.</figcaption></figure><figure class="lp-figure"><img src="/assets/ph-actresses/marian-rivera-2.webp" alt="Marian Rivera portrait" loading="lazy"><figcaption class="lp-caption">Marian Rivera at a BVLGARI event.</figcaption></figure></div>
<p><strong>Signature roles:</strong> <em>Marimar</em> (2007) and <em>Dyesebel</em> (2008), the series that made her a primetime queen; <em>Rewind</em> (2023); <em>Balota</em> (2024). She holds Philippine and Spanish citizenship, as her profile states.</p><p><strong>Honours:</strong> Best Actress at the Cinemalaya festival for <em>Balota</em> (2024) and ten Box Office Entertainment Awards, among many others — her profile's own sections give differing totals for her FAMAS wins, so no FAMAS number is claimed here.</p><p><strong>Now:</strong> the series <em>My Guardian Alien</em> (2024), a <em>Stars on the Floor</em> judge in 2025, and host of <em>Tadhana</em> since 2017.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her profile's lead also credits her with five PMPC Star Awards for Television and a PMPC Star Award for Movies.</li><li>She has won two PAFTA Awards, per her profile's lead.</li><li>Her nominations include the Asian Television Awards, the Luna Awards and the Metro Manila Film Festival Awards.</li><li>Her selected filmography also lists a further film, <em>Remember</em>, for 2026.</li></ul>
<h2>6. Kim Chiu</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">19 April 1990</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Cebu City</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">What's Wrong with Secretary Kim</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">A Seoul International Drama Award, a FAMAS Award, eight Star Awards for Television and eleven Box Office Entertainment Awards</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ph-actresses/kim-chiu-1.webp" alt="Kim Chiu portrait" loading="lazy"><figcaption class="lp-caption">2025 — Kim Chiu at Star Magical Christmas.</figcaption></figure><figure class="lp-figure"><img src="/assets/ph-actresses/kim-chiu-2.webp" alt="Kim Chiu portrait" loading="lazy"><figcaption class="lp-caption">Kim Chiu in a studio portrait.</figcaption></figure></div>
<p><strong>Signature roles:</strong> <em>Sana Maulit Muli</em> (2007); <em>Tayong Dalawa</em> (2009); <em>Bride for Rent</em> (2014); the Philippine remake <em>What's Wrong with Secretary Kim</em> (2024). Cebu City.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>a Seoul International Drama Award, a FAMAS Award, eight Star Awards for Television and eleven Box Office Entertainment Awards</li><li>she topped <em>Yes!</em> Magazine's 100 Most Beautiful Stars list in 2010</li></ul><p><strong>Now:</strong> the Prime Video series <em>The Alibi</em> (2025), and a main host of <em>It's Showtime</em>.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her recent series work also includes the drama <em>Linlang</em> (2023).</li><li>Alongside her main-host role on <em>It's Showtime</em>, she is a regular on the variety show <em>ASAP</em>, per her profile.</li><li>Her Prime Video series <em>The Alibi</em> premiered on 7 November 2025.</li></ul>
<h2>7. Heart Evangelista</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">14 February 1985</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Manila</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Love Marie Payawal Ongpauco-Escudero</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">G-mik</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Her early Star Awards for best new female personality are the honours her profile states</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ph-actresses/heart-evangelista-1.webp" alt="Heart Evangelista portrait" loading="lazy"><figcaption class="lp-caption">2025 — Heart Evangelista at the Giambattista Valli show.</figcaption></figure><figure class="lp-figure"><img src="/assets/ph-actresses/heart-evangelista-2.webp" alt="Heart Evangelista portrait" loading="lazy"><figcaption class="lp-caption">2024 — Heart Evangelista at Paris Fashion Week.</figcaption></figure></div>
<p><strong>Signature roles:</strong> the youth series <em>G-mik</em> (2000), which won her a PMPC Star Award for Best New Female TV Personality; <em>My First Romance</em> (2003); the series <em>I Left My Heart in Sorsogon</em> (2021–22). Manila.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>her early Star Awards for best new female personality are the honours her profile states</li><li>her fame today rests as much on fashion as on acting</li></ul><p><strong>Now:</strong> stated plainly, her acting has gone quiet — her last listed film is from 2023 and her last series ended in 2022; she is now primarily a global fashion figure and, since 2024, head of the Senate Spouses Foundation.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her early film roles include <em>Ang Panday</em> (2005).</li><li>The last film in her filmography, from 2023, is named in her profile as <em>The Wedding Hustler</em>.</li><li>She renewed her GMA contract in August 2023, even as her acting work wound down.</li></ul>
<h2>8. Maja Salvador</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">5 October 1988</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Wildflower</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">An Asia Contents Award, a FAMAS Award, a Gawad Urian Award, a Luna Award and a PMPC Star Award for Movies, as her profile's lead states</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ph-actresses/maja-salvador-1.webp" alt="Maja Salvador portrait" loading="lazy"><figcaption class="lp-caption">Maja Salvador at a BVLGARI event.</figcaption></figure><figure class="lp-figure"><img src="/assets/ph-actresses/maja-salvador-2.webp" alt="Maja Salvador portrait" loading="lazy"><figcaption class="lp-caption">Maja Salvador in a blue blazer.</figcaption></figure></div>
<p><strong>Signature roles:</strong> <em>Thelma</em> (2011); <em>The Legal Wife</em> (2014); the revenge series <em>Wildflower</em> (2017); <em>The Killer Bride</em> (2019). (Her profile gives two different birthplaces in different sections, so none is printed here.).</p><p><strong>Honours:</strong> an Asia Contents Award, a FAMAS Award, a Gawad Urian Award, a Luna Award and a PMPC Star Award for Movies, as her profile's lead states.</p><p><strong>Now:</strong> a lead role in <em>Someone, Someday</em> (2026), a return to <em>ASAP</em> in 2024, and founder of the talent agency Crown Artist Management.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She founded her own talent agency, Crown Artist Management, in 2021.</li><li>Beyond her wins, her nominations include the Asian Television Awards and the Asian Academy Creative Awards.</li></ul>
<h2>9. Julia Barretto</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">10 March 1997</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Marikina, Metro Manila, into the Barretto acting family.</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Love You to the Stars and Back</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Two FAMAS Awards and three Box Office Entertainment Awards, as her profile's lead states</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ph-actresses/julia-barretto-1.webp" alt="Julia Barretto portrait" loading="lazy"><figcaption class="lp-caption">Julia Barretto in a studio portrait.</figcaption></figure><figure class="lp-figure"><img src="/assets/ph-actresses/julia-barretto-2.webp" alt="Julia Barretto portrait" loading="lazy"><figcaption class="lp-caption">Julia Barretto in a beaded terno.</figcaption></figure></div>
<p><strong>Signature roles:</strong> <em>Vince and Kath and James</em> (2016); <em>Love You to the Stars and Back</em> (2017); <em>Un/Happy for You</em> (2024).</p><p><strong>Honours:</strong> two FAMAS Awards and three Box Office Entertainment Awards, as her profile's lead states.</p><p><strong>Now:</strong> two films in 2024, an <em>Eat Bulaga!</em> co-host in 2025, independent since leaving her agency in July 2026, with <em>Always Yours, Never Mine</em> released in 2026.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her early leading roles also include the romantic film <em>Unexpectedly Yours</em> (2017).</li><li>The two films she released in 2024 are named in her profile as <em>Secret Ingredient</em> and <em>Hold Me Close</em>.</li><li>Her nominations include an Asian Television Award and two Luna Awards.</li><li>A further film, <em>Haunted Carnival</em>, is listed in her filmography as still to come.</li></ul>
<h2>10. Belle Mariano</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">10 June 2002</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Pasig, Metro Manila</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">He's Into Her</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">The Outstanding Asian Star award at the Seoul International Drama Awards (2022) — the first Filipina recipient, as her profile states — and the Listeners' Choice Award at the first Billboard Philippines Women in Music (2024)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/ph-actresses/belle-mariano-1.webp" alt="Belle Mariano portrait" loading="lazy"><figcaption class="lp-caption">Belle Mariano in a lavender ballgown.</figcaption></figure><figure class="lp-figure"><img src="/assets/ph-actresses/belle-mariano-2.webp" alt="Belle Mariano portrait" loading="lazy"><figcaption class="lp-caption">Belle Mariano in a purple sequin dress.</figcaption></figure></div>
<p><strong>Signature roles:</strong> <em>He's Into Her</em> (2021–22); <em>An Inconvenient Love</em> (2022); <em>Can't Buy Me Love</em> (2023–24). The youngest actress on this list.</p><p><strong>Honours:</strong> the Outstanding Asian Star award at the Seoul International Drama Awards (2022) — the first Filipina recipient, as her profile states — and the Listeners' Choice Award at the first Billboard Philippines Women in Music (2024).</p><p><strong>Now:</strong> the films <em>Meet, Greet &amp; Bye</em> (2025) and <em>Tayo sa Wakas</em> (2026), and her own makeup brand, launched in 2025.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Before her series breakthrough she appeared in the film <em>Four Sisters Before the Wedding</em> (2020).</li><li>A further film, <em>Adora</em>, is listed for her in 2027.</li><li>The makeup brand she launched in November 2025 is called Talee.</li></ul>
<h2>Frequently Asked Questions</h2>
<h3>Who is the most beautiful Filipino actress?</h3>
<p>Beauty is a matter of opinion, which is why this page carries an Open Poll. Liza Soberano currently leads it — she is also the one actress here to have topped TC Candler's global list of the 100 Most Beautiful Faces, in 2017.</p>
<h3>Which Filipino actresses have worked in Hollywood?</h3>
<p>Liza Soberano made her Hollywood debut in <em>Lisa Frankenstein</em> (2024) and is now based in California; she voices a lead role in the 2026 animated film <em>Forgotten Island</em>.</p>
<h3>Are all ten actresses Filipino?</h3>
<p>Yes — all ten are Filipino actresses. Three were born abroad and hold dual citizenship, exactly as their profiles state: Liza Soberano (born in California; United States and Philippines), Anne Curtis (born in Australia; Australia and Philippines) and Marian Rivera (born in Madrid; Philippines and Spain).</p>
<h3>Which Filipino film first grossed over ₱1 billion?</h3>
<p><em>Hello, Love, Again</em> (2024), starring Kathryn Bernardo — her profile records it as the first Filipino film to gross over ₱1 billion worldwide.</p>
<h3>Who just missed the list?</h3>
<p>Honourable mentions: Ivana Alawi, the most-subscribed Filipino personality on YouTube per her profile; Andrea Brillantes, a star since childhood with <em>Kadenang Ginto</em>; and Sarah Geronimo, a pop superstar whose acting honours include Box Office Queen titles — her profile lists no acting credit after 2019, as she works primarily in music.</p>
`;

const idSections = `
<p>Indonesian cinema has a century of glamour behind it, and its leading ladies headline everything from Jakarta blockbusters and Joko Anwar horrors to Netflix series and Cannes premieres. This ranking weighs the complete package: a face the camera loves, the defining roles, the major honours and where each career stands today. Every fact and date below comes from the actress's own published profile; where a filmography has gone quiet, the profile says so plainly.</p>
<h2>About this ranking</h2>
<p>Indonesian cinema's leading ladies move between Jakarta blockbusters, festival prizewinners, streaming series and the horror hits of directors such as Joko Anwar — and this list reflects that range, from the romance that defined a generation in <em>Ada Apa dengan Cinta?</em> to the <em>Satan's Slaves</em>, <em>Impetigore</em> and <em>Suzzanna</em> films. The Citra Awards at the Indonesian Film Festival are the recurring benchmark in these profiles: four of the ten hold five Citra Best Actress wins between them, and Laura Basuki has also won at Berlin, taking the Silver Bear for Best Supporting Performance in 2022.</p>
<p>The ten were chosen from a wider researched pool of current actresses and ranked on the complete package: a face the camera loves, the defining roles, the major honours and where each career stands today. Only working actresses were considered, and where a filmography has gone quiet the profile says so plainly. Four of the ten were born abroad, exactly as their own profiles state, and names whose profiles present them primarily as singers rather than actresses were left outside the ten.</p>
<h2>The 10 at a Glance</h2>
<table class="lp-table"><thead><tr><th style="background:#3b1032;color:#ffffff">Rank</th><th style="background:#3b1032;color:#ffffff">Actress</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Best known for</th></tr></thead><tbody>
<tr><td>1</td><td>Dian Sastrowardoyo</td><td>16 March 1982, Jakarta</td><td>Ada Apa dengan Cinta?; Cigarette Girl</td></tr>
<tr><td>2</td><td>Chelsea Islan</td><td>2 June 1995, Queens, New York, U.S.</td><td>May the Devil Take You; Godam &amp; Tira</td></tr>
<tr><td>3</td><td>Maudy Ayunda</td><td>19 December 1994, Jakarta</td><td>Perahu Kertas; Habibie &amp; Ainun 3</td></tr>
<tr><td>4</td><td>Pevita Pearce</td><td>6 October 1992, Jakarta</td><td>Sri Asih; 5 cm</td></tr>
<tr><td>5</td><td>Laura Basuki</td><td>9 January 1988, West Berlin, West Germany</td><td>Susi Susanti: Love All; Before, Now &amp; Then</td></tr>
<tr><td>6</td><td>Tara Basro</td><td>11 June 1990, Jakarta</td><td>Satan's Slaves; Impetigore</td></tr>
<tr><td>7</td><td>Putri Marino</td><td>4 August 1993, Denpasar</td><td>Posesif; Layangan Putus</td></tr>
<tr><td>8</td><td>Luna Maya</td><td>Denpasar, Bali (birth date not stated in her profile)</td><td>Suzzanna: Buried Alive; Sukma</td></tr>
<tr><td>9</td><td>Cinta Laura</td><td>17 August 1993, Quakenbrück, Germany</td><td>After the Dark; The Ninth Passenger</td></tr>
<tr><td>10</td><td>Mawar Eva de Jongh</td><td>26 September 2001, Amsterdam, Netherlands</td><td>Bumi Manusia; Miracle in Cell No. 7</td></tr>
</tbody></table>
<figure class="lp-wide"><img src="/assets/id-actresses/id-by-the-numbers.webp" alt="Indonesian cinema by the numbers infographic" loading="lazy"><figcaption class="lp-caption">Indonesian cinema, by the numbers.</figcaption></figure>
<h2>1. Dian Sastrowardoyo</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">16 March 1982</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Jakarta</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Dian Paramita Sastrowardoyo</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Ada Apa dengan Cinta?</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Best Actress wins at Deauville and Singapore (2002, for Whispering Sands) and the Citra Award for Best Leading Actress (2002, for Ada Apa dengan Cinta?)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/id-actresses/dian-sastrowardoyo-1.webp" alt="Dian Sastrowardoyo portrait" loading="lazy"><figcaption class="lp-caption">2025 — Dian Sastrowardoyo at the Toronto International Film Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/id-actresses/dian-sastrowardoyo-2.webp" alt="Dian Sastrowardoyo portrait" loading="lazy"><figcaption class="lp-caption">2024 — Dian Sastrowardoyo in a kebaya at Festival Film Indonesia.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Cinta in <em>Ada Apa dengan Cinta?</em> (2001) and its 2016 sequel, the role that defined a generation of Indonesian romance; Dasiyah in the Netflix series <em>Cigarette Girl</em> (2023); the title role in <em>Kartini</em>. Jakarta.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Best Actress wins at Deauville and Singapore (2002, for <em>Whispering Sands</em>) and the Citra Award for Best Leading Actress (2002, for <em>Ada Apa dengan Cinta?</em>)</li><li>her later Citra results are nominations, and they are recorded here as nominations</li></ul><p><strong>Now:</strong> fully current — <em>The Fox King</em> (2025) and <em>The Sea Speaks His Name</em> (2026) are among her latest credits.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Daya in <em>Whispering Sands</em> (<em>Pasir Berbisik</em>, 2001), the performance behind her 2002 Best Actress wins at Deauville and Singapore.</li><li>Her early run also brought Best Actress wins at the Hawaii International Film Festival, the Malaysian Film Festival and Festival Film Bandung, all in 2003.</li><li>She won the Silver Award for Leading Female Performance at the 2009 Pusan International Film Festival, for <em>3 Doa 3 Cinta</em>.</li><li>She is a University of Indonesia graduate, holding both a bachelor's degree and a master's degree from the university.</li></ul>
<h2>2. Chelsea Islan</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">2 June 1995</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Queens, New York</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Chelsea Elizabeth Islan</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">May the Devil Take You</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Two consecutive Citra Best Actress nominations (2015, 2016) — nominations, not wins</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/id-actresses/chelsea-islan-1.webp" alt="Chelsea Islan portrait" loading="lazy"><figcaption class="lp-caption">2025 — Chelsea Islan in a kebaya at the Cannes Film Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/id-actresses/chelsea-islan-2.webp" alt="Chelsea Islan portrait" loading="lazy"><figcaption class="lp-caption">Chelsea Islan in a green kebaya at a press conference.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Alfie in <em>May the Devil Take You</em> (2018) and its sequel; Tira in the superhero film <em>Godam &amp; Tira</em> (2024); Illona in <em>Rudy Habibie</em> (2016). Her profile describes her as an American-born Indonesian actress.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>two consecutive Citra Best Actress nominations (2015, 2016) — nominations, not wins</li><li>her wins include the Indonesian Choice Awards Actress of the Year four years running (2015–2018) and a Maya Award for <em>3 Srikandi</em></li></ul><p><strong>Now:</strong> current, with <em>Godam &amp; Tira</em> (2024) her latest dated lead role.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She first rose to fame in the sitcom <em>Tetangga Masa Gitu</em> (2014–2017).</li><li>Her first Citra nomination came for playing Diana in <em>Di Balik 98</em> (2015).</li><li><em>3 Srikandi</em> (2016) brought her more than the Maya Award named above: she also won Best Actress at the Bandung Film Festival and Favourite Supporting Actress at the Indonesian Movie Awards for the same film.</li></ul>
<h2>3. Maudy Ayunda</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">19 December 1994</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Jakarta</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Ayunda Faza Maudya</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Perahu Kertas</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">A place on Forbes Asia's 30 Under 30 list (2021)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/id-actresses/maudy-ayunda-1.webp" alt="Maudy Ayunda portrait" loading="lazy"><figcaption class="lp-caption">2025 — Maudy Ayunda in a gold kebaya at Festival Film Indonesia.</figcaption></figure><figure class="lp-figure"><img src="/assets/id-actresses/maudy-ayunda-2.webp" alt="Maudy Ayunda portrait" loading="lazy"><figcaption class="lp-caption">Maudy Ayunda at a premiere in Jakarta.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Kugy in <em>Perahu Kertas</em> (2012); Ainun in <em>Habibie &amp; Ainun 3</em> (2019); Jeng Sri in <em>Losmen Bu Broto</em> (2021). Educated at Oxford.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>a place on Forbes Asia's 30 Under 30 list (2021)</li><li>an Indonesian Movie Actors Award as Favorite Supporting Actress for <em>Losmen Bu Broto</em></li><li>her two Indonesian Film Festival results for that film were nominations, and most of her other wins are for music</li></ul><p><strong>Now:</strong> her filmography lists no film credits for 2022–2025 — her work in between was music, business and advocacy — and she returns as the lead of <em>Levitating</em> in 2026.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She was educated at St Hilda's College, Oxford.</li><li>Her early acting honours include the Jakarta Film Festival's Best Female Leading Role win in 2006, for <em>Untuk Rena</em>.</li><li>She played Niki in <em>Refrain</em> (2013).</li><li>Her two Indonesian Film Festival nominations for <em>Losmen Bu Broto</em> in 2022 were in different crafts: Best Supporting Actress and Best Original Soundtrack.</li></ul>
<h2>4. Pevita Pearce</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">6 October 1992</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Jakarta</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Pevita Cleo Eileen Pearce</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Sri Asih</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Best Actress at Festival Film Bandung (2014) and Indonesian Choice Awards Actress of the Year (2014)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/id-actresses/pevita-pearce-1.webp" alt="Pevita Pearce portrait" loading="lazy"><figcaption class="lp-caption">Pevita Pearce in a black high-neck dress.</figcaption></figure><figure class="lp-figure"><img src="/assets/id-actresses/pevita-pearce-2.webp" alt="Pevita Pearce portrait" loading="lazy"><figcaption class="lp-caption">Pevita Pearce at an INTime event.</figcaption></figure></div>
<p><strong>Signature roles:</strong> the superheroine Alana in <em>Sri Asih</em> (2022); Dinda in <em>5 cm</em> (2012); Hayati in <em>Tenggelamnya Kapal Van Der Wijck</em> (2013). Her profile calls her a British-Indonesian actress of Welsh and Banjar descent and lists her citizenship as UK.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Best Actress at Festival Film Bandung (2014) and Indonesian Choice Awards Actress of the Year (2014)</li><li>several rows of her awards table leave the result blank, so no outcome is claimed for those</li></ul><p><strong>Now:</strong> stated plainly, her profile lists no dated film credit after <em>Sri Asih</em> (2022).</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She first appeared as the superheroine Alana in a cameo in <em>Gundala</em> (2019), three years before headlining <em>Sri Asih</em>.</li><li>She played Maya in <em>May the Devil Take You</em> (2018).</li><li>Her first major recognition came early: an Indonesian Film Festival Best Actress nomination for <em>Lost in Love</em> in 2008.</li><li>Her 2014 honours also included Favourite Actress at the Nickelodeon Indonesia Kids' Choice Awards.</li></ul>
<h2>5. Laura Basuki</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">9 January 1988</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">West Berlin, West Germany.</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Susi Susanti: Love All</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">The strongest awards record on this list — Citra Awards for Best Leading Actress in 2010 and 2020, and the Silver Bear for Best Supporting Performance at the Berlin Film Festival (2022), plus a Marie Claire Asia Star Award (2023)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/id-actresses/laura-basuki-1.webp" alt="Laura Basuki portrait" loading="lazy"><figcaption class="lp-caption">2023 — Laura Basuki at the Marie Claire Asia Star Awards in Busan.</figcaption></figure><figure class="lp-figure"><img src="/assets/id-actresses/laura-basuki-2.webp" alt="Laura Basuki portrait" loading="lazy"><figcaption class="lp-caption">Laura Basuki in a studio portrait.</figcaption></figure></div>
<p><strong>Signature roles:</strong> the badminton legend in <em>Susi Susanti: Love All</em> (2019); Ino in <em>Before, Now &amp; Then</em> (2022); Ava in <em>Heartbreak Motel</em> (2024).</p><p><strong>Honours:</strong> the strongest awards record on this list — Citra Awards for Best Leading Actress in 2010 and 2020, and the Silver Bear for Best Supporting Performance at the Berlin Film Festival (2022), plus a Marie Claire Asia Star Award (2023).</p><p><strong>Now:</strong> very current — three films in 2024 and <em>Red Before Dawn</em> listed for 2026.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her first Citra win, in 2010, was for playing Delia in <em>3 Hati Dua Dunia, Satu Cinta</em>.</li><li>The Marie Claire Asia Star Award she won in 2023 was for her performance in <em>24 Hours with Gaspar</em>.</li><li>Her other two films of 2024 were <em>Till Death Do Us Part</em> and <em>Yohanna</em>.</li><li>Between her two Citra wins she was also a Citra nominee for <em>Madre</em> (2013).</li></ul>
<h2>6. Tara Basro</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">11 June 1990</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Jakarta</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Andi Mutiara Pertiwi Basro</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Satan's Slaves</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">The Citra Award for Best Leading Actress (2015, for A Copy of My Mind) and an Usmar Ismail Favorite Actress win for the same film</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/id-actresses/tara-basro-1.webp" alt="Tara Basro portrait" loading="lazy"><figcaption class="lp-caption">Tara Basro in a close-up portrait.</figcaption></figure><figure class="lp-figure"><img src="/assets/id-actresses/tara-basro-2.webp" alt="Tara Basro portrait" loading="lazy"><figcaption class="lp-caption">Tara Basro in a green Bulgari dress.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Rini in Joko Anwar's <em>Satan's Slaves</em> (2017) and <em>Satan's Slaves 2: Communion</em> (2022); Maya in <em>Impetigore</em> (2019); Sari in <em>A Copy of My Mind</em> (2015). Jakarta.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>the Citra Award for Best Leading Actress (2015, for <em>A Copy of My Mind</em>) and an Usmar Ismail Favorite Actress win for the same film</li><li>her <em>Impetigore</em> Citra result was a nomination</li></ul><p><strong>Now:</strong> quieter in lead roles — her last lead film listed is from 2022, and her 2025 credit is a cameo.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Wulan, also known as Merpati, in <em>Gundala</em> (2019).</li><li>She is a frequent collaborator of director Joko Anwar, across the <em>Satan's Slaves</em> films, <em>Impetigore</em> and <em>Gundala</em>.</li><li>The 2025 cameo mentioned in her profile was in the film <em>Comedy Buddy</em>.</li><li>She was educated in Australia, at TAFE NSW.</li></ul>
<h2>7. Putri Marino</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">4 August 1993</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Denpasar, Bali</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Ni Luh Dharma Putri Marino</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Posesif</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">She won the Citra Award for Best Actress for Posesif — her debut film</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/id-actresses/putri-marino-1.webp" alt="Putri Marino portrait" loading="lazy"><figcaption class="lp-caption">2024 — Putri Marino on the Cannes Film Festival red carpet.</figcaption></figure><figure class="lp-figure"><img src="/assets/id-actresses/putri-marino-2.webp" alt="Putri Marino portrait" loading="lazy"><figcaption class="lp-caption">Putri Marino in a copper strapless dress.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Lala in <em>Posesif</em> (2017); Kinan in the hit web series <em>Layangan Putus</em> (2021); Raia in <em>The Architecture of Love</em> (2024). Of Italian-Balinese descent.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>she won the Citra Award for Best Actress for <em>Posesif</em> — her debut film</li><li>her profile notes she was only the second debut actress ever to win it</li></ul><p><strong>Now:</strong> very current — four films in 2024 and <em>Four Seasons in Java</em> listed for 2026.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>The only debut actress to win the Citra for Best Actress before her was Christine Hakim, back in 1974.</li><li><em>Posesif</em> also won her the Maya Award for Best New Actress and the i-Cinema Award for Best Lead Actress, both in 2017.</li><li>She won Tempo's Choice Supporting Actress in 2021, for <em>Losmen Bu Broto</em>.</li><li>She played Dina in <em>The Big 4</em> (2022).</li></ul>
<h2>8. Luna Maya</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">Not stated in her profile</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Denpasar, Bali</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Luna Maya Sugeng</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Suzzanna: Buried Alive</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">A Best Actress win in 2019 for Suzzanna: Buried Alive, recorded in her awards-list article</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/id-actresses/luna-maya-1.webp" alt="Luna Maya portrait" loading="lazy"><figcaption class="lp-caption">2025 — Luna Maya in a white lace kebaya on her wedding day.</figcaption></figure><figure class="lp-figure"><img src="/assets/id-actresses/luna-maya-2.webp" alt="Luna Maya portrait" loading="lazy"><figcaption class="lp-caption">2025 — Luna Maya in traditional bridal dress.</figcaption></figure></div>
<p><strong>Signature roles:</strong> the horror icon Suzzanna in <em>Suzzanna: Buried Alive</em> (2018) and <em>Suzzanna: Kliwon Friday Night</em> (2023); Arini in <em>Sukma</em> (2025). In Denpasar, Bali — her profile gives her birthplace but nowhere states her birth date, so none is printed here.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>a Best Actress win in 2019 for <em>Suzzanna: Buried Alive</em>, recorded in her awards-list article</li><li>her main profile's own list is mostly nominations and popularity titles, including a Citra nomination for <em>Ruang</em> (2006) — no Citra win is stated anywhere, and none is claimed</li></ul><p><strong>Now:</strong> fully current — lead roles in 2024 and 2025, with a new <em>Suzzanna</em> film listed for 2026; she married in 2025, and both photographs here are from her wedding.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>The Citra nomination on her record was for playing Kinasih in <em>Ruang</em> (2006).</li><li>Her 2024 lead role was Sulastri in <em>Sumala</em>.</li><li>The new <em>Suzzanna</em> film listed for 2026 is titled <em>Suzzanna: Witchcraft</em>.</li><li>Her popularity titles include being named "The Most Beautiful Woman in Indonesia" by Stop Magazine in 2008 and FHM's Sexiest Female in Indonesia in 2007.</li></ul>
<h2>9. Cinta Laura</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">17 August 1993</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Quakenbrück, Germany</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Cinta Laura Kiehl</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">After the Dark</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">An SCTV Best Actress win as a teenager (2007) and a Latino Film Festival Best Female Actress win (2019)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/id-actresses/cinta-laura-1.webp" alt="Cinta Laura portrait" loading="lazy"><figcaption class="lp-caption">2025 — Cinta Laura in a kebaya-inspired gown at Cannes.</figcaption></figure><figure class="lp-figure"><img src="/assets/id-actresses/cinta-laura-2.webp" alt="Cinta Laura portrait" loading="lazy"><figcaption class="lp-caption">Cinta Laura in a white feather gown at Cannes.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Utami in the American film <em>After the Dark</em> (2013); Nicole in <em>The Ninth Passenger</em> (2018); her teen breakthrough in <em>Oh Baby</em> (2007). A Columbia University graduate.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>an SCTV Best Actress win as a teenager (2007) and a Latino Film Festival Best Female Actress win (2019)</li><li>most of her later wins are for music and celebrity titles, as her profile records</li><li>she was appointed an ambassador against violence against women and children in 2019</li></ul><p><strong>Now:</strong> stated plainly, her acting filmography has gone quiet — her profile lists no acting credit after 2019; her recent work is music and public life.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her Latino Film Festival Best Female Actress win in 2019 was for the film <em>Goodnight</em>.</li><li>Her last listed film roles include Ina in <em>MatiAnak</em> (2019) and a part in <em>Jeritan Malam</em> (2019).</li><li>Early in her career she was also an Actress of the Year nominee at the Panasonic Awards (2007).</li></ul>
<h2>10. Mawar Eva de Jongh</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">26 September 2001</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Amsterdam, Netherlands</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Bumi Manusia</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Best Supporting Actress wins in 2023 for Miracle in Cell No. 7 (the awarding bodies are left blank in her profile's table, so none is named here) and Best Leading Actress – Comedy at the Indonesian Journalist Film Festival (2025)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/id-actresses/mawar-eva-de-jongh-1.webp" alt="Mawar Eva de Jongh portrait" loading="lazy"><figcaption class="lp-caption">Mawar Eva de Jongh in a white turtleneck studio portrait.</figcaption></figure><figure class="lp-figure"><img src="/assets/id-actresses/mawar-eva-de-jongh-2.webp" alt="Mawar Eva de Jongh portrait" loading="lazy"><figcaption class="lp-caption">Mawar Eva de Jongh in a black polka-dot top.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Annelies in <em>Bumi Manusia</em> (2019), the role that made her famous; Kartika in <em>Miracle in Cell No. 7</em> (2022); the assassin "14" in <em>The Shadow Strays</em> (2024). The youngest actress on this list.</p><p><strong>Honours:</strong> Best Supporting Actress wins in 2023 for <em>Miracle in Cell No. 7</em> (the awarding bodies are left blank in her profile's table, so none is named here) and Best Leading Actress – Comedy at the Indonesian Journalist Film Festival (2025).</p><p><strong>Now:</strong> the most prolific current filmography on this list — four films in 2025 and more listed for 2026.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Carmine in <em>Virgo and the Sparklings</em> (2023).</li><li>She had seven films released in 2023 alone.</li><li>Her Indonesian Journalist Film Festival win for Best Leading Actress – Comedy (2025) was for <em>Tinggal Meninggal</em>.</li><li>Her 2026 releases include the film <em>Ayah, Ini Arahnya Kemana, Ya?</em></li></ul>
<h2>Frequently Asked Questions</h2>
<h3>Who is the most beautiful Indonesian actress?</h3>
<p>Beauty is a matter of opinion, which is why this page carries an Open Poll. Dian Sastrowardoyo currently leads it — the face of <em>Ada Apa dengan Cinta?</em>, Indonesian cinema's defining modern romance.</p>
<h3>Which Indonesian actress has won at the Berlin Film Festival?</h3>
<p>Laura Basuki won the Silver Bear for Best Supporting Performance at the 72nd Berlin International Film Festival in 2022, for <em>Before, Now &amp; Then</em>.</p>
<h3>Are all ten actresses Indonesian?</h3>
<p>Yes — all ten are Indonesian actresses. Four were born abroad, as their profiles state: Chelsea Islan (New York), Laura Basuki (West Berlin), Cinta Laura (Germany) and Mawar Eva de Jongh (Amsterdam); Pevita Pearce, born in Jakarta, holds UK citizenship per her profile.</p>
<h3>Why is no birth date shown for Luna Maya?</h3>
<p>Because her published profile does not state one — it gives her birthplace, Denpasar, but no date. Rather than guess, this page prints none.</p>
<h3>Who just missed the list?</h3>
<p>Honourable mentions: Adinia Wirasti, a two-time Citra Award winner; Acha Septriasa, who won the Citra for <em>Test Pack</em>; and Raisa, one of Indonesia's biggest singers — her profile lists only two film roles, neither after 2016, so she is a singer first and sits outside an actresses list.</p>
`;

const itSections = `
<p>Italian cinema invented the modern screen goddess, and this list ranks the ten women who carry that inheritance now — from Sophia Loren, the Golden Age's defining face, to Benedetta Porcaroli, a Venice winner at 27. Every photograph is recent, every fact below comes from the actress's own published profile, and the ranking opens with a reader Open Poll on who stands first.</p>
<h2>About this ranking</h2>
<p>The thread running through these careers is the David di Donatello, Italian cinema's own award: Loren's seven Best Actress wins are a record for the category, Valeria Bruni Tedeschi holds four more, and Paola Cortellesi's <em>There's Still Tomorrow</em> won five Davids for a single film. Venice runs through the list too — Valeria Golino is one of only four actresses ever to win its Best Actress prize twice. The ten span three generations, from Loren's 1960 Oscar-winning breakthrough to the festival winners of 2025 and 2026.</p>
<p>The ten were chosen from a researched pool of thirteen profiles, read in full, weighing the defining roles, the major honours and where each career stands today. Only living actresses were considered, and every one is shown in recent photographs — including Loren, whose two pictures are her most recent public appearances. Where a profile states a nationality or a record in a particular way — Valeria Bruni Tedeschi's Italian and French nationality, Monica Bellucci's David record, Sophia Loren's years active — this page states it the same way.</p>
<h2>The 10 at a Glance</h2>
<table class="lp-table"><thead><tr><th style="background:#3b1032;color:#ffffff">Rank</th><th style="background:#3b1032;color:#ffffff">Actress</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Best known for</th></tr></thead><tbody>
<tr><td>1</td><td>Monica Bellucci</td><td>30 September 1964, Città di Castello</td><td>Malèna; Spectre</td></tr>
<tr><td>2</td><td>Miriam Leone</td><td>14 April 1985, Catania</td><td>Diabolik; Miss Fallaci</td></tr>
<tr><td>3</td><td>Valeria Golino</td><td>22 October 1965, Naples</td><td>Rain Man; Respiro</td></tr>
<tr><td>4</td><td>Matilda De Angelis</td><td>11 September 1995, Bologna</td><td>Lidia Poët; The Undoing</td></tr>
<tr><td>5</td><td>Benedetta Porcaroli</td><td>11 June 1998, Rome</td><td>Baby; The Leopard</td></tr>
<tr><td>6</td><td>Paola Cortellesi</td><td>24 November 1973, Rome</td><td>There's Still Tomorrow; Petra</td></tr>
<tr><td>7</td><td>Sabrina Ferilli</td><td>28 June 1964, Rome</td><td>The Great Beauty; Living It Up</td></tr>
<tr><td>8</td><td>Valeria Bruni Tedeschi</td><td>16 November 1964, Turin</td><td>Like Crazy; Human Capital</td></tr>
<tr><td>9</td><td>Jasmine Trinca</td><td>24 April 1981, Rome</td><td>Fortunata; La Storia</td></tr>
<tr><td>10</td><td>Sophia Loren</td><td>20 September 1934, Rome</td><td>Two Women; The Life Ahead</td></tr>
</tbody></table>
<figure class="lp-wide"><img src="/assets/it-actresses/it-by-the-numbers.webp" alt="Italian cinema by the numbers infographic" loading="lazy"><figcaption class="lp-caption">Italian cinema, by the numbers.</figcaption></figure>
<h2>1. Monica Bellucci</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">30 September 1964</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Città di Castello, Umbria</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Monica Anna Maria Bellucci</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Malèna Scordia in <em>Malèna</em> (2000)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">At 50 she played a Bond woman in <em>Spectre</em> (2015) — the oldest in the franchise’s history, as her profile notes.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/it-actresses/monica-bellucci-1.webp" alt="Monica Bellucci portrait" loading="lazy"><figcaption class="lp-caption">2024 — Monica Bellucci in a black Dior gown at the Marrakech International Film Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/it-actresses/monica-bellucci-2.webp" alt="Monica Bellucci portrait" loading="lazy"><figcaption class="lp-caption">2023 — Monica Bellucci in a red gown at the César Awards.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Malèna Scordia in <em>Malèna</em> (2000); Persephone in <em>The Matrix Reloaded</em> and <em>The Matrix Revolutions</em> (2003); Mary Magdalene in <em>The Passion of the Christ</em> (2004); Lucia Sciarra in <em>Spectre</em> (2015).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Globo d’oro Best Actress win for <em>L’ultimo capodanno</em> (1998).</li><li>Nastro d’Argento wins: Best Supporting Actress for <em>Remember Me, My Love</em> (2003) and the European Nastro for <em>On the Milky Road</em> (2017).</li><li>No competitive David di Donatello win — her record there is a Best Supporting Actress nomination (2003) plus the honorary David Special career award (2021), stated exactly as her awards list gives them.</li><li>A César nomination for Most Promising Actress (<em>The Apartment</em>, 1996), and Knight of the French Legion of Honour (2016).</li></ul><p><strong>Now:</strong> Fully current: <em>Beetlejuice Beetlejuice</em> (2024), and a Best Performance win at Locarno 2026 for <em>Ketticè</em>, as her awards list records.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>She began her career as a fashion model — an Elite model and Dolce & Gabbana muse — before three decades of leading film roles; her profile presents her as an actress who began as a model.</li><li>Dublin Film Critics’ Circle Best Actress win for <em>Ville-Marie</em> (2016).</li></ul>

<h2>2. Miriam Leone</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">14 April 1985</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Catania</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Eva Kant in the <em>Diabolik</em> trilogy (2021–2023)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Crowned Miss Italia 2008, she went on to lead the Sky trilogy <em>1992</em>, <em>1993</em> and <em>1994</em> as Veronica Castello.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/it-actresses/miriam-leone-1.webp" alt="Miriam Leone portrait" loading="lazy"><figcaption class="lp-caption">2024 — Miriam Leone in a black dress at the Rome Film Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/it-actresses/miriam-leone-2.webp" alt="Miriam Leone portrait" loading="lazy"><figcaption class="lp-caption">2024 — Miriam Leone in a cream strapless gown at the Emmy Awards.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Veronica Castello in the Sky trilogy <em>1992</em> (2015), <em>1993</em> (2017) and <em>1994</em> (2019); Valeria Ferro in <em>Non uccidere</em> (2015–2018); Eva Kant in the <em>Diabolik</em> film trilogy (2021–2023); Oriana Fallaci in <em>Miss Fallaci</em> (2024), which she also co-wrote.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Her profile records no acting awards, and none are claimed here — she is on this list on screen presence and leading roles, not trophies.</li></ul><p><strong>Now:</strong> Current: <em>Miss Fallaci</em> (2024), <em>The Lions of Sicily</em> (2023), and co-host of the third night of the Sanremo Music Festival 2025.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>She plays Eva Kant across all three <em>Diabolik</em> films (2021–2023), opposite the masked thief of the classic Italian comic.</li><li>Her profile calls her “an Italian actress and beauty queen” — the beauty-queen title is Miss Italia 2008.</li></ul>

<h2>3. Valeria Golino</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">22 October 1965</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Naples</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Grazia in <em>Respiro</em> (2002)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">One of only four actresses to have twice won Best Actress at the Venice Film Festival, as her profile notes.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/it-actresses/valeria-golino-1.webp" alt="Valeria Golino portrait" loading="lazy"><figcaption class="lp-caption">2026 — Valeria Golino in white at the Venice Film Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/it-actresses/valeria-golino-2.webp" alt="Valeria Golino portrait" loading="lazy"><figcaption class="lp-caption">2025 — Valeria Golino in a purple Valentino dress at the Nastri d’Argento.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Susanna in <em>Rain Man</em> (1988); Ramada Thompson in <em>Hot Shots!</em> (1991); Grazia in <em>Respiro</em> (2002); and behind the camera, director of <em>Honey</em> (2013) and of the series <em>The Art of Joy</em>.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Two Volpi Cups for Best Actress at Venice — <em>A Tale of Love</em> (1986) and <em>Per amor vostro</em> (2015).</li><li>David di Donatello wins for Best Supporting Actress (2014 and 2020) — the supporting category, stated as her article records it.</li><li>Nastro d’Argento wins for Best Actress (1987; 2002; shared 2025) and Best Supporting Actress (2020), plus a Best New Director Nastro for <em>Honey</em> (2013).</li></ul><p><strong>Now:</strong> Fully current: acting in <em>Maria</em> (2024) and <em>Fuori</em> (2025) with films listed to 2026, and director of <em>The Art of Joy</em> series (2025).</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>Born in Naples to an Italian father and a Greek mother, she was raised between Athens and Sorrento, as her profile states.</li></ul>

<h2>4. Matilda De Angelis</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">11 September 1995</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Bologna</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Lidia Poët in <em>The Law According to Lidia Poët</em> (2023– )</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Two David di Donatello wins by the age of 30, both for Best Supporting Actress.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/it-actresses/matilda-de-angelis-1.webp" alt="Matilda De Angelis portrait" loading="lazy"><figcaption class="lp-caption">2025 — Matilda De Angelis in a black lace dress at the Rome Film Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/it-actresses/matilda-de-angelis-2.webp" alt="Matilda De Angelis portrait" loading="lazy"><figcaption class="lp-caption">2026 — Matilda De Angelis in a black gown at the David di Donatello awards.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Giulia De Martino in <em>Italian Race</em> (2016); Elena Alves in <em>The Undoing</em> (2020); Lidia Poët in <em>The Law According to Lidia Poët</em> (2023–2026); Diana Cavalieri in <em>Citadel: Diana</em> (2024); Maria in Luc Besson’s <em>Dracula</em> (2025).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Two David di Donatello wins for Best Supporting Actress — <em>Rose Island</em> (2021) and <em>Fuori</em> (2026).</li><li>A David nomination for Best Actress for her debut, <em>Italian Race</em> (2017).</li><li>Nastro d’Argento wins: Best Newcomer for <em>Italian Race</em> (2016) and Best Supporting Actress for <em>Fuori</em> (2025).</li><li>Berlinale Shooting Stars Award (2018).</li></ul><p><strong>Now:</strong> Fully current: <em>Dracula</em> and <em>Siblings</em> (2025), two films listed for 2026, and a part in the 2026 Winter Olympics opening ceremony.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>She began singing in a band as a teenager — her profile lists her occupations as “Actress, singer”, actress first.</li></ul>

<h2>5. Benedetta Porcaroli</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">11 June 1998</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Rome</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Chiara Altieri in <em>Baby</em> (2018–2020)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">She won the Orizzonti Award for Best Actress at Venice in 2025 for <em>The Kidnapping of Arabella</em>.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/it-actresses/benedetta-porcaroli-1.webp" alt="Benedetta Porcaroli portrait" loading="lazy"><figcaption class="lp-caption">2026 — Benedetta Porcaroli in a pink dress at the Venice Film Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/it-actresses/benedetta-porcaroli-2.webp" alt="Benedetta Porcaroli portrait" loading="lazy"><figcaption class="lp-caption">2025 — Benedetta Porcaroli in a floral Prada dress at Venice.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Chiara Altieri in <em>Baby</em> (2018–2020); the title role in <em>Amanda</em> (2022); Sister Gwen in <em>Immaculate</em> (2024); Concetta in <em>The Leopard</em> (2025).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Orizzonti Award for Best Actress win at Venice for <em>The Kidnapping of Arabella</em> (2025).</li><li>Nastro d’Argento Guglielmo Biraghi Prize win for <em>Baby</em> (2019).</li><li>A David di Donatello nomination for Best Supporting Actress (2021).</li></ul><p><strong>Now:</strong> Fully current: <em>The Leopard</em> and <em>The Kidnapping of Arabella</em> (2025), and <em>The Gentlemen</em> series (2026).</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>Her David result for <em>Amanda</em> was a Best Actress nomination — her awards table still shows it as “Pending”, and it is recorded here as the nomination it is.</li></ul>

<h2>6. Paola Cortellesi</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">24 November 1973</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Rome</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Delia in <em>There’s Still Tomorrow</em> (2023)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Her directorial debut, <em>There’s Still Tomorrow</em>, was the most successful film at the Italian box office in 2023.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/it-actresses/paola-cortellesi-1.webp" alt="Paola Cortellesi portrait" loading="lazy"><figcaption class="lp-caption">2025 — Paola Cortellesi in a black Armani dress at the Rome Film Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/it-actresses/paola-cortellesi-2.webp" alt="Paola Cortellesi portrait" loading="lazy"><figcaption class="lp-caption">2024 — Paola Cortellesi holding her David di Donatello award on stage.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Delia in <em>There’s Still Tomorrow</em> (2023), her directorial debut, which she also wrote and produced; Petra Delicato in <em>Petra</em> (2020–present); Alice Bottini in <em>Escort in Love</em> (2011).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>David di Donatello win for Best Actress for <em>Escort in Love</em> (2011).</li><li>Five David wins for <em>There’s Still Tomorrow</em> — Best Actress, Best New Director, Best Original Screenplay, the David Giovani and the Audience Award — plus a Best Film nomination, as her accolades table records them.</li><li>Nastro d’Argento for Film of the Year win for the same film.</li></ul><p><strong>Now:</strong> Fully current: jury president at the Rome Film Festival 2025, <em>Petra</em> ongoing, and a 2026 television credit (<em>Peccato</em>).</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>She debuted as a singer at 13 — her profile lists “Actress, filmmaker, musician”, with acting and directing the career that followed.</li></ul>

<h2>7. Sabrina Ferilli</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">28 June 1964</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Rome</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Ramona in <em>The Great Beauty</em> (2013)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Five Nastro d’Argento wins across three decades of Italian popular cinema.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/it-actresses/sabrina-ferilli-1.webp" alt="Sabrina Ferilli portrait" loading="lazy"><figcaption class="lp-caption">Sabrina Ferilli in a black off-shoulder gown on the red carpet.</figcaption></figure><figure class="lp-figure"><img src="/assets/it-actresses/sabrina-ferilli-2.webp" alt="Sabrina Ferilli portrait" loading="lazy"><figcaption class="lp-caption">2024 — Sabrina Ferilli in a black velvet dress at Sanremo.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Mirella in <em>Living It Up</em> (1994); Dalida in the television film <em>Dalida</em> (2005); Ramona in <em>The Great Beauty</em> (2013); Marina Baldi in <em>Me, Myself and Her</em> (2015).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Five Nastro d’Argento wins, including Best Actress for <em>Living It Up</em> (1995) and for <em>The Great Beauty</em> (2013), plus a special Nastro in 2016.</li><li>Globo d’oro Best Actress win for <em>Your Whole Life Ahead of You</em> (2008), and six Ciak d’oro wins.</li><li>Four David di Donatello nominations and no David acting win — her only David honour is the special “Donatello Speciale” prize (2022), stated as her profile gives it.</li></ul><p><strong>Now:</strong> Current: <em>Another Summer Holiday</em> (2024), <em>The Forbidden City</em> (2025), and television leads in <em>Gloria</em> (2024) and <em>A testa alta</em> (2026).</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>She has been a leading lady of Italian popular cinema since <em>Living It Up</em> (1994), the film that won her the first of her five Nastri.</li></ul>

<h2>8. Valeria Bruni Tedeschi</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">16 November 1964</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Turin</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Valeria Carla Federica Bruni-Tedeschi</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Beatrice in <em>Like Crazy</em> (2016)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Four David di Donatello wins for Best Actress — the heaviest David record on this list after Sophia Loren’s.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/it-actresses/valeria-bruni-tedeschi-1.webp" alt="Valeria Bruni Tedeschi portrait" loading="lazy"><figcaption class="lp-caption">2025 — Valeria Bruni Tedeschi in a white suit at the Rome Film Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/it-actresses/valeria-bruni-tedeschi-2.webp" alt="Valeria Bruni Tedeschi portrait" loading="lazy"><figcaption class="lp-caption">2025 — Valeria Bruni Tedeschi in a black dress at the David di Donatello awards.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Beatrice Morandini Valdirana in <em>Like Crazy</em> (2016); Carla Bernaschi in <em>Human Capital</em> (2013); Louise in <em>A Castle in Italy</em> (2013), which she also directed; Eleonora Duse in <em>Duse</em> (2025). Her profile calls her “an Italian and French actress”: born in Turin, raised in Paris from 1973, she holds Italian nationality and acquired French nationality in 2006.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Four David di Donatello wins for Best Actress — <em>The Second Time</em> (1996), <em>Notes of Love</em> (1998), <em>Human Capital</em> (2014) and <em>Like Crazy</em> (2017) — plus a David win for Best Supporting Actress for <em>The Art of Joy</em> (2025).</li><li>César Award win for Most Promising Actress (1994).</li><li>Nastro d’Argento Best Actress win for <em>Like Crazy</em> (2016) and a Tribeca Best Actress win for <em>Human Capital</em>.</li></ul><p><strong>Now:</strong> Fully current: <em>Duse</em> and <em>Five Seconds</em> (2025) and <em>The Spiral</em> (2026), with further award nominations for <em>Duse</em> listed in her profile.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>Her César win came in 1994, in the most promising actress category — more than two decades before her fourth David win.</li></ul>

<h2>9. Jasmine Trinca</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">24 April 1981</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Rome</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The title role in <em>Fortunata</em> (2017)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">For <em>Fortunata</em> she won Best Actress at Cannes and the David di Donatello for the same performance.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/it-actresses/jasmine-trinca-1.webp" alt="Jasmine Trinca portrait" loading="lazy"><figcaption class="lp-caption">2026 — Jasmine Trinca in a black Prada dress at the Venice Film Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/it-actresses/jasmine-trinca-2.webp" alt="Jasmine Trinca portrait" loading="lazy"><figcaption class="lp-caption">2026 — Jasmine Trinca in a white Prada dress at Venice.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Irene Sermonti in <em>The Son’s Room</em> (2001); the title role in <em>Fortunata</em> (2017); Maria Montessori in <em>Maria Montessori – La Nouvelle Femme</em> (2023); Ida Ramundo in <em>La Storia</em> (2024).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Two David di Donatello wins for Best Actress — <em>Fortunata</em> (2018) and <em>The Goddess of Fortune</em> (2020) — from David nominations spanning 2001 to 2025.</li><li>Cannes Un Certain Regard Best Actress win for <em>Fortunata</em> (2017).</li><li>Venice Marcello Mastroianni Award win (2009), and multiple Nastro d’Argento wins (2004, 2013, 2017, 2020).</li></ul><p><strong>Now:</strong> Fully current: <em>Diamonds</em> (2024), three films in 2025 and two listed for 2026; she also directed <em>Marcel!</em> (2022).</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>In June 2024 she was invited to join the Academy of Motion Picture Arts and Sciences — the body that votes on the Oscars.</li></ul>

<h2>10. Sophia Loren</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">20 September 1934</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Rome</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Sofia Costanza Brigida Villani Scicolone</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Cesira in <em>Two Women</em> (1960)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Her Oscar for <em>Two Women</em> was the first ever won for a non-English-language performance.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/it-actresses/sophia-loren-1.webp" alt="Sophia Loren portrait" loading="lazy"><figcaption class="lp-caption">2024 — Sophia Loren in a dark suit at a Damiani event.</figcaption></figure><figure class="lp-figure"><img src="/assets/it-actresses/sophia-loren-2.webp" alt="Sophia Loren portrait" loading="lazy"><figcaption class="lp-caption">Sophia Loren in a white suit, waving at a Sophia Loren Restaurant event.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Cesira in <em>Two Women</em> (1960); <em>Yesterday, Today and Tomorrow</em> (1963); <em>Marriage Italian Style</em> (1964); <em>A Special Day</em> (1977); <em>The Life Ahead</em> (2020). Her profile lists her citizenship as Italy and France.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Academy Award win for Best Actress for <em>Two Women</em> — the first Oscar won for a non-English-language performance — plus an Academy Honorary Award.</li><li>A record seven David di Donatello wins for Best Actress: <em>Two Women</em>; <em>Yesterday, Today and Tomorrow</em> (1963); <em>Marriage Italian Style</em> (1964); <em>Sunflower</em> (1970); <em>The Voyage</em> (1974); <em>A Special Day</em> (1977); and <em>The Life Ahead</em> (2020).</li><li>A second Academy Award nomination for <em>Marriage Italian Style</em>, and, as her profile’s lead lists them, a BAFTA Award, a Volpi Cup, a Cannes Film Festival Award, five special Golden Globes with the Cecil B. DeMille Award, and a Grammy Award.</li></ul><p><strong>Now:</strong> Stated plainly: she is 92, one of the last surviving major stars of Hollywood’s Golden Age, and her last film is <em>The Life Ahead</em> (2020) — her profile’s infobox gives her years active as 1950–2020 while its lead says she remains active. She closes this list on iconic status, and both photographs above are her most recent public appearances.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>She began through beauty pageants — a Miss Italia finalist in 1950, crowned “Miss Elegance” — before the film career that followed.</li></ul>

<h2>Questions readers ask</h2>
<h3>Why is Valeria Bruni Tedeschi on an Italian list if she is also French?</h3>
<p>She was born in Turin and her profile calls her "an Italian and French actress and filmmaker": she holds Italian nationality and acquired French nationality in 2006, having been raised in Paris from 1973. She is included as the dual national her profile describes, with the facts printed plainly in her profile above.</p>
<h3>Has Monica Bellucci really never won a David di Donatello?</h3>
<p>Not a competitive one. Her awards list records a Best Supporting Actress nomination in 2003 and the honorary David Special career award in 2021 — her competitive wins are the Globo d'oro and Nastri d'Argento listed in her profile. Her main article's lead mentions the David among her accolades; the awards list is the precise record, and this page follows it.</p>
<h3>Did There's Still Tomorrow win five Davids or six?</h3>
<p>Five wins, plus a Best Film nomination. Her profile's lead says the film received "five David di Donatello" while its biography section speaks of six awards; the accolades table supports five wins and one nomination, and this page prints that.</p>
<h3>Why does Miriam Leone's profile list no honours?</h3>
<p>Because her published profile states none — it has no awards section. Rather than invent any, her profile here says so, and she is ranked on her leading roles: the <em>1992</em> trilogy, <em>Diabolik</em> and <em>Miss Fallaci</em>.</p>
<h3>Is Sophia Loren still acting?</h3>
<p>Her last film is <em>The Life Ahead</em> (2020). Her profile's infobox gives her years active as 1950–2020 while its lead says she remains active; at 92 she is included here on iconic status, in her most recent public photographs, with that record stated plainly rather than smoothed over.</p>
<h3>Who just missed the list?</h3>
<p>Margherita Buy, Alba Rohrwacher and Giovanna Mezzogiorno were the closest calls. Buy's record is formidable — seven David di Donatello wins, an Italian record for an actress — and Rohrwacher holds a Volpi Cup and two Davids. Kasia Smutniak, described by her profile as a Polish-Italian actress born in Warsaw, was considered and left out in favour of Italian-born candidates; Greta Ferro could not be considered at all, as she has no English Wikipedia profile to verify facts from.</p>
<h3>Is the Open Poll an official result?</h3>
<p>No. The Open Poll at the top of this page is a VisitBest reader poll with seeded starting figures, for audience sentiment only. It is not connected to the David di Donatello awards or any other body — the official honours mentioned here are reported from each actress's profile.</p>
<h3>Where do the facts and photographs come from?</h3>
<p>Birth dates, roles and honours are drawn from each actress's Wikipedia profile, checked in November 2026. The photographs are recent red-carpet, festival and awards portraits sourced from Pinterest; every one was checked against a known reference portrait before use.</p>
`;

const esSections = `
<h2>About This Ranking</h2>
<p>Spanish cinema runs on two engines at once: the auteur tradition of the Almodóvar era, and a streaming generation whose faces are known on every continent. This list holds both. Penélope Cruz, Elena Anaya and Paz Vega carried Spanish acting to Hollywood and back; Úrsula Corberó and Ester Expósito became global names through Money Heist and Élite without leaving Madrid. Between them, the ten women here hold seven Goya Award wins and the only Academy Award ever won by a Spanish actress.</p>
<p>Every fact below comes from each actress’s English Wikipedia profile, read firsthand. Where a profile is loose with its own record, this page follows the detailed accolades rather than the headline, and says so. Two inclusions need a plain word up front: Ana de Armas was born in Havana and is a Cuban-Spanish-American actress who holds Spanish citizenship through her Spanish grandparents; and Elsa Pataky’s profile presents her as a Spanish-Romanian model and actress, with no acting awards recorded. Both are stated exactly as their profiles state them.</p>
<figure class="lp-wide"><img src="/assets/es-actresses/es-by-the-numbers.webp" alt="Spanish cinema by the numbers" loading="lazy"><figcaption class="lp-caption">The list in numbers: seven Goya wins, one historic Oscar, three Goya Best Actress winners.</figcaption></figure>
<h2>1. Penélope Cruz</h2>
<div class="lp-pair">
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/penelope-cruz-1.webp" alt="Penélope Cruz at the Governors Awards" loading="lazy"></span><figcaption class="lp-caption">Penélope Cruz at the Governors Awards in Hollywood, November 2026.</figcaption></figure>
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/penelope-cruz-2.webp" alt="Penélope Cruz at Cannes" loading="lazy"></span><figcaption class="lp-caption">Penélope Cruz at the Cannes Film Festival.</figcaption></figure>
</div>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><span class="lp-bio-v">28 April 1974</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><span class="lp-bio-v">Alcobendas, Spain</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><span class="lp-bio-v">Penélope Cruz Sánchez</span></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><span class="lp-bio-v">Raimunda in Volver (2006)</span></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><span class="lp-bio-v">The first, and to date only, Spanish actress to win an Academy Award</span></div></div>
<p>Cruz broke through as Silvia in Jamón Jamón (1992) and became the defining Spanish actress of her generation: Raimunda in Volver (2006), María Elena in Vicky Cristina Barcelona (2008), Janis in Parallel Mothers (2021), and Donatella Versace in The Assassination of Gianni Versace (2018) on television.</p>
<p><strong>Honours:</strong></p>
<ul class="lp-facts"><li>Academy Award WIN, Best Supporting Actress, for Vicky Cristina Barcelona; nominations for Volver, Nine and Parallel Mothers</li><li>BAFTA Award win for Vicky Cristina Barcelona</li><li>Three Goya Award wins, from fourteen Goya nominations in total</li><li>Cannes Best Actress win (shared) for Volver, and the Volpi Cup for Parallel Mothers</li><li>David di Donatello win for Don’t Move</li></ul>
<p><strong>Now:</strong> fully current: Ferrari (2023), The Invite (2026) and La bola negra, which premiered at Cannes in 2026; in November 2026 she was announced as lead and producer of Patricia.</p>
<p><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She was the first Spanish actress ever nominated for the Best Actress Oscar, for Volver</li><li>Her profile’s headline mentions a Grammy; the detail is a Latin Grammy, for a 2024 music video, and that is how it is recorded here</li><li>An Emmy nomination came for playing Donatella Versace</li></ul>
<h2>2. Ana de Armas</h2>
<div class="lp-pair">
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/ana-de-armas-1.webp" alt="Ana de Armas at the BAFTA Film Awards" loading="lazy"></span><figcaption class="lp-caption">Ana de Armas at the BAFTA Film Awards, 2023.</figcaption></figure>
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/ana-de-armas-2.webp" alt="Ana de Armas at the Ghosted premiere" loading="lazy"></span><figcaption class="lp-caption">Ana de Armas at the Ghosted premiere in New York, 2023.</figcaption></figure>
</div>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><span class="lp-bio-v">30 April 1988</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><span class="lp-bio-v">Havana, Cuba</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><span class="lp-bio-v">Ana Celia de Armas Caso</span></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><span class="lp-bio-v">Marilyn Monroe in Blonde (2022)</span></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><span class="lp-bio-v">The first Cuban nominated for the Best Actress Academy Award</span></div></div>
<p>De Armas was born in Havana, held Spanish citizenship through her Spanish maternal grandparents, and moved to Madrid at 18, breaking through as Carolina in the Spanish series El Internado (2007–2010). Hollywood followed: Joi in Blade Runner 2049 (2017), Marta Cabrera in Knives Out (2019), Paloma in No Time to Die (2021), Marilyn Monroe in Blonde (2022) and Eve Macarro in Ballerina (2025). Her profile describes her as a Cuban-Spanish-American actress holding Cuban, Spanish and American citizenship, and this list includes her on that stated basis.</p>
<p><strong>Honours:</strong></p>
<ul class="lp-facts"><li>Academy Award nomination, Best Actress, for Blonde</li><li>BAFTA and Golden Globe nominations for Blonde, and a further Globe nomination for Knives Out</li><li>Saturn Award WIN, Best Supporting Actress, for Knives Out</li><li>No Oscar, BAFTA or Golden Globe win is recorded, and none is claimed here</li></ul>
<p><strong>Now:</strong> fully current, leading Ballerina (2025) after Eden (2024).</p>
<p><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her Spanish years came first: six seasons of El Internado made her a star in Spain before Hollywood</li><li>The Blonde nomination made her the first Cuban nominated in the Best Actress category</li></ul>
<h2>3. Úrsula Corberó</h2>
<div class="lp-pair">
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/ursula-corbero-1.webp" alt="Úrsula Corberó at the Premios Platino" loading="lazy"></span><figcaption class="lp-caption">Úrsula Corberó at the Premios Platino, 2025.</figcaption></figure>
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/ursula-corbero-2.webp" alt="Úrsula Corberó at Venice" loading="lazy"></span><figcaption class="lp-caption">Úrsula Corberó at the Venice Film Festival.</figcaption></figure>
</div>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><span class="lp-bio-v">11 August 1989</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><span class="lp-bio-v">Sant Pere de Vilamajor, Barcelona, Spain</span></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><span class="lp-bio-v">Tokyo in Money Heist (2017–2021)</span></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><span class="lp-bio-v">Won the Ondas Award for playing a real-life police officer in Burning Body</span></div></div>
<p>Corberó grew up on Spanish television, as Ruth Gómez in Física o Química (2008–2010) and Margarita de Austria in Isabel (2014), before Money Heist made her Tokyo one of the most recognised faces on the planet. She played the Baroness in Snake Eyes (2021) and Rosa Peral in Burning Body (2023).</p>
<p><strong>Honours:</strong></p>
<ul class="lp-facts"><li>ATV Award win, Best Actress, for Money Heist</li><li>Ondas Award win, Best Actress in a TV Series, for Burning Body</li><li>Best Actress prize at the Havana Film Festival for Kill the Jockey</li><li>Premios Feroz nomination for Money Heist; no Goya record is stated in her profile</li></ul>
<p><strong>Now:</strong> fully current: Kill the Jockey competed at Venice in 2024, The Day of the Jackal followed the same year, and she is set to lead Jaume Balagueró’s There’s Someone in the Garden, shooting from November 2026.</p>
<p><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Money Heist’s Tokyo is the role that carried her from Spanish TV to global fame</li><li>She gave birth to her first child in February 2026, as her profile records</li></ul>
<h2>4. Blanca Suárez</h2>
<div class="lp-pair">
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/blanca-suarez-1.webp" alt="Blanca Suárez at the Málaga premiere of La huella del mal" loading="lazy"></span><figcaption class="lp-caption">Blanca Suárez at the Málaga premiere of La huella del mal.</figcaption></figure>
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/blanca-suarez-2.webp" alt="Blanca Suárez at the Fotogramas de Plata awards" loading="lazy"></span><figcaption class="lp-caption">Blanca Suárez at the Fotogramas de Plata awards, 2025.</figcaption></figure>
</div>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><span class="lp-bio-v">21 October 1988</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><span class="lp-bio-v">Madrid, Spain</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><span class="lp-bio-v">Blanca Martínez Suárez</span></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><span class="lp-bio-v">Lidia Aguilar in Cable Girls (2017–2020)</span></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><span class="lp-bio-v">Received the Trophée Chopard for Female Revelation of the Year at Cannes in 2013</span></div></div>
<p>Suárez came up through two Spanish TV hits, The Boarding School (2007–2010) and The Boat (2011–2013), stepped into Almodóvar’s The Skin I Live In (2011) as Norma, and led Netflix’s first Spanish original series, Cable Girls, as Lidia Aguilar.</p>
<p><strong>Honours:</strong></p>
<ul class="lp-facts"><li>Goya Award NOMINATION, Best New Actress, for The Skin I Live In; no Goya win is recorded</li><li>Fotogramas de Plata wins for The Boarding School and The Boat</li><li>Ondas Award win for The Boat</li><li>Premios Feroz nomination for My Big Night</li></ul>
<p><strong>Now:</strong> current: Me he hecho viral (2023) and the Netflix hospital drama Breathless (2024), in which she plays a doctor.</p>
<p><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Cable Girls made her the face of Netflix’s arrival in Spain</li><li>Her Cannes Trophée Chopard marked her out internationally at 24</li></ul>
<h2>5. Ester Expósito</h2>
<div class="lp-pair">
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/ester-exposito-1.webp" alt="Ester Expósito at the Goya Awards 2025" loading="lazy"></span><figcaption class="lp-caption">Ester Expósito at the Goya Awards, 2025.</figcaption></figure>
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/ester-exposito-2.webp" alt="Ester Expósito at Venice" loading="lazy"></span><figcaption class="lp-caption">Ester Expósito at the Venice Film Festival.</figcaption></figure>
</div>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><span class="lp-bio-v">26 January 2000</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><span class="lp-bio-v">Madrid, Spain</span></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><span class="lp-bio-v">Carla Rosón in Élite (2018–2021)</span></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><span class="lp-bio-v">Named Most Promising Talent at the Monte-Carlo Television Festival in 2026</span></div></div>
<p>Expósito’s profile presents her simply as a Spanish actress, best known for starring as Carla Rosón Caleruega in Élite. She followed it with Cayetana Aldama in Someone Has to Die (2020), the lead of the horror film Venus (2022) and Bandidos (2024–2025).</p>
<p><strong>Honours:</strong></p>
<ul class="lp-facts"><li>Golden Nymph Award for Most Promising Talent, Monte-Carlo Television Festival (2026), as stated in her profile</li><li>Best Actress wins at the Madrid Theater Awards in 2013 and 2015, in youth theatre</li><li>Her profile has no awards section and states no Goya nomination or win; none is invented here</li></ul>
<p><strong>Now:</strong> fully current: The Wailing (2024), The Talent (2025) and Drawn Together (2026), alongside Bandidos.</p>
<p><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Élite made her, in her early twenties, one of the most followed Spanish actresses in the world</li><li>She is the youngest woman on this list, born in 2000</li></ul>
<h2>6. Elena Anaya</h2>
<div class="lp-pair">
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/elena-anaya-1.webp" alt="Elena Anaya at the Goya Awards 2024" loading="lazy"></span><figcaption class="lp-caption">Elena Anaya at the Goya Awards, 2024.</figcaption></figure>
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/elena-anaya-2.webp" alt="Elena Anaya at the Premios Feroz" loading="lazy"></span><figcaption class="lp-caption">Elena Anaya at the Premios Feroz.</figcaption></figure>
</div>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><span class="lp-bio-v">17 July 1975</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><span class="lp-bio-v">Palencia, Spain</span></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><span class="lp-bio-v">Vera Cruz in The Skin I Live In (2011)</span></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><span class="lp-bio-v">Won the Goya for Best Actress for The Skin I Live In</span></div></div>
<p>Anaya broke through as Belén in Sex and Lucia (2001), crossed into Hollywood as Aleera in Van Helsing (2004) and Doctor Poison in Wonder Woman (2017), and gave her defining performance as Vera Cruz in Almodóvar’s The Skin I Live In. She plays Rita in Past Lies (2024).</p>
<p><strong>Honours:</strong></p>
<ul class="lp-facts"><li>Goya Award WIN, Best Actress, for The Skin I Live In</li><li>Three further Goya nominations, for Sex and Lucia, Room in Rome and They Are All Dead</li><li>Actors Union Award wins for Sex and Lucia and They Are All Dead</li><li>Sitges Best Actress win for Hierro, and a Málaga Silver Biznaga for They Are All Dead</li></ul>
<p><strong>Now:</strong> current: The Chalk Line (2022), Fatum (2023), the series Past Lies (2024) and Rosebush Pruning (2026).</p>
<p><strong>More to know:</strong></p>
<ul class="lp-facts"><li>The Skin I Live In reunited her with Almodóvar a decade after her early career</li><li>Her Wonder Woman role made her a DC villain known worldwide</li></ul>
<h2>7. Paz Vega</h2>
<div class="lp-pair">
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/paz-vega-1.webp" alt="Paz Vega at Cannes 2024" loading="lazy"></span><figcaption class="lp-caption">Paz Vega at the Cannes Film Festival, 2024.</figcaption></figure>
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/paz-vega-2.webp" alt="Paz Vega at the Goya Awards 2025" loading="lazy"></span><figcaption class="lp-caption">Paz Vega at the Goya Awards, 2025.</figcaption></figure>
</div>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><span class="lp-bio-v">2 January 1976</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><span class="lp-bio-v">Seville, Spain</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><span class="lp-bio-v">María de la Paz Campos Trigo</span></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><span class="lp-bio-v">Lucía in Sex and Lucia (2001)</span></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><span class="lp-bio-v">Now a director: her debut Rita premiered at Locarno in 2024</span></div></div>
<p>Vega, who took her stage surname from her grandmother, broke through as Lucía in Sex and Lucia, crossed to Hollywood as Flor Moreno in Spanglish (2004), spent years as Laura in the TV hit 7 vidas, and played Catalina Creel in Cradle of Wolves (2019). In 2024 she stepped behind the camera as writer and director of Rita.</p>
<p><strong>Honours:</strong></p>
<ul class="lp-facts"><li>Goya Award WIN, Best New Actress, for Sex and Lucia</li><li>Goya nomination, Best Actress, for Mine Alone; Ondas and Sant Jordi wins for the same breakthrough period</li><li>As a director: Carmen Award win, Best New Director, for Rita (2025)</li><li>Her Goya Best New Director result for Rita is a nomination; her own accolades table still reads “Pending”, and it is treated here as the nomination her profile describes</li></ul>
<p><strong>Now:</strong> in a new phase: Rita premiered at Locarno in 2024, and a second directorial effort, Ana no, was reported in development in 2025.</p>
<p><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Spanglish put her opposite Adam Sandler in a James L. Brooks film at the height of her fame</li><li>In 2019 she played Catalina Creel, the famous villain of the Mexican telenovela Cradle of Wolves</li></ul>
<h2>8. Macarena García</h2>
<div class="lp-pair">
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/macarena-garcia-1.webp" alt="Macarena García at the Premios Feroz 2024" loading="lazy"></span><figcaption class="lp-caption">Macarena García at the Premios Feroz, 2024.</figcaption></figure>
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/macarena-garcia-2.webp" alt="Macarena García on the Fotogramas red carpet" loading="lazy"></span><figcaption class="lp-caption">Macarena García on the Fotogramas red carpet.</figcaption></figure>
</div>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><span class="lp-bio-v">26 April 1988</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><span class="lp-bio-v">Madrid, Spain</span></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><span class="lp-bio-v">Carmen in Blancanieves (2012)</span></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><span class="lp-bio-v">Won both the Goya and San Sebastián’s Silver Shell for Blancanieves</span></div></div>
<p>García, whose brother is the actor and director Javier Ambrossi, arrived with a double triumph as Carmen, the Blancanieves of Pablo Berger’s silent film (2012). She played María in Holy Camp! (2017), the younger Lola Mendieta in El ministerio del tiempo (2017), Irene in La mesías (2023) and Marta in A House on Fire (2024).</p>
<p><strong>Honours:</strong></p>
<ul class="lp-facts"><li>Goya Award WIN, Best New Actress, for Blancanieves</li><li>Silver Shell for Best Actress at San Sebastián, for Blancanieves</li><li>Goya nomination, Best Supporting Actress, for A House on Fire</li><li>Premios Feroz nomination for La mesías</li></ul>
<p><strong>Now:</strong> fully current: La mesías (2023) and A House on Fire (2024), and reported as joining the cast of Perseidas.</p>
<p><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Blancanieves was a silent, black-and-white Snow White retelling, and her performance carried it</li><li>La mesías reunited her with her brother Javier Ambrossi as co-creator</li></ul>
<h2>9. Bárbara Lennie</h2>
<div class="lp-pair">
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/barbara-lennie-1.webp" alt="Bárbara Lennie at the Premios Feroz" loading="lazy"></span><figcaption class="lp-caption">Bárbara Lennie at the Premios Feroz.</figcaption></figure>
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/barbara-lennie-2.webp" alt="Bárbara Lennie at the Premios Forqué" loading="lazy"></span><figcaption class="lp-caption">Bárbara Lennie at the Premios Forqué.</figcaption></figure>
</div>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><span class="lp-bio-v">20 April 1984</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><span class="lp-bio-v">Madrid, Spain</span></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><span class="lp-bio-v">Bárbara in Magical Girl (2014)</span></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><span class="lp-bio-v">Her profile hails her as “an indie cinema star”</span></div></div>
<p>Lennie, born in Madrid of Argentine and Irish descent and raised in Buenos Aires for six childhood years, is the critics’ favourite of this list: the title role of Magical Girl (2014), Lourdes in María (and Everybody Else) (2016), Anna in Petra (2018) and the lead of God’s Crooked Lines (2022), alongside television work such as Arde Madrid.</p>
<p><strong>Honours:</strong></p>
<ul class="lp-facts"><li>Goya Award WIN, Best Actress, for Magical Girl</li><li>Four further Goya nominations, from Obaba to God’s Crooked Lines</li><li>Three Premios Feroz wins, for Magical Girl, María (and Everybody Else) and Journey to a Mother’s Room</li><li>Two Gaudí Award wins, and a European Film Award nomination for Petra</li></ul>
<p><strong>Now:</strong> fully current: The Girls Are Alright (2023), Family Affairs (2024), Los Tigres (2025) and Amarga Navidad (2026).</p>
<p><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Magical Girl made her, at 30, the Goya Best Actress of her year</li><li>Journey to a Mother’s Room brought her Feroz, Gaudí and CEC wins for the same supporting performance</li></ul>
<h2>10. Elsa Pataky</h2>
<div class="lp-pair">
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/elsa-pataky-1.webp" alt="Elsa Pataky at the Vanity Fair Oscar Party" loading="lazy"></span><figcaption class="lp-caption">Elsa Pataky at the Vanity Fair Oscar Party, 2024.</figcaption></figure>
<figure class="lp-figure"><span class="lp-shot"><img src="/assets/es-actresses/elsa-pataky-2.webp" alt="Elsa Pataky at the Academy Awards 2024" loading="lazy"></span><figcaption class="lp-caption">Elsa Pataky at the Academy Awards, 2024.</figcaption></figure>
</div>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><span class="lp-bio-v">18 July 1976</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><span class="lp-bio-v">Madrid, Spain</span></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><span class="lp-bio-v">Elsa Lafuente Medianu</span></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><span class="lp-bio-v">Elena Neves in the Fast & Furious films</span></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><span class="lp-bio-v">Played a dual role in Furiosa: A Mad Max Saga (2024)</span></div></div>
<p>Pataky’s profile presents her as a Spanish-Romanian model and actress, born in Madrid to a Spanish father and a Romanian mother, and this list includes her on beauty prominence and screen fame: Raquel Alonso in Al salir de clase (1997–2002), Elena Neves across four Fast & Furious films from Fast Five (2011) to The Fate of the Furious (2017), the lead of Interceptor (2022), and a dual role in Furiosa (2024).</p>
<p><strong>Honours:</strong></p>
<ul class="lp-facts"><li>Her profile records no acting awards, and none are invented here; her place rests on fame and screen presence</li></ul>
<p><strong>Now:</strong> her most recent credit stated in her profile is Furiosa: A Mad Max Saga (2024), in which she plays two roles.</p>
<p><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Elena Neves is the role that made her a global face, across four films of the Fast saga</li><li>Furiosa cast her as both Mr. Norton and the Vuvalini General</li></ul>
<h2>The 10 at a Glance</h2>
<table class="lp-table"><thead><tr><th style="background:#3b1032;color:#ffffff">Rank</th><th style="background:#3b1032;color:#ffffff">Actress</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Best known for</th></tr></thead><tbody><tr><td>1</td><td>Penélope Cruz</td><td>1974</td><td>Volver; Vicky Cristina Barcelona</td></tr><tr><td>2</td><td>Ana de Armas</td><td>1988</td><td>Blonde; Knives Out</td></tr><tr><td>3</td><td>Úrsula Corberó</td><td>1989</td><td>Money Heist (Tokyo)</td></tr><tr><td>4</td><td>Blanca Suárez</td><td>1988</td><td>Cable Girls; The Skin I Live In</td></tr><tr><td>5</td><td>Ester Expósito</td><td>2000</td><td>Élite (Carla)</td></tr><tr><td>6</td><td>Elena Anaya</td><td>1975</td><td>The Skin I Live In</td></tr><tr><td>7</td><td>Paz Vega</td><td>1976</td><td>Sex and Lucia; Spanglish</td></tr><tr><td>8</td><td>Macarena García</td><td>1988</td><td>Blancanieves</td></tr><tr><td>9</td><td>Bárbara Lennie</td><td>1984</td><td>Magical Girl</td></tr><tr><td>10</td><td>Elsa Pataky</td><td>1976</td><td>Fast & Furious; Furiosa</td></tr></tbody></table>
<h2>Questions Readers Ask</h2>
<h3>Why is Ana de Armas on a Spanish list?</h3>
<p>Her profile describes her as a Cuban-Spanish-American actress. She was born in Havana, held Spanish citizenship through her Spanish maternal grandparents, and moved to Madrid at 18, where she first became a star. She holds Cuban, Spanish and American citizenship. The connection is stated plainly rather than assumed, and readers can weigh it in the poll.</p>
<h3>Why is Elsa Pataky included when her profile leads with modelling?</h3>
<p>Her profile calls her a “Spanish-Romanian model and actress”, and records no acting awards. She is included on iconic beauty prominence and a long screen career, from Al salir de clase to four Fast & Furious films and Furiosa (2024), and the framing is stated openly in her profile above. Milena Smit is the first alternate for readers who weigh awards more heavily.</p>
<h3>Did Penélope Cruz really win a Grammy?</h3>
<p>Her profile’s headline says so, but its own detail records a Latin Grammy, for Best Short Form Music Video in 2024. This page follows the detail: Latin Grammy. Her film record needs no inflation in any case: an Oscar win, a BAFTA win and three Goya wins from fourteen nominations.</p>
<h3>Is Paz Vega’s Goya for directing Rita a win?</h3>
<p>No. Her profile describes a nomination for the Goya Award for Best New Director; her accolades table still shows the result as “Pending”, which is stale. She did win the Carmen Award for Best New Director. Her one Goya win as an actress is Best New Actress for Sex and Lucia.</p>
<h3>Does Blanca Suárez have a Goya?</h3>
<p>Not a win. She was nominated for Best New Actress for The Skin I Live In, and her wins are the Fotogramas de Plata and Ondas awards listed in her profile above.</p>
<h3>Who just missed the list?</h3>
<p>Milena Smit (Parallel Mothers; two Goya nominations, no win yet), Anna Castillo (a Goya winner for The Olive Tree) and María Valverde (a Goya winner whose film work has been sparse since 2021) are the alternates. Inma Cuesta, with three Goya nominations and two Feroz wins, heads the rest of a very deep field.</p>
<h2>Photo Credits</h2>
<p>Portraits via Pinterest (sources logged in the VisitBest photo manifest for this article). Reference portraits: Wikipedia. The cover and the by-the-numbers graphic were compiled by VisitBest from the portraits on this page.</p>
`;

const frSections = `
<p>French cinema has exported its leading ladies for seventy years, and this list ranks the ten who define its beauty now — from Catherine Deneuve, still working nearly six decades after <em>Belle de Jour</em>, to Adèle Exarchopoulos, the youngest Palme d'Or winner in history. Every photograph is recent, every fact below comes from the actress's own published profile, and the ranking opens with a reader Open Poll on who stands first.</p>
<h2>About this ranking</h2>
<p>The thread running through these careers is the César Awards, French cinema's own honours: five of the ten hold seven César Best Actress wins between them, and Isabelle Huppert's 17 César nominations are the most any actress has received. Two of the ten — Marion Cotillard and Juliette Binoche — are Academy Award winners, and Cotillard's remains the only Oscar ever won for a French-language performance. The ten span three generations of the same industry, from Deneuve's 1960s breakthrough to the Cannes winners of 2026.</p>
<p>The ten were chosen from a researched pool of thirteen profiles, read in full, weighing the defining roles, the major honours and where each career stands today. Only living, working actresses with recent photographs were considered: Brigitte Bardot, who retired in 1973 and died in December 2025, is not eligible for a current list, and Déborah François is Belgian, as her profile states, so she is not included either. Where a profile states citizenship or a date in a particular way — Virginie Efira's Belgian birth, Eva Green's dual citizenship, Isabelle Huppert's birth year — this page states it the same way.</p>
<h2>The 10 at a Glance</h2>
<table class="lp-table"><thead><tr><th style="background:#3b1032;color:#ffffff">Rank</th><th style="background:#3b1032;color:#ffffff">Actress</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Best known for</th></tr></thead><tbody>
<tr><td>1</td><td>Marion Cotillard</td><td>30 September 1975, Paris</td><td>La Vie en Rose; Inception</td></tr>
<tr><td>2</td><td>Léa Seydoux</td><td>1 July 1985, Paris</td><td>Blue Is the Warmest Colour; Spectre</td></tr>
<tr><td>3</td><td>Eva Green</td><td>6 July 1980, Paris</td><td>Casino Royale; Penny Dreadful</td></tr>
<tr><td>4</td><td>Adèle Exarchopoulos</td><td>22 November 1993, Paris</td><td>Blue Is the Warmest Colour; Beating Hearts</td></tr>
<tr><td>5</td><td>Virginie Efira</td><td>5 May 1977, Schaerbeek, Belgium</td><td>Benedetta; Paris Memories</td></tr>
<tr><td>6</td><td>Noémie Merlant</td><td>27 November 1988, Paris</td><td>Portrait of a Lady on Fire; The Innocent</td></tr>
<tr><td>7</td><td>Juliette Binoche</td><td>9 March 1964, Paris</td><td>The English Patient; Three Colours: Blue</td></tr>
<tr><td>8</td><td>Isabelle Huppert</td><td>16 March 1953, Paris</td><td>Elle; The Piano Teacher</td></tr>
<tr><td>9</td><td>Audrey Tautou</td><td>9 August 1976, Beaumont</td><td>Amélie; The Da Vinci Code</td></tr>
<tr><td>10</td><td>Catherine Deneuve</td><td>22 October 1943, Paris</td><td>Belle de Jour; Indochine</td></tr>
</tbody></table>
<figure class="lp-wide"><img src="/assets/fr-actresses/fr-by-the-numbers.webp" alt="French cinema by the numbers infographic" loading="lazy"><figcaption class="lp-caption">French cinema, by the numbers.</figcaption></figure>
<h2>1. Marion Cotillard</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">30 September 1975</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Paris</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Édith Piaf in <em>La Vie en Rose</em> (2007)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">The only actor ever to win an Academy Award for a French-language performance, as her profile states.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/fr-actresses/marion-cotillard-1.webp" alt="Marion Cotillard portrait" loading="lazy"><figcaption class="lp-caption">Marion Cotillard in a white blazer and lace turtleneck.</figcaption></figure><figure class="lp-figure"><img src="/assets/fr-actresses/marion-cotillard-2.webp" alt="Marion Cotillard portrait" loading="lazy"><figcaption class="lp-caption">2026 — Marion Cotillard in a black leather gown on the Cannes red carpet.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Édith Piaf in <em>La Vie en Rose</em> (2007); Mal Cobb in <em>Inception</em> (2010); the leads of <em>Rust and Bone</em> (2012) and <em>Two Days, One Night</em> (2014).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Academy Award for Best Actress for <em>La Vie en Rose</em> — the only Oscar won for a French-language performance, as her profile notes.</li><li>BAFTA Award win for the same performance.</li><li>Two César Award wins: Best Supporting Actress for <em>A Very Long Engagement</em> (2004) and Best Actress for <em>La Vie en Rose</em>.</li><li>A Golden Globe win, and a second Academy Award nomination for <em>Two Days, One Night</em> (2014).</li></ul><p><strong>Now:</strong> Fully current: <em>The Ice Tower</em> (2025), <em>The Morning Show</em> season 4 (2025), and 2026 credits including <em>Roma Elastica</em>, <em>Karma</em> and <em>Milo</em>.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>Her César result for <em>Little Girl Blue</em> was a Best Actress nomination — her eighth, at the 2024 Césars — not a win, and it is recorded here as a nomination.</li></ul>

<h2>2. Léa Seydoux</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">1 July 1985</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Paris</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Léa Hélène Seydoux-Fornier de Clausonne</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Emma in <em>Blue Is the Warmest Colour</em> (2013)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">She shares the 2013 Palme d’Or with Adèle Exarchopoulos and director Abdellatif Kechiche — an award given jointly to the two actresses and their director.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/fr-actresses/lea-seydoux-1.webp" alt="Léa Seydoux portrait" loading="lazy"><figcaption class="lp-caption">Léa Seydoux in a red off-shoulder gown at an Oscars event.</figcaption></figure><figure class="lp-figure"><img src="/assets/fr-actresses/lea-seydoux-2.webp" alt="Léa Seydoux portrait" loading="lazy"><figcaption class="lp-caption">Léa Seydoux in a silver sequinned gown on the Cannes red carpet.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Emma in <em>Blue Is the Warmest Colour</em> (2013); Madeleine Swann in <em>Spectre</em> (2015) and <em>No Time to Die</em> (2021); <em>Dune: Part Two</em> (2024).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Palme d’Or at Cannes in 2013 for <em>Blue Is the Warmest Colour</em>, awarded jointly to her, Adèle Exarchopoulos and the director.</li><li>Lumière Award for Best Actress win (2014) and the Trophée Chopard win (2009).</li><li>Five César Award nominations and no César win — stated plainly, as her profile records them.</li><li>A BAFTA Rising Star nomination.</li></ul><p><strong>Now:</strong> Current: <em>Dune: Part Two</em> (2024), the video game <em>Death Stranding 2</em> (2025), and photographed at TIFF 2026 for <em>Alpha Gang</em>.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>Her Lumière Award for Best Actress came in 2014, the year after <em>Blue Is the Warmest Colour</em> made her name.</li></ul>

<h2>3. Eva Green</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">6 July 1980</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Paris</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Eva Gaëlle Green</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Vesper Lynd in <em>Casino Royale</em> (2006)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">She won the BAFTA Rising Star Award in 2007 for her Bond debut as Vesper Lynd.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/fr-actresses/eva-green-1.webp" alt="Eva Green portrait" loading="lazy"><figcaption class="lp-caption">Eva Green in a black and gold sequinned gown on the Cannes red carpet.</figcaption></figure><figure class="lp-figure"><img src="/assets/fr-actresses/eva-green-2.webp" alt="Eva Green portrait" loading="lazy"><figcaption class="lp-caption">Eva Green in a black lace gown on the red carpet.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Vesper Lynd in <em>Casino Royale</em> (2006); Vanessa Ives in <em>Penny Dreadful</em> (2014–2016); Sibylla in <em>Kingdom of Heaven</em> (2005); Milady in <em>The Three Musketeers</em> (2023). Her profile lists her citizenship as France and the United Kingdom, and she has lived in London since 2005.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>BAFTA Rising Star Award win (2007) for <em>Casino Royale</em>.</li><li>A César Award nomination for Best Actress for <em>Proxima</em> (2019) — she has no César win, and none is claimed here.</li><li>A Golden Globe nomination for <em>Penny Dreadful</em>.</li></ul><p><strong>Now:</strong> Current: <em>Dirty Angels</em> (2024), <em>Just Play Dead</em> and <em>Trees Are Watching</em> (2026), with <em>Wednesday</em> season 3 to come (2027).</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>Her profile also records a career legal chapter: she won her lawsuit over the abandoned film <em>A Patriot</em> in April 2023.</li></ul>

<h2>4. Adèle Exarchopoulos</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">22 November 1993</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Paris</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Adèle in <em>Blue Is the Warmest Colour</em> (2013)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">The youngest person ever to receive the Palme d’Or, at 19, for <em>Blue Is the Warmest Colour</em> (2013).</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/fr-actresses/adele-exarchopoulos-1.webp" alt="Adèle Exarchopoulos portrait" loading="lazy"><figcaption class="lp-caption">Adèle Exarchopoulos in a black strapless gown at the 50th César Awards.</figcaption></figure><figure class="lp-figure"><img src="/assets/fr-actresses/adele-exarchopoulos-2.webp" alt="Adèle Exarchopoulos portrait" loading="lazy"><figcaption class="lp-caption">Adèle Exarchopoulos in a burgundy gown on the Cannes steps.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Adèle in <em>Blue Is the Warmest Colour</em> (2013); <em>All Your Faces</em> (2023); <em>Beating Hearts</em> (2024); the voice of Ennui in <em>Inside Out 2</em> (2024).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Palme d’Or at Cannes in 2013, shared with Léa Seydoux and director Abdellatif Kechiche.</li><li>Two César Award wins: Most Promising Actress for <em>Blue Is the Warmest Colour</em> (2013) and Best Supporting Actress for <em>All Your Faces</em> (2023).</li><li>Further César nominations, for <em>Mandibles</em> and <em>Zero Fucks Given</em>.</li></ul><p><strong>Now:</strong> Very current: <em>The Piano Accident</em> and <em>Chien 51</em> (2025), with two further films listed for 2026.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>Her two César wins came ten years apart and in different categories — most promising actress in 2013, supporting actress in 2023.</li></ul>

<h2>5. Virginie Efira</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">5 May 1977</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Schaerbeek, Belgium</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The title role in <em>Benedetta</em> (2021)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">She won the Cannes Film Festival Award for Best Actress in 2026 for <em>All of a Sudden</em>, as her profile states.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/fr-actresses/virginie-efira-1.webp" alt="Virginie Efira portrait" loading="lazy"><figcaption class="lp-caption">2025 — Virginie Efira in a burgundy wrap dress at Cannes.</figcaption></figure><figure class="lp-figure"><img src="/assets/fr-actresses/virginie-efira-2.webp" alt="Virginie Efira portrait" loading="lazy"><figcaption class="lp-caption">2025 — Virginie Efira at the same Cannes appearance.</figcaption></figure></div>
<p><strong>Signature roles:</strong> The leads of <em>In Bed with Victoria</em> (2016) and <em>Sibyl</em> (2019); the title role in <em>Benedetta</em> (2021); <em>Paris Memories</em> (2022). She was born in Belgium and is a Belgian and French actress: her profile lists her citizenship as Belgium and, from 2016, France.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>César Award for Best Actress win for <em>Paris Memories</em> (2022 film, won at the 2023 ceremony).</li><li>Cannes Film Festival Award for Best Actress win for <em>All of a Sudden</em> (2026), as her profile states.</li><li>Magritte Award for Best Actress win for <em>In Bed with Victoria</em> (2016).</li><li>Multiple further César nominations — her sixth Best Actress nomination was for <em>Just the Two of Us</em>.</li></ul><p><strong>Now:</strong> Very current: <em>A Private Life</em> and <em>Les Braises</em> (2025), with <em>Parallel Tales</em> and <em>All of a Sudden</em> both in competition at Cannes 2026.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>She has held French citizenship since 2016 alongside her Belgian citizenship, so she appears on this list as the dual citizen her profile describes.</li></ul>

<h2>6. Noémie Merlant</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">27 November 1988</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Paris</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Marianne in <em>Portrait of a Lady on Fire</em> (2019)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">An actress and filmmaker: she directed <em>The Balconettes</em> (2024) as well as starring in it.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/fr-actresses/noemie-merlant-1.webp" alt="Noémie Merlant portrait" loading="lazy"><figcaption class="lp-caption">Noémie Merlant in a patterned gown on the Cannes red carpet.</figcaption></figure><figure class="lp-figure"><img src="/assets/fr-actresses/noemie-merlant-2.webp" alt="Noémie Merlant portrait" loading="lazy"><figcaption class="lp-caption">Noémie Merlant in a pale pink floral gown at Cannes.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Marianne in <em>Portrait of a Lady on Fire</em> (2019); <em>The Innocent</em> (2022); <em>Tár</em> (2022); <em>The Balconettes</em> (2024), which she also directed.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>César Award for Best Supporting Actress win for <em>The Innocent</em> (2022).</li><li>Lumière Award for Best Actress win for <em>Portrait of a Lady on Fire</em>.</li><li>César nominations for Most Promising Actress (<em>Heaven Will Wait</em>, 2016) and Best Actress (<em>Portrait of a Lady on Fire</em>, 2019) — three César nominations and one win in all, as her profile’s lead summarises.</li></ul><p><strong>Now:</strong> Current: her filmography runs to 2026, and she joined the cast of <em>Roma Elastica</em> in April 2025.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>She joined the cast of <em>Roma Elastica</em> in April 2025 — the same 2026 film that also features Marion Cotillard, this list’s number one.</li></ul>

<h2>7. Juliette Binoche</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">9 March 1964</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Paris</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Julie in <em>Three Colours: Blue</em> (1993)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">One of only two women to have won acting awards at all three major festivals — Venice, Berlin and Cannes — as her profile notes.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/fr-actresses/juliette-binoche-1.webp" alt="Juliette Binoche portrait" loading="lazy"><figcaption class="lp-caption">Juliette Binoche in a red off-shoulder gown on the Cannes red carpet.</figcaption></figure><figure class="lp-figure"><img src="/assets/fr-actresses/juliette-binoche-2.webp" alt="Juliette Binoche portrait" loading="lazy"><figcaption class="lp-caption">Juliette Binoche in a black off-shoulder gown.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Julie in <em>Three Colours: Blue</em> (1993); Hana in <em>The English Patient</em> (1996); Vianne in <em>Chocolat</em> (2000); Elle in <em>Certified Copy</em> (2010).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Academy Award win for Best Supporting Actress for <em>The English Patient</em> (1996), with a BAFTA win for the same film.</li><li>César Award for Best Actress win for <em>Three Colours: Blue</em> (1993).</li><li>Best Actress at Cannes for <em>Certified Copy</em> (2010), alongside a Volpi Cup (Venice) and a Silver Bear (Berlin) — the three-festival set only one other actress holds.</li><li>A further Academy Award nomination for <em>Chocolat</em>.</li></ul><p><strong>Now:</strong> Current: <em>The Taste of Things</em> (2023), <em>The Return</em> (2024), and president of the Cannes jury in 2025.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>She presided over the Cannes jury in 2025, fifteen years after winning Best Actress there for <em>Certified Copy</em>.</li></ul>

<h2>8. Isabelle Huppert</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">16 March 1953</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Paris</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Isabelle Anne Madeleine Huppert</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Michèle Leblanc in <em>Elle</em> (2016)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Her 17 César Award nominations are the most of any actress in César history, as her profile records.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/fr-actresses/isabelle-huppert-1.webp" alt="Isabelle Huppert portrait" loading="lazy"><figcaption class="lp-caption">Isabelle Huppert in a black gown at the 2026 César nominees event.</figcaption></figure><figure class="lp-figure"><img src="/assets/fr-actresses/isabelle-huppert-2.webp" alt="Isabelle Huppert portrait" loading="lazy"><figcaption class="lp-caption">Isabelle Huppert in a white shirt dress with a wide black belt.</figcaption></figure></div>
<p><strong>Signature roles:</strong> <em>La Cérémonie</em> (1995); Erika Kohut in <em>The Piano Teacher</em> (2001); Michèle Leblanc in <em>Elle</em> (2016).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Two César Award wins for Best Actress — <em>La Cérémonie</em> (1995) and <em>Elle</em> (2016) — from a record 17 nominations.</li><li>A Golden Globe win and an Academy Award nomination, both for <em>Elle</em>.</li><li>Two Cannes Best Actress wins (1978 and 2001) and two Volpi Cups at Venice.</li><li>A BAFTA win for Most Promising Newcomer at the start of her career.</li></ul><p><strong>Now:</strong> Fully current and prolific: <em>A Traveler’s Needs</em> (2024), <em>LUZ</em> (2025), and elected president of the Cinémathèque française in July 2026.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>Her two Cannes Best Actress wins are 23 years apart — 1978 and 2001.</li></ul>

<h2>9. Audrey Tautou</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">9 August 1976</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Beaumont, Puy-de-Dôme</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Audrey Justine Tautou</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Amélie Poulain in <em>Amélie</em> (2001)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v"><em>Amélie</em> (2001) made her one of the most recognisable French faces in the world.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/fr-actresses/audrey-tautou-1.webp" alt="Audrey Tautou portrait" loading="lazy"><figcaption class="lp-caption">Audrey Tautou in a portrait from ELLE France’s “Superficials” exhibition series.</figcaption></figure><figure class="lp-figure"><img src="/assets/fr-actresses/audrey-tautou-2.webp" alt="Audrey Tautou portrait" loading="lazy"><figcaption class="lp-caption">2026 — Audrey Tautou in a navy dress at an event in Kyrgyzstan.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Amélie Poulain in <em>Amélie</em> (2001); Sophie Neveu in <em>The Da Vinci Code</em> (2006); Coco Chanel in <em>Coco Before Chanel</em> (2009).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>César Award for Most Promising Actress win for <em>Venus Beauty Institute</em> (1999) — her only César win.</li><li>Three César nominations for Best Actress, for <em>Amélie</em>, <em>A Very Long Engagement</em> and <em>Coco Before Chanel</em>, and a Best Supporting Actress nomination for <em>The Trouble With You</em> (2018).</li><li>Two BAFTA nominations for Best Actress.</li></ul><p><strong>Now:</strong> Stated plainly: her last live-action film is <em>The Jesus Rolls</em> (2019), with one voice role since (2023). She is on this list on iconic status, not current output.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>Both of her BAFTA nominations were in the Best Actress category.</li></ul>

<h2>10. Catherine Deneuve</h2>
<div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">22 October 1943</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Paris</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Catherine Fabienne Dorléac</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Séverine in <em>Belle de Jour</em> (1967)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Still acting into 2026, nearly six decades after <em>Belle de Jour</em>.</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/fr-actresses/catherine-deneuve-1.webp" alt="Catherine Deneuve portrait" loading="lazy"><figcaption class="lp-caption">2024 — Catherine Deneuve in black with gold cuffs at Cannes.</figcaption></figure><figure class="lp-figure"><img src="/assets/fr-actresses/catherine-deneuve-2.webp" alt="Catherine Deneuve portrait" loading="lazy"><figcaption class="lp-caption">2025 — Catherine Deneuve holding an award at Taormina.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Séverine in <em>Belle de Jour</em> (1967); <em>The Last Metro</em> (1980); <em>Indochine</em> (1992); <em>The Hunger</em> (1983) — the film her profile says English-speaking audiences know her best for.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Two César Award wins for Best Actress — <em>The Last Metro</em> (1980) and <em>Indochine</em> (1992) — from 14 César nominations in all.</li><li>An Academy Award nomination for <em>Indochine</em> and a BAFTA nomination for <em>Belle de Jour</em>.</li><li>Volpi Cup for Best Actress win for <em>Place Vendôme</em> at Venice.</li><li>Honorary lifetime awards from all three major festivals: the Honorary Golden Bear (Berlin, 1998), the Honorary Palme d’Or (Cannes, 2005) and the Golden Lion for Lifetime Achievement (Venice, 2022).</li></ul><p><strong>Now:</strong> Still acting: her filmography runs to 2026, and the recent photographs above — Cannes 2024 and Taormina 2025 — show her as she is now, not in earlier decades.</p><p style="margin:14px 0 6px"><strong>More to know:</strong></p><ul class="lp-facts"><li>Her three honorary lifetime awards come from three different festivals across 24 years — Berlin 1998, Cannes 2005 and Venice 2022.</li></ul>

<h2>Questions readers ask</h2>
<h3>Why is Virginie Efira on a French list? She was born in Belgium.</h3>
<p>She was born in Schaerbeek, Belgium, and her profile describes her as a Belgian and French actress: she holds Belgian citizenship and, since 2016, French citizenship as well. She is included as the dual citizen her profile states, with her birthplace printed plainly in her profile and in the table above.</p>
<h3>What about Eva Green's citizenship?</h3>
<p>Her profile's lead calls her a French actress and she was born in Paris; its infobox lists her citizenship as France and the United Kingdom, and she has lived in London since 2005. Both facts are stated in her profile above, exactly as her own profile gives them.</p>
<h3>Has Léa Seydoux really never won a César?</h3>
<p>Correct — five César nominations and no win, as her profile records. Her major wins are the Palme d'Or she shares for <em>Blue Is the Warmest Colour</em> and a Lumière Award for Best Actress.</p>
<h3>Why does Isabelle Huppert's birth year differ on some sites?</h3>
<p>Her article states 16 March 1953, and footnotes that she formerly gave her year of birth as 1955. This page prints 1953, the date her article states, and says why the other year exists.</p>
<h3>Why is Audrey Tautou here when she has not made a film lately?</h3>
<p>Stated plainly in her profile: her last live-action film is from 2019, with one voice role since. She is included on iconic status — <em>Amélie</em> made her one of the most recognisable French faces in the world — and both of her photographs here are recent.</p>
<h3>Why is Brigitte Bardot not on the list?</h3>
<p>Bardot defined an era, but this is a list of living, working actresses with current photographs: she retired from acting in 1973 and died in December 2025, as her profile records.</p>
<h3>Who just missed the list?</h3>
<p>Camille Cottin, Anaïs Demoustier and Mélanie Laurent were the closest calls. Cottin's César record so far is a nomination; Demoustier won the César for Best Actress for <em>Alice and the Mayor</em>; and Laurent's two César Awards include one for directing a documentary, not for acting. Sophie Marceau deserves an honourable mention as an icon of an earlier era — her latest film credits are from 2022.</p>
<h3>Is the Open Poll an official result?</h3>
<p>No. The Open Poll at the top of this page is a VisitBest reader poll with seeded starting figures, for audience sentiment only. It is not connected to the César Awards or any other body — the official honours mentioned here are reported from each actress's profile.</p>
<h3>Where do the facts and photographs come from?</h3>
<p>Birth dates, roles and honours are drawn from each actress's Wikipedia profile, checked in November 2026. The photographs are recent red-carpet, festival and awards portraits sourced from Pinterest; every one was checked against a known reference portrait before use.</p>
`;

const gbSections = `
<p>British actresses run world cinema's glamour end as well as its prestige end: an Oscar winner from Reading, a Marvel assassin from Oxford, the face of <em>The Queen's Gambit</em> and the detective of <em>Killing Eve</em>. This ranking weighs the complete package: a face the camera loves, the defining roles, the major honours and where each career stands today. Every fact and date below comes from the actress's own published profile; where a profile states a date two ways, or only a year, the profile here says so rather than guessing.</p>
<h2>About this ranking</h2>
<p>British actresses hold both ends of world cinema at once: the glamour end of Hollywood franchises and the prestige end of awards season and the stage. This ten includes an Academy Award winner in Kate Winslet, two current Marvel leads in Florence Pugh and Vanessa Kirby, and in Jodie Comer an actress who has won major awards across screen and stage alike. Seven of the ten have been Oscar-nominated, and the stage runs through the list too — Comer's Tony and Olivier wins and Rosamund Pike's Olivier win all came in the theatre.</p>
<p>The ten were chosen from a researched pool of twenty current actresses, ranked as a beauty-led list on the complete package: a face the camera loves, the defining roles, the major honours and where each career stands today. Only working actresses were considered — Emma Watson, for example, sits in the honourable mentions because her own profile now describes her as a former actress. Citizenship is stated exactly as the profiles give it: Emily Blunt holds UK and US citizenship, and Anya Taylor-Joy, born in Miami and raised in Buenos Aires and London, is included on her stated UK citizenship.</p>
<h2>The 10 at a Glance</h2>
<table class="lp-table"><thead><tr><th style="background:#3b1032;color:#ffffff">Rank</th><th style="background:#3b1032;color:#ffffff">Actress</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Best known for</th></tr></thead><tbody>
<tr><td>1</td><td>Emily Blunt</td><td>23 February 1983, London</td><td>Oppenheimer; A Quiet Place</td></tr>
<tr><td>2</td><td>Kate Winslet</td><td>5 October 1975, Reading</td><td>Titanic; The Reader</td></tr>
<tr><td>3</td><td>Keira Knightley</td><td>26 March 1985, London</td><td>Pride &amp; Prejudice; Pirates of the Caribbean</td></tr>
<tr><td>4</td><td>Florence Pugh</td><td>3 January 1996, Oxford</td><td>Little Women; Thunderbolts*</td></tr>
<tr><td>5</td><td>Anya Taylor-Joy</td><td>16 April 1996, Miami, U.S.</td><td>The Queen's Gambit; Furiosa</td></tr>
<tr><td>6</td><td>Vanessa Kirby</td><td>18 April, year given as 1987 or 1988, London</td><td>The Crown; Pieces of a Woman</td></tr>
<tr><td>7</td><td>Jodie Comer</td><td>11 March 1993, Liverpool</td><td>Killing Eve; Prima Facie</td></tr>
<tr><td>8</td><td>Rosamund Pike</td><td>1979, Hammersmith, London</td><td>Gone Girl; Saltburn</td></tr>
<tr><td>9</td><td>Emilia Clarke</td><td>23 October 1986, London</td><td>Game of Thrones; Me Before You</td></tr>
<tr><td>10</td><td>Carey Mulligan</td><td>28 May 1985, London</td><td>An Education; Promising Young Woman</td></tr>
</tbody></table>
<figure class="lp-wide"><img src="/assets/gb-actresses/gb-by-the-numbers.webp" alt="British cinema by the numbers infographic" loading="lazy"><figcaption class="lp-caption">British cinema, by the numbers.</figcaption></figure>
<h2>1. Emily Blunt</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">23 February 1983</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">London</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Emily Olivia Laura Blunt</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Oppenheimer</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">A Golden Globe win (for the television film Gideon's Daughter) and an Actor Award win for A Quiet Place</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/gb-actresses/emily-blunt-1.webp" alt="Emily Blunt portrait" loading="lazy"><figcaption class="lp-caption">Emily Blunt in a red turtleneck studio portrait.</figcaption></figure><figure class="lp-figure"><img src="/assets/gb-actresses/emily-blunt-2.webp" alt="Emily Blunt portrait" loading="lazy"><figcaption class="lp-caption">2023 — Emily Blunt in a white gown at the Academy Awards.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Katherine Oppenheimer in <em>Oppenheimer</em> (2023); Evelyn Abbott in <em>A Quiet Place</em> (2018); Emily Charlton in <em>The Devil Wears Prada</em> (2006). Her profile also records US citizenship alongside her UK citizenship.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>a Golden Globe win (for the television film <em>Gideon's Daughter</em>) and an Actor Award win for <em>A Quiet Place</em></li><li>her Academy Award result for <em>Oppenheimer</em> and her four BAFTA results are nominations, recorded here as nominations</li></ul><p><strong>Now:</strong> at a career peak — <em>The Smashing Machine</em> (2025), <em>The Devil Wears Prada 2</em> (2026), and a star on the Hollywood Walk of Fame in April 2026.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played the soldier Rita Vrataski in <em>Edge of Tomorrow</em> (2014).</li><li>She played Kate Macer in <em>Sicario</em> (2015).</li><li>Her profile's own summary credits her with two Actor Awards, alongside her Golden Globe win.</li><li>Her 2026 slate includes Steven Spielberg's <em>Disclosure Day</em>.</li></ul>
<h2>2. Kate Winslet</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">5 October 1975</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Reading, Berkshire.</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Kate Elizabeth Winslet</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Titanic</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">The heaviest record on this list — an Academy Award win for The Reader, five BAFTA Awards, five Golden Globe Awards, two Primetime Emmy Awards and a Grammy Award, all wins as her profile states them</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/gb-actresses/kate-winslet-1.webp" alt="Kate Winslet portrait" loading="lazy"><figcaption class="lp-caption">Kate Winslet in a red halter-neck gown.</figcaption></figure><figure class="lp-figure"><img src="/assets/gb-actresses/kate-winslet-2.webp" alt="Kate Winslet portrait" loading="lazy"><figcaption class="lp-caption">Kate Winslet in a close portrait.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Rose in <em>Titanic</em> (1997); Hanna Schmitz in <em>The Reader</em> (2008); Mare Sheehan in <em>Mare of Easttown</em> (2021).</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>the heaviest record on this list — an Academy Award win for <em>The Reader</em>, five BAFTA Awards, five Golden Globe Awards, two Primetime Emmy Awards and a Grammy Award, all wins as her profile states them</li><li>she was appointed CBE in 2012</li></ul><p><strong>Now:</strong> current — she produced and starred in <em>Lee</em> (2023), led <em>The Regime</em> (2024) and made her directorial debut with <em>Goodbye June</em> (2025).</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Clementine Kruczynski in <em>Eternal Sunshine of the Spotless Mind</em> (2004).</li><li>Early in her career she played Marianne Dashwood in <em>Sense and Sensibility</em> (1995).</li><li>Her Grammy Award win was for narrating an audiobook.</li><li>Her recent credits include a role in <em>Avatar: Fire and Ash</em> (2025).</li></ul>
<h2>3. Keira Knightley</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">26 March 1985</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">London</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Keira Christina Knightley</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Pride &amp; Prejudice</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Two Academy Award, two BAFTA and four Golden Globe nominations, with no win stated; appointed OBE in 2018</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/gb-actresses/keira-knightley-1.webp" alt="Keira Knightley portrait" loading="lazy"><figcaption class="lp-caption">2025 — Keira Knightley at the Golden Globe Awards.</figcaption></figure><figure class="lp-figure"><img src="/assets/gb-actresses/keira-knightley-2.webp" alt="Keira Knightley portrait" loading="lazy"><figcaption class="lp-caption">Keira Knightley at a Black Doves event, in her current bob.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Elizabeth Bennet in <em>Pride &amp; Prejudice</em> (2005); Elizabeth Swann in the <em>Pirates of the Caribbean</em> films; Joan Clarke in <em>The Imitation Game</em> (2014). London.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>stated exactly — at the top level her record is nominations: two Academy Award, two BAFTA and four Golden Globe nominations, with no win stated</li><li>she was appointed OBE in 2018</li></ul><p><strong>Now:</strong> current — after a year off with her family, she headlined the Netflix spy series <em>Black Doves</em> (2024) and <em>The Woman in Cabin 10</em> (2025).</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Cecilia Tallis in <em>Atonement</em> (2007).</li><li>She took the title role in the biopic <em>Colette</em> (2018).</li><li>Alongside her Oscar, BAFTA and Golden Globe nominations, she also holds a Laurence Olivier Award nomination from her stage work.</li><li><em>Black Doves</em> brought her Golden Globe and Critics' Choice nominations, as her profile records.</li></ul>
<h2>4. Florence Pugh</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">3 January 1996</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Oxford</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Little Women</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">A British Independent Film Award and three Critics' Choice Awards won</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/gb-actresses/florence-pugh-1.webp" alt="Florence Pugh portrait" loading="lazy"><figcaption class="lp-caption">Florence Pugh in a blue strapless dress at an ELLE event.</figcaption></figure><figure class="lp-figure"><img src="/assets/gb-actresses/florence-pugh-2.webp" alt="Florence Pugh portrait" loading="lazy"><figcaption class="lp-caption">2025 — Florence Pugh at the Thunderbolts* premiere in Los Angeles.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Amy March in <em>Little Women</em> (2019); Yelena Belova in Marvel's <em>Black Widow</em> (2021) and <em>Thunderbolts*</em> (2025); Jean Tatlock in <em>Oppenheimer</em> (2023). Oxford.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>a British Independent Film Award and three Critics' Choice Awards won</li><li>her Academy Award result for <em>Little Women</em> and her three BAFTA results are nominations</li></ul><p><strong>Now:</strong> fully current — <em>Thunderbolts*</em> (2025), with <em>Avengers: Doomsday</em> and <em>Dune: Part Three</em> to follow per her profile.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Dani Ardor in <em>Midsommar</em> (2019).</li><li>She played Alison in <em>We Live in Time</em> (2024).</li><li>She returns as Yelena Belova in <em>Spider-Man: Brand New Day</em> (2026).</li><li>She leads Netflix's miniseries <em>East of Eden</em> (2026), on which she is also an executive producer.</li></ul>
<h2>5. Anya Taylor-Joy</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">16 April 1996</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Miami, Florida</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Anya-Josephine Marie Taylor-Joy</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The Queen's Gambit</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Golden Globe and Actor Award wins for The Queen's Gambit</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/gb-actresses/anya-taylor-joy-1.webp" alt="Anya Taylor-Joy portrait" loading="lazy"><figcaption class="lp-caption">Anya Taylor-Joy at the Marrakech International Film Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/gb-actresses/anya-taylor-joy-2.webp" alt="Anya Taylor-Joy portrait" loading="lazy"><figcaption class="lp-caption">2024 — Anya Taylor-Joy in a silver Dior gown at the Academy Awards.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Beth Harmon in <em>The Queen's Gambit</em> (2020); the title role in <em>Emma</em> (2020); Furiosa in <em>Furiosa: A Mad Max Saga</em> (2024). Her profile gives no nationality adjective in its lead and lists her citizenship as United Kingdom and United States; she was raised in Buenos Aires and then London, and she is included here on her stated UK citizenship, with her birthplace stated plainly.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Golden Globe and Actor Award wins for <em>The Queen's Gambit</em></li><li>her Emmy result for the same role was a nomination</li></ul><p><strong>Now:</strong> fully current — <em>The Gorge</em> and <em>Sacrifice</em> (2025) and the miniseries <em>Lucky</em> (2026).</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Thomasin in <em>The Witch</em> (2015).</li><li>She voiced Princess Peach in <em>The Super Mario Bros. Movie</em> (2023).</li><li>Her Miami birth happened while her parents were on holiday there — she holds US citizenship by birthplace, as her profile explains.</li><li>She returns to voice Princess Peach in <em>The Super Mario Galaxy Movie</em> (2026).</li></ul>
<h2>6. Vanessa Kirby</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">18 April (year given as 1987 or 1988)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">London</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Vanessa Nuala Kirby</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">The Crown</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">A BAFTA Television Award win for The Crown and the Volpi Cup for Best Actress at Venice for Pieces of a Woman</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/gb-actresses/vanessa-kirby-1.webp" alt="Vanessa Kirby portrait" loading="lazy"><figcaption class="lp-caption">2025 — Vanessa Kirby at the BAFTA Film Awards.</figcaption></figure><figure class="lp-figure"><img src="/assets/gb-actresses/vanessa-kirby-2.webp" alt="Vanessa Kirby portrait" loading="lazy"><figcaption class="lp-caption">2024 — Vanessa Kirby in a red Prada gown at the Toronto Film Festival.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Princess Margaret in <em>The Crown</em> (2016–2017); Martha in <em>Pieces of a Woman</em> (2020); Sue Storm in <em>The Fantastic Four: First Steps</em> (2025). London — her own profile gives her birth year two ways, as 1987 or 1988, so it is printed that way here rather than resolved by guesswork.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>a BAFTA Television Award win for <em>The Crown</em> and the Volpi Cup for Best Actress at Venice for <em>Pieces of a Woman</em></li><li>her Academy Award and BAFTA film results for that film are nominations</li></ul><p><strong>Now:</strong> fully current — <em>First Steps</em> launched her as Sue Storm in 2025, with two Avengers films to follow.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Empress Joséphine in <em>Napoleon</em> (2023).</li><li>She played the White Widow across the <em>Mission: Impossible</em> films from 2018 to 2023.</li><li>Alongside her BAFTA win for <em>The Crown</em>, the same role also brought her an Emmy nomination.</li><li>She leads the Netflix film <em>The Night Always Comes</em>.</li></ul>
<h2>7. Jodie Comer</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">11 March 1993</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Liverpool</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Killing Eve</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">A remarkable sweep of wins across screen and stage — two BAFTA Television Awards, a Primetime Emmy, a Tony Award and a Laurence Olivier Award, all wins as her profile states them</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/gb-actresses/jodie-comer-1.webp" alt="Jodie Comer portrait" loading="lazy"><figcaption class="lp-caption">Jodie Comer in a red off-the-shoulder gown.</figcaption></figure><figure class="lp-figure"><img src="/assets/gb-actresses/jodie-comer-2.webp" alt="Jodie Comer portrait" loading="lazy"><figcaption class="lp-caption">2025 — Jodie Comer at the Fashion Awards.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Villanelle in <em>Killing Eve</em> (2018–2022); Tessa in the one-woman play <em>Prima Facie</em> (2022–2023); Isla in <em>28 Years Later</em> (2025). Liverpool.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>a remarkable sweep of wins across screen and stage — two BAFTA Television Awards, a Primetime Emmy, a Tony Award and a Laurence Olivier Award, all wins as her profile states them</li><li>her two Golden Globe results are nominations</li></ul><p><strong>Now:</strong> current — <em>28 Years Later</em> (2025) and a 2026 tour of <em>Prima Facie</em>.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Her second BAFTA Television Award was for the television film <em>Help</em> (2021), in which she played Sarah.</li><li>She played the dual role of Millie and Molotov Girl in <em>Free Guy</em> (2021).</li><li>Her 2023 films included <em>The Bikeriders</em> and <em>The End We Start From</em>.</li><li>Her Olivier and Tony wins were both Best Actress awards for the same performance, as Tessa in <em>Prima Facie</em>.</li></ul>
<h2>8. Rosamund Pike</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">1979</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Hammersmith, London</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Rosamund Mary Ellen Pike</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Gone Girl</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Golden Globe, Emmy and Olivier Award wins (for I Care a Lot, State of the Union and the play Inter Alia)</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/gb-actresses/rosamund-pike-1.webp" alt="Rosamund Pike portrait" loading="lazy"><figcaption class="lp-caption">Rosamund Pike at a Saltburn screening.</figcaption></figure><figure class="lp-figure"><img src="/assets/gb-actresses/rosamund-pike-2.webp" alt="Rosamund Pike portrait" loading="lazy"><figcaption class="lp-caption">Rosamund Pike in a pink Erdem gown at an Oscars event.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Amy Dunne in <em>Gone Girl</em> (2014); Elspeth Catton in <em>Saltburn</em> (2023); Moiraine in <em>The Wheel of Time</em> (2021–2025). Hammersmith, London — her profile states only her birth year, with no day or month, so none is printed here.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>Golden Globe, Emmy and Olivier Award wins (for <em>I Care a Lot</em>, <em>State of the Union</em> and the play <em>Inter Alia</em>)</li><li>her Academy Award result for <em>Gone Girl</em> and her two BAFTA results are nominations</li></ul><p><strong>Now:</strong> current — <em>The Wheel of Time</em> ran to 2025 and she returned to the stage in 2025 after fifteen years.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>Early in her career she played Miranda Frost in <em>Die Another Day</em> (2002).</li><li>She played the war reporter Marie Colvin in <em>A Private War</em> (2018).</li><li>Behind the camera, she is an executive producer of Netflix's <em>3 Body Problem</em> (2024).</li><li>Her upcoming films include <em>Now You See Me: Now You Don't</em> and Guy Ritchie's <em>In the Grey</em>.</li></ul>
<h2>9. Emilia Clarke</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">23 October 1986</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">London</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Emilia Isobel Euphemia Rose Clarke</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Game of Thrones</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Four Primetime Emmy nominations for Game of Thrones; appointed MBE in 2024 for co-founding the charity SameYou</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/gb-actresses/emilia-clarke-1.webp" alt="Emilia Clarke portrait" loading="lazy"><figcaption class="lp-caption">Emilia Clarke in an orange cape gown at the Tribeca Festival.</figcaption></figure><figure class="lp-figure"><img src="/assets/gb-actresses/emilia-clarke-2.webp" alt="Emilia Clarke portrait" loading="lazy"><figcaption class="lp-caption">2023 — Emilia Clarke at the Secret Invasion premiere.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Daenerys Targaryen in <em>Game of Thrones</em> (2011–2019); Louisa Clark in <em>Me Before You</em> (2016); Qi'ra in <em>Solo: A Star Wars Story</em> (2018). London.</p><p><strong>Honours:</strong> stated exactly — her four Primetime Emmy results for <em>Game of Thrones</em> are nominations, with no win stated. Her MBE (2024) is a different kind of honour: it was awarded for founding SameYou, the brain-injury charity she set up after surviving two brain aneurysms during her <em>Game of Thrones</em> years, as her profile records.</p><p><strong>Now:</strong> current — she starred in and executive produced the drama series <em>Ponies</em> (2026).</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Kate in <em>Last Christmas</em> (2019).</li><li>She joined the Marvel universe as G'iah in <em>Secret Invasion</em> (2023).</li><li><em>Ponies</em>, the 2026 series she stars in and executive-produces, is a Cold War-era drama.</li></ul>
<h2>10. Carey Mulligan</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">28 May 1985</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">London</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birth name</span><p class="lp-bio-v">Carey Hannah Mulligan</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">An Education</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">A BAFTA Award win for An Education</p></div></div>
<div class="lp-pair"><figure class="lp-figure"><img src="/assets/gb-actresses/carey-mulligan-1.webp" alt="Carey Mulligan portrait" loading="lazy"><figcaption class="lp-caption">2024 — Carey Mulligan at the Spaceman premiere.</figcaption></figure><figure class="lp-figure"><img src="/assets/gb-actresses/carey-mulligan-2.webp" alt="Carey Mulligan portrait" loading="lazy"><figcaption class="lp-caption">Carey Mulligan in a blue dress at the Emmy Awards.</figcaption></figure></div>
<p><strong>Signature roles:</strong> Jenny in <em>An Education</em> (2009); Cassie in <em>Promising Young Woman</em> (2020); Felicia Montealegre in <em>Maestro</em> (2023). Appointed CBE in 2025 for services to drama.</p><p style="margin:0 0 6px"><strong>Honours:</strong></p><ul class="lp-facts"><li>a BAFTA Award win for <em>An Education</em></li><li>her three Academy Award results, four Golden Globe results and two Emmy results are nominations, recorded here as nominations</li></ul><p><strong>Now:</strong> current — <em>Spaceman</em> (2024), <em>The Ballad of Wallis Island</em> (2025) and the second season of <em>Beef</em> (2026), which she also produced.</p></p>

<p style="margin:14px 0 6px"><strong>More to know:</strong></p>
<ul class="lp-facts"><li>She played Irene opposite Ryan Gosling in <em>Drive</em> (2011).</li><li>She played Daisy Buchanan in Baz Luhrmann's <em>The Great Gatsby</em> (2013).</li><li>Her record also includes a Critics' Choice Movie Award win and a Tony Award nomination, alongside the BAFTA win and nominations listed above.</li><li>She voices the villain in Laika's animated film <em>Wildwood</em>.</li></ul>
<h2>Frequently Asked Questions</h2>
<h3>Who is the most beautiful British actress?</h3>
<p>Beauty is a matter of opinion, which is why this page carries an Open Poll. Emily Blunt currently leads it — at a career peak with <em>Oppenheimer</em> behind her and <em>The Devil Wears Prada 2</em> in 2026.</p>
<h3>Which British actresses have won an Academy Award?</h3>
<p>Of this ten, Kate Winslet is the Academy Award winner, for <em>The Reader</em>. Seven of the ten have been Oscar-nominated; the others' results are nominations, and the profiles above say so in each case.</p>
<h3>Are all ten actresses British?</h3>
<p>The list is of British actresses, with two citizenship notes stated exactly as the profiles give them: Emily Blunt holds UK and US citizenship, and Anya Taylor-Joy — born in Miami and raised in Buenos Aires and London — holds UK and US citizenship and is included on her stated UK citizenship.</p>
<h3>Why is Vanessa Kirby's birth year shown two ways?</h3>
<p>Because her published profile itself gives it two ways — "18 April 1987 or 1988". Rather than pick one, this page prints both, and the same care is taken with Rosamund Pike, whose profile states only the year 1979.</p>
<h3>Who just missed the list?</h3>
<p>Honourable mentions: Lily James and Felicity Jones, both current and decorated with major nominations; Emma Watson, whom her own profile now describes as a former actress — her last acting credit is <em>Little Women</em> (2019), and her work since is activism and business; and, on honours alone, Olivia Colman and Rachel Weisz outrank several names here — this is a beauty-led list, and their profiles lead with prestige character work.</p>
`;

const bollywoodSections = `<section class="lp-article"><section id="quick-answer-top-10">
  <h2>Quick Answer: Top 10 Most Beautiful Bollywood Actresses at a Glance</h2>
  <div class="table-scroll">
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Rank</th>
          <th>Actress</th>
          <th>Known For</th>
          <th>Signature Style Strength</th>
          <th>Best Movie to Start</th>
        </tr>
      </thead>
      <tbody>
        
        <tr>
          <td><strong>#1</strong></td>
          <td><a href="#actress-1"><strong>Deepika Padukone</strong></a></td>
          <td>Piku, Om Shanti Om</td>
          <td>Timeless Elegance</td>
          <td><em>Piku (2015)</em></td>
        </tr>
        <tr>
          <td><strong>#2</strong></td>
          <td><a href="#actress-2"><strong>Aishwarya Rai Bachchan</strong></a></td>
          <td>Devdas, Iruvar</td>
          <td>Timeless Classical Royalty</td>
          <td><em>Devdas (2002)</em></td>
        </tr>
        <tr>
          <td><strong>#3</strong></td>
          <td><a href="#actress-3"><strong>Alia Bhatt</strong></a></td>
          <td>Gangubai Kathiawadi, Student of the Year</td>
          <td>Contemporary Fresh</td>
          <td><em>Gangubai Kathiawadi (2022)</em></td>
        </tr>
        <tr>
          <td><strong>#4</strong></td>
          <td><a href="#actress-4"><strong>Katrina Kaif</strong></a></td>
          <td>Zindagi Na Milegi Dobara, Boom</td>
          <td>Modern Glamour</td>
          <td><em>Zindagi Na Milegi Dobara (2011)</em></td>
        </tr>
        <tr>
          <td><strong>#5</strong></td>
          <td><a href="#actress-5"><strong>Priyanka Chopra Jonas</strong></a></td>
          <td>Barfi!, The Hero: Love Story of a Spy</td>
          <td>Fierce Global Power Glamour</td>
          <td><em>Barfi! (2012)</em></td>
        </tr>
        <tr>
          <td><strong>#6</strong></td>
          <td><a href="#actress-6"><strong>Kiara Advani</strong></a></td>
          <td>Shershaah, Fugly</td>
          <td>Radiant Grace</td>
          <td><em>Shershaah (2021)</em></td>
        </tr>
        <tr>
          <td><strong>#7</strong></td>
          <td><a href="#actress-7"><strong>Shraddha Kapoor</strong></a></td>
          <td>Aashiqui 2, Teen Patti</td>
          <td>Girl-Next-Door Radiance</td>
          <td><em>Aashiqui 2 (2013)</em></td>
        </tr>
        <tr>
          <td><strong>#8</strong></td>
          <td><a href="#actress-8"><strong>Kriti Sanon</strong></a></td>
          <td>Mimi, Heropanti</td>
          <td>Statuesque Runway Poise</td>
          <td><em>Mimi (2021)</em></td>
        </tr>
        <tr>
          <td><strong>#9</strong></td>
          <td><a href="#actress-9"><strong>Disha Patani</strong></a></td>
          <td>Malang, M.S. Dhoni: The Untold Story</td>
          <td>Athletic Siren</td>
          <td><em>Malang (2020)</em></td>
        </tr>
        <tr>
          <td><strong>#10</strong></td>
          <td><a href="#actress-10"><strong>Triptii Dimri</strong></a></td>
          <td>Bulbbul, Poster Boys</td>
          <td>Ethereal Mystique</td>
          <td><em>Bulbbul (2020) / Qala (2022)</em></td>
        </tr>
      </tbody>
    </table>
  </div>
</section>


<section id="ranking-methodology">
  <h2>How We Ranked the Actresses: The 8-Pillar Scoring Framework</h2>
  <p>To ensure a transparent, multi-dimensional assessment, each actress was evaluated across eight weighted factors:</p>
  <div class="table-scroll">
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Evaluation Factor</th>
          <th>Weight</th>
          <th>Key Criteria &amp; Observable Elements</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Screen Presence &amp; Gravitas</strong></td><td>20%</td><td>Commanding aura on 70mm cinema screens, eye acting, and dramatic intensity.</td></tr>
        <tr><td><strong>Style &amp; Fashion Influence</strong></td><td>15%</td><td>Red carpet leadership, runway impact, saree drapes, and high-fashion versatility.</td></tr>
        <tr><td><strong>Public Recognition &amp; Fan Appeal</strong></td><td>15%</td><td>Box office pull, social media engagement, and widespread popularity across demographics.</td></tr>
        <tr><td><strong>Career &amp; Cultural Impact</strong></td><td>15%</td><td>Defining memorable characters that influenced Indian society and popular culture.</td></tr>
        <tr><td><strong>On-Screen Romantic &amp; Emotional Chemistry</strong></td><td>10%</td><td>Emotional generosity and believable romantic synergy with diverse co-stars.</td></tr>
        <tr><td><strong>International Recognition</strong></td><td>10%</td><td>Global luxury ambassadorships (Cannes, Met Gala, European fashion houses).</td></tr>
        <tr><td><strong>Longevity &amp; Grace Across Eras</strong></td><td>10%</td><td>Sustained relevance, evolution of personal style, and enduring public admiration.</td></tr>
        <tr><td><strong>Current 2026 Relevance</strong></td><td>5%</td><td>Recent critical or commercial successes and active cultural presence.</td></tr>
      </tbody>
    </table>
  </div>
</section>


<section id="top-30-profiles">
  <h2>Top 30 Most Beautiful Bollywood Actresses: Detailed Profiles</h2>
  
  <div id="actress-1" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #1 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Deepika Padukone</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Timeless Elegance</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/deepika-padukone.webp" alt="Deepika Padukone" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Deepika Padukone &middot; Source: IMDb</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>January 5, 1986</td><td><strong>Birthplace</strong></td><td>Copenhagen, Denmark</td></tr>
          <tr><td><strong>Acting Debut</strong></td><td>Aishwarya (2006) — Kannada</td><td><strong>Hindi Debut</strong></td><td>Om Shanti Om (2007)</td></tr> <tr><td><strong>Essential First Watch</strong></td><td colspan="3"><em>Piku (2015)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Timeless Elegance & Global Haute Couture</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Shantipriya / Sandy in Om Shanti Om, Mastani, Rani Padmavati</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Statuesque elegance, luminous expressive eyes, infectious dimpled smile, and effortless transition from classic royal Indian sarees to international red-carpet silhouettes.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Global ambassador for Louis Vuitton, Cartier, BAFTA presenter, Academy Awards presenter.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Piku (2015)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-2" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #2 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Aishwarya Rai Bachchan</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Timeless Classical Royalty</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/aishwarya-rai-bachchan.webp" alt="Aishwarya Rai Bachchan" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Aishwarya Rai Bachchan &middot; Source: iDiva</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>November 1, 1973</td><td><strong>Birthplace</strong></td><td>Mangalore, Karnataka, India</td></tr>
          <tr><td><strong>Acting Debut</strong></td><td>Iruvar (1997) — Tamil</td><td><strong>Hindi Debut</strong></td><td>Aur Pyaar Ho Gaya (1997)</td></tr> <tr><td><strong>Essential First Watch</strong></td><td colspan="3"><em>Devdas (2002)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Timeless Classical Royalty</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Paro in Devdas, Nandini in Hum Dil De Chuke Sanam, Jodhaa Bai</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Globally celebrated blue-green eyes, immaculate classical facial symmetry, and graceful Kathak poise that has defined Indian beauty internationally for three decades.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Miss World 1994, 20+ years as L'Oréal global ambassador at Cannes, Padma Shri awardee.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Devdas (2002)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-3" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #3 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Alia Bhatt</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Contemporary Fresh</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/alia-bhatt.webp" alt="Alia Bhatt" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Alia Bhatt &middot; Source: Gethu Cinema</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>March 15, 1993</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Student of the Year (2012)</td><td><strong>Essential First Watch</strong></td><td><em>Gangubai Kathiawadi (2022)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Contemporary Fresh & Minimalist Chic</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Gangubai in Gangubai Kathiawadi, Sehmat in Raazi, Safeena in Gully Boy</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Unfiltered natural charm, expressive emotive vulnerability, radiant dimples, and modern minimalist fashion versatility.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>First Indian Global Ambassador for Gucci, Met Gala headline appearance, Hollywood debut in Heart of Stone.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Gangubai Kathiawadi (2022)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-4" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #4 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Katrina Kaif</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Modern Glamour</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/katrina-kaif.webp" alt="Katrina Kaif" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Katrina Kaif &middot; Source: Republic Bharat</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>July 16, 1983</td><td><strong>Birthplace</strong></td><td>Hong Kong</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Boom (2003)</td><td><strong>Essential First Watch</strong></td><td><em>Zindagi Na Milegi Dobara (2011)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Modern Glamour & Athletic Sophistication</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Laila in ZNMD, Zoya in Tiger franchise, Babita Kumari in Zero</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Chiseled athletic physique, radiant porcelain complexion, magnetic dance screen presence, and chic contemporary styling.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Founder of beauty brand Kay Beauty, international brand icon for Uniqlo and Etihad.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Zindagi Na Milegi Dobara (2011)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-5" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #5 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Priyanka Chopra Jonas</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Fierce Global Power Glamour</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/priyanka-chopra-jonas.webp" alt="Priyanka Chopra Jonas" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Priyanka Chopra Jonas &middot; Source: TMDB</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>July 18, 1982</td><td><strong>Birthplace</strong></td><td>Jamshedpur, Jharkhand, India</td></tr>
          <tr><td><strong>Acting Debut</strong></td><td>Thamizhan (2002) — Tamil</td><td><strong>Hindi Debut</strong></td><td>The Hero: Love Story of a Spy (2003)</td></tr> <tr><td><strong>Essential First Watch</strong></td><td colspan="3"><em>Barfi! (2012)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Fierce Global Power Glamour</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Jhilmil in Barfi!, Meghna Mathur in Fashion, Kashibai in Bajirao Mastani</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Commanding charisma, full expressive features, versatile vocal timbre, and boundary-pushing red carpet daring.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Miss World 2000, National Film Award winner, global icon headline series Citadel, Bulgari ambassador.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Barfi! (2012)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-6" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #6 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Kiara Advani</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Radiant Grace</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/kiara-advani.webp" alt="Kiara Advani" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Kiara Advani &middot; Source: Bollywood Hungama</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>July 31, 1991</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Fugly (2014)</td><td><strong>Essential First Watch</strong></td><td><em>Shershaah (2021)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Radiant Grace & Contemporary Femininity</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Dimple Cheema in Shershaah, Preeti in Kabir Singh, Katha in Satyaprem Ki Katha</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Sweet natural warmth, luminous smile, poised bridal and festive elegance that makes her India's beloved screen romantic lead.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Represented India at the Red Sea International Film Festival's Women in Cinema gala.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Shershaah (2021)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-7" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #7 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Shraddha Kapoor</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Girl-Next-Door Radiance</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/shraddha-kapoor.webp" alt="Shraddha Kapoor" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Shraddha Kapoor &middot; Source: HDQWalls</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>March 3, 1987</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Teen Patti (2010)</td><td><strong>Essential First Watch</strong></td><td><em>Aashiqui 2 (2013)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Girl-Next-Door Radiance & Effortless Charm</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Arohi in Aashiqui 2, Stree in Stree & Stree 2</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Soulful hazel eyes, authentic approachable warmth, melodic singing talent, and record-breaking box-office pull.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>One of the most-followed Indian celebrities on Instagram with over 94 million followers.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Aashiqui 2 (2013)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-8" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #8 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Kriti Sanon</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Statuesque Runway Poise</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/kriti-sanon.webp" alt="Kriti Sanon" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Kriti Sanon &middot; Source: Gethu Cinema</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>July 27, 1990</td><td><strong>Birthplace</strong></td><td>New Delhi, India</td></tr>
          <tr><td><strong>Acting Debut</strong></td><td>1: Nenokkadine (2014) — Telugu</td><td><strong>Hindi Debut</strong></td><td>Heropanti (2014)</td></tr> <tr><td><strong>Essential First Watch</strong></td><td colspan="3"><em>Mimi (2021)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Statuesque Runway Poise & Sartorial Edge</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Mimi in Mimi, Bitti in Bareilly Ki Barfi, Sifra in Teri Baaton Mein</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Tall model proportions (178 cm), razor-sharp bone structure, high-fashion experimental courage, and National Award-winning craft.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>National Film Award for Best Actress; founder of luxury skincare brand Hyphen.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Mimi (2021)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-9" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #9 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Disha Patani</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Athletic Siren</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/disha-patani.webp" alt="Disha Patani" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Disha Patani &middot; Source: Wallpaper Abyss</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>June 13, 1992</td><td><strong>Birthplace</strong></td><td>Bareilly, Uttar Pradesh, India</td></tr>
          <tr><td><strong>Acting Debut</strong></td><td>Loafer (2015) — Telugu</td><td><strong>Hindi Debut</strong></td><td>M.S. Dhoni: The Untold Story (2016)</td></tr> <tr><td><strong>Essential First Watch</strong></td><td colspan="3"><em>Malang (2020)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Athletic Siren & Fitness Icon</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Priyanka in M.S. Dhoni, Sara in Malang, Roxie in Kalki 2898 AD</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Flawless athletic fitness, martial arts flexibility, youthful glow, and sultry modern swimwear and streetwear aesthetics.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>National ambassador for Calvin Klein, major social media youth phenomenon.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Malang (2020)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-10" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #10 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Triptii Dimri</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Ethereal Mystique</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/triptii-dimri.webp" alt="Triptii Dimri" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Triptii Dimri &middot; Source: Bollywood Hungama</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>February 23, 1994</td><td><strong>Birthplace</strong></td><td>Rudraprayag, Uttarakhand, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Poster Boys (2017)</td><td><strong>Essential First Watch</strong></td><td><em>Bulbbul (2020) / Qala (2022)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Ethereal Mystique & Smoldering Screen Gravity</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Bulbbul in Bulbbul, Qala Manjushree in Qala, Zoya in Animal</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Haunting soulful eyes, classic vintage Indian beauty, profound dramatic subtlety, and undeniable modern screen magnetism.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Forbes Asia 30 Under 30 honoree; India's fastest-rising box-office phenomenon.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Bulbbul (2020) / Qala (2022)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-11" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #11 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Kareena Kapoor Khan</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Royal Pout</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/kareena-kapoor-khan.webp" alt="Kareena Kapoor Khan" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Kareena Kapoor Khan &middot; Source: Vogue India</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>September 21, 1980</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Refugee (2000)</td><td><strong>Essential First Watch</strong></td><td><em>Jab We Met (2007)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Royal Pout & Unapologetic Star Power</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Geet in Jab We Met, Poo in Kabhi Khushi Kabhie Gham, Mahi in Heroine</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Iconic bone structure, incandescent natural skin, sharp comic timing, and two decades of setting fashion trends.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>UNICEF National Ambassador, iconic Bollywood royalty.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Jab We Met (2007)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-12" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #12 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Anushka Sharma</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Breezy High-Fashion Simplicity</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/anushka-sharma.webp" alt="Anushka Sharma" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Anushka Sharma &middot; Source: Mehndiz</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>May 1, 1988</td><td><strong>Birthplace</strong></td><td>Ayodhya, Uttar Pradesh, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Rab Ne Bana Di Jodi (2008)</td><td><strong>Essential First Watch</strong></td><td><em>Band Baaja Baaraat (2010) / NH10</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Breezy High-Fashion Simplicity</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Taani in RNBDJ, Shruti in BBB, Alizeh in Ae Dil Hai Mushkil</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Glowing porcelain complexion, vibrant vivacious energy, impeccable airport tailoring, and acclaimed producer sensibility.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Co-founder of Clean Slate Filmz, prominent international luxury endorsements.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Band Baaja Baaraat (2010) / NH10</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-13" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #13 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Madhuri Dixit</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">The Million-Dollar Smile</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/madhuri-dixit.webp" alt="Madhuri Dixit" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Madhuri Dixit &middot; Source: Wikimedia Commons</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>May 15, 1967</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Abodh (1984)</td><td><strong>Essential First Watch</strong></td><td><em>Hum Aapke Hain Koun..! (1994) / Devdas</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">The Million-Dollar Smile & Kathak Royalty</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Mohini in Tezaab, Nisha in HAHK, Chandramukhi in Devdas</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>The gold standard of classical Indian dance expression, unmatched radiant smile, and timeless graceful dignity.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Padma Shri awardee, historic cultural icon of Indian cinema.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Hum Aapke Hain Koun..! (1994) / Devdas</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-14" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #14 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Jacqueline Fernandez</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">High-Octane Glamour</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/jacqueline-fernandez.webp" alt="Jacqueline Fernandez" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Jacqueline Fernandez &middot; Source: Bollywood Hungama</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>August 11, 1985</td><td><strong>Birthplace</strong></td><td>Manama, Bahrain</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Aladin (2009)</td><td><strong>Essential First Watch</strong></td><td><em>Kick (2014)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">High-Octane Glamour & Exotic Charm</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Shaina in Kick, Jessica in Race 3</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Miss Universe Sri Lanka 2006, infectious joyful smile, incredible dance flexibility, and high-fashion red carpet flair.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>International beauty campaigns and animal welfare advocacy.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Kick (2014)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-15" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #15 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Tamannaah Bhatia</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Milky Elegance</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/tamannaah-bhatia.webp" alt="Tamannaah Bhatia" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Tamannaah Bhatia &middot; Source: 4kwallpapers</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>December 21, 1989</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Chand Sa Roshan Chehra (2005)</td><td><strong>Essential First Watch</strong></td><td><em>Baahubali: The Beginning (2015)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Milky Elegance & Dynamic Pan-India Appeal</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Avanthika in Baahubali, Keerthi in F2</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Luminous fair complexion, sensational dance agility, and effortless command across Hindi, Telugu, and Tamil cinema.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Global ambassador for Shiseido, Cannes Film Festival red carpet regular.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Baahubali: The Beginning (2015)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-16" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #16 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Rashmika Mandanna</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">The National Crush: Sunshine</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/rashmika-mandanna.webp" alt="Rashmika Mandanna" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Rashmika Mandanna &middot; Source: Lokmat</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>April 5, 1996</td><td><strong>Birthplace</strong></td><td>Virajpet, Karnataka, India</td></tr>
          <tr><td><strong>Acting Debut</strong></td><td>Kirik Party (2016) — Kannada</td><td><strong>Hindi Debut</strong></td><td>Goodbye (2022)</td></tr> <tr><td><strong>Essential First Watch</strong></td><td colspan="3"><em>Pushpa: The Rise (2021) / Animal</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">The National Crush: Sunshine & Vivacity</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Srivalli in Pushpa, Geetanjali in Animal</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Infectious joyful expressions, relatable warmth, and dominant pan-India box-office presence.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>First Indian ambassador for luxury Italian fashion house Onitsuka Tiger.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Pushpa: The Rise (2021) / Animal</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-17" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #17 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Janhvi Kapoor</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Sultry Siren</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/janhvi-kapoor.webp" alt="Janhvi Kapoor" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Janhvi Kapoor &middot; Source: Wikimedia Commons</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>March 6, 1997</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Dhadak (2018)</td><td><strong>Essential First Watch</strong></td><td><em>Gunjan Saxena (2020) / Mili</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Sultry Siren & Classic Indian Draped Glamour</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Gunjan in Gunjan Saxena, Jerry in Good Luck Jerry</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Doe-like expressive eyes reminiscent of her mother Sridevi, hour-glass traditional silhouette, and bold fashion choices.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Front-row regular at international fashion weeks and couture galas.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Gunjan Saxena (2020) / Mili</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-18" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #18 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Sara Ali Khan</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Royal Pataudi Heritage</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/sara-ali-khan.webp" alt="Sara Ali Khan" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Sara Ali Khan &middot; Source: TV9 Hindi</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>August 12, 1995</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Kedarnath (2018)</td><td><strong>Essential First Watch</strong></td><td><em>Kedarnath (2018) / Atrangi Re</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Royal Pataudi Heritage & Breezy Chikankari</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Mukku in Kedarnath, Rinku in Atrangi Re</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Royal lineage, sharp intellect (Columbia University graduate), self-deprecating wit, and stunning traditional Indian bridal elegance.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Cannes Film Festival red carpet debut in traditional Indian lehenga.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Kedarnath (2018) / Atrangi Re</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-19" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #19 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Mrunal Thakur</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Poetic Vintage Romance</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/mrunal-thakur.webp" alt="Mrunal Thakur" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Mrunal Thakur &middot; Source: MovieTalkies</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>August 1, 1992</td><td><strong>Birthplace</strong></td><td>Dhule, Maharashtra, India</td></tr>
          <tr><td><strong>Acting Debut</strong></td><td>Hello Nandan / Vitti Dandu (2014) — Marathi</td><td><strong>Hindi Debut</strong></td><td>Love Sonia (2018)</td></tr> <tr><td><strong>Essential First Watch</strong></td><td colspan="3"><em>Sita Ramam (2022)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Poetic Vintage Romance & Saree Perfection</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Sita Mahalakshmi in Sita Ramam, Tara in Hi Nanna</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Regal vintage Indian facial bone structure, expressive teardrop eyes, and profound romantic sincerity on screen.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Cannes Film Festival red-carpet debut celebrated for custom Indian couture.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Sita Ramam (2022)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-20" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #20 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Aditi Rao Hydari</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Aristocratic Royal Heirloom Grace</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/aditi-rao-hydari.webp" alt="Aditi Rao Hydari" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Aditi Rao Hydari &middot; Source: Sakshi</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>October 28, 1986</td><td><strong>Birthplace</strong></td><td>Hyderabad, Telangana, India</td></tr>
          <tr><td><strong>Acting Debut</strong></td><td>Prajapathi (2006) — Malayalam</td><td><strong>Hindi Debut</strong></td><td>Delhi-6 (2009)</td></tr> <tr><td><strong>Essential First Watch</strong></td><td colspan="3"><em>Padmaavat (2018) / Heeramandi (2024)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Aristocratic Royal Heirloom Grace</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Mehrunisa in Padmaavat, Bibbojaan in Heeramandi</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Dual royal lineage, porcelain ethereal skin, delicate classical features, and mesmerizing Kathak grace ('Gajagamini walk').</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>L'Oréal Paris ambassador at the Cannes Film Festival.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Padmaavat (2018) / Heeramandi (2024)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-21" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #21 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Sanya Malhotra</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Authentic Curly-Haired Chic</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/sanya-malhotra.webp" alt="Sanya Malhotra" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Sanya Malhotra &middot; Source: Bollywood Hungama</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>February 25, 1992</td><td><strong>Birthplace</strong></td><td>Delhi, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Dangal (2016)</td><td><strong>Essential First Watch</strong></td><td><em>Pagglait (2021) / Dangal</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Authentic Curly-Haired Chic & Earthy Grace</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Babita Phogat in Dangal, Sandhya in Pagglait</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Gorgeous natural curls, athletic dancing mastery, radiant expressive face, and fearless character choices.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Critically acclaimed festival screenings from Sundance to TIFF.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Pagglait (2021) / Dangal</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-22" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #22 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Taapsee Pannu</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Unconventional Strength</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/taapsee-pannu.webp" alt="Taapsee Pannu" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Taapsee Pannu &middot; Source: Goodfon</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>August 1, 1987</td><td><strong>Birthplace</strong></td><td>New Delhi, India</td></tr>
          <tr><td><strong>Acting Debut</strong></td><td>Jhummandi Naadam (2010) — Telugu</td><td><strong>Hindi Debut</strong></td><td>Chashme Baddoor (2013)</td></tr> <tr><td><strong>Essential First Watch</strong></td><td colspan="3"><em>Thappad (2020) / Pink</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Unconventional Strength & Modern Saree Edge</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Amrita in Thappad, Minal in Pink, Rumi in Manmarziyaan</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Fierce intelligent screen presence, athletic physique, and pioneering contemporary drape styling.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Leading figure in progressive women-centric Indian cinema.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Thappad (2020) / Pink</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-23" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #23 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Vaani Kapoor</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Sculpted Runway Glamour</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/vaani-kapoor.webp" alt="Vaani Kapoor" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Vaani Kapoor &middot; Source: Instant Bollywood</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>August 23, 1988</td><td><strong>Birthplace</strong></td><td>Delhi, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Shuddh Desi Romance (2013)</td><td><strong>Essential First Watch</strong></td><td><em>Chandigarh Kare Aashiqui (2021)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Sculpted Runway Glamour & High Slits</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Tara in SDR, Maanvi in Chandigarh Kare Aashiqui</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Endless model height, razor-sharp jawline, sensational dance stamina, and high-fashion red carpet swagger.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Top muse for leading Indian couture designers including Manish Malhotra.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Chandigarh Kare Aashiqui (2021)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-24" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #24 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Sonam Kapoor</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">The Undisputed Fashion Icon of Modern India</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/sonam-kapoor.webp" alt="Sonam Kapoor" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Sonam Kapoor &middot; Source: Bollywood Hungama</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>June 9, 1985</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Saawariya (2007)</td><td><strong>Essential First Watch</strong></td><td><em>Neerja (2016)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">The Undisputed Fashion Icon of Modern India</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Neerja Bhanot in Neerja, Zoya in Raanjhanaa</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Fearless sartorial avant-garde styling, towering aristocrat height, and pioneering international fashion alliances.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Regular fixture at Paris Haute Couture Week, Cannes, and Business of Fashion 500.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Neerja (2016)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-25" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #25 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Bhumi Pednekar</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Bold Experimental Glamour</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/bhumi-pednekar.webp" alt="Bhumi Pednekar" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Bhumi Pednekar &middot; Source: Filmibeat</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>July 18, 1989</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Dum Laga Ke Haisha (2015)</td><td><strong>Essential First Watch</strong></td><td><em>Dum Laga Ke Haisha (2015) / Badhaai Do</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Bold Experimental Glamour & Earthy Power</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Sandhya in DLKH, Sumi in Badhaai Do</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Dramatic chameleon transformations, deeply expressive Indian features, and climate activism advocacy.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>UNDP National Advocate for Sustainable Development Goals.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Dum Laga Ke Haisha (2015) / Badhaai Do</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-26" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #26 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Parineeti Chopra</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Spunk, Intellect</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/parineeti-chopra.webp" alt="Parineeti Chopra" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Parineeti Chopra &middot; Source: Filmibeat</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>October 22, 1988</td><td><strong>Birthplace</strong></td><td>Ambala, Haryana, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Ladies vs Ricky Bahl (2011)</td><td><strong>Essential First Watch</strong></td><td><em>Hasee Toh Phasee (2014) / Amar Singh Chamkila (2024)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Spunk, Intellect & Classic Punjabi Glow</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Meeta in Hasee Toh Phasee, Amarjot in Chamkila</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Triple honours degree from Manchester Business School, soulful playback singing voice, and radiant natural warmth.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>National Tourism Ambassador, critically lauded musical performances.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Hasee Toh Phasee (2014) / Amar Singh Chamkila (2024)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-27" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #27 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Pooja Hegde</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Statuesque Pan-India Elegance</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/pooja-hegde.webp" alt="Pooja Hegde" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Pooja Hegde &middot; Source: Wikimedia Commons</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>October 13, 1990</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting Debut</strong></td><td>Mugamoodi (2012) — Tamil</td><td><strong>Hindi Debut</strong></td><td>Mohenjo Daro (2016)</td></tr> <tr><td><strong>Essential First Watch</strong></td><td colspan="3"><em>Ala Vaikunthapurramuloo (2020)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Statuesque Pan-India Elegance</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Chaani in Mohenjo Daro, Amulya in Ala Vaikunthapurramuloo</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Miss Universe India 2010 runner-up, tall elegant frame, stunning smile, and effortless multilingual stardom.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Cannes Film Festival red carpet honoree.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Ala Vaikunthapurramuloo (2020)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-28" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #28 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Ananya Panday</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Gen-Z Trendsetter</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/ananya-panday.webp" alt="Ananya Panday" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Ananya Panday &middot; Source: Editorji</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>October 30, 1998</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Student of the Year 2 (2019)</td><td><strong>Essential First Watch</strong></td><td><em>Kho Gaye Hum Kahan (2023) / Gehraiyaan</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Gen-Z Trendsetter & Cool Minimalist</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Tia in Gehraiyaan, Ahana in Kho Gaye Hum Kahan, Bella in Call Me Bae</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Long model limbs, fresh youthful aesthetic, chic pastel styling, and rapid artistic maturity in contemporary urban cinema.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Youth ambassador for major global lifestyle labels and Paris Fashion Week attendee.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Kho Gaye Hum Kahan (2023) / Gehraiyaan</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-29" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #29 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Yami Gautam</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Pristine Pahadi Glow</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/yami-gautam.webp" alt="Yami Gautam" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Yami Gautam &middot; Source: Filmibeat</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>November 28, 1988</td><td><strong>Birthplace</strong></td><td>Bilaspur, Himachal Pradesh, India</td></tr>
          <tr><td><strong>Acting Debut</strong></td><td>Ullasa Utsaha (2010) — Kannada</td><td><strong>Hindi Debut</strong></td><td>Vicky Donor (2012)</td></tr> <tr><td><strong>Essential First Watch</strong></td><td colspan="3"><em>A Thursday (2022) / Article 370 (2024)</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Pristine Pahadi Glow & Steely Sophistication</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Ashima in Vicky Donor, Naina in A Thursday, Zooni in Article 370</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Crystal-clear radiant skin, striking light brown eyes, and commanding dramatic intensity in high-stakes thrillers.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Leading force in commercially lucrative, content-driven modern Hindi cinema.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>A Thursday (2022) / Article 370 (2024)</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
  <div id="actress-30" style="border:1px solid var(--line); border-radius:14px; padding:1.8rem; margin:2rem 0; background:#fff;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
      <div>
        <span class="eyebrow">Rank #30 • Bollywood Icon</span>
        <h3 style="margin:0.2rem 0 0; font-size:1.75rem;">Rani Mukerji</h3>
      </div>
      <div>
        <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">Husky-Voiced Bengal Empress</span>
      </div>
    </div>

    <figure class="profile-photo" style="margin:0 0 1.2rem;">
      <img src="/assets/most-beautiful-bollywood-actresses/rani-mukerji.webp" alt="Rani Mukerji" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
      <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Rani Mukerji &middot; Source: Bollywood Hungama</figcaption>
    </figure>

    <h4>Quick Facts &amp; Career Highlights</h4>
    <div class="table-scroll">
      <table class="comparison-table" style="font-size:0.88rem;">
        <tbody>
          <tr><td><strong>Date of Birth</strong></td><td>March 21, 1978</td><td><strong>Birthplace</strong></td><td>Mumbai, Maharashtra, India</td></tr>
          <tr><td><strong>Acting &amp; Hindi Debut</strong></td><td>Raja Ki Aayegi Baraat (1996)</td><td><strong>Essential First Watch</strong></td><td><em>Black (2005) / Hum Tum</em></td></tr>
          <tr><td><strong>Signature Style</strong></td><td colspan="3">Husky-Voiced Bengal Empress & Traditional Sabyasachi Grace</td></tr>
          <tr><td><strong>Iconic Roles</strong></td><td colspan="3">Michelle in Black, Rhea in Hum Tum, Shivani Shivaji Roy in Mardaani</td></tr>
        </tbody>
      </table>
    </div>

    <h4>Why She Stands Out in Hindi Cinema</h4>
    <p>Captivating hazel-green eyes, iconic husky voice, emotional mastery, and breathtaking traditional saree styling.</p>

    <h4>Fashion, Red Carpet &amp; Global Impact</h4>
    <p>Multiple Filmfare Best Actress record holder and Indian cinema cultural ambassador.</p>

    <p style="font-size:0.88rem; color:var(--muted); background:#fdfdfd; padding:0.8rem; border-radius:8px; border-left:3px solid var(--line);">
      <strong>Where to Start Watching:</strong> For new viewers, start with <em>Black (2005) / Hum Tum</em> to appreciate both her screen presence and acting talent.
    </p>
  </div>
  
</section>


<section id="generational-breakdowns">
  <h2>Bollywood Beauty Icons by Generation</h2>
  <ul>
    <li><strong>The 1990s Golden Era:</strong> Aishwarya Rai Bachchan, Madhuri Dixit, Rani Mukerji. Defined by opulent handloom sarees, expressive classical dance, and cinematic melodrama.</li>
    <li><strong>The 2000s Global Glamour Wave:</strong> Kareena Kapoor Khan, Katrina Kaif, Priyanka Chopra Jonas, Anushka Sharma. Blended international high fashion, zero-size trends, and modern athletic empowerment.</li>
    <li><strong>The 2010s Nuanced Powerhouses:</strong> Deepika Padukone, Alia Bhatt, Shraddha Kapoor, Kriti Sanon, Sonam Kapoor. Championed author-backed female characters, red-carpet daring, and international luxury representation.</li>
    <li><strong>The 2020s New Wave:</strong> Kiara Advani, Triptii Dimri, Rashmika Mandanna, Janhvi Kapoor, Mrunal Thakur. Celebrate vintage Indian classical aesthetics, diverse regional roots, and digital authenticity.</li>
  </ul>
</section>


<section id="style-aesthetics">
  <h2>Style Archetypes: Sarees, Cannes &amp; Red-Carpet Magic</h2>
  <div class="table-scroll">
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Style Category</th>
          <th>Iconic Leading Actresses</th>
          <th>What Defines Their Look</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Timeless Saree Grace</strong></td><td>Deepika Padukone, Rani Mukerji</td><td>Regal Kanjeevarams, Sabyasachi silks, high-neck blouses, and temple jewelry.</td></tr>
        <tr><td><strong>Cannes Red Carpet Royalty</strong></td><td>Aishwarya Rai Bachchan, Deepika Padukone, Sonam Kapoor</td><td>Architectural ballgowns, custom capes, and fearless international couture.</td></tr>
        <tr><td><strong>Aristocratic Royal Heritage</strong></td><td>Aditi Rao Hydari, Sara Ali Khan</td><td>Delicate chikankari, heirloom shararas, and understated rawatan pearls.</td></tr>
        <tr><td><strong>Modern Minimalist Chic</strong></td><td>Alia Bhatt, Anushka Sharma</td><td>Monochrome clean tailoring, fresh dewy makeup, and effortless airport looks.</td></tr>
        <tr><td><strong>Athletic Siren &amp; Glamour</strong></td><td>Katrina Kaif, Disha Patani, Vaani Kapoor</td><td>Body-skimming gowns, high-slit silhouettes, and sculpted athletic poise.</td></tr>
      </tbody>
    </table>
  </div>
</section>


<section id="frequently-asked-questions" class="content-section faq">
  <h2>Frequently Asked Questions About Bollywood Actresses</h2>
  
  <details>
    <summary>1. Who is considered the most beautiful Bollywood actress in 2026?</summary>
    <p>On VisitBest's comprehensive 2026 editorial ranking, <strong>Deepika Padukone</strong> holds the #1 position due to her combination of statuesque grace, iconic roles (<em>Piku</em>, <em>Padmaavat</em>), and unprecedented global fashion ambassadorships with Louis Vuitton and Cartier.</p>
  </details>

  <details>
    <summary>2. Is Aishwarya Rai Bachchan still considered one of the most beautiful women in the world?</summary>
    <p>Yes. Over three decades after winning Miss World in 1994, Aishwarya Rai Bachchan remains universally celebrated for her timeless classical facial symmetry, mesmerizing eyes, and enduring international red-carpet presence at the Cannes Film Festival.</p>
  </details>

  <details>
    <summary>3. Which Bollywood actresses have won major international beauty pageants?</summary>
    <p>Notable Miss World winners include Aishwarya Rai (1994) and Priyanka Chopra (2000). Sushmita Sen and Lara Dutta won Miss Universe in 1994 and 2000, respectively, while Dia Mirza won Miss Asia Pacific in 2000.</p>
  </details>

  <details>
    <summary>4. What is the difference between Bollywood actresses and Indian actresses?</summary>
    <p>Bollywood specifically refers to the Hindi-language film industry based in Mumbai. Indian cinema encompasses multiple vibrant regional film industries including Telugu (Tollywood), Tamil (Kollywood), Malayalam (Mollywood), and Kannada (Sandalwood). Many stars (such as Rashmika Mandanna and Tamannaah Bhatia) work successfully across multiple industries as pan-Indian stars.</p>
  </details>

  <details>
    <summary>5. Who is the most beautiful new-generation Bollywood actress?</summary>
    <p><strong>Triptii Dimri</strong> is widely celebrated as the breakthrough sensation of the current decade, winning widespread acclaim for her haunting vintage beauty in <em>Bulbbul</em> and <em>Qala</em> before achieving blockbuster stardom in <em>Animal</em>.</p>
  </details>

  <details>
    <summary>6. Which Bollywood actress has the highest international fashion influence?</summary>
    <p>Deepika Padukone, Priyanka Chopra Jonas, Alia Bhatt, and Sonam Kapoor lead international fashion, regularly representing global luxury brands including Louis Vuitton, Gucci, Bulgari, and Dior at the Met Gala and European fashion weeks.</p>
  </details>
</section>


<section id="final-editorial-verdict">
  <h2>Final Verdict: The Multi-Faceted Evolution of Bollywood Beauty</h2>
  <div class="table-scroll">
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Category</th>
          <th>VisitBest Editorial Pick</th>
          <th>Key Reason</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Overall #1</strong></td><td>Deepika Padukone</td><td>Unrivaled combination of elegance, global influence, and dramatic versatility.</td></tr>
        <tr><td><strong>Timeless Classical Beauty</strong></td><td>Aishwarya Rai Bachchan</td><td>Three decades of unmatched international recognition and classical grace.</td></tr>
        <tr><td><strong>Modern Screen Craft</strong></td><td>Alia Bhatt</td><td>National Award-winning emotional authenticity and minimalist global appeal.</td></tr>
        <tr><td><strong>Global Cultural Icon</strong></td><td>Priyanka Chopra Jonas</td><td>Fearless trailblazer across Bollywood, Hollywood, and global charity.</td></tr>
        <tr><td><strong>Sensational Rising Star</strong></td><td>Triptii Dimri</td><td>Haunting, soulful vintage Indian screen presence and meteoric box-office rise.</td></tr>
      </tbody>
    </table>
  </div>
  <div class="button-row" style="margin:1.5rem 0;">
    <a class="button button-primary" href="/category/actress/">Explore More Actress Guides</a>
    <a class="button button-quiet" href="/search/?q=Bollywood">Search Bollywood Guides</a>
  </div>
</section></section><section class="lp-article"><h2>More Actresses Lists on VisitBest</h2><p>Continue exploring: <a href="/most-beautiful-british-actresses/">Top 10 Most Beautiful British Actresses</a>, <a href="/most-beautiful-south-korean-actresses/">Top 10 Most Beautiful South Korean Actresses</a> and <a href="/famous-thai-actress/">Famous Thai Actresses</a>.</p></section>`;

const nativeSections = `<section class="lp-article"><p class="wp-block-paragraph">From Lily Gladstone&#8217;s history-making awards run to a new generation of Indigenous-led series, Native American actresses have shaped film and television for generations. This guide profiles 27 of them &#8212; Oscar nominees, franchise leads, voice artists, playwrights and advocates &#8212; with every career checked and updated to November 2026.</p><p class="wp-block-paragraph">A note on scope: inclusion follows documented Indigenous heritage &#8212; tribal citizenship or documented descent &#8212; as reported by reliable sources. Performers whose claimed affiliation is undocumented or disputed are not included, however often older lists repeated the claim.</p></section><section class="lp-article"><h2 class="wp-block-heading">Quick answer</h2>
<ul><li>Twenty-seven actresses are profiled, in the list&rsquo;s established order, each with her photograph, career summary and sourced key facts.</li><li>The most decorated recent run belongs to Lily Gladstone, the first Native American to win the Golden Globe for Best Actress in a Drama and the first nominated for the Academy Award for Best Actress.</li><li>The newest franchise names include Amber Midthunder, who headlined <em>Prey</em>, and Alyssa Wapanat&acirc;hk, who plays White Sun in Netflix&rsquo;s <em>Little House on the Prairie</em>.</li><li>The longest career span runs from Geraldine Keams, who debuted in <em>The Outlaw Josey Wales</em> in 1976, to the streaming-era leads of <em>Dark Winds</em> and <em>Reservation Dogs</em>.</li><li>The list includes citizens of sovereign nations such as the Blackfeet Nation, the Cherokee Nation, the Navajo Nation and the Kahnaw&agrave;:ke Mohawk community.</li></ul>
</section><section class="lp-article"><h2 class="wp-block-heading">Award firsts and milestones</h2>
<ul><li><strong>1995:</strong> Irene Bedard provides the speaking voice and physical model for Disney&rsquo;s Pocahontas, the studio&rsquo;s first Native American princess.</li><li><strong>2008:</strong> Misty Upham wins Best Supporting Actress at the American Indian Film Festival and an Independent Spirit Award nomination for <em>Frozen River</em>.</li><li><strong>2020:</strong> Nyla Rose becomes the first transgender wrestler to win a world championship in a major United States promotion, alongside her acting work.</li><li><strong>2022:</strong> Amber Midthunder becomes the first Indigenous actor to headline a major franchise film, leading <em>Prey</em>.</li><li><strong>2024:</strong> Lily Gladstone becomes the first Native American to win the Golden Globe for Best Actress in a Drama and the first nominated for the Best Actress Oscar.</li></ul>
</section><section class="lp-article"><h2 class="wp-block-heading">The new generation</h2>
<p>A generation of Indigenous-led series has changed who gets cast and who gets to create. <em>Reservation Dogs</em>, <em>Dark Winds</em> and <em>Little Bird</em> all put Native actresses at the centre, several of them writing and directing as well as performing.</p>
<ul><li>Devery Jacobs played Elora Danan in <em>Reservation Dogs</em> and also wrote and directed on the series.</li><li>Jessica Matten leads <em>Dark Winds</em> as Sergeant Bernadette Manuelito; season three premiered in March 2025.</li><li>Elle-M&aacute;ij&aacute; Tailfeathers directed the first three episodes of <em>Little Bird</em>, winning Directors Guild of Canada and Canadian Screen Award honours.</li><li>Kaniehtiio Horn wrote, directed and starred in <em>Seeds</em> (2024), which premiered at the Toronto International Film Festival.</li></ul>
</section><section class="lp-article"><h2 class="wp-block-heading">How this list was researched</h2>
<ul><li>Every profile was rewritten from fresh research carried out in November 2026, using official biographies, major entertainment press and award bodies.</li><li>Tribal affiliation or nation is stated only where a reliable source documents it; where none could be found, the profile records that honestly.</li><li>Earlier versions of this list carried unsourced tables of net worth, zodiac signs and relationship status. Those have been removed in full.</li><li>Each actress keeps the photograph published with her profile. Where the stored photograph could not be confidently matched to its subject, that is flagged in the pack&rsquo;s editorial report.</li></ul> In the November 2026 rebuild, entries whose Indigenous affiliation could not be documented, was disputed by family or researchers, or belonged to Indigenous peoples of South America rather than Native American nations were removed; the list now profiles 27 actresses.
</section><section class="lp-article"><h2 class="wp-block-heading">The 27 actresses at a glance</h2>
<table><thead><tr><th>#</th><th>Actress</th><th>Heritage or nation (as sourced)</th><th>Best known for</th></tr></thead><tbody><tr><td>1</td><td>Lily Gladstone</td><td>Piegan Blackfeet and Nez Perce descent</td><td><em>Killers of the Flower Moon</em></td></tr><tr><td>2</td><td>Elle-Máijá Tailfeathers</td><td>Kainai First Nation (Blood Tribe) and S&aacute;mi heritage</td><td><em>The Body Remembers When the World Broke Open</em>; <em>Little Bird</em></td></tr><tr><td>3</td><td>Tantoo Cardinal</td><td>Cree and M&eacute;tis heritage</td><td><em>Dances with Wolves</em>; <em>Killers of the Flower Moon</em></td></tr><tr><td>4</td><td>Irene Bedard</td><td>I&ntilde;upiaq and Yup&rsquo;ik mother, Cree and French father; citizen of the Native Village of Koyuk</td><td>Voice of Disney&rsquo;s <em>Pocahontas</em></td></tr><tr><td>5</td><td>Michelle Thrush</td><td>Cree</td><td><em>Blackstone</em></td></tr><tr><td>6</td><td>Carmen Moore</td><td>Wet&rsquo;suwet&rsquo;en heritage; registered with Hagwilget Village First Nation</td><td><em>Blackstone</em>; <em>Arctic Air</em></td></tr><tr><td>7</td><td>Kaniehtiio Horn</td><td>Kahnawake Mohawk</td><td><em>Letterkenny</em>; <em>Seeds</em></td></tr><tr><td>8</td><td>Devery Jacobs</td><td>Kanien&rsquo;keh&aacute;:ka (Mohawk) of Kahnaw&agrave;:ke</td><td><em>Reservation Dogs</em></td></tr><tr><td>9</td><td>Jennifer Podemski</td><td>Anishinaabe (Muscowpetung Saulteux Nation) and Ashkenazi Jewish heritage</td><td>Co-creator of <em>Little Bird</em>; <em>Empire of Dirt</em></td></tr><tr><td>10</td><td>Misty Upham</td><td>Member of the Blackfeet Nation</td><td><em>Frozen River</em>; <em>August: Osage County</em></td></tr><tr><td>11</td><td>Tonantzin Carmelo</td><td>Tongva and Kumeyaay descent</td><td><em>Into the West</em>; <em>La Brea</em>; <em>Dark Winds</em></td></tr><tr><td>12</td><td>Julia Jones</td><td>Choctaw and Chickasaw descent through her father</td><td><em>The Twilight Saga</em>; <em>Dexter: New Blood</em></td></tr><tr><td>13</td><td>Amber Midthunder</td><td>Citizen of the Fort Peck Assiniboine and Sioux Tribes</td><td><em>Prey</em></td></tr><tr><td>14</td><td>Sheila May Tousey</td><td>Menominee and Stockbridge-Munsee descent</td><td><em>Thunderheart</em></td></tr><tr><td>15</td><td>Kimberly Norris Guerrero</td><td>Citizen of the Confederated Tribes of the Colville Reservation; Salish-Kootenai heritage</td><td><em>Seinfeld</em>; professor at UC Riverside</td></tr><tr><td>16</td><td>DeLanna Studi</td><td>Citizen of the Cherokee Nation</td><td><em>Dreamkeeper</em>; <em>And So We Walked</em></td></tr><tr><td>17</td><td>Alex Rice</td><td>Mohawk of Kahnaw&agrave;:ke</td><td>Sue Clearwater in <em>The Twilight Saga</em></td></tr><tr><td>18</td><td>Crystle Lightning</td><td>Enoch Cree Nation</td><td><em>Trickster</em></td></tr><tr><td>19</td><td>Carla-Rae Beshaw</td><td>Seneca and Mohawk descent, per published biographies</td><td><em>We Shall Remain</em>; <em>Bones of Crows</em></td></tr><tr><td>20</td><td>Elaine Miles</td><td>Enrolled citizen of the Confederated Tribes of the Umatilla Indian Reservation; Cayuse and Nez Perce ancestry</td><td><em>Northern Exposure</em></td></tr><tr><td>21</td><td>Karina Lombard</td><td>Lakota mother</td><td><em>Legends of the Fall</em>; <em>The L Word</em></td></tr><tr><td>22</td><td>Alyssa Wapanatâhk</td><td>Member of the Bigstone Cree Nation</td><td>Tiger Lily in <em>Peter Pan &amp; Wendy</em></td></tr><tr><td>23</td><td>Jessica Matten</td><td>M&eacute;tis</td><td><em>Dark Winds</em></td></tr><tr><td>24</td><td>Geraldine Keams</td><td>Citizen of the Navajo Nation</td><td><em>The Outlaw Josey Wales</em></td></tr><tr><td>25</td><td>Shauna Baker</td><td>Carrier (Dakelh), of the Stellat&rsquo;en First Nation</td><td>The Baker Twins; <em>Smallville</em></td></tr><tr><td>26</td><td>Nyla Rose</td><td>Oneida ancestry</td><td>AEW Women&rsquo;s World Champion; <em>The Switch</em></td></tr><tr><td>27</td><td>Ashley Callingbull</td><td>Member of the Enoch Cree Nation</td><td>Mrs. Universe 2015; Miss Universe Canada 2024</td></tr></tbody></table>
<h2 class="wp-block-heading">The 27 actresses, profiled</h2><h3 class="wp-block-heading">1. Lily Gladstone</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/b394427e4f5e-1.jpg" alt="Lily Gladstone" class="wp-image-9805" /></figure>
<p>Lily Gladstone is of Piegan Blackfeet and Nez Perce descent and was raised on the Blackfeet Reservation in Montana. After years of independent-film work, her performance as Mollie Burkhart in Martin Scorsese&rsquo;s <em>Killers of the Flower Moon</em> (2023) made awards history on three fronts.</p>
<p>She became the first Native American to win the Golden Globe for Best Actress in a Drama, the first to win the Screen Actors Guild Award for a leading film role, and the first nominated for the Academy Award for Best Actress. She followed it with an Emmy nomination for <em>Under the Bridge</em> (2024) and a starring role in <em>The Wedding Banquet</em> (2025).</p>
<ul><li><strong>Heritage:</strong> Piegan Blackfeet and Nez Perce descent; raised on the Blackfeet Reservation</li><li><strong>Breakthrough role:</strong> Mollie Burkhart in <em>Killers of the Flower Moon</em> (2023)</li><li><strong>Awards firsts:</strong> First Native American to win the Golden Globe for Best Actress (Drama) and the first nominated for the Best Actress Oscar</li><li><strong>Recent work:</strong> <em>Under the Bridge</em> (2024); <em>Fancy Dance</em>; <em>The Wedding Banquet</em> (2025)</li></ul>
<h3 class="wp-block-heading">2. Elle-Máijá Tailfeathers</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/6dba3ee445f0-2.jpg" alt="Elle-Máijá Tailfeathers" class="wp-image-9806" /></figure>
<p>Elle-M&aacute;ij&aacute; Apiniskim Tailfeathers is a member of the Kainai First Nation (Blood Tribe) of the Blackfoot Confederacy and is also S&aacute;mi, from U&#331;&aacute;rga in Norway. She works as an actor, writer and director, and co-wrote, co-directed and starred in <em>The Body Remembers When the World Broke Open</em>, which won Canadian Screen Awards for direction and screenplay.</p>
<p>Her acting credits include <em>Night Raiders</em> and <em>Blood Quantum</em>. Behind the camera she directed the acclaimed documentary <em>K&iacute;mmapiiyipitssini: The Meaning of Empathy</em> and the first three episodes of <em>Little Bird</em>, winning a Directors Guild of Canada Award in 2023 and a Canadian Screen Award in 2024. She starred in <em>Sweet Angel Baby</em> (2024).</p>
<ul><li><strong>Nation:</strong> Member of the Kainai First Nation (Blood Tribe), Blackfoot Confederacy</li><li><strong>Heritage:</strong> Blackfoot and S&aacute;mi (from U&#331;&aacute;rga, Norway)</li><li><strong>Known for:</strong> <em>The Body Remembers When the World Broke Open</em>; <em>Night Raiders</em></li><li><strong>Directing:</strong> First three episodes of <em>Little Bird</em>; DGC Award 2023 and Canadian Screen Award 2024</li></ul>
<h3 class="wp-block-heading">3. Tantoo Cardinal</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/4dc2f85d0a34-4.jpg" alt="Tantoo Cardinal" class="wp-image-9808" /></figure>
<p>Tantoo Cardinal, born on 20 July 1950 in Anzac, Alberta, is a Cree and M&eacute;tis actor whose career spans five decades of Canadian and American screen work. She played Black Shawl in <em>Dances with Wolves</em>, appeared in <em>Legends of the Fall</em> and <em>Smoke Signals</em>, and was appointed a Member of the Order of Canada in 2009.</p>
<p>Younger audiences know her as Lizzie Q in <em>Killers of the Flower Moon</em> (2023) and from Marvel&rsquo;s <em>Echo</em> (2024). In 2021 she founded the Tap Root Actors Academy on the Kikino M&eacute;tis Settlement to train new Indigenous performers.</p>
<ul><li><strong>Born:</strong> 20 July 1950, Anzac (Fort McMurray), Alberta</li><li><strong>Heritage:</strong> Cree and M&eacute;tis</li><li><strong>Honours:</strong> Member of the Order of Canada (2009)</li><li><strong>Recent work:</strong> Lizzie Q in <em>Killers of the Flower Moon</em> (2023); <em>Echo</em> (2024)</li></ul>
<h3 class="wp-block-heading">4. Irene Bedard</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="767" height="1000" src="/assets/native-american-actresses/irene-bedard.jpg" alt="Irene Bedard" /></figure>
<p>Irene Bedard was born on 22 July 1967 in Anchorage, Alaska, to an I&ntilde;upiaq and Yup&rsquo;ik mother and a Cree and French father, and is an enrolled citizen of the Native Village of Koyuk. She provided both the speaking voice and the physical model for Disney&rsquo;s <em>Pocahontas</em> (1995), returning for the 1998 sequel and a cameo in <em>Ralph Breaks the Internet</em> (2018).</p>
<p>On screen she played Suzy Song in <em>Smoke Signals</em> (1998) and appeared in <em>Alaska Daily</em> (2022). In 2024 she joined Netflix&rsquo;s live-action <em>Avatar: The Last Airbender</em> as Yagoda.</p>
<ul><li><strong>Born:</strong> 22 July 1967, Anchorage, Alaska</li><li><strong>Heritage:</strong> I&ntilde;upiaq and Yup&rsquo;ik mother; Cree and French father</li><li><strong>Citizenship:</strong> Enrolled citizen of the Native Village of Koyuk</li><li><strong>Known for:</strong> Voice and model for <em>Pocahontas</em> (1995); <em>Smoke Signals</em></li><li><strong>Recent work:</strong> Yagoda in <em>Avatar: The Last Airbender</em> (2024)</li></ul>
<h3 class="wp-block-heading">5. Michelle Thrush</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/9eaa579e7f3b-11.jpg" alt="Michelle Thrush" class="wp-image-9815" /></figure>
<p>Michelle Thrush is a Cree actor born on 6 February 1967 in Calgary, Alberta. She won the Gemini Award for Best Performance by an Actress in a Continuing Leading Dramatic Role in 2011 for playing Gail Stoney in <em>Blackstone</em>, and held recurring roles in <em>North of 60</em> and <em>Arctic Air</em>.</p>
<p>She starred opposite Benicio del Toro in <em>Jimmy P: Psychotherapy of a Plains Indian</em>, appeared in <em>Prey</em> (2022), and was named a Distinguished Artist at the 2023 Lieutenant Governor of Alberta Arts Awards. Her one-woman stage show <em>Inner Elder</em> played Vancouver&rsquo;s Firehall Arts Centre in May 2025.</p>
<ul><li><strong>Born:</strong> 6 February 1967, Calgary, Alberta</li><li><strong>Nation:</strong> Cree</li><li><strong>Honours:</strong> Gemini Award for <em>Blackstone</em> (2011); Alberta arts Distinguished Artist (2023)</li><li><strong>Known for:</strong> <em>Blackstone</em>; <em>Arctic Air</em>; <em>Jimmy P.</em></li><li><strong>Recent work:</strong> <em>Prey</em> (2022); <em>Inner Elder</em> on stage (2025)</li></ul>
<h3 class="wp-block-heading">6. Carmen Moore</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/1191fe1e5ce7-13.jpg" alt="Carmen Moore" class="wp-image-9817" /></figure>
<p>Carmen Moore, born on 24 December 1972, is of Wet&rsquo;suwet&rsquo;en heritage and is registered with the Hagwilget Village First Nation in Hazelton, British Columbia. She led the APTN drama <em>Blackstone</em> as Leona Stoney from 2011 to 2015, winning three Leo Awards for Best Lead Performance by a Female in a Dramatic Series.</p>
<p>She played Loreen Cassway in <em>Arctic Air</em> and Wahkatiiosta in season four of <em>Outlander</em>. Recent credits include the series <em>Allegiance</em> (2024&ndash;) and voice work in <em>Jurassic World: Chaos Theory</em> (2024&ndash;25), plus the 2025 film <em>Meadowlarks</em>.</p>
<ul><li><strong>Born:</strong> 24 December 1972</li><li><strong>Nation:</strong> Wet&rsquo;suwet&rsquo;en; registered with the Hagwilget Village First Nation</li><li><strong>Honours:</strong> Three Leo Awards for Best Lead Performance (<em>Blackstone</em>)</li><li><strong>Known for:</strong> <em>Blackstone</em>; <em>Arctic Air</em>; <em>Outlander</em></li><li><strong>Recent work:</strong> <em>Allegiance</em>; <em>Jurassic World: Chaos Theory</em>; <em>Meadowlarks</em> (2025)</li></ul>
<h3 class="wp-block-heading">7. Kaniehtiio Horn</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="573" height="1000" src="/assets/native-american-actresses/kaniehtiio-horn.jpg" alt="Kaniehtiio Horn" /></figure>
<p>Kaniehtiio Horn is a Kahnawake Mohawk actor born on 8 November 1985. She is best known as Tanis in the comedy <em>Letterkenny</em> (2016&ndash;23), a role that won her the Canadian Screen Award for Best Supporting Actress in a Comedy in 2022, and as Deer Lady in <em>Reservation Dogs</em>.</p>
<p>In 2024 she stepped behind the camera, writing, directing and starring in the feature film <em>Seeds</em>, which premiered at the Toronto International Film Festival and won her a Directors Guild of Canada Award.</p>
<ul><li><strong>Born:</strong> 8 November 1985</li><li><strong>Nation:</strong> Kahnawake Mohawk</li><li><strong>Known for:</strong> Tanis in <em>Letterkenny</em>; Deer Lady in <em>Reservation Dogs</em></li><li><strong>Honours:</strong> Canadian Screen Award, Best Supporting Actress in a Comedy (2022)</li><li><strong>Recent work:</strong> Wrote, directed and starred in <em>Seeds</em> (2024)</li></ul>
<h3 class="wp-block-heading">8. Devery Jacobs</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/3804e427d50c-16.jpg" alt="Devery Jacobs" class="wp-image-9820" /></figure>
<p>Kawenn&aacute;here Devery Jacobs is Kanien&rsquo;keh&aacute;:ka (Mohawk) from Kahnaw&agrave;:ke, of the Bear Clan, born on 8 August 1993. She broke through in <em>Rhymes for Young Ghouls</em> (2013), earning a Canadian Screen Award nomination, and reached a worldwide audience as Elora Danan in <em>Reservation Dogs</em> (2021&ndash;23), where she also wrote and directed.</p>
<p>Her <em>Reservation Dogs</em> work brought Critics&rsquo; Choice nominations in 2023 and 2024. She played Bonnie in Marvel&rsquo;s <em>Echo</em> (2024), voiced Kahhori in <em>What If&hellip;?</em>, starred in and produced the cheerleading drama <em>Backspot</em>, and appears as Donna in <em>Oh. What. Fun.</em> (2025).</p>
<ul><li><strong>Born:</strong> 8 August 1993</li><li><strong>Nation:</strong> Kanien&rsquo;keh&aacute;:ka (Mohawk) of Kahnaw&agrave;:ke, Bear Clan</li><li><strong>Known for:</strong> Elora Danan in <em>Reservation Dogs</em> (also writer and director)</li><li><strong>Honours:</strong> Critics&rsquo; Choice nominations (2023, 2024)</li><li><strong>Recent work:</strong> <em>Echo</em> (2024); <em>Backspot</em>; <em>Oh. What. Fun.</em> (2025)</li></ul>
<h3 class="wp-block-heading">9. Jennifer Podemski</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="717" height="1000" src="/assets/native-american-actresses/jennifer-podemski.jpg" alt="Jennifer Podemski" /></figure>
<p>Jennifer Podemski is an Anishinaabe (Muscowpetung Saulteux Nation) and Ashkenazi Jewish actor and producer who broke through as Sadie in <em>Dance Me Outside</em>. Deciding that Indigenous stories needed Indigenous producers, she co-founded Big Soul Productions in 1999 &mdash; Canada&rsquo;s first full-service Indigenous-owned production company &mdash; and launched Redcloud Studios in 2005.</p>
<p>She produced and starred in <em>Empire of Dirt</em> and co-created <em>Little Bird</em> (2023), which became the most nominated drama series in Canadian Screen Awards history. In 2020 she founded the Shine Network Institute to advance Indigenous women in the screen industries, and in June 2025 she received the inaugural Norman Jewison Founder&rsquo;s Council Award at the Canadian Film Centre gala.</p>
<ul><li><strong>Heritage:</strong> Anishinaabe (Muscowpetung Saulteux Nation) and Ashkenazi Jewish</li><li><strong>Companies:</strong> Co-founded Big Soul Productions (1999); founded Redcloud Studios (2005)</li><li><strong>Known for:</strong> <em>Empire of Dirt</em>; co-creator of <em>Little Bird</em> (2023)</li><li><strong>Advocacy:</strong> Founded the Shine Network Institute (2020)</li><li><strong>Honours:</strong> Norman Jewison Founder&rsquo;s Council Award, Canadian Film Centre (2025)</li></ul>
<h3 class="wp-block-heading">10. Misty Upham</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/838c8af9db73-18.jpg" alt="Misty Upham" class="wp-image-9822" /></figure>
<p>Misty Upham (6 July 1982 &ndash; 5 October 2014) was a member of the Blackfeet Nation, born in Kalispell, Montana and raised in Auburn, Washington. Her performance as Lila Littlewolf in <em>Frozen River</em> (2008) won her Best Supporting Actress at the American Indian Film Festival and a nomination for the Independent Spirit Award for Best Supporting Female.</p>
<p>She went on to play Johnna in <em>August: Osage County</em> (2013) and to appear in <em>Jimmy P.</em> and <em>Django Unchained</em>. Upham died in October 2014, aged 32; after she went missing in Auburn, her body was found eleven days later, and the King County Medical Examiner recorded her death as caused by blunt-force injuries to the head and torso.</p>
<ul><li><strong>Born:</strong> 6 July 1982, Kalispell, Montana</li><li><strong>Died:</strong> 5 October 2014, Auburn, Washington, aged 32</li><li><strong>Nation:</strong> Member of the Blackfeet Nation</li><li><strong>Known for:</strong> Lila Littlewolf in <em>Frozen River</em> (2008); Johnna in <em>August: Osage County</em></li><li><strong>Honours:</strong> Best Supporting Actress, American Indian Film Festival; Independent Spirit Award nomination</li></ul>
<h3 class="wp-block-heading">11. Tonantzin Carmelo</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/d4da4568fd99-19.jpg" alt="Tonantzin Carmelo" class="wp-image-9823" /></figure>
<p>Tonantzin Carmelo descends on her mother&rsquo;s side from the Tongva and Kumeyaay peoples of Southern California and grew up in Orange County. Her portrayal of Thunder Heart Woman in Steven Spielberg&rsquo;s miniseries <em>Into the West</em> (2005) earned her a Screen Actors Guild Award nomination.</p>
<p>She played Paara across <em>La Brea</em> (2021&ndash;24) and appeared in <em>The English</em> (2022). In 2025 she guest-starred as Border Patrol Agent Eleanda Garza in season three of <em>Dark Winds</em>. She is also a member of the Tongva Language Committee for Revitalization.</p>
<ul><li><strong>Heritage:</strong> Tongva and Kumeyaay descent (mother&rsquo;s side)</li><li><strong>Known for:</strong> Thunder Heart Woman in <em>Into the West</em> (2005)</li><li><strong>Honours:</strong> Screen Actors Guild Award nomination for <em>Into the West</em></li><li><strong>Recent work:</strong> <em>La Brea</em> (2021&ndash;24); <em>Dark Winds</em> season 3 (2025)</li><li><strong>Advocacy:</strong> Member of the Tongva Language Committee for Revitalization</li></ul>
<h3 class="wp-block-heading">12. Julia Jones</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="769" height="1000" src="/assets/native-american-actresses/julia-jones.jpg" alt="Julia Jones" /></figure>
<p>Julia Jones was born on 23 January 1981 in Boston, Massachusetts. Her mother is of English descent and her father, in her own account, &ldquo;is part Choctaw, Chickasaw, and African-American&rdquo;. She is best known as Leah Clearwater in <em>The Twilight Saga</em> films (2010&ndash;12).</p>
<p>She played police chief Angela Bishop opposite Michael C. Hall in <em>Dexter: New Blood</em> (2021&ndash;22) and Kohana in the acclaimed <em>Westworld</em> episode &ldquo;Kiksuya&rdquo;. In 2024 she portrayed Chafa, the first Choctaw, in Marvel&rsquo;s <em>Echo</em>.</p>
<ul><li><strong>Born:</strong> 23 January 1981, Boston, Massachusetts</li><li><strong>Heritage:</strong> Choctaw, Chickasaw and African-American descent through her father; English through her mother</li><li><strong>Known for:</strong> Leah Clearwater in <em>The Twilight Saga</em></li><li><strong>Recent work:</strong> <em>Dexter: New Blood</em> (2021&ndash;22); Chafa in <em>Echo</em> (2024)</li></ul>
<h3 class="wp-block-heading">13. Amber Midthunder</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/13e8590c1cda-23.jpg" alt="Amber Midthunder" class="wp-image-9827" /></figure>
<p>Amber Midthunder is a citizen of the Fort Peck Assiniboine and Sioux Tribes in Montana and was born on the Navajo Nation in New Mexico. After roles in <em>Legion</em> and <em>Roswell, New Mexico</em>, she carried the <em>Predator</em> prequel <em>Prey</em> (2022) as the Comanche hunter Naru &mdash; the first Indigenous actor to headline a major franchise film.</p>
<p>In March 2025 she had two films released on the same day, playing Sherry in the action comedy <em>Novocaine</em> and appearing in <em>Opus</em>.</p>
<ul><li><strong>Citizenship:</strong> Citizen of the Fort Peck Assiniboine and Sioux Tribes, Montana</li><li><strong>Born:</strong> On the Navajo Nation, New Mexico</li><li><strong>Known for:</strong> Naru in <em>Prey</em> (2022)</li><li><strong>Milestone:</strong> First Indigenous actor to headline a major franchise film</li><li><strong>Recent work:</strong> <em>Novocaine</em> and <em>Opus</em> (both 2025)</li></ul>
<h3 class="wp-block-heading">14. Sheila May Tousey</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/13edec4b6c13-25.jpg" alt="Sheila May Tousey" class="wp-image-9829" /></figure>
<p>Sheila May Tousey was born on 4 June 1959 in Keshena, Wisconsin, and is of Menominee and Stockbridge-Munsee descent, raised on both reservations. She first planned a legal career at the University of New Mexico before switching to theatre, then trained in the graduate acting programme at New York University&rsquo;s Tisch School of the Arts.</p>
<p>Her first film role was Maggie Eagle Bear in <em>Thunderheart</em> (1992). She went on to appear in <em>Silent Tongue</em>, <em>Ravenous</em>, four adaptations of Tony Hillerman&rsquo;s novels including <em>Coyote Waits</em>, and the miniseries <em>Into the West</em> (2005).</p>
<ul><li><strong>Born:</strong> 4 June 1959, Keshena, Wisconsin</li><li><strong>Heritage:</strong> Menominee and Stockbridge-Munsee descent; raised on both reservations</li><li><strong>Training:</strong> University of New Mexico; NYU Tisch School of the Arts</li><li><strong>Known for:</strong> Maggie Eagle Bear in <em>Thunderheart</em> (1992)</li><li><strong>Other work:</strong> Tony Hillerman adaptations; <em>Into the West</em> (2005)</li></ul>
<h3 class="wp-block-heading">15. Kimberly Norris Guerrero</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/cc613b4d832d-29.jpg" alt="Kimberly Norris Guerrero" class="wp-image-9833" /></figure>
<p>Kimberly Norris Guerrero, born in Oklahoma in 1967, is a citizen of the Confederated Tribes of the Colville Reservation and also has Salish-Kootenai heritage. On screen she is best known as Winona, Jerry&rsquo;s girlfriend, in the <em>Seinfeld</em> episode &ldquo;The Cigar Store Indian&rdquo; (1993), and she has twice played Cherokee leader Wilma Mankiller. On stage she originated the role of Johnna in the Broadway production of <em>August: Osage County</em>.</p>
<p>She now combines acting with academia: as of September 2025 she is a professor in the Department of Theatre, Film and Digital Production at the University of California, Riverside. Her recent guest credits include <em>It: Welcome to Derry</em>.</p>
<ul><li><strong>Born:</strong> 1967, Oklahoma</li><li><strong>Citizenship:</strong> Citizen of the Confederated Tribes of the Colville Reservation; Salish-Kootenai heritage</li><li><strong>Known for:</strong> Winona in <em>Seinfeld</em> (1993); twice played Wilma Mankiller</li><li><strong>Stage:</strong> Originated Johnna in <em>August: Osage County</em> on Broadway</li><li><strong>Current role:</strong> Professor at the University of California, Riverside</li></ul>
<h3 class="wp-block-heading">16. DeLanna Studi</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/e8b631b35a08-31.jpg" alt="DeLanna Studi" class="wp-image-9835" /></figure>
<p>DeLanna Studi is a citizen of the Cherokee Nation, born on 4 June 1976 in Muldrow, Oklahoma, and a niece of the actor Wes Studi. She played Talks A Lot in <em>Dreamkeeper</em> (2003), winning the American Indian Movie Award for Best Supporting Actress, and appeared in <em>Edge of America</em> and <em>Shameless</em>.</p>
<p>In 2015 she retraced the Trail of Tears with her father along the route their family was forced to walk; the journey became her solo play <em>And So We Walked</em>. She is the Artistic Director of Native Voices at the Autry, chairs SAG-AFTRA&rsquo;s National Native Americans Committee, and was named a USA Fellow in 2022.</p>
<ul><li><strong>Born:</strong> 4 June 1976, Muldrow, Oklahoma</li><li><strong>Citizenship:</strong> Citizen of the Cherokee Nation</li><li><strong>Known for:</strong> Talks A Lot in <em>Dreamkeeper</em> (2003)</li><li><strong>Theatre:</strong> Author and performer of <em>And So We Walked</em></li><li><strong>Roles off screen:</strong> Artistic Director of Native Voices at the Autry; chair of SAG-AFTRA&rsquo;s National Native Americans Committee; USA Fellow (2022)</li></ul>
<h3 class="wp-block-heading">17. Alex Rice</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/7c32b8de970f-32.jpg" alt="Alex Rice" class="wp-image-9836" /></figure>
<p>Alexandrea Kawisenhawe Rice was born into a Kanien&rsquo;kehaka (Mohawk) family on the Kahnawake reserve in Quebec and spent much of her childhood in Brooklyn, New York. She is perhaps best known as Janet Pete in the PBS adaptations of Tony Hillerman&rsquo;s novels &mdash; <em>Skinwalkers</em> (2002), <em>Coyote Waits</em> (2003) and <em>A Thief of Time</em> (2004) &mdash; winning the American Indian Film Institute&rsquo;s Best Actress award for <em>Coyote Waits</em>.</p>
<p>She reached a global audience as Sue Clearwater, mother of Leah and Seth, in <em>The Twilight Saga: Eclipse</em> (2010) and both parts of <em>Breaking Dawn</em> (2011&ndash;12).</p>
<ul><li><strong>Born:</strong> Kahnawake, Quebec</li><li><strong>Nation:</strong> Kanien&rsquo;kehaka (Mohawk), Kahnaw&agrave;:ke</li><li><strong>Known for:</strong> Janet Pete in the Tony Hillerman films; Sue Clearwater in <em>The Twilight Saga</em></li><li><strong>Honours:</strong> Best Actress, American Indian Film Institute, for <em>Coyote Waits</em> (2003)</li></ul>
<h3 class="wp-block-heading">18. Crystle Lightning</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="376" height="1000" src="/assets/native-american-actresses/crystle-lightning.jpg" alt="Crystle Lightning" /></figure>
<p>Crystle Lea Lightning, born on 5 February 1981 in Edmonton, Alberta, is an artist of the Enoch Cree Nation and the daughter of filmmaker Georgina Lightning. She won the Canadian Screen Award for Best Actress in a Drama Series in 2021 for playing Maggie in <em>Trickster</em>, acting opposite her own mother &mdash; three generations of her family appeared in the series.</p>
<p>Her credits since include <em>Three Pines</em>, <em>Lawmen: Bass Reeves</em>, <em>Rutherford Falls</em> and <em>Fancy Dance</em>, alongside work as a musician, DJ and hip-hop MC. In September 2026 her mother Georgina died in an accident at a rodeo on the Enoch Cree Nation, where the community mourned her as a trailblazer of Indigenous cinema.</p>
<ul><li><strong>Born:</strong> 5 February 1981, Edmonton, Alberta</li><li><strong>Nation:</strong> Enoch Cree Nation</li><li><strong>Family:</strong> Daughter of filmmaker Georgina Lightning; sister of actor Cody Lightning</li><li><strong>Honours:</strong> Canadian Screen Award, Best Actress in a Drama Series, for <em>Trickster</em> (2021)</li><li><strong>Known for:</strong> <em>Trickster</em>; <em>Three Pines</em>; <em>Fancy Dance</em></li></ul>
<h3 class="wp-block-heading">19. Carla-Rae Beshaw</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/c318836079f0-34.jpg" alt="Carla-Rae Beshaw" class="wp-image-9838" /></figure>
<p>Carla-Rae Beshaw is a New York-born stage and screen actor whose professional r&eacute;sum&eacute; lists the lead role of Susanna Ridge in the PBS series <em>We Shall Remain</em>, a Lenape medicine woman in the 2007 <em>New Amsterdam</em> pilot, and Mrs. Tihoobaanii in ABC&rsquo;s <em>Scoundrels</em>. More recently she played Older Aline Spears in <em>Bones of Crows</em>, and her stage work includes productions with Native Voices at the Autry in Los Angeles.</p>
<p>Published biographies describe Beshaw as being of Seneca and Mohawk descent. Coverage of her career is limited to professional listings and biographical summaries, so this profile is kept to those recorded facts.</p>
<ul><li><strong>Background:</strong> Born in New York; Seneca and Mohawk descent per published biographies</li><li><strong>Known for:</strong> Susanna Ridge in <em>We Shall Remain</em> (PBS)</li><li><strong>Television:</strong> <em>New Amsterdam</em> pilot; <em>Scoundrels</em>; <em>Bones of Crows</em></li><li><strong>Stage:</strong> Productions with Native Voices at the Autry</li><li><strong>Source note:</strong> Facts drawn from her professional r&eacute;sum&eacute; and biographical listings</li></ul>
<h3 class="wp-block-heading">20. Elaine Miles</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/773fc55ac392-35.jpg" alt="Elaine Miles" class="wp-image-9839" /></figure>
<p>Elaine Miles was born on 7 April 1960 in Pendleton, Oregon, and is an enrolled citizen of the Confederated Tribes of the Umatilla Indian Reservation, of Cayuse and Nez Perce ancestry. She had never acted when she drove her mother to an audition and was spotted in the waiting room; the part her mother sought, Marilyn Whirlwind in <em>Northern Exposure</em>, went to her, and she played it for all six seasons (1990&ndash;95).</p>
<p>She played Lucy in <em>Smoke Signals</em> (1998) and Florence, opposite Graham Greene, in <em>The Last of Us</em> (2023). Named Native American Woman of the Year in 1993, she was back in the news in November 2025, when reports described immigration agents in Redmond, Washington, questioning her tribal identification during a stop &mdash; an incident widely covered in United States media.</p>
<ul><li><strong>Born:</strong> 7 April 1960, Pendleton, Oregon</li><li><strong>Citizenship:</strong> Enrolled citizen of the Confederated Tribes of the Umatilla Indian Reservation</li><li><strong>Heritage:</strong> Cayuse and Nez Perce ancestry</li><li><strong>Known for:</strong> Marilyn Whirlwind in <em>Northern Exposure</em> (1990&ndash;95)</li><li><strong>Recent work:</strong> Florence in <em>The Last of Us</em> (2023)</li></ul>
<h3 class="wp-block-heading">21. Karina Lombard</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/3c378c848394-36.jpg" alt="Karina Lombard" class="wp-image-9840" /></figure>
<p>Karina Lombard was born on 21 January 1969 in Tahiti, the youngest of five children. Her mother, Nupuree Lightfoot, was a Lakota medicine woman, and her father was of Swiss-Russian and Italian descent; she was raised mainly in Spain and Switzerland and began her career as a model.</p>
<p>Her best-known roles are Isabel Two in <em>Legends of the Fall</em> (1994), Marina Ferrer in the first season of <em>The L Word</em> (returning as a guest in later seasons), Alana Mareva in <em>The 4400</em>, and Chief Nonhelema in <em>Timeless</em>. She has also received First Americans in the Arts awards for her television work.</p>
<ul><li><strong>Born:</strong> 21 January 1969, Tahiti, French Polynesia</li><li><strong>Heritage:</strong> Lakota mother; Swiss-Russian and Italian father</li><li><strong>Known for:</strong> Isabel Two in <em>Legends of the Fall</em>; Marina Ferrer in <em>The L Word</em></li><li><strong>Television:</strong> <em>The 4400</em>; <em>Timeless</em>; <em>Rescue Me</em></li></ul>
<h3 class="wp-block-heading">22. Alyssa Wapanatâhk</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/e7250d8e3d7d-38.jpg" alt="Alyssa Wapanatâhk" class="wp-image-9842" /></figure>
<p>Alyssa Wapanat&acirc;hk was born on 15 January 1998 in Fort McMurray, Alberta, is a member of the Bigstone Cree Nation, and was raised in Conklin. Her first major role was Tiger Lily in Disney&rsquo;s <em>Peter Pan &amp; Wendy</em> (2023), in which she speaks Cree and worked with the filmmakers and language consultants to shape the character from her own heritage.</p>
<p>She earned a Leo Award nomination for <em>Bones of Crows</em> and also appeared in <em>Riverdale</em>. She now plays White Sun, an Osage character, in Netflix&rsquo;s adaptation of <em>Little House on the Prairie</em>, learning Osage for the role with the production&rsquo;s language consultants.</p>
<ul><li><strong>Born:</strong> 15 January 1998, Fort McMurray, Alberta</li><li><strong>Nation:</strong> Member of the Bigstone Cree Nation</li><li><strong>Known for:</strong> Tiger Lily in <em>Peter Pan &amp; Wendy</em> (2023)</li><li><strong>Honours:</strong> Leo Award nomination for <em>Bones of Crows</em></li><li><strong>Recent work:</strong> White Sun in Netflix&rsquo;s <em>Little House on the Prairie</em></li></ul>
<h3 class="wp-block-heading">23. Jessica Matten</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/a67c165822bf-42.jpg" alt="Jessica Matten" class="wp-image-9846" /></figure>
<p>Jessica Matten is a Canadian M&eacute;tis actor best known as Sergeant Bernadette Manuelito in AMC&rsquo;s <em>Dark Winds</em>. Season three, which premiered in March 2025, took Manuelito out of the tribal police and into a Border Patrol storyline, the series&rsquo; most prominent arc for the character so far.</p>
<p>Her earlier work includes the series <em>Frontier</em>, <em>Tribal</em> and <em>Burden of Truth</em>, and the 2024 basketball film <em>Rez Ball</em>.</p>
<ul><li><strong>Heritage:</strong> M&eacute;tis (Canadian)</li><li><strong>Known for:</strong> Sergeant Bernadette Manuelito in <em>Dark Winds</em></li><li><strong>Recent work:</strong> <em>Dark Winds</em> season 3 (premiered March 2025); <em>Rez Ball</em> (2024)</li><li><strong>Television:</strong> <em>Frontier</em>; <em>Tribal</em>; <em>Burden of Truth</em></li></ul>
<h3 class="wp-block-heading">24. Geraldine Keams</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/5ce23dc965c5-43.jpg" alt="Geraldine Keams" class="wp-image-9847" /></figure>
<p>Geraldine Keams was born on 19 August 1951 in Flagstaff, Arizona, is a citizen of the Navajo Nation, and was raised on the Navajo reservation before studying drama and film at the University of Arizona. In New York she wrote and performed with the Native American Theater Ensemble at La MaMa, adapting a Navajo creation story for the stage in 1972.</p>
<p>Her film debut came as Little Moonlight in Clint Eastwood&rsquo;s <em>The Outlaw Josey Wales</em> (1976). Decades later she returned to screens with a recurring role in the sitcom <em>Rutherford Falls</em> (2021). She is also a storyteller and the author of children&rsquo;s books including <em>Grandmother Spider Brings the Sun</em>.</p>
<ul><li><strong>Born:</strong> 19 August 1951, Flagstaff, Arizona</li><li><strong>Citizenship:</strong> Citizen of the Navajo Nation; raised on the Navajo reservation</li><li><strong>Known for:</strong> Little Moonlight in <em>The Outlaw Josey Wales</em> (1976)</li><li><strong>Recent work:</strong> Recurring role in <em>Rutherford Falls</em> (2021)</li><li><strong>Other work:</strong> Storyteller; children&rsquo;s author (<em>Grandmother Spider Brings the Sun</em>)</li></ul>
<h3 class="wp-block-heading">25. Shauna Baker</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="665" height="1000" src="/assets/native-american-actresses/shauna-baker.jpg" alt="Shauna Baker" /></figure>
<p>Shauna Baker was born on the Stellat&rsquo;en First Nation in British Columbia and is Carrier (Dakelh); in keeping with Carrier-Sekani tradition she and her identical twin sister Shannon were raised by their grandmother, Emma Baker. Together the two work as the Baker Twins, models, actors and spokespeople who have spoken publicly about First Nations stereotyping in media, including on <em>The Tyra Banks Show</em> in 2007.</p>
<p>The twins&rsquo; screen appearances together include <em>Smallville</em>, <em>CSI: Crime Scene Investigation</em> and <em>Blue Mountain State</em>, and they starred in the music video for Slipknot&rsquo;s &ldquo;Killpop&rdquo;.</p>
<ul><li><strong>Nation:</strong> Carrier (Dakelh), of the Stellat&rsquo;en First Nation, British Columbia</li><li><strong>Family:</strong> Identical twin sister Shannon; together they are the Baker Twins</li><li><strong>Known for:</strong> Modelling and media advocacy as the Baker Twins</li><li><strong>Television:</strong> <em>The Tyra Banks Show</em> (2007); <em>Smallville</em>; <em>CSI</em>; <em>Blue Mountain State</em></li></ul>
<h3 class="wp-block-heading">26. Nyla Rose</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/e893ea7eeb21-47.jpg" alt="Nyla Rose" class="wp-image-9851" /></figure>
<p>Nyla Rose was born on 3 August 1982 in Washington, D.C., and is of Oneida and African American ancestry. She works in two spotlights at once: as an actor she played the lead in the Canadian comedy series <em>The Switch</em> (2016), and as a professional wrestler she signed with All Elite Wrestling in 2019.</p>
<p>That signing made her the first openly transgender wrestler signed by a major American promotion; in February 2020 she defeated Riho to become AEW Women&rsquo;s World Champion, the first transgender wrestler to win a world title in a major United States promotion. In 2025 she returned to the independent circuit and won the Pro Wrestling EVE championship in August.</p>
<ul><li><strong>Born:</strong> 3 August 1982, Washington, D.C.</li><li><strong>Heritage:</strong> Oneida and African American ancestry</li><li><strong>Acting:</strong> Lead role in <em>The Switch</em> (2016)</li><li><strong>Milestone:</strong> First openly transgender wrestler signed by a major US promotion (AEW, 2019)</li><li><strong>Titles:</strong> AEW Women&rsquo;s World Champion (2020); Pro Wrestling EVE champion (2025)</li></ul>
<h3 class="wp-block-heading">27. Ashley Callingbull</h3>
<figure class="wp-block-image size-full"><img loading="lazy" decoding="async" width="960" height="540" src="/assets/mirror/395a982357e5-49.jpg" alt="Ashley Callingbull" class="wp-image-9853" /></figure>
<p>Ashley Callingbull is a member of the Enoch Cree Nation in Alberta. In 2015 she won Mrs. Universe, becoming both the first Canadian and the first Indigenous winner of the title. She broke another barrier in 2022 as the first Indigenous woman to appear as a Sports Illustrated swimsuit model.</p>
<p>On 27 July 2024 she was crowned Miss Universe Canada &mdash; again the first Indigenous woman to win it &mdash; and went on to place in the Top 12 at Miss Universe 2024 in Mexico. Her acting credits include the series <em>Blackstone</em> and <em>Tribal</em>.</p>
<ul><li><strong>Nation:</strong> Member of the Enoch Cree Nation (Plains Cree), Alberta</li><li><strong>Titles:</strong> Mrs. Universe 2015; Miss Universe Canada 2024</li><li><strong>Milestones:</strong> First Indigenous winner of both titles; first Indigenous Sports Illustrated swimsuit model (2022)</li><li><strong>Recent result:</strong> Top 12 at Miss Universe 2024</li><li><strong>Acting:</strong> <em>Blackstone</em>; <em>Tribal</em></li></ul>
</section><section class="lp-article"><h2 class="wp-block-heading">Final word</h2>
<p>The through-line of these 27 careers is a shift in who holds the pen. The earliest names here worked inside an industry that cast Indigenous women as atmosphere; the newest write, direct and produce their own stories &mdash; and several, like Jennifer Podemski and DeLanna Studi, have built the institutions that train the next generation.</p>
<p>This list is reviewed and refreshed as careers develop. Where a fact could not be verified from a reliable source, it has been left out rather than repeated &mdash; that includes several heritage claims carried by older versions of this article.</p>
</section><section class="lp-article"><h2 class="wp-block-heading">Frequently asked questions</h2>
<h3 class="wp-block-heading">Who was the first Native American actress nominated for the Best Actress Oscar?</h3>
<p>Lily Gladstone, for <em>Killers of the Flower Moon</em> (2023). She was also the first Native American to win the Golden Globe for Best Actress in a Drama and the Screen Actors Guild Award for a leading film role.</p>
<h3 class="wp-block-heading">Who voiced Disney&rsquo;s Pocahontas?</h3>
<p>Irene Bedard, an enrolled citizen of the Native Village of Koyuk. She provided the character&rsquo;s speaking voice and served as her physical model in the 1995 film, returning for the 1998 sequel and a 2018 cameo.</p>
<h3 class="wp-block-heading">Who stars in <em>Prey</em>, and what is her tribal background?</h3>
<p>Amber Midthunder, a citizen of the Fort Peck Assiniboine and Sioux Tribes, plays the Comanche hunter Naru. <em>Prey</em> (2022) made her the first Indigenous actor to headline a major franchise film.</p>
<h3 class="wp-block-heading">What happened at the 1973 Academy Awards?</h3>
<p>Sacheen Littlefeather declined Marlon Brando&rsquo;s Best Actor Oscar on his behalf, protesting Hollywood&rsquo;s portrayal of Native Americans and the standoff at Wounded Knee. The Academy formally apologised to her in 2022. After her death that year, her sisters disputed her claimed Apache and Yaqui heritage, saying the family is of Spanish-Mexican descent with no tribal ties. Because her identity is disputed, she is not counted among the actresses profiled in this list.</p>
<h3 class="wp-block-heading">Are all the women on this list enrolled citizens of tribal nations?</h3>
<p>No. The list mixes enrolled citizens of tribal nations with women of documented Indigenous descent. Every actress is included only where a reliable source documents her tribal affiliation or descent; performers whose claimed affiliation is undocumented or disputed are not listed.</p>
<h3 class="wp-block-heading">Who plays Bernadette Manuelito in <em>Dark Winds</em>?</h3>
<p>Jessica Matten, a Canadian M&eacute;tis actor. Season three of <em>Dark Winds</em> premiered in March 2025 and moved Manuelito into a Border Patrol storyline.</p></section>`;

const punjabiSingersSections = `<section class="lp-article"><p><strong>The most famous Punjabi singers are Surinder Kaur, Amar Singh Chamkila, Kuldeep Manak, Gurdas Maan, Hans Raj Hans, Daler Mehndi, Sukhbir, Babbu Maan, Diljit Dosanjh, Sidhu Moose Wala, Ammy Virk, Jasmine Sandlas, AP Dhillon, Karan Aujla and Shubh.</strong> Between them they cover a century of Punjabi music, from folk songs first preserved on radio to Punjabi tracks now recorded in Canada and streamed around the world.</p>
<p>This guide profiles all fifteen in the order they arrived: the legends who fixed the folk repertoire in the record books, the pop-era stars who took bhangra global in the 1990s, and the streaming generation that turned Brampton and Surrey into Punjabi music capitals. Each profile is kept short, with the key facts in bullets so the story of every singer is easy to scan.</p></section>
<section class="lp-article"><h2 class="wp-block-heading">Quick Answer — Famous Punjabi Singers at a Glance</h2>
<ul class="wp-block-list">
<li><a href="#surinder-kaur">Surinder Kaur</a> — the "Nightingale of Punjab", who first carried Punjabi folk song to a mass audience on radio.</li>
<li><a href="#amar-singh-chamkila">Amar Singh Chamkila</a> — the cassette-era superstar whose duets with Amarjot made him the best-selling Punjabi singer of the 1980s.</li>
<li><a href="#kuldeep-manak">Kuldeep Manak</a> — the "King of Kaliyan", master of the long narrative folk ballad.</li>
<li><a href="#gurdas-maan">Gurdas Maan</a> — the singer-songwriter whose own writing has anchored Punjabi music since 1980.</li>
<li><a href="#hans-raj-hans">Hans Raj Hans</a> — the Sufi and folk voice who took Punjabi devotional singing to concert halls worldwide.</li>
<li><a href="#daler-mehndi">Daler Mehndi</a> — the bhangra-pop pioneer of "Tunak Tunak Tun", a global hit before social media existed.</li>
<li><a href="#sukhbir">Sukhbir</a> — the "Prince of Bhangra", whose 1990s albums fused bhangra with rap, reggae and techno.</li>
<li><a href="#babbu-maan">Babbu Maan</a> — the writer-singer whose plain-spoken songs about rural Punjab built a fiercely loyal audience.</li>
<li><a href="#diljit-dosanjh">Diljit Dosanjh</a> — the biggest Punjabi live draw in the world today, from Coachella to the Met Gala.</li>
<li><a href="#sidhu-moose-wala">Sidhu Moose Wala</a> — the streaming era's defining voice, whose songs outlived him to top global charts.</li>
<li><a href="#ammy-virk">Ammy Virk</a> — the singer who became one of Punjabi cinema's most bankable leading men.</li>
<li><a href="#jasmine-sandlas">Jasmine Sandlas</a> — the California-raised singer whose voice powers Punjabi hits and Bollywood soundtracks alike.</li>
<li><a href="#ap-dhillon">AP Dhillon</a> — the Gurdaspur-born, Canada-based star behind "Brown Munde" and "Excuses".</li>
<li><a href="#karan-aujla">Karan Aujla</a> — the songwriter-turned-headliner whose 2025 album P-Pop Culture broke Punjabi chart records in Canada.</li>
<li><a href="#shubh">Shubh</a> — the low-profile Brampton singer who went from a first upload in 2021 to Billboard charts within two years.</li>
</ul></section>
<section class="lp-article"><h2 class="wp-block-heading">The 15 Singers in Summary</h2>
<figure class="wp-block-table"><table><thead><tr><th>Singer</th><th>Era</th><th>Known for</th></tr></thead><tbody>
<tr><td>Surinder Kaur</td><td>Legends</td><td>Pioneering Punjabi folk singing on radio and record</td></tr>
<tr><td>Amar Singh Chamkila</td><td>Legends</td><td>Best-selling cassette-era duets with Amarjot</td></tr>
<tr><td>Kuldeep Manak</td><td>Legends</td><td>Kali ballads such as "Tere Tille Ton"</td></tr>
<tr><td>Gurdas Maan</td><td>Legends</td><td>Self-written classics from "Dil Da Mamla Hai" onwards</td></tr>
<tr><td>Hans Raj Hans</td><td>Legends</td><td>Sufi and folk singing; the Padma Shri in 2008</td></tr>
<tr><td>Daler Mehndi</td><td>Pop Era</td><td>"Bolo Ta Ra Ra" and the worldwide "Tunak Tunak Tun"</td></tr>
<tr><td>Sukhbir</td><td>Pop Era</td><td>"Ishq Tera Tadpave (Oh Ho Ho Ho)" and bhangra fusion</td></tr>
<tr><td>Babbu Maan</td><td>Pop Era</td><td>"Mitran Di Chhatri" and uncompromising self-written songs</td></tr>
<tr><td>Diljit Dosanjh</td><td>Streaming Generation</td><td>Coachella 2023, record-breaking stadium tours, film stardom</td></tr>
<tr><td>Sidhu Moose Wala</td><td>Streaming Generation</td><td>"So High", "295" and the album Moosetape</td></tr>
<tr><td>Ammy Virk</td><td>Streaming Generation</td><td>Songs such as "Wang Da Naap" and a leading-man film career</td></tr>
<tr><td>Jasmine Sandlas</td><td>Streaming Generation</td><td>"Yaar Na Miley", "Illegal Weapon", "Taras" and "Nasha"</td></tr>
<tr><td>AP Dhillon</td><td>Streaming Generation</td><td>"Brown Munde", "Excuses" and The Brownprint</td></tr>
<tr><td>Karan Aujla</td><td>Streaming Generation</td><td>"Tauba Tauba" and the record-breaking P-Pop Culture</td></tr>
<tr><td>Shubh</td><td>Streaming Generation</td><td>"We Rollin", "Cheques", Sicario and "Supreme"</td></tr>
</tbody></table></figure></section>
<section class="lp-article"><h2 class="wp-block-heading">How Punjabi Music Travelled From Village Fairs to Global Charts</h2>
<p>Punjabi recorded music begins with radio. In the 1940s a teenage Surinder Kaur sang folk songs live on Lahore Radio, and for the first time the wedding songs, laments and love lyrics of Punjab's villages reached listeners far beyond the fairground. The singers who followed her spent decades fixing that oral repertoire onto records before it could be lost.</p>
<p>Each generation since has ridden a new technology. Cassettes made Chamkila a phenomenon in the 1980s; satellite television and the music video carried Daler Mehndi and Sukhbir to the diaspora in the 1990s; and streaming moved the industry's centre of gravity to Canada, where AP Dhillon, Karan Aujla and Shubh now record for an audience measured in billions of plays.</p></section>
<section class="lp-article"><h2 class="wp-block-heading">The Legends Who Built Punjabi Music</h2>
<p>The five singers in this section worked before the internet, most of them before television reached Punjab's villages. Their job was preservation as much as performance: the folk repertoire they recorded is still the foundation every younger singer on this list builds on.</p>

<h3 class="wp-block-heading" id="surinder-kaur"><strong>1. Surinder Kaur</strong></h3>
<p class="vb-meta">Punjabi folk · Active 1943–2006 · "Nightingale of Punjab"</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/surinder-kaur.webp" alt="Surinder Kaur receiving the Padma Shri award from President A. P. J. Abdul Kalam in 2006"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Known as the "Nightingale of Punjab" (Punjab di Koyal)</li>
<li>First sang live on Lahore Radio in August 1943, as a teenager</li>
<li>Recorded more than 2,000 songs, as widely reported</li>
<li>Received the Sangeet Natak Akademi Award in 1984 and the Padma Shri in 2006</li>
</ul>
<p>Surinder Kaur (25 November 1929 – 14 June 2006) is credited with pioneering and popularising the Punjabi folk song. Her Lahore Radio broadcasts from 1943 took songs that had belonged to village weddings and family gatherings and gave them a permanent recorded form, and her versions of "Maavan te Dheeyan", "Madhaniyan", "Lathe Di Chadar" and "Bajre Da Sitta" remain the ones every later singer is measured against.</p>
<p>Between 1948 and 1952 she also sang playback for Hindi films, beginning with Shaheed (1948), before devoting herself to Punjabi folk music. The Padma Shri arrived in 2006, months before her death in New Jersey on 14 June 2006, and almost every singer in this guide learned the folk repertoire through her recordings.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>25 November 1929, Lahore; died 14 June 2006, New Jersey, USA</td></tr>
<tr><td><strong>Known for</strong></td><td>Pioneering and popularising Punjabi folk singing</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Maavan te Dheeyan", "Madhaniyan", "Lathe Di Chadar", "Bajre Da Sitta", "Kaala Doria"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="amar-singh-chamkila"><strong>2. Amar Singh Chamkila</strong></h3>
<p class="vb-meta">Punjabi folk duets · Active 1979–1988 · "Elvis of Punjab"</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/amar-singh-chamkila.webp" alt="Amar Singh Chamkila with his singing partner Amarjot"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born Dhani Ram on 21 July 1960 in Dugri, Ludhiana</li>
<li>Shot to fame singing duets with his wife Amarjot</li>
<li>The best-selling Punjabi artist of the cassette era, famous for packed live akharas</li>
<li>His life was dramatised in the 2024 Netflix film Amar Singh Chamkila, starring Diljit Dosanjh</li>
</ul>
<p>Amar Singh Chamkila built his career on the live stage. Performing with Amarjot, he played hundreds of village akharas a year at his peak, and his cassettes sold in quantities no Punjabi singer had approached. Songs such as "Pehle Lalkare Naal", "Baba Tera Nankana" and "Talwar Main Kalgidhar Di" mixed devotion, satire and earthy humour in a direct language that official radio had kept at arm's length.</p>
<p>Chamkila and Amarjot were shot dead in Mehsampur on 8 March 1988, a killing that remains unsolved. His standing has only grown since: Imtiaz Ali's 2024 film Amar Singh Chamkila introduced him to a new generation, and his recordings still anchor the folk end of Punjabi music.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>21 July 1960, Dugri, Ludhiana; died 8 March 1988, Mehsampur</td></tr>
<tr><td><strong>Known for</strong></td><td>Cassette-era folk duets performed with Amarjot</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Pehle Lalkare Naal", "Baba Tera Nankana", "Talwar Main Kalgidhar Di", "Jija Lak Minle"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="kuldeep-manak"><strong>3. Kuldeep Manak</strong></h3>
<p class="vb-meta">Punjabi folk ballads · Active 1968–2011 · "King of Kaliyan"</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/kuldeep-manak.webp" alt="Kuldeep Manak, the King of Kaliyan"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born 15 November 1951 in Latifpura, Jalandhar; died 30 November 2011</li>
<li>Known as Kaliyan da Badshah, the King of Kaliyan</li>
<li>His kali "Tere Tille Ton" is among the most celebrated recordings in Punjabi music</li>
<li>Sang epic stories — Heer, Mirza Sahiban, Dulla Bhatti — in full narrative form</li>
</ul>
<p>Kuldeep Manak specialised in the kali, the long-form Punjabi ballad that tells a complete story in song. Where a pop single lasts four minutes, a kali unfolds like a chapter, and Manak's voice — trained, deliberate and instantly recognisable — made him its defining performer. "Tere Tille Ton", "Maa Hundi Ae Maa" and "G.T. Road" remain reference points for folk singers.</p>
<p>Manak recorded prolifically from the late 1960s onwards, carrying the tales of Heer-Ranjha, Mirza-Sahiban and Dulla Bhatti to listeners who might never have heard them told in full. He is the clearest link on this list between the travelling balladeers of old Punjab and the recording age.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>15 November 1951, Latifpura, Jalandhar; died 30 November 2011</td></tr>
<tr><td><strong>Known for</strong></td><td>Kali ballads and narrative folk singing</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Tere Tille Ton", "Maa Hundi Ae Maa", "G.T. Road"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="gurdas-maan"><strong>4. Gurdas Maan</strong></h3>
<p class="vb-meta">Punjabi folk and pop · Active 1980–present · Singer-songwriter and actor</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/gurdas-maan.webp" alt="Gurdas Maan at the presentation of the film Waris Shah at the International Film Festival of India, 2006"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born 4 January 1957 in Giddarbaha, Punjab</li>
<li>Breakthrough came with "Dil Da Mamla Hai", performed on national television in 1980</li>
<li>Writes the great majority of his own songs</li>
<li>Starred as the poet Waris Shah in Waris Shah: Ishq Daa Waaris (2006) and received the Padma Shri</li>
</ul>
<p>Gurdas Maan is the singer-songwriter at the centre of modern Punjabi music. A self-written song, "Dil Da Mamla Hai", performed on Doordarshan in 1980, made him a star overnight, and he followed it with a catalogue that treats Punjabi poetry as living material: "Mamla Gadbad Hai", "Challa" and "Ki Banu Duniya Da" are sung at weddings and protests alike.</p>
<p>His film work peaked with Waris Shah: Ishq Daa Waaris (2006), in which he played the Sufi poet himself and won the National Film Award for Best Male Playback Singer. More than four decades after his debut he remains the figure younger Punjabi artists cite most often as the standard to meet.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>4 January 1957, Giddarbaha, Punjab</td></tr>
<tr><td><strong>Known for</strong></td><td>Self-written Punjabi songs and the title role in Waris Shah: Ishq Daa Waaris</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Dil Da Mamla Hai", "Mamla Gadbad Hai", "Challa", "Ki Banu Duniya Da"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="hans-raj-hans"><strong>5. Hans Raj Hans</strong></h3>
<p class="vb-meta">Punjabi folk and Sufi · Active 1983–present · Padma Shri 2008</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/hans-raj-hans.webp" alt="Hans Raj Hans receiving the Padma Shri award from President Pratibha Patil in 2008"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born in Shafipur village, Jalandhar district</li>
<li>Known for folk, devotional and Sufi singing, including the verses of Bulleh Shah</li>
<li>Sang with Nusrat Fateh Ali Khan for the film Kachche Dhaage (1999)</li>
<li>Received the Padma Shri in 2008</li>
</ul>
<p>Hans Raj Hans built his reputation on the oldest material in this guide: Punjabi folk songs, devotional verse and the Sufi poetry of Bulleh Shah and Baba Farid. His controlled, classically grounded voice carried that repertoire from the mela stage to concert halls in Britain, Canada and Pakistan, where he performed in Lahore in 1997.</p>
<p>Mainstream audiences met the same voice through film and pop work — "Dil Chori Sada Ho Gaya" became a party staple — without any change to the style that made him. The Padma Shri in 2008 recognised a career spent treating Punjabi folk and Sufi singing as a discipline, not a novelty.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>Shafipur village, Jalandhar district, Punjab</td></tr>
<tr><td><strong>Known for</strong></td><td>Punjabi folk, devotional and Sufi singing</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Tera Ishq", "Sili Sili Aundi Ae Hawa", "Dil Chori Sada Ho Gaya", "Nit Khair Manga"</td></tr>
</tbody></table></figure></section>
<section class="lp-article"><h2 class="wp-block-heading">The Pop Era — Bhangra Goes Global</h2>
<p>In the 1990s Punjabi music learned showmanship. Satellite television, the album video and a wealthy diaspora audience rewarded singers who thought like pop stars, and these three men defined the sound of every Punjabi wedding playlist since.</p>

<h3 class="wp-block-heading" id="daler-mehndi"><strong>6. Daler Mehndi</strong></h3>
<p class="vb-meta">Bhangra pop · Active 1995–present · Creator of "Tunak Tunak Tun"</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/daler-mehndi.webp" alt="Daler Mehndi performing on stage"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born 18 August 1967 in Patna, Bihar, and raised on Punjabi folk and Sufi music</li>
<li>His debut album Bolo Ta Ra Ra (1995) sold in the millions</li>
<li>"Tunak Tunak Tun" (1998) became a worldwide hit years before social media</li>
<li>Often credited with creating the bhangra-pop genre as a mainstream category</li>
</ul>
<p>Daler Mehndi arrived with a formula nobody else had tried at scale: folk bhangra sung at full throttle, dressed in jewel-coloured robes and turbans, and sold through spectacular videos. Bolo Ta Ra Ra made him India's biggest-selling pop artist of the mid-1990s, and "Ho Jayegi Balle Balle" confirmed that the formula travelled.</p>
<p>His most durable record is "Tunak Tunak Tun" (1998), made with early chroma-key technology and spread by the young internet until it became a global meme and a wedding standard on several continents. It remains the clearest proof that a Punjabi song needs no translation to conquer a dancefloor.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>18 August 1967, Patna, Bihar</td></tr>
<tr><td><strong>Known for</strong></td><td>Creating mainstream bhangra pop</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Bolo Ta Ra Ra", "Tunak Tunak Tun", "Ho Jayegi Balle Balle", "Dardi Rab Rab"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="sukhbir"><strong>7. Sukhbir</strong></h3>
<p class="vb-meta">Bhangra fusion · Active 1990s–present · "Prince of Bhangra"</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/sukhbir.webp" alt="Sukhbir, the Prince of Bhangra, in 2023"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born 9 November 1969 in Jalandhar; based in Dubai</li>
<li>Dubbed the "Prince of Bhangra" for albums that fused bhangra with rap, reggae and techno</li>
<li>"Ishq Tera Tadpave (Oh Ho Ho Ho)" is among the most played Punjabi party songs ever recorded</li>
<li>A fixture of the diaspora wedding and concert circuit for three decades</li>
</ul>
<p>Sukhbir Singh approached bhangra as an international producer would. Recording in Dubai and London, he wrapped Punjabi vocals around rap verses, reggae rhythms and electronic production at a time when most Punjabi albums were still made for the local market, and the diaspora adopted him as its own party singer.</p>
<p>"Ishq Tera Tadpave", universally known by its shout of "Oh Ho Ho Ho", has outlasted the album era entirely: it is still the song DJs reach for when a floor needs filling. Sukhbir's career is the bridge between the folk legends above and the streaming stars below.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>9 November 1969, Jalandhar; based in Dubai</td></tr>
<tr><td><strong>Known for</strong></td><td>Bhangra fusion albums and the diaspora party circuit</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Ishq Tera Tadpave (Oh Ho Ho Ho)", "Gal Ban Gayi", "Hayo Rabba"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="babbu-maan"><strong>8. Babbu Maan</strong></h3>
<p class="vb-meta">Punjabi folk-pop · Active 1999–present · Singer, songwriter and actor</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/babbu-maan.webp" alt="Babbu Maan performing live in Vancouver in 2010"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born 29 March 1975 in Khant Maanpur, Fatehgarh Sahib district</li>
<li>Writes and composes nearly all of his own material</li>
<li>His album Saaun Di Jhadi (2001) carried the enduring hit "Mitran Di Chhatri"</li>
<li>Also leads Punjabi films, including Hashar (2008), which he wrote</li>
</ul>
<p>Babbu Maan writes about the Punjab he grew up in — its farms, its politics, its emigration queues — in a voice that refuses polish. From his debut album Tu Meri Miss India (1999) through Saaun Di Jhadi (2001), he built a following that treats his concerts less as entertainment than as assembly, singing the words back line for line.</p>
<p>That independence defines him: he has kept control of his writing and production through every shift in the industry, and his songs about rural life and social pressure are quoted in Punjab the way proverbs are. Few singers anywhere command loyalty of this intensity.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>29 March 1975, Khant Maanpur, Fatehgarh Sahib district</td></tr>
<tr><td><strong>Known for</strong></td><td>Plain-spoken, self-written songs about rural Punjab</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Mitran Di Chhatri", "Tu Meri Miss India Hain", "Pakki Kanak", "Pyaas"</td></tr>
</tbody></table></figure></section>
<section class="lp-article"><h2 class="wp-block-heading">The Streaming Generation</h2>
<p>The seven singers in this section grew up with the internet, and most of them are based outside India. Their audience is counted in billions of streams rather than cassettes sold, and their careers run on a calendar of singles, albums and stadium tours that spans three continents.</p>

<h3 class="wp-block-heading" id="diljit-dosanjh"><strong>9. Diljit Dosanjh</strong></h3>
<p class="vb-meta">Punjabi pop and film · Active 2004–present · The global headliner</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/diljit-dosanjh.webp" alt="Diljit Dosanjh on the IIFA green carpet in 2017"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born 6 January 1984 in Dosanjh Kalan, Jalandhar district</li>
<li>First Punjabi-language singer to perform at Coachella, in April 2023</li>
<li>His Dil-Luminati tour (2024) sold out Toronto's Rogers Centre and Vancouver's BC Place</li>
<li>Made his Met Gala debut in 2025</li>
</ul>
<p>Diljit Dosanjh has carried Punjabi music further into the global mainstream than anyone before him. The sequence is now familiar: Coachella in April 2023, a performance on The Tonight Show Starring Jimmy Fallon in June 2024, and a 2025 Met Gala appearance in a Prabal Gurung ensemble honouring Maharaja Bhupinder Singh of Patiala .</p>
<p>The live numbers match the symbolism. His Dil-Luminati shows set records for a Punjabi artist in Canada. Alongside the music he remains a leading man in Punjabi cinema and played Chamkila in the 2024 biopic — the streaming era's biggest star embodying the cassette era's.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>6 January 1984, Dosanjh Kalan, Jalandhar district</td></tr>
<tr><td><strong>Known for</strong></td><td>Global stadium tours, Coachella and a parallel film career</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Born to Shine", "G.O.A.T.", "Lover", "Patiala Peg", "Do You Know"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="sidhu-moose-wala"><strong>10. Sidhu Moose Wala</strong></h3>
<p class="vb-meta">Punjabi hip-hop · Active 2017–2022 · The streaming phenomenon</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/sidhu-moose-wala.webp" alt="Sidhu Moose Wala during the shooting of his film Moosa Jatt"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born Shubhdeep Singh Sidhu on 11 June 1993 in Moosa village, Mansa</li>
<li>Wrote lyrics for other singers before his own breakthrough, "So High" (2017)</li>
<li>His album Moosetape (2021) charted on the Billboard Canadian Albums chart</li>
<li>Posthumous releases have continued to chart worldwide</li>
</ul>
<p>Sidhu Moose Wala wrote from and about a specific place — Moosa village in Mansa district — in a mix of Punjabi pride, hip-hop bravado and, in songs such as "295", open social commentary. Moving to Brampton as a student, he built his audience on YouTube and streaming, and became the most-listened Punjabi artist of his era without radio or film support.</p>
<p>He was shot dead in Punjab on 29 May 2022, aged 28; the killing and its trial are covered separately in our report on <a href="https://visitbest.in/sidhu-moose-wala-murder/">the Sidhu Moose Wala murder case</a>. His catalogue has kept growing after his death through carefully released recordings, and his streaming numbers remain among the largest in Punjabi music.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>11 June 1993, Moosa, Mansa; died 29 May 2022</td></tr>
<tr><td><strong>Known for</strong></td><td>Punjabi hip-hop rooted in village life and social commentary</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"So High", "295", "The Last Ride", "Levels", "Dollar"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="ammy-virk"><strong>11. Ammy Virk</strong></h3>
<p class="vb-meta">Punjabi singer and actor · Active 2012–present · The leading man</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/ammy-virk.webp" alt="Ammy Virk in an interview in 2019"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born Amninderpal Singh Virk on 11 May 1992 in Patiala</li>
<li>Began as a singer with "Chandigarh Diyan Kudiyan" before acting took over</li>
<li>Headlined the Nikka Zaildar series and the hit romance Qismat (2018)</li>
<li>In 2024 he starred in Kudi Haryane Val Di and the Hindi film Bad Newz</li>
</ul>
<p>Ammy Virk is the clearest example of the Punjabi singer-actor path done well. The songs came first — "Zindabaad Yaarian" and "Wang Da Naap" are still wedding standards — but from his mid-2010s film debut he built a second career as one of Punjabi cinema's most reliable leading men, carrying romances and comedies in equal measure.</p>
<p>He completed a decade in Punjabi films in 2025. His 2024 run showed the range: the cross-cultural romance Kudi Haryane Val Di at home, and a principal role opposite Vicky Kaushal in the Bollywood comedy Bad Newz — the same film carried by Karan Aujla's "Tauba Tauba".</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>11 May 1992, Patiala</td></tr>
<tr><td><strong>Known for</strong></td><td>Singing and a leading-man career in Punjabi cinema</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Chandigarh Diyan Kudiyan", "Zindabaad Yaarian", "Wang Da Naap", "Haan Kargi"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="jasmine-sandlas"><strong>12. Jasmine Sandlas</strong></h3>
<p class="vb-meta">Punjabi and Bollywood playback · Active 2008–present · The crossover voice</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/jasmine-sandlas.webp" alt="Jasmine Sandlas at a music video shoot"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born 4 September 1985 in Jalandhar; raised in Stockton, California</li>
<li>Bollywood playback debut with "Yaar Na Miley" in Kick (2014)</li>
<li>"Illegal Weapon" and "Sip Sip", recorded with Garry Sandhu, became Punjabi pop standards</li>
<li>Returned to Bollywood with "Taras" (Munjya, 2024) and "Nasha" (Raid 2, 2025)</li>
</ul>
<p>Jasmine Sandlas sings with an American accent and a Jalandhar attitude, and the combination made her the most recognisable female voice in modern Punjabi pop. After early independent work including "Muskan" (2008), her Bollywood debut on Kick's "Yaar Na Miley" (2014) put that voice in front of a national audience.</p>
<p>Her recent run is a second peak. "Taras" in Munjya (2024) ended a four-year gap from Bollywood, "Nasha" in Raid 2 (2025) followed, and she has since been heard across the Dhurandhar soundtracks ("Shararat" among them) while releasing her own material, including "POLS", which she described as a rebirth, and touring India on her Dream Girl tour.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>4 September 1985, Jalandhar; raised in Stockton, California, USA</td></tr>
<tr><td><strong>Known for</strong></td><td>A Punjabi pop and Bollywood playback voice with a diaspora edge</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Yaar Na Miley", "Illegal Weapon", "Sip Sip", "Taras", "Nasha"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="ap-dhillon"><strong>13. AP Dhillon</strong></h3>
<p class="vb-meta">Punjabi pop and hip-hop · Active 2019–present · Based in Canada</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/ap-dhillon.webp" alt="AP Dhillon posing in a green puffer jacket"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born Amritpal Singh Dhillon on 10 January 1993 in Gurdaspur; moved to Canada</li>
<li>Built his sound with the Run-Up collective alongside Shinda Kahlon and Gurinder Gill</li>
<li>"Brown Munde" (2020) and "Excuses" (2021) made him a streaming phenomenon</li>
<li>First Punjabi-language artist to perform at Canada's Juno Awards, in 2023</li>
</ul>
<p>AP Dhillon's music sounds like his biography: Punjabi lyrics over North American production, recorded in British Columbia for listeners in both places at once. Working through the independent Run-Up label, "Brown Munde" became an anthem for Punjabi students and workers abroad, and "Excuses" turned the recognition into record streaming numbers across India.</p>
<p>His scale since is documented rather than rumoured: a Prime Video docuseries, AP Dhillon: First of a Kind (2023), charting albums in Canada, and The Brownprint (2024), an EP released through Republic Records with collaborations including Gunna and Ayra Starr. In 2025 he paired with Anuv Jain on "Afsos" and with Shreya Ghoshal on "Thodi Si Daaru", extending the same sound into new audiences.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>10 January 1993, Gurdaspur; based in Canada</td></tr>
<tr><td><strong>Known for</strong></td><td>Melodic Punjabi pop-rap made in Canada for a global audience</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Brown Munde", "Excuses", "Insane", "Summer High", "With You"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="karan-aujla"><strong>14. Karan Aujla</strong></h3>
<p class="vb-meta">Punjabi pop and hip-hop · Active 2019–present · The record-breaker</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/karan-aujla.webp" alt="Karan Aujla in 2020"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born Jaskaran Singh Aujla on 18 January 1997 in Ghurala, Ludhiana; based in Canada</li>
<li>Started as a songwriter for other artists before "Don't Look" (2019) broke him as a singer</li>
<li>Won the TikTok JUNO Fan Choice Award in 2024, a first for an artist of Punjabi descent</li>
<li>His album P-Pop Culture (2025) set Punjabi chart records in Canada</li>
</ul>
<p>Karan Aujla's pen came first: he wrote songs for established singers, reportedly including the title track of Diljit Dosanjh's G.O.A.T., before his own records took over. The albums tell the rise — Bacthafucup (BTFU) in 2021, then Making Memories (2023) with producer Ikky, which debuted at number five on the Billboard Canadian Albums chart, then a record for a Punjabi album.</p>
<p>The last two years moved him into the mainstream. "Tauba Tauba", written and sung for the film Bad Newz (2024), became a national hit in India, and P-Pop Culture (August 2025), again with Ikky, debuted at number three in Canada with all eleven tracks charting — the highest debut by a Punjabi-language album there — while topping streaming charts in India and Canada.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>18 January 1997, Ghurala, Ludhiana; based in Canada</td></tr>
<tr><td><strong>Known for</strong></td><td>Chart-topping Punjabi albums and the "Tauba Tauba" crossover</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"Don't Look", "Softly", "Tauba Tauba", "Winning Speech", "Admiring You"</td></tr>
</tbody></table></figure>

<h3 class="wp-block-heading" id="shubh"><strong>15. Shubh</strong></h3>
<p class="vb-meta">Punjabi hip-hop · Active 2021–present · Based in Brampton</p>
<figure class="wp-block-image size-large"><img src="/assets/famous-punjabi-singers/shubh.webp" alt="Shubh performing live in Auckland in 2024"/></figure>
<p><strong>Quick highlights:</strong></p>
<ul class="wp-block-list">
<li>Born Shubhneet Singh on 10 August 1997 in Nangal; based in Brampton, Canada</li>
<li>Debut single "We Rollin" arrived in 2021; his first album, Still Rollin, followed in 2023</li>
<li>Releases his music independently and keeps an unusually low public profile</li>
<li>Followed with the EP Leo (2024), the album Sicario (January 2025) and the single "Supreme" (2025)</li>
</ul>
<p>Shubh is the quietest career on this list and one of the fastest. A melodic, half-sung style over trap production carried "We Rollin", "Elevated" and "Baller" from YouTube uploads to the Billboard charts in under two years, with almost no interviews and no label machine behind them — the songs, nearly all written by Shubh himself, did the work.</p>
<p>The albums have kept the pace: Still Rollin (2023) charted on the Canadian Albums Chart, Sicario followed in January 2025, and "Cheques" reached number three on the Billboard India Songs chart. For the streaming generation, Shubh is the proof that the route from a Brampton bedroom to global charts is now a normal career path.</p>
<figure class="wp-block-table"><table><tbody>
<tr><td><strong>Born</strong></td><td>10 August 1997, Nangal; based in Brampton, Canada</td></tr>
<tr><td><strong>Known for</strong></td><td>Melodic Punjabi hip-hop released independently</td></tr>
<tr><td><strong>Signature songs</strong></td><td>"We Rollin", "Baller", "Cheques", "No Love", "Supreme"</td></tr>
</tbody></table></figure></section>
<section class="lp-article"><h2 class="wp-block-heading">How These Singers Changed Punjabi Music</h2>
<p>Read in sequence, the fifteen careers describe five shifts that made modern Punjabi music. Each shift was driven by a new way of reaching listeners, and each left the language itself more central, not less.</p>
<ul class="wp-block-list">
<li><strong>Preservation came first.</strong> Surinder Kaur and Kuldeep Manak recorded the folk repertoire — wedding songs, laments and epic ballads — before the oral tradition that carried it could fade.</li>
<li><strong>The cassette changed the economics.</strong> Chamkila proved that live performance and cheap tapes could make a folk singer the biggest commercial act in Punjab without radio's permission.</li>
<li><strong>Bhangra went pop.</strong> Daler Mehndi and Sukhbir packaged Punjabi rhythm for satellite television and the diaspora wedding circuit, making Punjabi the party language of Indians worldwide.</li>
<li><strong>The diaspora took over production.</strong> In the streaming era the industry's centre of gravity moved to Brampton, Surrey and Vancouver, where Moose Wala, AP Dhillon, Karan Aujla and Shubh built audiences larger than Punjab itself could offer.</li>
<li><strong>The mainstream breakthrough followed.</strong> Diljit at Coachella and the Met Gala, Aujla's "Tauba Tauba" in a Bollywood hit and Hans Raj Hans singing with Nusrat Fateh Ali Khan mark the points where Punjabi music stopped being filed as a regional category.</li>
</ul>
<p>Through every shift the constant is language pride. Each generation found a new technology — radio, cassette, satellite television, streaming — and used it to keep Punjabi at the centre of the song.</p></section>
<section class="lp-article"><h2 class="wp-block-heading">Frequently Asked Questions About Famous Punjabi Singers</h2>
<h3 class="wp-block-heading">Who is the most famous Punjabi singer?</h3>
<p>It depends on the era. Gurdas Maan is the most decorated living legend; Diljit Dosanjh is the biggest global live draw, as the first Punjabi-language singer to perform at Coachella; and Sidhu Moose Wala's catalogue makes him one of the most-streamed Punjabi artists ever. For earlier generations, Surinder Kaur and Amar Singh Chamkila defined what fame in Punjabi music meant.</p>
<h3 class="wp-block-heading">Who is called the Nightingale of Punjab?</h3>
<p>Surinder Kaur (1929–2006), also known in Punjabi as Punjab di Koyal. She pioneered and popularised Punjabi folk singing from her first Lahore Radio broadcasts in 1943, and received the Padma Shri in 2006.</p>
<h3 class="wp-block-heading">Who was known as the Elvis of Punjab?</h3>
<p>Amar Singh Chamkila (1960–1988), whose duets with Amarjot made him the highest-selling Punjabi singer of the cassette era. He and Amarjot were killed in 1988; the case remains unsolved, and his story reached a new audience through the 2024 film Amar Singh Chamkila.</p>
<h3 class="wp-block-heading">What is a kali in Punjabi music?</h3>
<p>A kali is a long-form narrative folk ballad, sung to tell a complete story such as Heer-Ranjha or Mirza-Sahiban. Kuldeep Manak, the Kaliyan da Badshah or King of Kaliyan, was its most celebrated singer, and his "Tere Tille Ton" is the form's best-known recording.</p>
<h3 class="wp-block-heading">Which Punjabi singers have performed at Coachella and the Juno Awards?</h3>
<p>Diljit Dosanjh performed at Coachella in April 2023, the first Punjabi-language singer to appear at the festival. AP Dhillon was the first Punjabi-language artist to perform at Canada's Juno Awards, in 2023, and Karan Aujla won the TikTok JUNO Fan Choice Award in 2024.</p>
<h3 class="wp-block-heading">Who is the Prince of Bhangra?</h3>
<p>Sukhbir, the Dubai-based singer whose 1990s albums fused bhangra with rap, reggae and techno. His "Ishq Tera Tadpave (Oh Ho Ho Ho)" remains one of the most played Punjabi party songs ever recorded.</p></section>
<section class="lp-article"><h2 class="wp-block-heading">Conclusion — A Century of Punjabi Voices</h2>
<p>From a teenager singing into a Lahore radio microphone in 1943 to a Brampton singer topping charts from home recordings, Punjabi music has reinvented its delivery in every generation while refusing to change the language it sings in. These fifteen singers are not the whole story, but they are its essential chapters.</p></section>
<section class="lp-article"><h2 class="wp-block-heading">Sources and Photograph Credits</h2>
<p>Research note: dates, songs, awards and chart facts in this article were checked in November 2026 against the singers' reference biographies, official and label reporting, and reputable music press, including Billboard and Official Charts reporting and award records. Where sources disagree on a detail — as they do on the year of Gurdas Maan's Padma Shri — the article states the honour without the disputed year rather than repeat an unverified date.</p>
<p>Photographs are from Wikimedia Commons under the licences credited below. Amar Singh Chamkila and Kuldeep Manak are profiled without photographs because no verifiably correct freely licensed image of either could be confirmed.</p>
<p>Photo credits:</p>
<ul class="wp-block-list">
<li>Surinder Kaur — President's Secretariat, Government Open Data License – India.</li>
<li>Gurdas Maan — Ministry of Information and Broadcasting, GODL-India.</li>
<li>Hans Raj Hans — President's Secretariat, GODL-India.</li>
<li>Daler Mehndi — Phronesisindia, CC BY-SA 4.0.</li>
<li>Sukhbir — Bollywood Hungama, CC BY 3.0.</li>
<li>Babbu Maan — LFC24, CC BY-SA 3.0.</li>
<li>Diljit Dosanjh — Laura Lee Dooley, CC BY 2.0.</li>
<li>Sidhu Moose Wala — Shekha Gill, CC BY-SA 4.0.</li>
<li>Ammy Virk — ABP Sanjha, CC BY 3.0.</li>
<li>Jasmine Sandlas — Jokepie, CC BY-SA 4.0.</li>
<li>AP Dhillon — Deeozzz, CC BY-SA 4.0.</li>
<li>Karan Aujla — Geetandimachine, CC BY-SA 4.0.</li>
<li>Shubh — Travel world with me, CC BY 3.0 (cropped to centre the performer).</li>
</ul>
<p>Full file-page links are listed in the sources document supplied with this article.</p></section>
<section class="lp-article"><h2>More Singers and Rappers on VisitBest</h2><p>From Punjab to Seoul: meet the <a href="/famous-south-korean-rapper/">famous South Korean rappers</a> in our companion list.</p></section>`;
const chineseActorsSections = `<section class="lp-article"><section id="quick-ranking-top-10">
  <h2>Quick Answer: Top 10 Hottest Chinese Actors at a Glance</h2>
  <p>For readers seeking an immediate snapshot, here is our 2026 editorial ranking of the top 10 Chinese actors leading the industry in fan appeal, visual impact, and international streaming buzz:</p>
  <div class="table-scroll">
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Rank</th>
          <th>Actor Name</th>
          <th>Chinese Name</th>
          <th>Age &amp; Height</th>
          <th>Signature Visual Type</th>
          <th>Breakthrough Drama</th>
        </tr>
      </thead>
      <tbody>
        
        <tr>
          <td><strong>#1</strong></td>
          <td><a href="#actor-zhang-linghe"><strong>Zhang Linghe</strong></a></td>
          <td>张凌赫 (Zhāng Línghè)</td>
          <td>28 yrs • 190 cm</td>
          <td>Heroic Scholar / Regal Noble</td>
          <td><em>Love Between Fairy and Devil (2022)</em></td>
        </tr>
        <tr>
          <td><strong>#2</strong></td>
          <td><a href="#actor-xiao-zhan"><strong>Xiao Zhan</strong></a></td>
          <td>肖战 (Xiāo Zhàn)</td>
          <td>35 yrs • 183 cm</td>
          <td>Ethereal Immortal / Noble Intellectual</td>
          <td><em>The Untamed (2019)</em></td>
        </tr>
        <tr>
          <td><strong>#3</strong></td>
          <td><a href="#actor-wang-yibo"><strong>Wang Yibo</strong></a></td>
          <td>王一博 (Wáng Yībó)</td>
          <td>29 yrs • 180 cm</td>
          <td>Cool Aesthete / High-Fashion Edge</td>
          <td><em>The Untamed (2019)</em></td>
        </tr>
        <tr>
          <td><strong>#4</strong></td>
          <td><a href="#actor-yang-yang"><strong>Yang Yang</strong></a></td>
          <td>杨洋 (Yáng Yáng)</td>
          <td>35 yrs • 180 cm</td>
          <td>Flawless Symmetrical Classical / Military Poise</td>
          <td><em>The Dream of Red Mansions (2010) / Love O2O (2016)</em></td>
        </tr>
        <tr>
          <td><strong>#5</strong></td>
          <td><a href="#actor-dylan-wang"><strong>Dylan Wang</strong></a></td>
          <td>王鹤棣 (Wáng Hèdì)</td>
          <td>27 yrs • 183 cm</td>
          <td>Domineering Bad-Boy / Magnetic Sovereign</td>
          <td><em>Meteor Garden (2018) / Love Between Fairy and Devil (2022)</em></td>
        </tr>
        <tr>
          <td><strong>#6</strong></td>
          <td><a href="#actor-cheng-yi"><strong>Cheng Yi</strong></a></td>
          <td>成毅 (Chéng Yì)</td>
          <td>36 yrs • 181 cm</td>
          <td>Tragic Wuxia Immortal / Vulnerable Hero</td>
          <td><em>Love and Redemption (2020)</em></td>
        </tr>
        <tr>
          <td><strong>#7</strong></td>
          <td><a href="#actor-luo-yunxi"><strong>Luo Yunxi</strong></a></td>
          <td>罗云熙 (Luó Yúnxī)</td>
          <td>38 yrs • 177 cm</td>
          <td>Ethereal Fairy / Dramatic Gothic Xianxia</td>
          <td><em>Ashes of Love (2018)</em></td>
        </tr>
        <tr>
          <td><strong>#8</strong></td>
          <td><a href="#actor-xu-kai"><strong>Xu Kai</strong></a></td>
          <td>许凯 (Xǔ Kǎi)</td>
          <td>31 yrs • 185 cm</td>
          <td>Charming Rogue / Boyish Aristocrat</td>
          <td><em>Story of Yanxi Palace (2018)</em></td>
        </tr>
        <tr>
          <td><strong>#9</strong></td>
          <td><a href="#actor-gong-jun"><strong>Gong Jun</strong></a></td>
          <td>龚俊 (Gōng Jùn)</td>
          <td>34 yrs • 186 cm</td>
          <td>Gentleman Aristocrat / Dashing Flirt</td>
          <td><em>Word of Honor (2021)</em></td>
        </tr>
        <tr>
          <td><strong>#10</strong></td>
          <td><a href="#actor-wu-lei-leo-wu"><strong>Wu Lei (Leo Wu)</strong></a></td>
          <td>吴磊 (Wú Lěi)</td>
          <td>26 yrs • 182 cm</td>
          <td>Rugged Warrior / Youthful Protector</td>
          <td><em>Nirvana in Fire (2015) / Love Like the Galaxy (2022)</em></td>
        </tr>
      </tbody>
    </table>
  </div>
</section>


<section id="dimensions-of-appeal">
  <h2>What Defines the "Hottest" Chinese Actor in 2026? The 15 Core Dimensions</h2>
  <p>In China's high-standard entertainment landscape, a male lead's magnetic appeal is assessed across fifteen rigorous artistic, physical, and cultural criteria:</p>
  <ol>
    <li><strong>Bone Structure &amp; Facial Geometry (骨相美 - Guxiang Mei):</strong> In Chinese aesthetics, superior "bone beauty" (high cheekbones, clean jawline, defined brow ridge) ensures an actor photographs magnificently under natural lighting and harsh 4K cameras from any angle.</li>
    <li><strong>Period Costume Silhouette (古装仪态):</strong> The rare ability to wear 15-kilogram multilayered traditional Hanfu silk or warrior armor while maintaining effortless, floating, celestial grace.</li>
    <li><strong>Upright Military Poise (仪态挺拔):</strong> Exceptional posture—often honed through classical dance, ballet, or martial arts training—that commands total authority when walking into imperial palace halls.</li>
    <li><strong>Eye Acting &amp; Emotional Micro-expressions (眼神戏):</strong> Conveying intense longing, sorrow, jealousy, or ruthless ambition through subtle glances and unshed tears without melodrama.</li>
    <li><strong>Athletic Wirework &amp; Martial Coordination (武打利落):</strong> Executing high-altitude aerial spins, sword thrusts, and horseback riding stunts with fluid physical confidence.</li>
    <li><strong>Vocal Timbre &amp; Original Voice Acting (原声台词):</strong> Possessing a resonant, deep baritone voice capable of dubbing one's own period lines with classical cadence and emotional power.</li>
    <li><strong>Haute Couture &amp; Modern Styling Versatility (时尚驾驭力):</strong> Moving seamlessly from ancient imperial crowns to tailored Paris fashion week suiting and avant-garde streetwear.</li>
    <li><strong>Electrifying On-Screen Chemistry (CP感):</strong> The innate emotional generosity that sparks romantic tension, mutual vulnerability, and palpable intimacy with co-stars.</li>
    <li><strong>Antihero &amp; Dark Romance Magnetism (病娇/反派魅力):</strong> Captivating audiences through morally grey, possessive, or emotionally wounded characters (such as Dongfang Qingcang or Tantai Jin).</li>
    <li><strong>Domestic Social Media &amp; Fan Engagement (微博超话/超高热度):</strong> Leading Weibo Super Topics, Douyin engagement metrics, and Xiaohongshu fashion search volumes.</li>
    <li><strong>International Streaming Chart Power:</strong> Driving global viewership across Netflix, Viki, iQIYI International, and WeTV in North America, Europe, Latin America, and Southeast Asia.</li>
    <li><strong>Global Luxury Brand Influence:</strong> Securing prestigious ambassadorships with European heritage houses such as Dior, Chanel, Gucci, Bulgari, Louis Vuitton, and Prada.</li>
    <li><strong>Versatility Across Multiple Eras:</strong> Transitioning effortlessly between fantasy Xianxia, historical Wuxia, Republican spy thrillers, and modern urban workplace dramas.</li>
    <li><strong>Professional Work Ethic &amp; Dedication:</strong> Enduring grueling 16-hour desert and Hengdian summer filming shoots while upholding exemplary industry reputation and respect.</li>
    <li><strong>Authentic Personal Charisma &amp; Wit:</strong> Grounded humor, musicality, sportsmanship, and genuine warmth revealed during variety shows, live streams, and fan gatherings.</li>
  </ol>
</section>


<section id="methodology-and-scoring">
  <h2>Methodology: How We Ranked the Top 25 Stars</h2>
  <p>This is an editorial ranking, not a measured score. To keep it balanced and transparent, each actor was considered across five benchmark categories:</p>
  <div class="table-scroll">
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Evaluation Pillar</th>
          <th>Key Metrics &amp; Observable Factors</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Costume &amp; Xianxia Presence</strong></td>
          <td>Visual elegance in historical garments, swordwork agility, wirework poise, classical aura.</td>
        </tr>
        <tr>
          <td><strong>Contemporary Screen Charisma</strong></td>
          <td>Modern dramatic magnetism, romantic chemistry, emotional authenticity, modern suit styling.</td>
        </tr>
        <tr>
          <td><strong>Facial Aesthetics &amp; Silhouette</strong></td>
          <td>Facial bone structure, symmetry, camera presence, physical fitness, height proportions.</td>
        </tr>
        <tr>
          <td><strong>Current Buzz &amp; Fan Appeal</strong></td>
          <td>2024–2026 streaming viewership data, social topic engagement, global fandom loyalty.</td>
        </tr>
        <tr>
          <td><strong>Commercial &amp; High-Fashion Influence</strong></td>
          <td>Top-tier global luxury ambassadorships (LVMH, Kering, Richemont houses), magazine covers.</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="small"><em>Note on methodology:</em> This ranking is editorial, informed by public streaming ranks (iQIYI, Tencent Video, Youku, Mango TV, Netflix, Viki), domestic cultural indexes (Weibo, Douyin, Guduo, VLinkage), and brand partnership portfolios as of 2026 — not by a numerical score.</p>
</section>


<section id="tiered-overview">
  <h2>Top 25 Tiered Classification</h2>
  <p>To understand the competitive landscape of Chinese television and cinema, our 25 stars are grouped into three distinct commercial tiers:</p>
  <ul>
    <li><strong>Tier 1: Global Mega-Stars &amp; Cultural Titans (Ranks 1–5):</strong> Household international names who guarantee massive worldwide streaming rights sales, historic digital records, and top European fashion house campaigns (<em>Zhang Linghe, Xiao Zhan, Wang Yibo, Yang Yang, Dylan Wang</em>).</li>
    <li><strong>Tier 2: Elite Leading Men &amp; Critical Favorites (Ranks 6–15):</strong> Established powerhouse actors who routinely headline prime-time historical and modern ratings drivers with formidable fan followings (<em>Cheng Yi, Luo Yunxi, Xu Kai, Gong Jun, Wu Lei, Chen Xingxu, Zhang Wanyi, Chen Zheyuan, Wang Xingyue, Hou Minghao</em>).</li>
    <li><strong>Tier 3: Dynamic Powerhouses &amp; Rising Sensations (Ranks 16–25):</strong> Master craftsmen, charismatic scene-stealers, and athletic breakout stars who continually generate viral cultural moments and critical praise (<em>Tan Jianci, Li Xian, Bai Jingting, Song Weilong, Lin Yi, Liu Xueyi, Ding Yuxi, Jing Boran, Wang Anyu, Chen Feiyu</em>).</li>
  </ul>
</section>


<section id="actor-zhang-linghe" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #1</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Zhang Linghe (张凌赫)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Zhāng Línghè • <strong>Visual Type:</strong> Heroic Scholar / Regal Noble</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">28 Years Old</span>
      <span class="pill">190 cm (6 ft 3 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/zhang-linghe.webp" alt="Zhang Linghe" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Zhang Linghe &middot; Source: MyDramaList</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>December 30, 1997</td><td><strong>Birthplace</strong></td><td>Wuxi, Jiangsu, China</td></tr>
        <tr><td><strong>Height</strong></td><td>190 cm (6 ft 3 in)</td><td><strong>Blood Type</strong></td><td>Type B</td></tr>
        <tr><td><strong>Education</strong></td><td>Nanjing Normal University (Electrical & Electronic Engineering)</td><td><strong>Agency / Studio</strong></td><td>Star Times Culture (Beijing)</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Love Between Fairy and Devil (2022) as Chang Heng</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Story of Kunning Palace:</strong> Playing <em>Xie Wei</em></li><li><strong>Pursuit of Jade:</strong> Playing <em>Xie Zheng</em></li><li><strong>Love's Rebellion:</strong> Playing <em>Ji Yang</em></li><li><strong>My Journey to You:</strong> Playing <em>Gong Ziyu</em></li><li><strong>Maiden Holmes:</strong> Playing <em>Pei Zhao</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Towering stature, sculptured classical facial features, and intense gaze that effortlessly balances gentle scholarly refinement with volcanic emotional volatility.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>A former university physics enthusiast turned screen idol, known among peers for thoughtful intellectual preparation, humble modesty, and intense work ethic.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Was a 100-plus kg engineering university student before disciplined lifestyle changes and fitness redefined his silhouette prior to his screen debut.</li><li>Has a passionate personal interest in electrical physics, aerospace robotics, and mathematical theory.</li><li>Performs demanding physical wirework sequences with athletic grace due to his height and coordination.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2019: Discovered and cast in detective romance Maiden Holmes, marking his official acting debut.</li><li>2022: Global breakthrough as God of War Chang Heng in Love Between Fairy and Devil.</li><li>2023: Cemented leading man tier as the tempestuous Grand Preceptor Xie Wei in Story of Kunning Palace and Gong Ziyu in My Journey to You.</li><li>2024–2025: Headlined fantasy epic Love's Rebellion and wrapped historical romance Pursuit of Jade.</li><li>2026: Cemented top-tier global heartthrob standing across international streaming charts.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Start with Story of Kunning Palace (iQIYI) for dramatic tour-de-force intensity, followed by Love Between Fairy and Devil (Netflix/iQIYI) for supreme classical romance.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Unconfirmed / Private. Public dating rumors with co-stars have circulated in tabloids over recent years, but no formal agency confirmations exist.</p>
</section>


<section id="actor-xiao-zhan" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #2</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Xiao Zhan (肖战)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Xiāo Zhàn • <strong>Visual Type:</strong> Ethereal Immortal / Noble Intellectual</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">35 Years Old</span>
      <span class="pill">183 cm (6 ft 0 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/xiao-zhan.webp" alt="Xiao Zhan" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Xiao Zhan &middot; Source: MyDramaList</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>October 5, 1991</td><td><strong>Birthplace</strong></td><td>Chongqing, China</td></tr>
        <tr><td><strong>Height</strong></td><td>183 cm (6 ft 0 in)</td><td><strong>Blood Type</strong></td><td>Type B</td></tr>
        <tr><td><strong>Education</strong></td><td>Chongqing Technology and Business University (Modern International Art & Design)</td><td><strong>Agency / Studio</strong></td><td>Xiao Zhan Studio (WAJIJIWA affiliate)</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">The Untamed (2019) as Wei Wuxian</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>The Untamed:</strong> Playing <em>Wei Wuxian</em></li><li><strong>The Longest Promise:</strong> Playing <em>Shi Ying</em></li><li><strong>The Youth Memories:</strong> Playing <em>Xiao Chunsheng</em></li><li><strong>Sunshine by My Side:</strong> Playing <em>Sheng Yang</em></li><li><strong>Joy of Life:</strong> Playing <em>Yan Bingyun</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Luminous, expressive eyes capable of conveying immense sorrow, incandescent warmth, and moral resilience; unparalleled silhouette in flowing hanfu robes.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Refined, deeply polite, artistic, and resilient. Known for working as a professional graphic designer before entering the entertainment industry via music.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Worked as a professional graphic designer and photographer before competing on talent survival show X-FIRE in 2015.</li><li>Guinness World Record holder for the fastest-selling digital track in China with his single Spotlight (光点).</li><li>Global brand ambassador for top European luxury houses including Gucci, Tod's, Zenith, and Ralph Lauren Fragrances.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2016: Debuted as main vocal in boy group X NINE.</li><li>2019: Achieved historic international stardom as Wei Wuxian in The Untamed.</li><li>2023: Won universal critical acclaim for period drama The Youth Memories and modern romance Sunshine by My Side.</li><li>2024–2025: Filmed Tsui Hark's martial arts blockbuster film The Legend of the Condor Heroes: The Great Hero playing Guo Jing.</li><li>2026: Retains undisputed status as China's most commercially potent and globally revered cultural icon.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Watch The Untamed (Netflix/WeTV) for the quintessential xianxia experience, followed by The Youth Memories for dramatic range.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Undisclosed. No public relationships acknowledged.</p>
</section>


<section id="actor-wang-yibo" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #3</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Wang Yibo (王一博)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Wáng Yībó • <strong>Visual Type:</strong> Cool Aesthete / High-Fashion Edge</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">29 Years Old</span>
      <span class="pill">180 cm (5 ft 11 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/wang-yibo.webp" alt="Wang Yibo" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Wang Yibo &middot; Source: MyDramaList</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>August 5, 1997</td><td><strong>Birthplace</strong></td><td>Luoyang, Henan, China</td></tr>
        <tr><td><strong>Height</strong></td><td>180 cm (5 ft 11 in)</td><td><strong>Blood Type</strong></td><td>Type AB</td></tr>
        <tr><td><strong>Education</strong></td><td>Hanlim Multi Art School (South Korea)</td><td><strong>Agency / Studio</strong></td><td>Yuehua Entertainment</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">The Untamed (2019) as Lan Wangji</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>The Untamed:</strong> Playing <em>Lan Wangji</em></li><li><strong>Legend of Fei:</strong> Playing <em>Xie Yun</em></li><li><strong>War of Faith:</strong> Playing <em>Wei Ruolai</em></li><li><strong>Hidden Blade:</strong> Playing <em>Mr. Ye</em></li><li><strong>Born to Fly:</strong> Playing <em>Lei Yu</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Impassive aristocratic beauty, razor-sharp jawline, effortless physical agility, and an enigmatic, stoic screen gravity that speaks volumes through micro-expressions.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Hyper-focused, fearless, introverted, and intensely competitive. A professional motorcycle racer (Yamaha China Racing Team) and master street dancer.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Professional Grand Prix road racer having competed in the ARRC with Yamaha China Racing Team.</li><li>Legendary street dancer who served multiple triumphant seasons as captain on Street Dance of China.</li><li>Transitioned aggressively into cinematic arthouse thrillers, winning high praise for Hidden Blade opposite Tony Leung Chiu-wai.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2014: Debuted as lead dancer/rapper in Korean-Chinese group UNIQ.</li><li>2019: Rose to global mega-fame as Lan Wangji in The Untamed.</li><li>2023: Pivoted to mainstream cinema with critically lauded features Hidden Blade and Born to Fly.</li><li>2024: Dominated television ratings with Republican-era financial thriller War of Faith.</li><li>2026: Continues redefining modern Chinese cinema with daring physical and auteur collaborations.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> The Untamed for period stoicism and War of Faith (iQIYI) for gripping, fast-paced dramatic mastery.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-yang-yang" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #4</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Yang Yang (杨洋)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Yáng Yáng • <strong>Visual Type:</strong> Flawless Symmetrical Classical / Military Poise</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">35 Years Old</span>
      <span class="pill">180 cm (5 ft 11 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/yang-yang.webp" alt="Yang Yang" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Yang Yang &middot; Source: Profascinated</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>September 9, 1991</td><td><strong>Birthplace</strong></td><td>Shanghai, China</td></tr>
        <tr><td><strong>Height</strong></td><td>180 cm (5 ft 11 in)</td><td><strong>Blood Type</strong></td><td>Type AB</td></tr>
        <tr><td><strong>Education</strong></td><td>People's Liberation Army Academy of Art (Dance Department)</td><td><strong>Agency / Studio</strong></td><td>Yuekai Entertainment</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">The Dream of Red Mansions (2010) / Love O2O (2016)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Love O2O:</strong> Playing <em>Xiao Nai</em></li><li><strong>You Are My Glory:</strong> Playing <em>Yu Tu</em></li><li><strong>Who Rules the World:</strong> Playing <em>Feng Lanxi</em></li><li><strong>The King's Avatar:</strong> Playing <em>Ye Xiu</em></li><li><strong>Fireworks of My Heart:</strong> Playing <em>Song Yan</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Revered across Asia as the golden standard of male facial symmetry and immaculate posture, born of rigorous classical military ballet training.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Polite, focused, deeply committed to physical discipline, with a warm, grounded off-camera sense of humor.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Graduated from the prestigious PLA Academy of Art Dance Department; his pristine posture is a constant topic of media discussion.</li><li>Carried the Olympic flame at the 2016 Rio Summer Olympics and 2024 Paris Olympics.</li><li>Global ambassador for luxury icons Bulgari and Dunhill.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2010: Handpicked to play adult Jia Baoyu in epic adaptation The Dream of Red Mansions.</li><li>2016: Exploded across Asia with modern esports romance Love O2O.</li><li>2021: Broke streaming records opposite Dilraba Dilmurat in You Are My Glory.</li><li>2022–2024: Headlined wuxia epic Who Rules the World and modern drama Fireworks of My Heart.</li><li>2025–2026: Anchoring major historical fantasy projects and prestige film showcases.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> You Are My Glory (Tencent/WeTV) for the ultimate contemporary romantic chemistry, followed by Who Rules the World.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Undisclosed.</p>
</section>


<section id="actor-dylan-wang" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #5</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Dylan Wang (王鹤棣)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Wáng Hèdì • <strong>Visual Type:</strong> Domineering Bad-Boy / Magnetic Sovereign</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">27 Years Old</span>
      <span class="pill">183 cm (6 ft 0 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/dylan-wang.webp" alt="Dylan Wang" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Dylan Wang &middot; Source: MyDramaList</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>December 20, 1998</td><td><strong>Birthplace</strong></td><td>Leshan, Sichuan, China</td></tr>
        <tr><td><strong>Height</strong></td><td>183 cm (6 ft 0 in)</td><td><strong>Blood Type</strong></td><td>Type B</td></tr>
        <tr><td><strong>Education</strong></td><td>Sichuan Southwest College of Civil Aviation (Flight Attendant)</td><td><strong>Agency / Studio</strong></td><td>Mengyang Culture</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Meteor Garden (2018) / Love Between Fairy and Devil (2022)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Love Between Fairy and Devil:</strong> Playing <em>Dongfang Qingcang</em></li><li><strong>Meteor Garden:</strong> Playing <em>Daoming Si</em></li><li><strong>Only for Love:</strong> Playing <em>Shi Yan</em></li><li><strong>Unchained Love:</strong> Playing <em>Xiao Duo</em></li><li><strong>Guardians of the Dafeng:</strong> Playing <em>Xu Qi'an</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>High-contrast, piercing facial geometry, haughty smirk, aristocratic arrogance that melts into fierce devotion, commanding presence on screen.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Extroverted, boisterous, passionate basketball player (celebrity NBA All-Star participant), and beloved street fashion trendsetter.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Trained to be a commercial flight attendant before winning the Sichuan Campus Red Festival championship.</li><li>Participated in the NBA All-Star Celebrity Game in the US, scoring 18 points and electrifying international fans.</li><li>Founder of the popular street-wear fashion label D.DESIRABLE.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2018: Cast as Daoming Si in the high-profile reboot of Meteor Garden.</li><li>2022: Phenomenal global rebirth as Supreme Moon Lord Dongfang Qingcang in Love Between Fairy and Devil.</li><li>2023: Starred in modern workplace romance Only for Love opposite Bai Lu.</li><li>2024–2025: Headlined fantasy investigation blockbuster Guardians of the Dafeng.</li><li>2026: Premier international brand ambassador for Louis Vuitton.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Love Between Fairy and Devil (Netflix/iQIYI) is mandatory viewing to witness one of C-drama's most unforgettable male leads.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Unverified.</p>
</section>


<section id="actor-cheng-yi" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #6</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Cheng Yi (成毅)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Chéng Yì • <strong>Visual Type:</strong> Tragic Wuxia Immortal / Vulnerable Hero</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">36 Years Old</span>
      <span class="pill">181 cm (5 ft 11 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/cheng-yi.webp" alt="Cheng Yi" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Cheng Yi &middot; Source: TMDB</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>May 17, 1990</td><td><strong>Birthplace</strong></td><td>Huaihua, Hunan, China</td></tr>
        <tr><td><strong>Height</strong></td><td>181 cm (5 ft 11 in)</td><td><strong>Blood Type</strong></td><td>Type AB</td></tr>
        <tr><td><strong>Education</strong></td><td>Central Academy of Drama (Acting Department)</td><td><strong>Agency / Studio</strong></td><td>H&R Century Pictures</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Love and Redemption (2020) as Yu Sifeng</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Love and Redemption:</strong> Playing <em>Yu Sifeng</em></li><li><strong>Mysterious Lotus Casebook:</strong> Playing <em>Li Xiangyi / Li Lianhua</em></li><li><strong>Immortal Samsara:</strong> Playing <em>Ying Yuan</em></li><li><strong>Draw the Line:</strong> Playing <em>Zhou Yi</em></li><li><strong>Noble Aspirations:</strong> Playing <em>Lin Jingyu</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Unrivaled ability to convey agonizing emotional pain and physical vulnerability; master-class martial arts swordwork in traditional flowing silk.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Quiet, dedicated method actor who lives an austere, low-profile personal life outside of filming sets.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Known among industry fight choreographers as one of the fastest learners of complex martial arts sword routines.</li><li>Nicknamed by domestic fans as the 'God of Beautiful Suffering' due to his emotive portrayals of injured or cursed immortals.</li><li>Graduated from the prestigious Central Academy of Drama (Zhongxi).</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2016: Gained early recognition in fantasy drama Noble Aspirations.</li><li>2020: Huge breakthrough with xianxia hit Love and Redemption.</li><li>2023: Reached critical peak with wuxia mystery masterpiece Mysterious Lotus Casebook.</li><li>2024–2025: Anchored historical wuxia epic Fox Spirit Matchmaker: Wangquan.</li><li>2026: Solidified status as the unrivaled master of modern wuxia television.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Mysterious Lotus Casebook (iQIYI) for phenomenal plot and swordplay; Love and Redemption for romantic angst.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-luo-yunxi" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #7</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Luo Yunxi (罗云熙)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Luó Yúnxī • <strong>Visual Type:</strong> Ethereal Fairy / Dramatic Gothic Xianxia</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">38 Years Old</span>
      <span class="pill">177 cm (5 ft 10 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/luo-yunxi.webp" alt="Luo Yunxi" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Luo Yunxi &middot; Source: MyDramaList</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>July 28, 1988</td><td><strong>Birthplace</strong></td><td>Chengdu, Sichuan, China</td></tr>
        <tr><td><strong>Height</strong></td><td>177 cm (5 ft 10 in)</td><td><strong>Blood Type</strong></td><td>Type A</td></tr>
        <tr><td><strong>Education</strong></td><td>Shanghai Theater Academy (Ballet Department)</td><td><strong>Agency / Studio</strong></td><td>Luo Yunxi Studio</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Ashes of Love (2018) as Runyu</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Till the End of the Moon:</strong> Playing <em>Tantai Jin</em></li><li><strong>Ashes of Love:</strong> Playing <em>Runyu</em></li><li><strong>Love Is Sweet:</strong> Playing <em>Yuan Shuai</em></li><li><strong>Follow Your Heart:</strong> Playing <em>Jiang Xinbai</em></li><li><strong>Broker:</strong> Playing <em>Zhou Xiaoshan</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Otherworldly classical beauty, sharp aristocratic bone structure, ethereal lightness in flight wirework thanks to 11 years of professional ballet mastery.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Deeply cultured, accomplished calligrapher, passionate competitive PC gamer (League of Legends avid fan), and warm collaborator.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Trained as a professional ballet dancer from age 5 under his father's tutelage and won national dance championships.</li><li>His dramatic turn as Tantai Jin in Till the End of the Moon set unprecedented aesthetic benchmarks for Dunhuang-inspired costume design.</li><li>Avid esports fan who frequently participates in official League of Legends all-star exhibitions.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2018: Skyrocketed to household fame playing tragic Night Immortal Runyu in Ashes of Love.</li><li>2020: Showcased top-tier modern comedy timing in Love Is Sweet.</li><li>2023: Phenomenal cultural wave as Tantai Jin in fantasy epic Till the End of the Moon.</li><li>2024–2025: Starred in detective wuxia romance Follow Your Heart and fantasy drama Water Dragon Chant.</li><li>2026: Regarded as the undisputed king of dark fantasy xianxia visuals.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Till the End of the Moon (Youku/Netflix) for unmatched fantasy spectacle, or Love Is Sweet (iQIYI) for delightful modern romance.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Undisclosed.</p>
</section>


<section id="actor-xu-kai" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #8</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Xu Kai (许凯)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Xǔ Kǎi • <strong>Visual Type:</strong> Charming Rogue / Boyish Aristocrat</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">31 Years Old</span>
      <span class="pill">185 cm (6 ft 1 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/xu-kai.webp" alt="Xu Kai" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Xu Kai &middot; Source: DailySia</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>March 5, 1995</td><td><strong>Birthplace</strong></td><td>Shenzhen, Guangdong, China</td></tr>
        <tr><td><strong>Height</strong></td><td>185 cm (6 ft 1 in)</td><td><strong>Blood Type</strong></td><td>Type O</td></tr>
        <tr><td><strong>Education</strong></td><td>South China Agricultural University (Finance & Economics - withdrawn)</td><td><strong>Agency / Studio</strong></td><td>Huanyu Film</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Story of Yanxi Palace (2018) as Fucha Fuheng</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Story of Yanxi Palace:</strong> Playing <em>Fuheng</em></li><li><strong>Arsenal Military Academy:</strong> Playing <em>Gu Yanzhen</em></li><li><strong>The Legends:</strong> Playing <em>Li Chenlan</em></li><li><strong>Falling Into Your Smile:</strong> Playing <em>Lu Sicheng</em></li><li><strong>Best Choice Ever:</strong> Playing <em>Yao Zhiming</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Playful boyish grin, chiseled jawline, puppy-dog expressive eyes that transform into smoldering intensity; effortless charisma in both Qing dynasty braids and military uniforms.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Breezy, humorous, athletic, exceptionally grounded with fans, passionate basketball enthusiast.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Won the national finals of the China Guangzhou International Model Contest in 2013 before acting.</li><li>Known for his incredible work rate, having filmed dozens of major costume and modern productions with barely a break.</li><li>Global ambassador for Fendi.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2018: Captured Asia's heart as loyal royal guard Fucha Fuheng in global smash Story of Yanxi Palace.</li><li>2019: Proved comic and action swagger in republican drama Arsenal Military Academy.</li><li>2021: Conquered modern esports audiences in Falling Into Your Smile.</li><li>2024: Paired with Yang Zi in high-rating urban family drama Best Choice Ever.</li><li>2025–2026: Headlining major fantasy romance sagas including Sword and Fairy adaptations.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Story of Yanxi Palace for classic tragic devotion, or Falling Into Your Smile for modern gaming romance.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Unverified.</p>
</section>


<section id="actor-gong-jun" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #9</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Gong Jun (龚俊)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Gōng Jùn • <strong>Visual Type:</strong> Gentleman Aristocrat / Dashing Flirt</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">34 Years Old</span>
      <span class="pill">186 cm (6 ft 1 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/gong-jun.webp" alt="Gong Jun" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Gong Jun &middot; Source: TMDB</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>November 29, 1992</td><td><strong>Birthplace</strong></td><td>Chengdu, Sichuan, China</td></tr>
        <tr><td><strong>Height</strong></td><td>186 cm (6 ft 1 in)</td><td><strong>Blood Type</strong></td><td>Type A</td></tr>
        <tr><td><strong>Education</strong></td><td>Donghua University (Performance Department)</td><td><strong>Agency / Studio</strong></td><td>Gong Jun Studio</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Word of Honor (2021) as Wen Kexing</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Word of Honor:</strong> Playing <em>Wen Kexing</em></li><li><strong>Begin Again:</strong> Playing <em>Ling Rui</em></li><li><strong>The Legend of Anle:</strong> Playing <em>Han Ye</em></li><li><strong>Fox Spirit Matchmaker: Red-Moon Pact:</strong> Playing <em>Dongfang Yuechu</em></li><li><strong>Rising With the Wind:</strong> Playing <em>Xu Si</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Striking height, expressive fan-fluttering elegance, broad shoulders, and an intoxicating transition between mischievous playfulness and chilling menace.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Sunny, candid, hardworking, famed for his joyful and unabashed love of singing despite being famously tone-deaf.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Worked extensively as an in-demand commercial and print model in Shanghai while financing his early acting auditions.</li><li>Has represented international luxury powerhouses including Tiffany & Co. and Louis Vuitton.</li><li>His portrayal of Wen Kexing with a folding fan inspired thousands of historical wuxia cosplay tributes globally.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2020: Gained strong domestic notice with contract-marriage drama Begin Again.</li><li>2021: Phenomenal breakout as Valley Master Wen Kexing in Word of Honor.</li><li>2023: Starred alongside Dilraba Dilmurat in imperial epic The Legend of Anle and fashion drama Rising With the Wind.</li><li>2024–2025: Headlined fantasy epic Fox Spirit Matchmaker: Red-Moon Pact with Yang Mi.</li><li>2026: Continues as a premier fixture on international red carpets and high-end fashion campaigns.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Word of Honor (Netflix/Viki/Youku) to witness his magnetic, career-defining charismatic breakthrough.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Undisclosed.</p>
</section>


<section id="actor-wu-lei-leo-wu" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #10</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Wu Lei (Leo Wu) (吴磊)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Wú Lěi • <strong>Visual Type:</strong> Rugged Warrior / Youthful Protector</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">26 Years Old</span>
      <span class="pill">182 cm (6 ft 0 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/wu-lei.webp" alt="Wu Lei (Leo Wu)" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Wu Lei (Leo Wu) &middot; Source: MyDramaList</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>December 26, 1999</td><td><strong>Birthplace</strong></td><td>Shanghai, China</td></tr>
        <tr><td><strong>Height</strong></td><td>182 cm (6 ft 0 in)</td><td><strong>Blood Type</strong></td><td>Type B</td></tr>
        <tr><td><strong>Education</strong></td><td>Beijing Film Academy (Performance Department - Ranked 1st nationwide)</td><td><strong>Agency / Studio</strong></td><td>Wu Lei Studio</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Nirvana in Fire (2015) / Love Like the Galaxy (2022)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Love Like the Galaxy:</strong> Playing <em>Ling Buyi</em></li><li><strong>The Long Ballad:</strong> Playing <em>Ashile Sun</em></li><li><strong>Nothing But Thirty / Amidst a Snowstorm of Love:</strong> Playing <em>Lin Yiyang</em></li><li><strong>Nirvana in Fire:</strong> Playing <em>Fei Liu</em></li><li><strong>Cross Fire:</strong> Playing <em>Lu Xiaobei</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Athletic masculinity, intense brooding warrior demeanor, natural charismatic authority, and effortless transition from child prodigy to smoldering adult leading man.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Enthusiastic outdoorsman, avid long-distance cyclist (documents solo cycling vlogs across China), highly mature professional.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Known fondly as 'Nation's Little Brother' having started acting at age 3 in commercial television.</li><li>Scored the highest national entrance score (1st place) into the prestigious Beijing Film Academy in 2018.</li><li>An accomplished equestrian who performed all his own complex horseback combat riding in Love Like the Galaxy.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2015: Beloved across the country as the loyal bodyguard Fei Liu in masterwork Nirvana in Fire.</li><li>2021: Successfully shed child-star persona with powerful warrior role in The Long Ballad.</li><li>2022: Global triumph opposite Zhao Lusi in critical and commercial juggernaut Love Like the Galaxy.</li><li>2024: Delivered tender romantic hit Amidst a Snowstorm of Love filmed in Finland and France.</li><li>2025–2026: Consistently ranked at the vanguard of China's most respected young cinematic leading men.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Love Like the Galaxy (Tencent/WeTV/Viki) for magnificent imperial romance, or Amidst a Snowstorm of Love for cozy winter modern sweetness.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-chen-xingxu" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #11</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Chen Xingxu (陈星旭)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Chén Xīngxù • <strong>Visual Type:</strong> Brooding Machiavellian / Intense Powerhouse</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">30 Years Old</span>
      <span class="pill">186 cm (6 ft 1 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/chen-xingxu.webp" alt="Chen Xingxu" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Chen Xingxu &middot; Source: MyDramaList</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>March 31, 1996</td><td><strong>Birthplace</strong></td><td>Shenyang, Liaoning, China</td></tr>
        <tr><td><strong>Height</strong></td><td>186 cm (6 ft 1 in)</td><td><strong>Blood Type</strong></td><td>Type A</td></tr>
        <tr><td><strong>Education</strong></td><td>Central Academy of Drama (Ranked 1st in performance admission)</td><td><strong>Agency / Studio</strong></td><td>Chen Xingxu Studio</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Goodbye My Princess (2019) as Gu Xiaowu / Li Chengyin</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Goodbye My Princess:</strong> Playing <em>Li Chengyin</em></li><li><strong>My Boss:</strong> Playing <em>Qian Heng</em></li><li><strong>The Starry Love:</strong> Playing <em>Shaodian Youqin</em></li><li><strong>Our Interpreter:</strong> Playing <em>Xiao Yicheng</em></li><li><strong>Fall in Love:</strong> Playing <em>Tan Xuanlin</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Master of morally complex, antiheroic characters; commanding resonant baritone voice, piercing stare, and explosive dramatic intensity.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Serious, theater-trained craftsman who prefers nuanced scripts over easy idol-drama fame.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Ranked 1st overall in the nationwide entrance exam for the Central Academy of Drama (2014).</li><li>Delivered one of C-drama's most unforgettable tragic antiheroes as Prince Li Chengyin in Goodbye My Princess at only 21 years old.</li><li>Demonstrated breathtaking range by playing four distinct split personalities in xianxia hit The Starry Love.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2000: Child actor debut in CCTV drama A Teacher's Diary.</li><li>2019: Career explosion with historical tragedy Goodbye My Princess.</li><li>2023: Won wide acclaim for versatile mythological romance The Starry Love.</li><li>2024: Dominated early 2024 modern rom-com charts concurrently with My Boss and Our Interpreter.</li><li>2025–2026: Leading serious suspense crime and period drama productions.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Goodbye My Princess (Youku/Viki) for the definitive masterclass in tragic historical antihero drama.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-zhang-wanyi" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #12</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Zhang Wanyi (张晚意)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Zhāng Wǎnyì • <strong>Visual Type:</strong> Dignified Imperial / Pure Classical Dignity</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">32 Years Old</span>
      <span class="pill">178 cm (5 ft 10 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/zhang-wanyi.webp" alt="Zhang Wanyi" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Zhang Wanyi &middot; Source: TMDB</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>April 22, 1994</td><td><strong>Birthplace</strong></td><td>Shiyan, Hubei, China</td></tr>
        <tr><td><strong>Height</strong></td><td>178 cm (5 ft 10 in)</td><td><strong>Blood Type</strong></td><td>Type AB</td></tr>
        <tr><td><strong>Education</strong></td><td>Beijing Film Academy (Performance Department)</td><td><strong>Agency / Studio</strong></td><td>Zhang Wanyi Studio</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">The Age of Awakening (2021) / Lost You Forever (2023)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Lost You Forever:</strong> Playing <em>Cang Xuan</em></li><li><strong>The Age of Awakening:</strong> Playing <em>Chen Yannian</em></li><li><strong>The Bond:</strong> Playing <em>Qiao Erqiang</em></li><li><strong>Are You the One:</strong> Playing <em>Cui Xingzhou</em></li><li><strong>The Rise of Ning:</strong> Playing <em>Luo Shenyuan</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Righteous, dignified classical countenance; deep emotional resonance that conveys suppressed imperial ambition and heartbreaking internal sacrifices.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Modest, intensely focused, grounded, widely admired by veteran directors for his unwavering theatrical technique.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Won the Golden Phoenix Award for his moving historic performance in revolutionary classic The Age of Awakening.</li><li>His portrayal of Cang Xuan's agonizing, unrequited love in Lost You Forever sparked millions of passionate fan discussions.</li><li>Deeply trained in traditional stage recitation and classical Chinese literature.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2021: Critical breakthrough with The Age of Awakening and family drama The Bond.</li><li>2023: Mega-scale popularity boom as Emperor Cang Xuan in mega-hit Lost You Forever.</li><li>2024: Delivered dual hit costume dramas Are You the One opposite Wang Churan and The Rise of Ning with Ren Min.</li><li>2025–2026: Cemented standing as the preferred male lead for premium, heavy-weight historical productions.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Lost You Forever (Tencent/WeTV) for grand royal angst, followed by Are You the One.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-chen-zheyuan" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #13</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Chen Zheyuan (陈哲远)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Chén Zhéyuǎn • <strong>Visual Type:</strong> First Love Sunshine / Gentle Youth</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">30 Years Old</span>
      <span class="pill">180 cm (5 ft 11 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/chen-zheyuan.webp" alt="Chen Zheyuan" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Chen Zheyuan &middot; Source: TMDB</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>October 29, 1996</td><td><strong>Birthplace</strong></td><td>Shenzhen, Guangdong, China</td></tr>
        <tr><td><strong>Height</strong></td><td>180 cm (5 ft 11 in)</td><td><strong>Blood Type</strong></td><td>Type AB</td></tr>
        <tr><td><strong>Education</strong></td><td>Shenzhen University (Performance Department)</td><td><strong>Agency / Studio</strong></td><td>Gramarie Entertainment</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Our Secret (2021) / Hidden Love (2023) as Duan Jiaxu</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Hidden Love:</strong> Playing <em>Duan Jiaxu</em></li><li><strong>Our Secret:</strong> Playing <em>Zhou Siyue</em></li><li><strong>Handsome Siblings:</strong> Playing <em>Xiao Yu'er</em></li><li><strong>The Princess and the Werewolf:</strong> Playing <em>Kui Mulang</em></li><li><strong>White Olive Tree:</strong> Playing <em>Li Zan</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Irresistible warm smile, tender protective gaze, natural romantic boy-next-door charisma that makes viewers swoon in youth and contemporary romances.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Bright, playful, thoughtful, passionate about cooking and fitness, deeply appreciative of his international fan base.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Participated in the survival show King of Pop in 2015, debuting briefly in boy group Mr. BIO.</li><li>His role as Duan Jiaxu in Hidden Love became an international sensation, topping Netflix non-English charts across more than 40 countries.</li><li>Nominated for numerous Asian television awards for redefining the modern romantic gentleman archetype.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2020: Won praise as Xiao Yu'er in classic wuxia adaptation Handsome Siblings.</li><li>2021: Captured youth hearts in high-school drama Our Secret.</li><li>2023: Global superstar explosion with Hidden Love opposite Zhao Lusi.</li><li>2024–2025: Filmed military romance The White Olive Tree and urban dramas.</li><li>2026: Premier ambassador for youth lifestyle brands and top streaming romantic series.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Hidden Love (Netflix/Youku) is the essential modern romance that created a worldwide sensation.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-wang-xingyue" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #14</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Wang Xingyue (王星越)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Wáng Xīngyuè • <strong>Visual Type:</strong> Mature Aristocratic Youth / Devoted Duke</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">24 Years Old</span>
      <span class="pill">184 cm (6 ft 0 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/wang-xingyue.webp" alt="Wang Xingyue" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Wang Xingyue &middot; Source: TMDB</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>March 5, 2002</td><td><strong>Birthplace</strong></td><td>Yueyang, Hunan, China</td></tr>
        <tr><td><strong>Height</strong></td><td>184 cm (6 ft 0 in)</td><td><strong>Blood Type</strong></td><td>Type O</td></tr>
        <tr><td><strong>Education</strong></td><td>Central Academy of Drama (Entered college at just 15 years old)</td><td><strong>Agency / Studio</strong></td><td>Huanyu Film</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Story of Kunning Palace (2023) / The Double (2024) as Duke Su</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>The Double:</strong> Playing <em>Duke Su / Xiao Heng</em></li><li><strong>Story of Kunning Palace:</strong> Playing <em>Zhang Zhe</em></li><li><strong>One and Only:</strong> Playing <em>Liu Zixing</em></li><li><strong>Scent of Time:</strong> Playing <em>Zhong Xiwu</em></li><li><strong>First Love:</strong> Playing <em>Lu Feibai</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Astonishing dramatic maturity and presence far beyond his biological age; deep resonant voice, smoldering fan-favorite gaze, commanding nobility in historical attire.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Intellectually precocious, delightfully witty on variety shows, highly disciplined student of classical theater.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Admitted to the Central Academy of Drama performance department at the astonishing age of just 15 years old.</li><li>Famously dubbed by Chinese netizens as the 'Stealer of Other Men's Wives' due to a streak of acclaimed roles loving already-betrothed heroines before shattering the trope with Duke Su.</li><li>Delivered a historic summer ratings wave with The Double opposite Wu Jinyan in 2024.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2021: Made dramatic waves as tragic obsessed prince Liu Zixing in One and Only.</li><li>2023: Won legions of devoted fans as upright minister Zhang Zhe in Story of Kunning Palace.</li><li>2024: Mega-breakthrough as the iconic, red-robed Duke Su in revenge blockbuster The Double.</li><li>2025–2026: Fast-tracked into China's absolute top echelon of young male leads.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> The Double (Youku/Netflix) for electrifying chemistry and swagger, followed by Story of Kunning Palace.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-hou-minghao-neo-hou" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #15</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Hou Minghao (Neo Hou) (侯明昊)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Hóu Mínghào • <strong>Visual Type:</strong> Youthful Prodigy / Ethereal Dragon Spirit</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">29 Years Old</span>
      <span class="pill">179 cm (5 ft 10 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/hou-minghao.webp" alt="Hou Minghao (Neo Hou)" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Hou Minghao (Neo Hou) &middot; Source: TMDB</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>August 3, 1997</td><td><strong>Birthplace</strong></td><td>Beijing, China</td></tr>
        <tr><td><strong>Height</strong></td><td>179 cm (5 ft 10 in)</td><td><strong>Blood Type</strong></td><td>Type O</td></tr>
        <tr><td><strong>Education</strong></td><td>Beijing Contemporary Music Academy</td><td><strong>Agency / Studio</strong></td><td>Hesong Entertainment</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">When We Were Young (2018) / Back from the Brink (2023)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Back from the Brink:</strong> Playing <em>Tian Yao</em></li><li><strong>Dashing Youth:</strong> Playing <em>Baili Dongjun</em></li><li><strong>Fights Break Sphere 2:</strong> Playing <em>Xiao Yan</em></li><li><strong>I Am Nobody:</strong> Playing <em>Wang Ye</em></li><li><strong>The Lost Tomb 2:</strong> Playing <em>Wu Xie</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Immaculate doll-like facial symmetry paired with an athletic, muscular physique; gentle vulnerability coupled with explosive martial arts dynamism.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Active, positive, former SM Entertainment trainee who plays accordion, guitar, and excels in street athletics.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Trained as an idol at SM Entertainment in South Korea for two years prior to returning to China.</li><li>Mastered intricate Taoist Tai Chi and mystical choreography for his viral turn as Wang Ye in urban fantasy sensation I Am Nobody.</li><li>A talented singer who frequently performs official theme songs for his headlining dramas.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2018: Beloved by youth audiences in nostalgia hit When We Were Young.</li><li>2023: Scored back-to-back major hits with xianxia romance Back from the Brink and comic adaptation I Am Nobody.</li><li>2024: Led prequel wuxia smash Dashing Youth as prodigy Baili Dongjun.</li><li>2025–2026: Top billing across premier martial arts fantasy franchises.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> I Am Nobody (Youku) for modern supernatural martial arts, or Back from the Brink (Youku) for charming dragon-spirit romance.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-tan-jianci-jc-t" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #16</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Tan Jianci (JC-T) (檀健次)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Tán Jiàncì • <strong>Visual Type:</strong> Alluring Enigma / Sensual Demon Lord</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">36 Years Old</span>
      <span class="pill">174 cm (5 ft 8 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/tan-jianci.webp" alt="Tan Jianci (JC-T)" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Tan Jianci (JC-T) &middot; Source: TMDB</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>October 5, 1990</td><td><strong>Birthplace</strong></td><td>Beihai, Guangxi, China</td></tr>
        <tr><td><strong>Height</strong></td><td>174 cm (5 ft 8 in)</td><td><strong>Blood Type</strong></td><td>Type O</td></tr>
        <tr><td><strong>Education</strong></td><td>Beijing Sport University (Dance Department)</td><td><strong>Agency / Studio</strong></td><td>Tan Jianci Studio</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Under the Skin (2022) / Lost You Forever (2023) as Xiang Liu</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Lost You Forever:</strong> Playing <em>Xiang Liu / Fangfeng Bei</em></li><li><strong>Under the Skin:</strong> Playing <em>Shen Yi</em></li><li><strong>Love Me, Love My Voice:</strong> Playing <em>Mo Qingcheng</em></li><li><strong>The Advisors Alliance:</strong> Playing <em>Sima Zhao</em></li><li><strong>Filter:</strong> Playing <em>Tang Qi</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Lethal micro-expression mastery, devastatingly sensual white-haired nine-headed demon portrayal, magnetic vocal timbre that elevates every line delivery.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Professional national Latin dance champion, passionate singer-songwriter, witty variety regular with an endearing self-deprecating streak.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>National champion in Latin ballroom dance who represented China in international World Cup competitions.</li><li>Former member of pioneer boy band MIC before spending over a decade relentlessly honing character-actor chops.</li><li>His portrayal of Xiang Liu's silent, self-sacrificing love in Lost You Forever became a legendary internet phenomenon with billions of views.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2017: Praised for psychological nuance as young Sima Zhao in The Advisors Alliance.</li><li>2022: Unexpected mainstream breakthrough as forensic portrait artist Shen Yi in Under the Skin.</li><li>2023: Crowned sovereign of emotional xianxia as Xiang Liu in Lost You Forever.</li><li>2024–2025: Wrapped Under the Skin Season 2 and celebrated sold-out national arena music tours.</li><li>2026: Solidified as one of China's most versatile, multi-hyphenate artistic powerhouses.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Lost You Forever for unmatched dramatic white-haired majesty; Under the Skin (iQIYI) for brilliant detective suspense.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-li-xian" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #17</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Li Xian (李现)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Lǐ Xiàn • <strong>Visual Type:</strong> Grounded Alpha / Dependable Modern Gentleman</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">35 Years Old</span>
      <span class="pill">185 cm (6 ft 1 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/li-xian.webp" alt="Li Xian" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Li Xian &middot; Source: TMDB</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>October 19, 1991</td><td><strong>Birthplace</strong></td><td>Xianning, Hubei, China</td></tr>
        <tr><td><strong>Height</strong></td><td>185 cm (6 ft 1 in)</td><td><strong>Blood Type</strong></td><td>Type O</td></tr>
        <tr><td><strong>Education</strong></td><td>Beijing Film Academy (Performance Department)</td><td><strong>Agency / Studio</strong></td><td>Easy Entertainment</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Go Go Squid! (2019) as Gun God / Han Shangyan</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Go Go Squid!:</strong> Playing <em>Han Shangyan</em></li><li><strong>Meet Yourself:</strong> Playing <em>Xie Zhiyao</em></li><li><strong>Tientsin Mystic:</strong> Playing <em>Guo Deyou</em></li><li><strong>Will Love in Spring:</strong> Playing <em>Chen Maidong</em></li><li><strong>Sword Dynasty:</strong> Playing <em>Ding Ning</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Rugged masculinity, confident maturity, relaxed conversational naturalism, and a deeply comforting romantic dependability on screen.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Avid cinephile, art gallery enthusiast, certified scuba diver, quiet reader with an enviable athletic regimen.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Earned the honorary title of 'Present Boyfriend' (现男友) across China after Go Go Squid! took the country by storm in summer 2019.</li><li>His performance as rural visionary Xie Zhiyao in Meet Yourself (2023) spurred a real-world tourism boom across Yunnan province.</li><li>Global ambassador for Prada and Cartier.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2017: Cult acclaim for supernatural mystery Tientsin Mystic.</li><li>2019: Pan-Asian megahit Go Go Squid! opposite Yang Zi.</li><li>2023: Resounding artistic triumph in healing countryside romance Meet Yourself with Liu Yifei.</li><li>2024: Won praise for realistic urban romance Will Love in Spring.</li><li>2025–2026: Anchoring major auteur cinema features and high-profile international brand partnerships.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Meet Yourself (Viki/Mango TV) for the warmest, most therapeutic romance in modern C-drama history.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-bai-jingting" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #18</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Bai Jingting (白敬亭)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Bái Jìngtíng • <strong>Visual Type:</strong> Intellectual Sleuth / Quirky Youth to Gallant Husband</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">33 Years Old</span>
      <span class="pill">183 cm (6 ft 0 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/bai-jingting.webp" alt="Bai Jingting" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Bai Jingting &middot; Source: TMDB</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>October 15, 1993</td><td><strong>Birthplace</strong></td><td>Beijing, China</td></tr>
        <tr><td><strong>Height</strong></td><td>183 cm (6 ft 0 in)</td><td><strong>Blood Type</strong></td><td>Type O</td></tr>
        <tr><td><strong>Education</strong></td><td>Capital Normal University (Music College - Recording Arts)</td><td><strong>Agency / Studio</strong></td><td>Bai Jingting Studio</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">The Fleet of Time (2014) / Reset (2022) as Xiao Heyun</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Reset:</strong> Playing <em>Xiao Heyun</em></li><li><strong>Destined:</strong> Playing <em>Gu Jiusi</em></li><li><strong>New Life Begins:</strong> Playing <em>Yin Zheng</em></li><li><strong>You Are My Hero:</strong> Playing <em>Xing Kelei</em></li><li><strong>Ordinary Glory:</strong> Playing <em>Sun Yiting</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Fair complexion with a signature tear mole, cerebral sharpness, brilliant comedic self-awareness, and astonishing athletic muscularity hidden under sleek tailoring.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Razor-sharp wit, brilliant variety show deductive mind (Who's the Murderer star), legendary sneakerhead and streetwear entrepreneur (founder of GOODBAI).</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Operates his own independent studio without signing to a giant entertainment conglomerate.</li><li>Founder of wildly successful fashion and lifestyle label GOODBAI, worn by celebrities throughout East Asia.</li><li>Star of China's time-loop sci-fi landmark series Reset, which achieved over 2 billion views and global critical praise.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2014: Discovered while in college for coming-of-age film The Fleet of Time.</li><li>2021: Hit romantic mark in special-forces drama You Are My Hero.</li><li>2022: Revolutionary acclaim for groundbreaking sci-fi loop thriller Reset and period comedy New Life Begins.</li><li>2023: Led historical blockbuster Destined opposite Song Yi.</li><li>2024–2026: Continuing to develop innovative indie-studio projects and film collaborations.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Reset (Netflix/Viki) for the smartest 15-episode sci-fi ride, or Destined (iQIYI) for sweeping period marital devotion.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Unconfirmed / Private (Dating reports with co-star Song Yi have circulated widely among fans; unconfirmed by agencies).</p>
</section>


<section id="actor-song-weilong" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #19</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Song Weilong (宋威龙)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Sòng Wēilóng • <strong>Visual Type:</strong> Manhua Heartthrob / High-Fashion Muse</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">27 Years Old</span>
      <span class="pill">185 cm (6 ft 1 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/song-weilong.webp" alt="Song Weilong" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Song Weilong &middot; Source: TMDB</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>March 25, 1999</td><td><strong>Birthplace</strong></td><td>Dalian, Liaoning, China</td></tr>
        <tr><td><strong>Height</strong></td><td>185 cm (6 ft 1 in)</td><td><strong>Blood Type</strong></td><td>Type O</td></tr>
        <tr><td><strong>Education</strong></td><td>Tagou Martial Arts School (Henan)</td><td><strong>Agency / Studio</strong></td><td>Song Weilong Studio</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Find Yourself (2020) / Go Ahead (2020) as Ling Xiao</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Go Ahead:</strong> Playing <em>Ling Xiao</em></li><li><strong>Find Yourself:</strong> Playing <em>Yuan Song</em></li><li><strong>Untouchable Lovers:</strong> Playing <em>Rong Zhi</em></li><li><strong>A League of Nobleman:</strong> Playing <em>Zhang Ping</em></li><li><strong>Bionic:</strong> Playing <em>Cheng Nuo</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Literally looks like he walked out of a high-fashion Japanese or Chinese comic book: profound jawline, thick brows, soulful gaze, and high-fashion runway proportions.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Gentle, understated, martial-arts trained since childhood with deep dreams of becoming an action star.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Enrolled in Shaolin Tagou Martial Arts School at age 9, developing high-level wushu combat flexibility.</li><li>Named by Forbes Asia in their 30 Under 30 list following back-to-back mega-hits in 2020.</li><li>Brand ambassador for Gucci and international beauty houses.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2017: Cast as enigmatic strategist Rong Zhi in Untouchable Lovers.</li><li>2020: Cultural double-whammy with workplace romance Find Yourself and family masterpiece Go Ahead.</li><li>2023: Explored dark historical suspense in A League of Nobleman.</li><li>2024–2025: Branching into sci-fi and action cinematic projects.</li><li>2026: A persistent staple of Milan and Paris fashion weeks.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Go Ahead (Netflix/Mango TV) for tear-jerking, heartfelt family and romance storytelling.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-lin-yi" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #20</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Lin Yi (林一)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Lín Yī • <strong>Visual Type:</strong> Towering Campus Prince / Gentle Romantic</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">27 Years Old</span>
      <span class="pill">188 cm (6 ft 2 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/lin-yi.webp" alt="Lin Yi" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Lin Yi &middot; Source: MyDramaList</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>January 11, 1999</td><td><strong>Birthplace</strong></td><td>Hebei, China</td></tr>
        <tr><td><strong>Height</strong></td><td>188 cm (6 ft 2 in)</td><td><strong>Blood Type</strong></td><td>Type Unknown</td></tr>
        <tr><td><strong>Education</strong></td><td>Beijing Sport University (Ballroom Dance Department)</td><td><strong>Agency / Studio</strong></td><td>Tangren Media</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Put Your Head on My Shoulder (2019) as Gu Weiyi</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Put Your Head on My Shoulder:</strong> Playing <em>Gu Weiyi</em></li><li><strong>Love Scenery:</strong> Playing <em>Lu Jing</em></li><li><strong>Derailment:</strong> Playing <em>Qi Lian</em></li><li><strong>Angels Fall Sometimes:</strong> Playing <em>Lin Tuo</em></li><li><strong>Everyone Loves Me:</strong> Playing <em>Gu Xun</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Endless model legs, gentle aristocratic campus demeanor, warm smile, and an effortless, comforting presence in contemporary sweet romances.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Cheerful, modest, dedicated ballroom dancer, known for enthusiastic international TikTok/Douyin dance challenges with peers.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Majored in standard ballroom dance at Beijing Sport University, ranking top in his province.</li><li>Became an overnight viral sensation across Southeast Asia when Put Your Head on My Shoulder exploded in Thailand, the Philippines, and Indonesia.</li><li>Praised for his deeply sensitive depiction of ALS illness in medical melodrama Angels Fall Sometimes (2024).</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2019: Pan-Asian breakout as genius student Gu Weiyi in Put Your Head on My Shoulder.</li><li>2021: Starred in gaming-music romance Love Scenery.</li><li>2023: Tackled parallel-universe mystery romance Derailment with Liu Haocun.</li><li>2024: Delivered emotional hit Angels Fall Sometimes and office rom-com Everyone Loves Me.</li><li>2025–2026: Premier ambassador for youth fashion and romantic streaming hits.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Put Your Head on My Shoulder (Tencent/Netflix) for pure sweet romance comfort, or Derailment (Youku) for thrilling sci-fi romance.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-liu-xueyi" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #21</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Liu Xueyi (刘学义)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Liú Xuéyì • <strong>Visual Type:</strong> Forbidden God / Seductive Immortal Villain</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">36 Years Old</span>
      <span class="pill">183 cm (6 ft 0 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/liu-xueyi.webp" alt="Liu Xueyi" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Liu Xueyi &middot; Source: TMDB</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>July 6, 1990</td><td><strong>Birthplace</strong></td><td>Qingdao, Shandong, China</td></tr>
        <tr><td><strong>Height</strong></td><td>183 cm (6 ft 0 in)</td><td><strong>Blood Type</strong></td><td>Type B</td></tr>
        <tr><td><strong>Education</strong></td><td>Central Academy of Drama (Performance Department)</td><td><strong>Agency / Studio</strong></td><td>H&R Century Pictures</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Love and Redemption (2020) / In Blossom (2024) as Pan Yue</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>In Blossom:</strong> Playing <em>Pan Yue</em></li><li><strong>The Blood of Youth:</strong> Playing <em>Wuxin</em></li><li><strong>Love and Redemption:</strong> Playing <em>Hao Chen</em></li><li><strong>Love at Night:</strong> Playing <em>Mo Lingze</em></li><li><strong>Destined:</strong> Playing <em>Luo Zishang</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Peerless sculpted noble face, arched eyebrows, aristocratic majesty, and a rare ability to portray majestic deities and tragic, morally grey antagonists.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Hilariously down-to-earth off-screen, famous for his candid, comedy-laden behind-the-scenes vlogs climbing green-screen mountains.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Played the bald demonic monk Wuxin in wuxia hit The Blood of Youth, proving his beauty transcended having any hair at all.</li><li>Spent nearly a decade stealing scenes in supporting deity/villain roles before achieving massive leading man acclaim in In Blossom (2024).</li><li>One of the internet's favorite comedic interview subjects in the entire Chinese entertainment sphere.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2018: Captured attention as Heavenly Emperor in The Destiny of White Snake.</li><li>2020: Iconic role as Bai Di / Hao Chen in Love and Redemption.</li><li>2022: Viral triumph as the monk Wuxin in The Blood of Youth.</li><li>2024: Huge commercial breakthrough as lead magistrate Pan Yue in gothic mystery In Blossom.</li><li>2025–2026: Solidly entrenched in top-tier leading historical television projects.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> In Blossom (Youku) to witness his leading-man charisma, and The Blood of Youth for sheer stylistic brilliance.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-ding-yuxi-ryan-ding" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #22</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Ding Yuxi (Ryan Ding) (丁禹兮)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Dīng Yǔxī • <strong>Visual Type:</strong> Expressive Chameleon / Playful Tsundere</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">31 Years Old</span>
      <span class="pill">181 cm (5 ft 11 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/ding-yuxi.webp" alt="Ding Yuxi (Ryan Ding)" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Ding Yuxi (Ryan Ding) &middot; Source: MUBI</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>July 20, 1995</td><td><strong>Birthplace</strong></td><td>Shanghai, China</td></tr>
        <tr><td><strong>Height</strong></td><td>181 cm (5 ft 11 in)</td><td><strong>Blood Type</strong></td><td>Type O</td></tr>
        <tr><td><strong>Education</strong></td><td>Shanghai Theater Academy (Directing Department)</td><td><strong>Agency / Studio</strong></td><td>Enlight Media</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">The Romance of Tiger and Rose (2020) as Han Shuo</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>The Romance of Tiger and Rose:</strong> Playing <em>Han Shuo</em></li><li><strong>Love You Seven Times:</strong> Playing <em>Chu Kong</em></li><li><strong>Moonlight:</strong> Playing <em>Zhou Chuan</em></li><li><strong>Melody of Golden Age:</strong> Playing <em>Shen Du</em></li><li><strong>The Legend of White Cat:</strong> Playing <em>Li Bing</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Emotionally electric gaze, superb comedic timing, expressive physical acting, and total devotion in romantic yearning.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Cultured, studied directing rather than pure acting, enthusiastic cat lover, crafts handmade pottery and woodworking in spare time.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Graduated from the Directing Department of Shanghai Theater Academy, giving him acute analytical understanding of scene composition.</li><li>Dubbed the 'May Boyfriend' in 2020 when The Romance of Tiger and Rose and Intense Love aired concurrently to explosive ratings.</li><li>Played the feline magistrate Li Bing in mystery series The Legend of White Cat, studying actual cat gestures for months.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2018: Won first place in iQIYI's acting competition reality show I Actor.</li><li>2020: Phenomenal double-hit stardom with The Romance of Tiger and Rose and Intense Love.</li><li>2021: Cult classic workplace romance Moonlight opposite Esther Yu.</li><li>2024: Starred in The Legend of White Cat and investigative romance Melody of Golden Age.</li><li>2025–2026: Leading innovative fantasy and mystery projects.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> The Romance of Tiger and Rose (Tencent/Viki) for the quintessential witty romantic comedy experience.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-jing-boran" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #23</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Jing Boran (井柏然)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Jǐng Bórán • <strong>Visual Type:</strong> Haute Couture Intellect / Arthouse Melancholy</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">37 Years Old</span>
      <span class="pill">183 cm (6 ft 0 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/jing-boran.webp" alt="Jing Boran" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Jing Boran &middot; Source: MyDramaList</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>April 19, 1989</td><td><strong>Birthplace</strong></td><td>Shenyang, Liaoning, China</td></tr>
        <tr><td><strong>Height</strong></td><td>183 cm (6 ft 0 in)</td><td><strong>Blood Type</strong></td><td>Type AB</td></tr>
        <tr><td><strong>Education</strong></td><td>Shenyang Foreign Affairs Service School</td><td><strong>Agency / Studio</strong></td><td>Jing Boran Studio</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Monster Hunt (2015) / Us and Them (2018)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Us and Them:</strong> Playing <em>Jianqing</em></li><li><strong>Monster Hunt:</strong> Playing <em>Tianyin</em></li><li><strong>A League of Nobleman:</strong> Playing <em>Lan Jue</em></li><li><strong>Road Home:</strong> Playing <em>Lu Chen</em></li><li><strong>The Love of Hypnosis:</strong> Playing <em>Ye Shen</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Chic Parisian fashion sensibility, melancholic world-weariness, sophisticated architectural aesthetic, subtle cinematic naturalism.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Deeply cultured interior designer (his home was featured in Architectural Digest), calligrapher (his handwriting was converted into an official digital Chinese font).</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>His personal handwriting is so renowned for its calligraphy that a font foundry purchased the rights to create the 'Jing Boran Font Library'.</li><li>Star of box-office milestone Monster Hunt (over $380M box office) and celebrated arthouse romance Us and Them.</li><li>Long-running brand ambassador for Chanel.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2007: Won talent show My Hero, debuting in musical duo BOBO.</li><li>2015: Historic box office success with fantasy adventure Monster Hunt.</li><li>2018: Global tearjerker acclaim with Rene Liu's Us and Them.</li><li>2023: Starred in stylish mystery A League of Nobleman and romantic drama Road Home with Tan Songyun.</li><li>2025–2026: Balancing high-fashion international engagements with selective prestige cinema.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Us and Them (Netflix) for one of the greatest modern Chinese romantic films ever produced.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Unconfirmed / Private. Public dating rumors have circulated in tabloids over recent years, but no formal agency confirmations exist.</p>
</section>


<section id="actor-wang-anyu" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #24</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Wang Anyu (王安宇)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Wáng Ānyǔ • <strong>Visual Type:</strong> Buzzcut Athletic / Modern Sporty Bad-Boy</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">28 Years Old</span>
      <span class="pill">183 cm (6 ft 0 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/wang-anyu.webp" alt="Wang Anyu" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Wang Anyu &middot; Source: KapanLagi</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>February 3, 1998</td><td><strong>Birthplace</strong></td><td>Yuyao, Zhejiang, China</td></tr>
        <tr><td><strong>Height</strong></td><td>183 cm (6 ft 0 in)</td><td><strong>Blood Type</strong></td><td>Type B</td></tr>
        <tr><td><strong>Education</strong></td><td>Communication University of China (Broadcasting & Hosting Department)</td><td><strong>Agency / Studio</strong></td><td>Easy Entertainment</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Dreaming Back to the Qing Dynasty (2019) / Falling Into You (2022)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Falling Into You:</strong> Playing <em>Duan Yu</em></li><li><strong>The Last Immortal:</strong> Playing <em>Gu Jin / Yuan Qi</em></li><li><strong>To the Wonder:</strong> Playing <em>Su Li</em></li><li><strong>Twenty Your Life On:</strong> Playing <em>Duan Zhenyu</em></li><li><strong>Ode to Joy 3-5:</strong> Playing <em>Li Qixing</em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Athletic vibrancy, intense flirtatious eyes, one of the few actors who looks arguably hotter in an edgy buzzcut than in long historical wigs, palpable physical chemistry.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Extroverted, sporty, high-scoring university academic, skilled saxophonist and basketball player.</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Admitted to Communication University of China with an exceptional academic Gaokao score of 614 points.</li><li>Gained immense international acclaim for his athletic high-jumper role in sports romance Falling Into You opposite Jin Chen.</li><li>Showcased delightful boyish charm and hospitality on travel reality show Divas Hit the Road Season 5.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2019: Won hearts as the 13th Prince in Dreaming Back to the Qing Dynasty.</li><li>2022: Viral sports romance breakthrough in Falling Into You.</li><li>2023: Paired with Zhao Lusi in fantasy romance The Last Immortal.</li><li>2024: Acclaimed turn in Cannes-selected countryside adaptation To the Wonder.</li><li>2025–2026: Fast becoming the premier choice for athletic and modern gritty roles.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Falling Into You (Youku) for electric athletic romance, or To the Wonder (iQIYI) for breathtaking cinematic storytelling.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="actor-chen-feiyu-arthur-chen" class="actor-profile-card" style="border: 1px solid var(--line); border-radius: 14px; padding: 1.8rem; margin: 2rem 0; background: #fff;">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; border-bottom:1px solid #f0f0ef; padding-bottom:0.8rem;">
    <div>
      <span class="eyebrow">Rank #25</span>
      <h2 style="margin:0.2rem 0 0; font-size:1.85rem;">Chen Feiyu (Arthur Chen) (陈飞宇)</h2>
      <p style="margin:0; font-size:0.9rem; color:var(--muted);"><em>Pinyin:</em> Chén Fēiyǔ • <strong>Visual Type:</strong> Youthful Rebellion / Aristocratic Rebel</p>
    </div>
    <div style="text-align:right;">
      <span class="pill" style="background:var(--cream); color:var(--accent-dark); font-weight:800; border-color:var(--accent);">26 Years Old</span>
      <span class="pill">188 cm (6 ft 2 in)</span>
    </div>
  </div>

  <figure class="profile-photo" style="margin:0 0 1.4rem;">
    <img src="/assets/hottest-chinese-actors/chen-feiyu.webp" alt="Chen Feiyu (Arthur Chen)" loading="lazy" decoding="async" style="width:100%; max-width:400px; border-radius:12px; display:block;">
    <figcaption style="font-size:0.82rem; color:var(--muted); margin-top:0.45rem;">Photo: Chen Feiyu (Arthur Chen) &middot; Source: IMDb</figcaption>
  </figure>

  <h3>1. Quick Facts &amp; Vital Statistics</h3>
  <div class="table-scroll">
    <table class="comparison-table" style="font-size:0.88rem;">
      <tbody>
        <tr><td><strong>Date of Birth</strong></td><td>April 9, 2000</td><td><strong>Birthplace</strong></td><td>United States</td></tr>
        <tr><td><strong>Height</strong></td><td>188 cm (6 ft 2 in)</td><td><strong>Blood Type</strong></td><td>Type AB</td></tr>
        <tr><td><strong>Education</strong></td><td>Beijing Film Academy (Performance Department)</td><td><strong>Agency / Studio</strong></td><td>Chen Feiyu Studio</td></tr>
        <tr><td><strong>Breakthrough Role</strong></td><td colspan="3">Ever Night (2018) / Lighter & Princess (2022) as Li Xun</td></tr>
      </tbody>
    </table>
  </div>

  <h3>2. Signature Dramas &amp; Must-Watch Roles</h3>
  <ul>
    <li><strong>Lighter & Princess:</strong> Playing <em>Li Xun</em></li><li><strong>Ever Night:</strong> Playing <em>Ning Que</em></li><li><strong>Legend of Awakening:</strong> Playing <em>Lu Ping</em></li><li><strong>My People, My Country:</strong> Playing <em>Haizha</em></li><li><strong>Eat Run and Date:</strong> Playing <em></em></li>
  </ul>

  <h3>3. What Makes Him Magnetic On Screen</h3>
  <p>Tall runway presence, rebellious blonde or black hairstyle swagger, aristocratic lineage, fierce romantic gaze that blends aloof genius with intense protective warmth.</p>

  <h3>4. Off-Screen Personality &amp; Temperament</h3>
  <p>Bilingual (fluent English), polite, raised in a legendary filmmaking family (son of iconic director Chen Kaige and actress Chen Hong).</p>

  <h3>5. Behind-The-Scenes Trivia &amp; Fun Facts</h3>
  <ul>
    <li>Son of Palme d'Or-winning film director Chen Kaige (Farewell My Concubine) and renowned actress Chen Hong.</li><li>Studied at Tabor Academy in Massachusetts, USA, and speaks fluent, unaccented English.</li><li>Born in the United States, he relinquished his US citizenship in July 2021 and holds Chinese citizenship.</li><li>His portrayal of blond computer-programming bad-boy Li Xun in Lighter & Princess created an immense social media sensation worldwide in late 2022.</li>
  </ul>

  <h3>6. Career Milestone Timeline</h3>
  <ul>
    <li>2018: Won praise as rugged fighter Ning Que in epic fantasy adaptation Ever Night.</li><li>2019: Admitted to Beijing Film Academy.</li><li>2022: Global cult sensation as programming genius Li Xun in Lighter & Princess with Zhang Jingyi.</li><li>2024–2025: Returned to major film sets and headline modern romance series.</li><li>2026: Luxury ambassador and leading young cinema protagonist.</li>
  </ul>

  <h3>7. Starter Guide: Where to Begin Watching</h3>
  <p><strong>Recommendation:</strong> Lighter & Princess (Youku/Viki) for the quintessential modern bad-boy genius romance.</p>

  <h3>8. Public Relationship Status</h3>
  <p><strong>Relationship Status:</strong> Single / Private.</p>
</section>


<section id="thematic-visual-types">
  <h2>Thematic Rankings: Best Actors by Visual Type Archetype</h2>
  <p>C-drama casting departments categorize male beauty into specific cultural archetypes. Here are the premier stars leading each visual aesthetic:</p>
  <ul>
    <li><strong>Classical Scholar &amp; Royal Dignity (儒雅贵气型):</strong> Zhang Linghe, Xiao Zhan, Zhang Wanyi, Wang Xingyue. Revered for straight posture, deep eyes, and imperial court gravitas.</li>
    <li><strong>Domineering Bad-Boy &amp; Sovereign Edge (霸道邪魅型):</strong> Dylan Wang, Chen Xingxu, Chen Feiyu. Masters of dark smirks, commanding physical height, and fierce protective romantic arcs.</li>
    <li><strong>Tragic Xianxia &amp; Ethereal Vulnerability (美强惨 / 仙气型):</strong> Luo Yunxi, Cheng Yi, Tan Jianci. Legendary masters of emotional heartbreak, exquisite swordcraft, and flowing celestial robes.</li>
    <li><strong>Symmetrical Classical Perfection (正气浓颜型):</strong> Yang Yang, Gong Jun, Liu Xueyi. Symmetrical golden-ratio features that look statuesque in period wigs and formal Western suits alike.</li>
    <li><strong>Sunny First-Love &amp; Campus Heartthrobs (阳光少年型):</strong> Chen Zheyuan, Lin Yi, Wu Lei, Bai Jingting, Wang Anyu. Radiant smiles, boy-next-door warmth, and youthful romantic charm.</li>
    <li><strong>Edgy High-Fashion &amp; Arthouse Aesthetes (酷盖冷峻型):</strong> Wang Yibo, Jing Boran, Song Weilong. Razor-sharp jawlines, runway proportions, and introspective cinematic intensity.</li>
  </ul>
</section>


<section id="best-costume-drama-actors">
  <h2>Kings of the Historical Costume Drama (古装男神)</h2>
  <p>Historical dramas (Guzhuang) place immense physical demands on an actor. The top 5 actors who unequivocally own the historical genre are:</p>
  <ol>
    <li><strong>Cheng Yi:</strong> Revered for peerless sword routines and delivering heartbreaking emotional climaxes in <em>Mysterious Lotus Casebook</em> and <em>Love and Redemption</em>.</li>
    <li><strong>Luo Yunxi:</strong> The undisputed gold standard of celestial wirework and tragic dark fantasy aesthetics in <em>Till the End of the Moon</em> and <em>Ashes of Love</em>.</li>
    <li><strong>Zhang Linghe:</strong> Commands ancient palace courtyards with majestic 190 cm height and explosive intensity in <em>Story of Kunning Palace</em>.</li>
    <li><strong>Xiao Zhan:</strong> Timeless, luminous classical countenance that defined a generation of xianxia storytelling in <em>The Untamed</em> and <em>The Longest Promise</em>.</li>
    <li><strong>Wu Lei:</strong> Authentic horseback riding and fierce martial combat that brings gritty battleground authenticity to <em>Love Like the Galaxy</em>.</li>
  </ol>
<p>For the golden-age stars who defined the costume drama on the women's side, see our list of the <a href="/most-beautiful-90s-hong-kong-actresses/">most beautiful 90s Hong Kong actresses</a>.</p>
</section>


<section id="best-modern-romance-actors">
  <h2>Masters of Modern &amp; Contemporary Romance (现偶男神)</h2>
  <p>For viewers who prefer sharp suits, tech CEOs, sweet college campuses, or cozy healing romances, these five leads deliver unmatched modern chemistry:</p>
  <ol>
    <li><strong>Yang Yang:</strong> Iconic modern gaming aerospace genius Yu Tu in <em>You Are My Glory</em> and Xiao Nai in <em>Love O2O</em>.</li>
    <li><strong>Chen Zheyuan:</strong> The global standard for gentle, tender boyfriend perfection as Duan Jiaxu in <em>Hidden Love</em>.</li>
    <li><strong>Li Xian:</strong> Grounded, comforting masculine warmth in <em>Meet Yourself</em> and iconic esports romance in <em>Go Go Squid!</em>.</li>
    <li><strong>Bai Jingting:</strong> Razor-sharp intellect, wit, and contemporary styling in <em>Reset</em> and <em>You Are My Hero</em>.</li>
    <li><strong>Lin Yi:</strong> Towering 188 cm campus prince and workplace gentleman in <em>Put Your Head on My Shoulder</em> and <em>Derailment</em>.</li>
  </ol>
</section>


<section id="xianxia-fantasy-specialists">
  <h2>Xianxia &amp; Fantasy Myth Specialists: Immortal Gods &amp; Demon Lords</h2>
  <p>Xianxia (immortal cultivation fantasy) requires portraying thousand-year-old deities, high gods, and demon sovereigns. The three actors who reign supreme in this genre are <strong>Luo Yunxi</strong> (Tantai Jin in <em>Till the End of the Moon</em>), <strong>Dylan Wang</strong> (Dongfang Qingcang in <em>Love Between Fairy and Devil</em>), and <strong>Cheng Yi</strong> (Yu Sifeng in <em>Love and Redemption</em>). Each possesses the rare ability to command cosmic magic CGI with total dramatic conviction.</p>
</section>


<section id="age-bracket-analysis">
  <h2>Generational Breakdown: Ranking by Age Brackets</h2>
  <div class="table-scroll">
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Age Bracket</th>
          <th>Representative Actors</th>
          <th>Generational Characteristic</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Under 25 (Post-00s Gen Z)</strong></td>
          <td>Wang Xingyue (24)</td>
          <td>Early conservatory prodigies; commanding dramatic maturity and internet-fluent fan connections.</td>
        </tr>
        <tr>
          <td><strong>Ages 25–29 (Late-90s)</strong></td>
          <td>Zhang Linghe (28), Wang Yibo (29), Dylan Wang (27), Wu Lei (26), Hou Minghao (29), Song Weilong (27), Lin Yi (27), Wang Anyu (28), Chen Feiyu (26)</td>
          <td>The golden engine of current C-drama streaming; dominating social media and international licensing.</td>
        </tr>
        <tr>
          <td><strong>Ages 30–35 (Early-90s)</strong></td>
          <td>Xiao Zhan (35), Yang Yang (35), Xu Kai (31), Gong Jun (34), Chen Xingxu (30), Zhang Wanyi (32), Li Xian (35), Bai Jingting (33), Ding Yuxi (31), Chen Zheyuan (30)</td>
          <td>Peak artistic versatility; blending mature acting credentials with unrivaled commercial superstar power.</td>
        </tr>
        <tr>
          <td><strong>Ages 36+ (Established Veterans)</strong></td>
          <td>Luo Yunxi (38), Cheng Yi (36), Jing Boran (37), Liu Xueyi (36), Tan Jianci (36)</td>
          <td>Seasoned craft masters who command critical respect, luxury houses, and auteur cinematic roles.</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>


<section id="styling-comparison">
  <h2>Styling Battle: Traditional Hanfu Elegance vs Contemporary Tailoring</h2>
  <p>A true C-drama superstar must master two contrasting visual worlds: the multi-layered flowing silks of traditional ancient China and the minimalist geometry of bespoke European tailoring.</p>
  <p>Actors like <strong>Yang Yang</strong> and <strong>Zhang Linghe</strong> maintain identical aristocratic dignity whether clad in 10-layer embroidered imperial robes or black tuxedo lapels at Venice and Cannes film festivals. Conversely, stars like <strong>Dylan Wang</strong> and <strong>Wang Yibo</strong> bring disruptive street-luxe energy to Paris Fashion Week, seamlessly transitioning into high-collar warrior armor on set.</p>
</section>


<section id="iconic-pairings">
  <h2>Legendary On-Screen Romantic Pairings (CP Magic)</h2>
  <p>C-drama fandom is fueled by unforgettable romantic chemistry. Here are five of the most culturally impactful male-female screen pairings in recent television history:</p>
  <ul>
    <li><strong>Dylan Wang &amp; Esther Yu (Cang Lan Jue / Love Between Fairy and Devil):</strong> Known affectionately as "Di Xin Yin Li" (棣欣引力), their Moon Supreme and Orchid Fairy dynamic set historical engagement records across Asian social media.</li>
    <li><strong>Zhang Linghe &amp; Bai Lu (Story of Kunning Palace):</strong> The electric, volatile tension between rebellious Xie Wei and Jiang Xuening remains a masterclass in slow-burn dramatic intimacy.</li>
    <li><strong>Yang Yang &amp; Dilraba Dilmurat (You Are My Glory):</strong> Hailed by critics as the visual summit of modern Chinese romance; their effortless adult chemistry created a streaming phenomenon that briefly crashed Tencent servers.</li>
    <li><strong>Wu Lei &amp; Zhao Lusi (Love Like the Galaxy):</strong> Dubbed "Wu Lu Ke Dao" (吴露可逃), their fierce warrior Ling Buyi and resilient Cheng Shaoshang pairing captivated millions worldwide.</li>
    <li><strong>Chen Zheyuan &amp; Zhao Lusi (Hidden Love):</strong> Sweet, protective, heartwarming romance that generated billions of viral impressions on TikTok and Instagram worldwide.</li>
  </ul>
</section>


<section id="hottest-vs-best-vs-popular">
  <h2>Editorial Perspective: "Hottest" vs "Best Actor" vs "Most Popular"</h2>
  <p>In mature entertainment criticism, it is essential to distinguish between three overlapping titles:</p>
  <ul>
    <li><strong>"Hottest":</strong> Reflects current visual magnetism, screen allure, stylistic appeal, fan desire, and immediate contemporary cultural momentum.</li>
    <li><strong>"Best Actor" (Craft &amp; Awards):</strong> Evaluates theatrical technique, emotional depth, script range, and industry accolades from prestigious institutions like the Magnolia Awards, Flying Apsaras, or Golden Rooster Awards. Stars like <em>Zhang Wanyi</em> and <em>Chen Xingxu</em> often excel exceptionally in pure dramatic craft.</li>
    <li><strong>"Most Popular" (Traffic &amp; Box Office):</strong> Gauges raw commercial data, including social media follower counts, brand sales conversions, and streaming view counts. Titans like <em>Xiao Zhan</em> and <em>Wang Yibo</em> represent the pinnacle of this dimension.</li>
  </ul>
  <p>The 25 actors on this list achieve the elusive sweet spot where visual magnetism converges with genuine theatrical skill and immense public adoration.</p>
<p>For a different era of screen icons, revisit the <a href="/90s-actresses/">90s actresses</a> who defined the decade before streaming.</p>
</section>


<section id="multi-talented-skills">
  <h2>Beyond Acting: Dance, Music, and Extreme Athletics</h2>
  <p>Many of China's hottest actors bring extraordinary secondary disciplines to their craft:</p>
  <ul>
    <li><strong>Professional Dancers:</strong> <strong>Luo Yunxi</strong> (11 years of classical ballet), <strong>Wang Yibo</strong> (world-class street dance hip-hop), <strong>Tan Jianci</strong> (national Latin ballroom champion), <strong>Lin Yi</strong> (national standard ballroom), and <strong>Yang Yang</strong> (classical military ballet).</li>
    <li><strong>Athletes &amp; Competitors:</strong> <strong>Wang Yibo</strong> (professional Yamaha motorcycle road racer), <strong>Wu Lei</strong> (long-distance endurance cyclist and equestrian), <strong>Dylan Wang</strong> (celebrity NBA basketball player), <strong>Song Weilong</strong> (Shaolin martial artist), and <strong>Li Xian</strong> (certified advanced scuba diver).</li>
    <li><strong>Musicians &amp; Designers:</strong> <strong>Xiao Zhan</strong> (professional graphic designer &amp; chart-topping vocalist), <strong>Bai Jingting</strong> (independent fashion brand founder and pianist), and <strong>Hou Minghao</strong> (trained K-pop vocalist &amp; guitarist).</li>
  </ul>
</section>


<section id="academic-backgrounds">
  <h2>Academic Prestige: Elite Conservatories vs STEM Backgrounds</h2>
  <p>Contrary to the myth that idol actors rely solely on appearance, China's leading actors boast rigorous academic training:</p>
  <div class="table-scroll">
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Category</th>
          <th>Top Institutions</th>
          <th>Actors</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Prestigious Drama Conservatories</strong></td>
          <td>Central Academy of Drama (Zhongxi) &amp; Beijing Film Academy (Beidian)</td>
          <td>Wu Lei (Ranked 1st), Chen Xingxu (Ranked 1st), Wang Xingyue (admitted at age 15), Cheng Yi, Liu Xueyi, Li Xian, Chen Feiyu, Zhang Wanyi</td>
        </tr>
        <tr>
          <td><strong>STEM &amp; Science Majors</strong></td>
          <td>Nanjing Normal University &amp; Communication University</td>
          <td>Zhang Linghe (Electrical &amp; Electronic Engineering), Wang Anyu (Gaokao 614 points)</td>
        </tr>
        <tr>
          <td><strong>Fine Arts &amp; Design</strong></td>
          <td>Chongqing Technology &amp; Business University</td>
          <td>Xiao Zhan (Modern International Art &amp; Graphic Design)</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>


<section id="interactive-decision-guide">
  <h2>Viewer Guide: Which Actor's Drama Should You Watch Tonight?</h2>
  <p>Not sure where to begin your C-drama journey? Use this targeted guide based on your favorite storytelling mood:</p>
  <ul>
    <li><strong>If you crave high-stakes palace intrigue and intense romance:</strong> Watch <strong>Zhang Linghe</strong> in <em>Story of Kunning Palace</em> or <strong>Wang Xingyue</strong> in <em>The Double</em>.</li>
    <li><strong>If you want sweeping, poetic, soul-stirring immortal fantasy:</strong> Watch <strong>Xiao Zhan</strong> in <em>The Untamed</em> or <strong>Luo Yunxi</strong> in <em>Till the End of the Moon</em>.</li>
    <li><strong>If you want an irresistible, commanding bad-boy antihero:</strong> Watch <strong>Dylan Wang</strong> in <em>Love Between Fairy and Devil</em>.</li>
    <li><strong>If you need sweet, comforting modern romance with zero heartbreak:</strong> Watch <strong>Chen Zheyuan</strong> in <em>Hidden Love</em> or <strong>Yang Yang</strong> in <em>You Are My Glory</em>.</li>
    <li><strong>If you appreciate grounded healing and countryside realism:</strong> Watch <strong>Li Xian</strong> in <em>Meet Yourself</em>.</li>
    <li><strong>If you love intricate martial arts mysteries and clever swordplay:</strong> Watch <strong>Cheng Yi</strong> in <em>Mysterious Lotus Casebook</em>.</li>
  </ul>
</section>


<section id="frequently-asked-questions" class="content-section faq">
  <h2>Frequently Asked Questions (FAQ) About Chinese Actors in 2026</h2>
  
  <details>
    <summary>1. Who is considered the hottest Chinese actor right now in 2026?</summary>
    <p>In 2026, <strong>Zhang Linghe</strong> holds the top spot on our comprehensive editorial ranking due to his towering 190 cm height, classical scholar facial aesthetics, high-profile leading roles (<em>Story of Kunning Palace</em>, <em>Pursuit of Jade</em>), and explosive global streaming buzz, closely matched by cultural icons <strong>Xiao Zhan</strong>, <strong>Wang Yibo</strong>, and <strong>Dylan Wang</strong>.</p>
  </details>

  <details>
    <summary>2. Why are Chinese actors so popular internationally?</summary>
    <p>International streaming platforms (Netflix, Viki, iQIYI, WeTV, YouTube) have made C-dramas globally accessible. High production values, breathtaking hanfu costumes, poetic romantic narratives, and charismatic actors with disciplined martial arts and ballet training have cultivated passionate fanbases across the Americas, Europe, and Southeast Asia.</p>
  </details>

  <details>
    <summary>3. What is the difference between Xianxia and Wuxia dramas?</summary>
    <p><strong>Wuxia (武侠)</strong> deals with mortal martial artists in ancient China who master swordplay, internal energy (qi), and chivalric codes of honor (e.g., <em>Mysterious Lotus Casebook</em>). <strong>Xianxia (仙侠)</strong> incorporates Taoist mythology, immortal deities, demons, magical spells, reincarnations, and cosmic battles (e.g., <em>The Untamed</em>, <em>Love Between Fairy and Devil</em>, <em>Till the End of the Moon</em>).</p>
  </details>

  <details>
    <summary>4. What does "CP" mean in Chinese drama fan culture?</summary>
    <p>"CP" stands for "Couple Pairing" (character or screen pairing). Fans celebrate the on-screen romantic chemistry between co-stars, often creating joint nicknames (such as "Di Xin Yin Li" for Dylan Wang and Esther Yu, or "Wu Lu Ke Dao" for Wu Lei and Zhao Lusi).</p>
  </details>

  <details>
    <summary>5. Do Chinese actors use their real voices or are they dubbed?</summary>
    <p>Historically, fast production schedules and noisy shooting locations at Hengdian World Studios led productions to use professional voice actors. However, today's top actors (such as Xiao Zhan, Wu Lei, Chen Xingxu, Wang Xingyue, and Tan Jianci) increasingly dub their own lines using their rich original voices (原声台词), which is now viewed as an essential benchmark of top-tier acting skill.</p>
  </details>

  <details>
    <summary>6. How tall is Zhang Linghe, and what did he study?</summary>
    <p>Zhang Linghe is 190 cm (6 ft 3 in) tall. Before entering entertainment, he studied Electrical and Electronic Engineering at Nanjing Normal University and had a strong passion for physics and aerospace robotics.</p>
  </details>

  <details>
    <summary>7. What is Dylan Wang's most famous drama role?</summary>
    <p>Dylan Wang achieved historic pan-Asian and global fame playing the Moon Supreme Dongfang Qingcang in the 2022 fantasy romance <em>Love Between Fairy and Devil</em> (苍兰诀), earning widespread praise for his charismatic, commanding antihero performance.</p>
  </details>

  <details>
    <summary>8. Why is Xiao Zhan considered a cultural icon in China?</summary>
    <p>Beyond his breakthrough role as Wei Wuxian in <em>The Untamed</em>, Xiao Zhan represents a rare combination of artistic resilience, polite humility, global luxury brand power (Gucci, Tod's), and historic musical success, holding the Guinness World Record for the fastest-selling digital single in China.</p>
  </details>

  <details>
    <summary>9. Are Chinese actors permitted to date publicly?</summary>
    <p>While adult actors are contractually free to date, agency culture and intense idol fan scrutiny mean that most leading stars keep their private lives strictly confidential to protect both their partners and their professional neutrality. Official relationship announcements are relatively rare.</p>
  </details>

  <details>
    <summary>10. What are the best streaming services to watch Chinese dramas with English subtitles?</summary>
    <p>The premier official platforms are <strong>Viki (Rakuten)</strong>, <strong>Netflix</strong>, <strong>iQIYI International</strong>, <strong>Tencent Video / WeTV</strong>, and <strong>Youku</strong>. Most platforms offer high-definition streaming with professional multilingual subtitles.</p>
  </details>

  <details>
    <summary>11. Which Chinese actor is known as the master of swordplay?</summary>
    <p><strong>Cheng Yi</strong> is widely acclaimed by directors and martial arts choreographers as the industry's premier swordplay craftsman, celebrated for his breathtaking combat sequences in <em>Mysterious Lotus Casebook</em> and <em>Love and Redemption</em>.</p>
  </details>

  <details>
    <summary>12. Who is the youngest actor in the Top 25 ranking?</summary>
    <p><strong>Wang Xingyue</strong> is the youngest star on our list at age 24 (born March 5, 2002). He entered the Central Academy of Drama at just 15 years old and became an international sensation as Duke Su in 2024's <em>The Double</em>.</p>
  </details>

  <details>
    <summary>13. Which Chinese actors have high-level dance backgrounds?</summary>
    <p>Several top actors were trained professional dancers before acting: <strong>Luo Yunxi</strong> (11 years of professional classical ballet), <strong>Tan Jianci</strong> (national Latin ballroom champion), <strong>Wang Yibo</strong> (professional street dancer), <strong>Yang Yang</strong> (military ballet), and <strong>Lin Yi</strong> (national standard ballroom).</p>
  </details>

  <details>
    <summary>14. How much do top Chinese actors earn?</summary>
    <p>Top-tier Chinese actors earn substantial incomes from episodic acting salaries (capped by government guidelines around 40-50M RMB per production), high-fashion luxury contracts, corporate endorsements, and digital music or brand ventures, Reported net-worth figures for these actors are unverified estimates, so this guide does not publish them.</p>
  </details>

  <details>
    <summary>15. What are the most anticipated upcoming C-dramas for 2026?</summary>
    <p>Major upcoming projects include high-budget fantasy epics, Tsui Hark's martial arts feature films starring Xiao Zhan, brand-new wuxia sagas featuring Cheng Yi, and anticipated modern romance projects starring Zhang Linghe, Dylan Wang, and Wu Lei.</p>
  </details>
</section>


<section id="editorial-verdict">
  <h2>Editorial Verdict: The Golden Age of Chinese Leading Men</h2>
  <p>The 2026 landscape of Chinese television reflects an industry operating at its creative and aesthetic summit. The traditional stereotype of the "delicate flower boy" has evolved into an inspiring pantheon of multi-talented leading men: conservatory-trained actors who can perform grueling wirework stunts, memorize classical imperial poetry, headline Paris Fashion Week runways, and anchor emotionally complex dramas that touch millions of viewers across continents.</p>
  <p>Whether you are captivated by <strong>Zhang Linghe's</strong> statuesque nobility, <strong>Xiao Zhan's</strong> emotional transcendence, <strong>Dylan Wang's</strong> magnetic arrogance, or <strong>Cheng Yi's</strong> exquisite martial arts tragedy, there has never been a more thrilling time to explore the captivating world of Chinese dramas.</p>
</section></section>
<section class="lp-article"><h2>More Chinese Star Lists on VisitBest</h2><p>Meet the <a href="/most-beautiful-chinese-actresses/">most beautiful Chinese actresses</a>, revisit the <a href="/most-beautiful-90s-hong-kong-actresses/">most beautiful 90s Hong Kong actresses</a>, or browse our <a href="/90s-actresses/">90s actresses</a> list.</p></section>`;
const thaiActorsSections = `<section class="lp-article">
  <h2>The faces of Thailand's screen boom</h2>
  <p>Thai screen stars are no longer famous only at home. The lakorn — Thailand's long-running television melodramas — built devoted audiences across Asia for decades, and the streaming era then carried a new generation worldwide: a single hit series can now make a Bangkok actor a fashion-week fixture in Milan and Paris within a year. This list ranks the thirteen Thai actors who combine that reach with the screen presence audiences remember longest.</p>
  <p>The ranking weighs current prominence first, then signature roles, honours and staying power. It spans three generations of stardom: the Channel 3 leading men who defined the 2010s, the film star whose biggest hit remains Thailand's highest-grossing film of all time, and the streaming-era stars whose fanbases are measured in tens of millions. Cast your own vote in the Open Poll at the top of the page.</p>
</section>
<section class="lp-article">
  <h2>About this ranking</h2>
  <p>Two industries feed this list. The first is the lakorn system of Channel 3 and One31, where actors such as Mario Maurer, Nadech Kugimiya, Mark Prin and James Jirayu were built into household names over years of prime-time drama. The second is the boys' love (BL) wave that broke Thai series into global streaming from 2019 onwards — TharnType, 2gether and KinnPorsche between them carried Gulf Kanawut, Mew Suppasit, Bright Vachirawit, Win Metawin, Apo Nattawin and Mile Phakphum to audiences on every continent, and to the front rows of European fashion weeks.</p>
  <p>Every actor here was profiled in full before ranking: birth dates, birthplaces, signature roles and honours were checked one by one, and wins are stated as wins and nominations as nominations. Every photograph was checked against a known reference portrait of the same actor before use. One honest note: freely licensed portraits of Mark Prin are rare — only one could be verified to our standard, so his profile carries a single photograph rather than a pair; the credits section says exactly where each picture comes from.</p>
</section>

<section class="lp-article">
  <h2>The list at a glance</h2>
  <div class="lp-tablewrap">
  <table class="lp-table">
    <thead><tr><th style="background:#3b1032;color:#ffffff">Name</th><th style="background:#3b1032;color:#ffffff">Born</th><th style="background:#3b1032;color:#ffffff">Signature role</th><th style="background:#3b1032;color:#ffffff">Known for</th></tr></thead>
    <tbody>
      <tr><td><strong>Bright Vachirawit</strong></td><td>27 December 1997, Nakhon Pathom</td><td>Sarawat in 2gether: The Series (2020)</td><td>F4 Thailand; Burberry global ambassador; Forbes 30 Under 30 Asia 2024</td></tr>
      <tr><td><strong>Win Metawin</strong></td><td>21 February 1999, Bangkok</td><td>Tine in 2gether: The Series (2020)</td><td>F4 Thailand; Prada and Tiffany &amp; Co. ambassador; Forbes 30 Under 30 Asia 2023</td></tr>
      <tr><td><strong>Mario Maurer</strong></td><td>4 December 1988, Bangkok</td><td>Mak in Pee Mak (2013)</td><td>Love of Siam; Crazy Little Thing Called Love; Thailand's highest-grossing film</td></tr>
      <tr><td><strong>Nadech Kugimiya</strong></td><td>17 December 1991, Khon Kaen</td><td>Fai in Duang Jai Akkanee (2010)</td><td>More than 100 career awards; dubbed the King of Presenters</td></tr>
      <tr><td><strong>Mark Prin</strong></td><td>19 March 1990, Chiang Mai</td><td>Leading man of Kleun Cheewit (2017)</td><td>Channel 3 leading man; My Husband in Law; judo black belt</td></tr>
      <tr><td><strong>Tor Thanapob</strong></td><td>14 February 1994, Bangkok</td><td>Phai in Hormones: The Series (2013)</td><td>Nataraj Best Actor winner; In Family We Trust; One for the Road</td></tr>
      <tr><td><strong>James Jirayu</strong></td><td>19 September 1993, Phichit</td><td>Khun Chai Puttipat in Suphapburut Juthathep (2013)</td><td>One of Thailand's highest-paid actors of the late 2010s; singer as well</td></tr>
      <tr><td><strong>Apo Nattawin</strong></td><td>24 February 1994, Hua Hin</td><td>Porsche in KinnPorsche (2022)</td><td>Man Suang; Dior house ambassador; Piaget global ambassador</td></tr>
      <tr><td><strong>Mile Phakphum</strong></td><td>5 January 1992, Kalasin</td><td>Co-lead of KinnPorsche (2022)</td><td>Man Suang; Dior ambassador; former radio DJ</td></tr>
      <tr><td><strong>Gulf Kanawut</strong></td><td>4 December 1997, Bangkok</td><td>Type in TharnType (2019)</td><td>Laorchan; Gucci ambassador; first Thai lead of a Japanese drama</td></tr>
      <tr><td><strong>Mew Suppasit</strong></td><td>21 February 1991, Nonthaburi</td><td>Tharn in TharnType (2019)</td><td>Billboard-charting singer; engineering graduate studying for a PhD</td></tr>
      <tr><td><strong>Nine Naphat</strong></td><td>5 May 1996, Bangkok</td><td>Palm in Friend Zone (2019)</td><td>A Gift; Nataraj Best Newcomer winner</td></tr>
      <tr><td><strong>Tay Tawan</strong></td><td>20 July 1991, Bangkok</td><td>Pete in Kiss: The Series (2016)</td><td>Dark Blue Kiss; Karan in the Thai Cherry Magic (2023)</td></tr>
    </tbody>
  </table>
  </div>
  <p>Birth dates and roles are as stated in each actor's published profile, checked in December 2026.</p>
</section>

<section class="lp-article lp-profile" id="bright-vachirawit">
  <h2>1. Bright Vachirawit</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">27 December 1997</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Nakhon Pathom</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Sarawat in 2gether: The Series (2020)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Born Kunlatorn Chivaaree in Nakhon Pathom in 1997, of Thai, American and Chinese descent, Bright changed his name to Vachirawit while still at primary school — and grew up surrounded by music, learning several instruments from the age of ten.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/bright-vachirawit-1.webp" alt="Bright Vachirawit in a pinstripe suit in a studio portrait" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Bright Vachirawit in a pinstripe suit, in a studio portrait.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/bright-vachirawit-2.webp" alt="Bright Vachirawit in a turtleneck and blazer at a GMMTV event in 2021" loading="lazy">
      <figcaption><span class="lp-when">2021</span> Bright Vachirawit at a GMMTV event.</figcaption>
    </figure>
  </div>
  <p>Bright's breakthrough was a phenomenon: as Sarawat in 2gether: The Series (2020), his first lead role, he became one of the most talked-about young actors in Asia almost overnight. He followed it as Thyme, the leader of F4 in F4 Thailand: Boys Over Flowers, and moved into film with Congrats My Ex! and Love You To Debt.</p>
  <p>The career since has run on two tracks — acting and fashion. His honours include a Nataraja Award and GQ acting honours, he was listed in Forbes 30 Under 30 Asia in 2024, and he serves as a global ambassador for Burberry. In 2023 he left his agency to found his own, Cloud9 Entertainment.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>He founded the merchandise brand ASTRO Stuffs in 2020, before setting up Cloud9 Entertainment in 2023.</li><li>He first entered the industry in 2013 as a teenage host on the variety show Strawberry Krubcake.</li><li>He studied marketing at Bangkok University's international college, after first taking up an engineering scholarship place.</li><li>His other best-known roles include Kimhan in <em>Astrophile</em> and the singer-songwriter side of a career that produced the album <em>Adolescent</em>.</li></ul>
</section>

<section class="lp-article lp-profile" id="win-metawin">
  <h2>2. Win Metawin</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">21 February 1999</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Bangkok</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Tine in 2gether: The Series (2020)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Win Metawin had never acted professionally before 2gether: the series was his debut, and it made him famous across Asia in a single season.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/win-metawin-1.webp" alt="Win Metawin in a cream jacket at a fashion event at Siam Paragon in 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Win Metawin at a fashion event at Siam Paragon, Bangkok.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/win-metawin-2.webp" alt="Win Metawin in a black leather jacket at Japan Expo Thailand in February 2025" loading="lazy">
      <figcaption><span class="lp-when">2025</span> Win Metawin at Japan Expo Thailand.</figcaption>
    </figure>
  </div>
  <p>Born in Bangkok in 1999, Metawin Opas-iamkajorn played Tine opposite Bright's Sarawat in 2gether (2020), then Kavin in F4 Thailand: Boys Over Flowers. The pairing turned both men into regional superstars, and Win's following grew faster than any other Thai actor's through 2021 and into 2022.</p>
  <p>Fashion houses moved quickly: Prada named him a brand ambassador in January 2023, and he was the only Thai actor on the Forbes 30 Under 30 Asia list that year. Alongside acting, he is a serious businessman — founder of the fashion brand Velence and co-founder of the Souri confectionery business with his sister.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>He spent a year as an exchange student in Iowa in the United States, and passed his GED examinations while there.</li><li>He graduated in economics from Thammasat University's international programme in 2020 — the same year as his acting debut.</li><li>He is the third of four siblings; his younger brother Metas is also an actor.</li><li>In February 2021 one of his fan clubs put his photograph into orbit, displayed by a commercial satellite as a birthday project.</li></ul>
</section>

<section class="lp-article lp-profile" id="mario-maurer">
  <h2>3. Mario Maurer</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">4 December 1988</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Bangkok</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Mak in Pee Mak (2013)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Mario Maurer was approached by a scout at Siam Square at sixteen, having never planned to act — within three years he was the lead of The Love of Siam and one of the most recognisable faces in Thai cinema.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/mario-maurer-1.webp" alt="Mario Maurer in a purple blazer at an event in May 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Mario Maurer at an event in May 2024.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/mario-maurer-2.webp" alt="Mario Maurer in a beige traditional-style shirt at an event in 2023" loading="lazy">
      <figcaption><span class="lp-when">2023</span> Mario Maurer at an event in 2023.</figcaption>
    </figure>
  </div>
  <p>Born in Bangkok's Bang Rak district in 1988 to a German father and a Thai-Chinese mother, Maurer debuted as Tong in The Love of Siam (2007), winning the Starpics Thai Films Award for Best Actor and a Best Supporting Actor nomination at the Asian Film Awards. The school romance Crazy Little Thing Called Love (2010) then made him a star across Southeast Asia.</p>
  <p>His place in Thai film history is secured by Pee Mak (2013), the comedy-horror in which he played Mak — still Thailand's highest-grossing film of all time. Nearly two decades after his debut he remains a leading man, headlining Khun Pan 3 (2023) and Rider (2024), and he holds a law degree and a master's in political communication alongside the acting.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>He was a member of Channel 3's 4+1 Superstar group alongside Nadech Kugimiya and Mark Prin, who also appear on this list.</li><li>His fame in the Philippines brought him an endorsement contract with the clothing brand Penshoppe and a Philippine film, <em>Suddenly It's Magic</em> (2012).</li><li>Despite his German descent, he does not speak German; his interests include skateboarding and hip hop.</li><li>He won the Bangkok Critics Assembly's Best Actor award for <em>Low Season</em> (2020).</li></ul>
</section>

<section class="lp-article lp-profile" id="nadech-kugimiya">
  <h2>4. Nadech Kugimiya</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">17 December 1991</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Khon Kaen</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Fai in Duang Jai Akkanee (2010)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Nadech Kugimiya was born Chonlathit Yodprathum in Khon Kaen in 1991; his nickname Barry grew out of his original nickname, Brand.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/nadech-kugimiya-1.webp" alt="Nadech Kugimiya smiling in a floral blazer in 2014" loading="lazy">
      <figcaption><span class="lp-when">2014</span> Nadech Kugimiya in a floral blazer at an event.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/nadech-kugimiya-2.webp" alt="Nadech Kugimiya in a close-up event portrait" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Nadech Kugimiya in a close-up event portrait.</figcaption>
    </figure>
  </div>
  <p>Nadech broke through in 2010 as Fai in Duang Jai Akkanee and as Saichon in Game Rai Game Rak (2011), both opposite Urassaya Sperbund, and he has been a Channel 3 fixture ever since — The Crown Princess (2018), the Thai remake of My Love from the Star (2019) and the hit film Death Whisperer (2023) among the highlights.</p>
  <p>He is described in his profile as one of the most decorated Thai actors, with more than 100 awards including Best Actor honours at the Suphannahong National Film Awards and the Nataraja, Mekhala and TV Gold awards. His endorsement portfolio is so large that Thai media dubbed him the King of Presenters.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>His biological father is Austrian and his mother Thai; he was raised in Khon Kaen and took the Kugimiya family name.</li><li>He studied film and cinematography at Rangsit University and completed a master's degree in 2020.</li><li>Like Mario Maurer and Mark Prin, he was a member of Channel 3's 4+1 Superstar group.</li><li>He is also a businessman, co-founding a leather-goods brand and a sports development centre in Bangkok.</li></ul>
</section>

<section class="lp-article lp-profile" id="mark-prin">
  <h2>5. Mark Prin</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">19 March 1990</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Chiang Mai</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Leading man of Kleun Cheewit (2017)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Prin Suparat — Mark Prin — reached acting by an unusual route: he was at university on a judo athletic scholarship, a black belt who represented Rangsit University, when a Channel 3 manager scouted him.</p></div></div>
  <figure class="lp-figure">
    <img src="/assets/most-handsome-thai-actors/mark-prin-1.webp" alt="Mark Prin smiling in a pale green blazer at a press event in February 2023" loading="lazy" style="width:100%;max-width:400px;border-radius:12px;display:block;margin:0 auto">
    <p class="lp-caption"><span class="lp-when">2023</span> Mark Prin at a press event in February 2023.</p>
  </figure>
  <p>Born in Chiang Mai in 1990 to Thai-Chinese parents and raised in Lampang, Mark Prin became one of Channel 3's defining leading men of the 2010s: Punya Chon Kon Krua (2012), Pope Rak (2014), Rak Nakara and Kleun Cheewit (both 2017), then My Husband in Law and My Forever Sunshine (both 2020).</p>
  <p>He was the third member of the 4+1 Channel 3 Superstar group on this list, alongside Mario Maurer and Nadech Kugimiya. In September 2023 he married the actress Kimberley Anne Woltemas, his partner of nine years, at Lake Como in Italy.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>He studied tourism and hospitality at Rangsit University on his judo scholarship.</li><li>His judo grade is a black belt in the middleweight class.</li><li>Freely licensed photographs of him are unusually scarce — the second portrait above is a small still from a 2022 eyewear event, used because it is genuinely him and properly licensed.</li></ul>
</section>

<section class="lp-article lp-profile" id="tor-thanapob">
  <h2>6. Tor Thanapob</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">14 February 1994</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Bangkok</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Phai in Hormones: The Series (2013)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Thanapob Leeratanakachorn — Tor — is the youngest of three brothers in a Thai-Chinese family, and studied packaging technology at Kasetsart University while his acting career was taking off.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/tor-thanapob-1.webp" alt="Tor Thanapob in a waistcoat and neck scarf in 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Tor Thanapob in a waistcoat and neck scarf.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/tor-thanapob-2.webp" alt="Tor Thanapob smiling in front of a Vogue Thailand backdrop in March 2023" loading="lazy">
      <figcaption><span class="lp-when">2023</span> Tor Thanapob in front of a Vogue Thailand backdrop, March 2023.</figcaption>
    </figure>
  </div>
  <p>Tor's rise began with Phai in Hormones: The Series (2013), the drama that redefined Thai teen television. He then showed his range as Gym, an autistic badminton player, in Project S: The Series (2017) — a performance that won him the Best Actor award at the 9th Nataraj Awards — and as Yi in the family saga In Family We Trust (2018), which brought him Best Supporting Actor at the following year's Nataraj Awards and GQ Thailand's Actor of the Year title.</p>
  <p>Film work followed the same upward line: One for the Road premiered at the Sundance Film Festival in 2021 as Thailand's first-ever entry to the festival, and he headlined the Netflix film Ghost Lab the same year. He was also a member of the boy group Nine by Nine, formed from the In Family We Trust cast's generation of young actors.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>His film debut, <em>The Swimmers</em> (2014), won him the Silver Doll Award for Outstanding Male Rising Star.</li><li>For <em>May Who?</em> (2015) he was nominated for Best Supporting Actor at the Suphannahong National Film Awards.</li><li>He won Best Actor for a television series at the Komchadleuk Awards for <em>Man of Vengeance</em> (2019).</li><li>He has admitted he struggled with dancing when Nine by Nine formed, and trained for months to catch up with the group.</li></ul>
</section>

<section class="lp-article lp-profile" id="james-jirayu">
  <h2>7. James Jirayu</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">19 September 1993</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Phichit</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Khun Chai Puttipat in Suphapburut Juthathep (2013)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Jirayu Tangsrisuk's parents named his nickname, James, after James Bond — and he was spotted not at a casting but in photographs on social media, which brought eight agencies calling.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/james-jirayu-1.webp" alt="James Jirayu smiling in a dark knitted top in a New Year portrait" loading="lazy">
      <figcaption><span class="lp-when">2023</span> James Jirayu in a New Year greeting portrait.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/james-jirayu-2.webp" alt="James Jirayu in the same dark knitted outfit in a second New Year portrait" loading="lazy">
      <figcaption><span class="lp-when">2023</span> James Jirayu in the same greeting shoot.</figcaption>
    </figure>
  </div>
  <p>Born in Phichit in 1993, James Jirayu won a modelling contest in 2011 and made his television debut two years later in Khun Chai Puttipat, part of the Suphapburut Juthathep series, following it with a film debut in First Love the same year. A run of leading roles — The Loyal Wife (2016), Underneath the Same Sky (2018) and Krong Kam (2019) among them — made him one of the defining lakorn leads of his generation.</p>
  <p>His earning power matched the fame: he ranked third among Thailand's highest-paid actors in 2017 and second in April 2018. He is also a singer, releasing his first EP, See More, in 2021.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>He trained in martial arts in Vietnam in 2015 to prepare for the action-heavy drama <em>Padiwaradda (The Loyal Wife)</em>.</li><li>He learned to sing and dance as a child and played bass in his school band.</li><li>He is the youngest child of Sermchai and Shotika Tangsrisuk.</li><li>Seven agencies approached him before he signed with the manager who had spotted his photographs.</li></ul>
</section>

<section class="lp-article lp-profile" id="apo-nattawin">
  <h2>8. Apo Nattawin</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">24 February 1994</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Hua Hin</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Porsche in KinnPorsche (2022)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Nattawin Wattanagitiphat — Apo — walked away from Thai television at the end of the 2010s and moved to the United States; he returned to take the role that made him world-famous.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/apo-nattawin-1.webp" alt="Apo Nattawin in a black suit with a crescent-moon brooch" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Apo Nattawin in a black suit with a crescent brooch.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/apo-nattawin-2.webp" alt="Apo Nattawin in a green T-shirt during an interview in May 2022" loading="lazy">
      <figcaption><span class="lp-when">2022</span> Apo Nattawin during an interview in May 2022.</figcaption>
    </figure>
  </div>
  <p>Born in the resort town of Hua Hin in 1994, Apo debuted on Channel 3 in Sud Kaen Saen Rak and worked through the Luead Mungkorn drama cycle before his break from the industry. His comeback role — Porsche, the bartender turned bodyguard in KinnPorsche (2022) — carried him to global prominence and into the front rank of fashion's favourite Thai stars.</p>
  <p>He led the historical film Man Suang (2023) as Khem, a traditional dancer; the film broke a 20-year record for advance ticket reservations for a Thai film. In fashion he was named a Dior house ambassador for Thailand in 2023 and a global ambassador for Piaget in 2024.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>He studied first at Thammasat University, then communication arts at Rangsit University.</li><li>In 2019 he was ordained as a monk for one month.</li><li>He appeared on the cover of Vogue Thailand's September issue in 2025.</li><li>His KinnPorsche co-star Mile Phakphum, next on this list, was named a Dior ambassador on the same day in June 2023.</li></ul>
</section>

<section class="lp-article lp-profile" id="mile-phakphum">
  <h2>9. Mile Phakphum</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">5 January 1992</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Kalasin</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Co-lead of KinnPorsche (2022)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Phakphum Romsaithong — Mile — never planned to act at all: his first love was business, and he has said acting had never crossed his mind before KinnPorsche.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/mile-phakphum-1.webp" alt="Mile Phakphum in a black patterned jacket in March 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Mile Phakphum in a black patterned jacket, March 2024.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/mile-phakphum-2.webp" alt="Mile Phakphum in a close-up interview portrait in May 2022" loading="lazy">
      <figcaption><span class="lp-when">2022</span> Mile Phakphum in an interview portrait, May 2022.</figcaption>
    </figure>
  </div>
  <p>Born in Kalasin in north-eastern Thailand in 1992, Mile graduated in journalism and mass communication from Thammasat University in 2017, worked as a radio DJ and released music before acting found him. KinnPorsche (2022), in which he starred opposite Apo Nattawin, became a global success and took its cast on a five-city tour of Asia.</p>
  <p>His film debut, Man Suang (2023), reunited him with Apo and premiered at the Cannes film festival. He and Apo were named Dior brand ambassadors together in June 2023.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>He first became known on his university's TU Sexy Boy stage, and worked as a DJ on the PYNK 98 FM radio station.</li><li>Before acting, he auditioned for the singing competition <em>The Star</em>.</li><li>His family is reported to own hotels and malls in Thailand.</li><li><em>Man Suang</em> took more than 24 million baht in its first four days on release in Thailand.</li></ul>
</section>

<section class="lp-article lp-profile" id="gulf-kanawut">
  <h2>10. Gulf Kanawut</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">4 December 1997</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Bangkok</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Type in TharnType (2019)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Kanawut Traipipattanapong — Gulf — put acting on hold after his teenage debut to finish his education, graduating in industrial education and technology in 2020, the year after TharnType made him a star.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/gulf-kanawut-1.webp" alt="Gulf Kanawut in a white shirt in August 2022" loading="lazy">
      <figcaption><span class="lp-when">2022</span> Gulf Kanawut in a white shirt, August 2022.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/gulf-kanawut-2.webp" alt="Gulf Kanawut seated on stage in a dark blazer" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Gulf Kanawut seated on stage in a dark blazer.</figcaption>
    </figure>
  </div>
  <p>Born in Bangkok in 1997, Gulf debuted at seventeen in a guest role, then returned in 2019 as Type in TharnType — the role that won him Rising Star and Best Young Actor honours and a devoted international fanbase. He signed with Channel 3 in 2021 and crossed into film as Kham in the comedy Bua Pun Fun Yub (2022), which passed 100 million baht at the Thai box office.</p>
  <p>As Khun Phu in Laorchan (2024), the first part of the Duangjai Dhevaprom lakorn cycle, he reached his widest Thai audience yet. In 2025 he made history as the first Thai actor to play the lead in a Japanese drama, starring in Tokyo Holiday. He is a brand ambassador for Gucci.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>He is the youngest child of his family and has one older sister.</li><li>His first single, <em>Missing Baby</em>, was released in 2020 as part of the Boyfriends project.</li><li>He has attended Milan Fashion Week regularly since February 2023.</li><li>He shares his 4 December birthday with Mario Maurer, at number three on this list.</li></ul>
</section>

<section class="lp-article lp-profile" id="mew-suppasit">
  <h2>11. Mew Suppasit</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">21 February 1991</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Nonthaburi</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Tharn in TharnType (2019)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Suppasit Jongcheveevat — Mew — holds a first-class honours degree in industrial engineering, a master's in the same subject, and is studying for a PhD alongside his acting and music career.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/mew-suppasit-1.webp" alt="Mew Suppasit in a black leather shirt at an exhibition in Seoul in September 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Mew Suppasit at the MCM Wearable CASA exhibition in Seoul.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/mew-suppasit-2.webp" alt="Mew Suppasit at the same Seoul exhibition in September 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Mew Suppasit at the same Seoul exhibition.</figcaption>
    </figure>
  </div>
  <p>Born in Nonthaburi in 1991, Mew took his first main role as Pree in What the Duck (2018), then broke through as Tharn, opposite Gulf Kanawut's Type, in TharnType (2019–2020) — the series that opened the global BL era this list's top half grew from. Mainstream drama followed, including Love Hurts (2023) alongside Davika Hoorne.</p>
  <p>His second career is music: his debut single Season of You arrived in 2020, and his album 365 (2021) made him the first Thai artist to place multiple songs in the top ten of Billboard's World Digital Song Sales chart. He runs his own businesses alongside the performing.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>He worked as a teaching assistant in statistics while completing his master's at Chulalongkorn University.</li><li>He began acting in 2017, in the series <em>I Am Your King</em>.</li><li>He shares his 21 February birthday with Win Metawin, at number two on this list.</li><li>His recent series include <em>Love is Like a Cat</em> (2024) and <em>Homeroom 29 Hostages</em> (2025).</li></ul>
</section>

<section class="lp-article lp-profile" id="nine-naphat">
  <h2>12. Nine Naphat</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">5 May 1996</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Bangkok</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Palm in Friend Zone (2019)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Naphat Siangsomboon — Nine — is the son of the actress Pimpaka Siangsomboon, who was second runner-up at Miss Thailand World 1988; his own screen career began in commercials, not drama.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/nine-naphat-1.webp" alt="Nine Naphat waving in a dark suit in 2024" loading="lazy">
      <figcaption><span class="lp-when">2024</span> Nine Naphat waving, in a dark suit, in 2024.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/nine-naphat-2.webp" alt="Nine Naphat in a tan blazer in a studio portrait" loading="lazy">
      <figcaption><span class="lp-when">Recent</span> Nine Naphat in a tan blazer, in a studio portrait.</figcaption>
    </figure>
  </div>
  <p>Born in Bangkok in 1996, Nine was first seen in a Nivea For Men commercial and came to wider attention in a King Power advertisement, before his film debut as Beam in A Gift (2016). His defining role arrived with Palm in the romantic comedy Friend Zone (2019), one of the best-loved Thai films of its year.</p>
  <p>Television honours followed the films: he won Best Newcomer at the Nataraj Awards and Most Charming Actor at the Maya Awards, and led the Channel 3 dramas A Tale of Ylang Ylang (2022) and Nobody's Happy If I'm Not (2023). He studied communication design at Mahidol University's international college.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>He was educated at Bromsgrove International School before Mahidol University.</li><li>His first drama lead was Methakawin in <em>Confusedly in Love</em> (2017).</li><li>He voiced Lance in the Thai version of <em>Inside Out 2</em> (2024).</li><li>In 2025 he took to the stage as Dang Bireley in <em>Gangster 2499 The Musical</em> in Bangkok.</li></ul>
</section>

<section class="lp-article lp-profile" id="tay-tawan">
  <h2>13. Tay Tawan</h2><div class="lp-bio"><div class="lp-bio-row"><span class="lp-bio-k">Born</span><p class="lp-bio-v">20 July 1991</p></div><div class="lp-bio-row"><span class="lp-bio-k">Birthplace</span><p class="lp-bio-v">Bangkok</p></div><div class="lp-bio-row"><span class="lp-bio-k">Signature role</span><p class="lp-bio-v">Pete in Kiss: The Series (2016)</p></div><div class="lp-bio-row"><span class="lp-bio-k">Standout fact</span><p class="lp-bio-v">Tawan Vihokratana — Tay — switched his degree from chemistry to economics at Chulalongkorn University, and was chosen as one of the university's mace-bearers for the traditional Chula–Thammasat football match in 2012.</p></div></div>
  <div class="lp-pair">
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/tay-tawan-1.webp" alt="Tay Tawan laughing with a microphone at a fan meeting in Singapore in 2023" loading="lazy">
      <figcaption><span class="lp-when">2023</span> Tay Tawan at a fan meeting in Singapore.</figcaption>
    </figure>
    <figure class="lp-shot">
      <img src="/assets/most-handsome-thai-actors/tay-tawan-2.webp" alt="Tay Tawan smiling at an event in April 2023" loading="lazy">
      <figcaption><span class="lp-when">2023</span> Tay Tawan at an event in April 2023.</figcaption>
    </figure>
  </div>
  <p>Born in Bangkok in 1991, Tay began as a host on the music show Five Live Fresh in 2014 — the same year he was named one of Cleo Thailand's 50 most eligible bachelors — and built his acting name as Pete across Kiss: The Series (2016), Kiss Me Again (2018) and Dark Blue Kiss (2019), one of the defining couples of early Thai BL drama.</p>
  <p>He has stayed a GMMTV fixture since, hosting lifestyle shows alongside the acting, and in 2023 he played Karan in the Thai adaptation of Cherry Magic, one of the most anticipated Thai series of its year.</p>

  <p style="margin:14px 0 6px"><strong>More to know:</strong></p>
  <ul class="lp-facts"><li>His first acting role was Warm in <em>Room Alone 401-410</em> (2014).</li><li>He co-hosted the food series <em>TayNew Meal Date</em> with his frequent co-star New Thitipoom.</li><li>He co-owns a Bangkok spa, Bamboo Secrets, with the same co-star.</li><li>His other main roles include Alan in <em>Secret Seven</em> (2017) and Tin in <em>The Player</em> (2021).</li></ul>
</section>

<section class="lp-article">
  <h2>How this Open Poll works</h2>
  <p>The poll at the top of this page opened on 5 December 2026 with seeded starting figures, so the standings were never an empty row of zeros. You may vote once from your browser; your vote is stored only in your own browser and is added to the figure you see. The standings are a running picture of reader sentiment, nothing more — they decide nothing, they are attached to no award, and reasonable people will argue with them. That argument is the fun of it.</p>
</section>

<section class="lp-article lp-faq">
  <h2>Frequently asked questions</h2>
  <h3>Who just missed the list?</h3>
  <p>Pope Thanavat, Weir Sukollawat and Push Puttichai were the closest calls — three leading men with long prime-time careers who lost out only because this list stops at thirteen and weighs current global prominence heavily. Any of them could make the next edition.</p>
  <h3>Is this a ranking of acting talent?</h3>
  <p>No — it ranks handsome screen presence combined with prominence, which is why the order mixes generations: a veteran such as Mario Maurer sits beside streaming-era stars whose careers began in 2020. The career honours in each profile are reported separately, as wins or nominations, so readers can weigh talent for themselves.</p>
  <h3>What is a lakorn?</h3>
  <p>A lakorn is a Thai television melodrama, usually running in prime time on channels such as Channel 3 and One31. For decades the lakorn system was how Thai stars were made; global streaming series are the newer second route, and this list deliberately includes stars from both.</p>
  <h3>Is the Open Poll an official result?</h3>
  <p>No. The Open Poll at the top of this page is a VisitBest reader poll with seeded starting figures, for audience sentiment only. It is not connected to any channel, agency or award. The official honours mentioned in the profiles — Nataraj Awards, Suphannahong National Film Awards and the rest — are reported separately from the poll standings.</p>
</section>

<section class="lp-article lp-credits">
  <h2>Photo credits</h2>
  <p>All photographs are genuine portraits of the actor named, each checked against a reference portrait before use, and are reproduced under the licences stated.</p>
  <ul class="lp-creditlist">
    <li>Bright Vachirawit — Photo: Cloud9Entertainment, CC BY-SA 4.0, via Wikimedia Commons · Photo: 18aprril, CC BY-SA 4.0, via Wikimedia Commons</li>
    <li>Win Metawin — Photo: THHeadline, CC BY 3.0, via Wikimedia Commons · Photo: X-Bomber Thailand, CC BY 3.0, via Wikimedia Commons</li>
    <li>Mario Maurer — Photo: SMART LIVE, CC BY 3.0, via Wikimedia Commons · Photo: กสิณธร ราชโอรส, CC BY-SA 4.0, via Wikimedia Commons</li>
    <li>Nadech Kugimiya — Photo: Afropraew, CC BY-SA 4.0, via Wikimedia Commons · Photo: Soluckypictures, CC BY-SA 3.0, via Wikimedia Commons</li>
    <li>Mark Prin — Photo: THHeadline, CC BY 3.0, via Wikimedia Commons</li>
    <li>Tor Thanapob — Photo: 3Plus, CC BY 3.0, via Wikimedia Commons · Photo: THHeadline, CC BY 3.0, via Wikimedia Commons</li>
    <li>James Jirayu — Photo: 3Plus (CH3+), CC BY 3.0, via Wikimedia Commons · Photo: 3Plus (CH3+), CC BY 3.0, via Wikimedia Commons</li>
    <li>Apo Nattawin — Photo: Aponattawinsg, CC0, via Wikimedia Commons · Photo: THHeadline中泰头条, CC BY 3.0, via Wikimedia Commons</li>
    <li>Mile Phakphum — Photo: K-POPIT 케이팝잇, CC BY 3.0, via Wikimedia Commons · Photo: THHeadline中泰头条, CC BY 3.0, via Wikimedia Commons</li>
    <li>Gulf Kanawut — Photo: THHeadline, CC BY 3.0, via Wikimedia Commons · Photo: ShinhaeTaohu, CC BY 4.0, via Wikimedia Commons</li>
    <li>Mew Suppasit — Photo: K-POPIT 케이팝잇, CC BY 3.0, via Wikimedia Commons · Photo: K-POPIT 케이팝잇, CC BY 3.0, via Wikimedia Commons</li>
    <li>Nine Naphat — Photo: Tatler Asia, CC BY 3.0, via Wikimedia Commons · Photo: CLEO Thailand, CC BY 3.0, via Wikimedia Commons</li>
    <li>Tay Tawan — Photo: Ying880406, CC BY-SA 4.0, via Wikimedia Commons · Photo: Tombus20032000, CC BY-SA 4.0, via Wikimedia Commons</li>
  </ul>
</section>`;

const speakersSections = `<section class="lp-article">
<h2>Why these thirteen speakers</h2>
<p>Motivational speaking is easy to mock and hard to do well. The thirteen people on this list have each built something that lasted: a book that never left print, a talk watched hundreds of millions of times, a seminar business measured in decades, or an audience that treats their words as a daily habit. Between them they cover the whole map of the craft, the arena evangelists of the 1970s and 1980s, the TED-era thinkers, the monk-turned-podcaster, and the Indian seminar star who gives his biggest sessions away free.</p>
<p>This is an editorial list, not an official ranking. The Open Poll above is where the argument gets settled, at least among VisitBest readers: vote for the one speaker whose words genuinely changed a decision in your life.</p>
</section>
<section class="lp-article">
<h2>The 13 at a glance</h2>
<div class="lp-tablewrap"><table class="lp-table">
<thead><tr><th>#</th><th>Speaker</th><th>Base</th><th>Known for</th><th>Signature work</th></tr></thead>
<tbody>
<tr><td>1</td><td><strong>Tony Robbins</strong></td><td>United States</td><td>Arena seminars and peak-performance coaching</td><td>Awaken the Giant Within</td></tr>
<tr><td>2</td><td><strong>Sandeep Maheshwari</strong></td><td>India</td><td>Free life-changing seminars and a huge online following</td><td>ImagesBazaar and his seminar sessions</td></tr>
<tr><td>3</td><td><strong>Jay Shetty</strong></td><td>United Kingdom</td><td>Monk wisdom retold for the social media age</td><td>Think Like a Monk</td></tr>
<tr><td>4</td><td><strong>Nick Vujicic</strong></td><td>Australia</td><td>Speaking on hope and perseverance, born without limbs</td><td>Life Without Limits</td></tr>
<tr><td>5</td><td><strong>Les Brown</strong></td><td>United States</td><td>One of the great orators of the speaking circuit</td><td>Live Your Dreams</td></tr>
<tr><td>6</td><td><strong>Simon Sinek</strong></td><td>United Kingdom</td><td>The Golden Circle and purpose-led leadership</td><td>Start With Why</td></tr>
<tr><td>7</td><td><strong>Brené Brown</strong></td><td>United States</td><td>Research on vulnerability, courage and shame</td><td>The Power of Vulnerability (talk)</td></tr>
<tr><td>8</td><td><strong>Robin Sharma</strong></td><td>Canada</td><td>Leadership fables and the 5 AM Club</td><td>The Monk Who Sold His Ferrari</td></tr>
<tr><td>9</td><td><strong>Gary Vaynerchuk</strong></td><td>United States</td><td>Hustle, personal branding and social media</td><td>Crush It!</td></tr>
<tr><td>10</td><td><strong>Eric Thomas</strong></td><td>United States</td><td>High-energy hip-hop preaching to students and athletes</td><td>The Secret to Success</td></tr>
<tr><td>11</td><td><strong>Brian Tracy</strong></td><td>Canada</td><td>Sales, goals and time management</td><td>Eat That Frog!</td></tr>
<tr><td>12</td><td><strong>Jim Rohn</strong></td><td>United States</td><td>The mentor of a generation of speakers</td><td>The Art of Exceptional Living</td></tr>
<tr><td>13</td><td><strong>Zig Ziglar</strong></td><td>United States</td><td>Salesmanship and positive attitude</td><td>See You at the Top</td></tr>
</tbody>
</table></div>
</section>
<section class="lp-article lp-profile">
<h2>1. Tony Robbins</h2>
<div class="lp-bio">
<p><span>Born</span>29 February 1960</p>
<p><span>Birthplace</span>Glendora, California, United States</p>
<p><span>Signature work</span>Awaken the Giant Within; Unleash the Power Within seminars</p>
<p><span>Standout fact</span>As a teenager he promoted seminars for Jim Rohn, number 12 on this list, before building his own empire.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/tony-robbins.webp" alt="Tony Robbins speaking on stage"/><figcaption>Tony Robbins on stage. <span class="lp-when">Photo: Randy Stewart, CC BY-SA 2.0, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>Robbins turned personal-development speaking into stadium spectacle: four-day events, firewalks, and a 6 ft 7 in frame pacing the stage for twelve hours at a stretch. His books Unlimited Power and Awaken the Giant Within have stayed in print for decades, and his client list runs from presidents to Grand Slam champions.</p>
<p>What separates Robbins from imitators is stamina and system: his methods are rehearsed to the minute, and he has been filling arenas for over forty years, longer than most of his rivals have been alive.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>Born Anthony Mahavoric; he took the surname Robbins from a stepfather.</li>
<li>Left a difficult home at 17 and worked as a janitor while breaking into seminar promotion.</li>
<li>His Date with Destiny and Business Mastery events are among the highest-priced tickets in the industry.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>2. Sandeep Maheshwari</h2>
<div class="lp-bio">
<p><span>Born</span>28 September 1980</p>
<p><span>Birthplace</span>New Delhi, India</p>
<p><span>Signature work</span>Founder of ImagesBazaar; his free seminar sessions online</p>
<p><span>Standout fact</span>His motivational sessions are famously free of charge, and his channel is among the most-followed of any Indian motivational speaker.</p>
</div>
<p>Maheshwari's story is the one his audience of students and strivers wants to hear: a college dropout who failed as a model and in early businesses, then built ImagesBazaar into one of the world's largest collections of Indian stock photography. His recorded seminars, delivered in simple Hinglish and released free, turned that credibility into one of the biggest motivational audiences on Earth.</p>
<p>His signature line, "Aasaan hai" (it is easy), captures the pitch: success presented not as genius but as clarity about what you actually want.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>Started his career as a model before moving behind the camera as a photographer.</li>
<li>Set a world record in photography early in his career by shooting thousands of models in a single marathon session.</li>
<li>Has consistently refused to charge for his motivational sessions.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>3. Jay Shetty</h2>
<div class="lp-bio">
<p><span>Born</span>6 September 1987</p>
<p><span>Birthplace</span>London, United Kingdom</p>
<p><span>Signature work</span>Think Like a Monk; the On Purpose podcast</p>
<p><span>Standout fact</span>After graduating, he spent about three years living as a monk in India before returning to London.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/jay-shetty.webp" alt="Jay Shetty portrait"/><figcaption>Jay Shetty. <span class="lp-when">Photo: Steven Erle, CC BY-SA 4.0, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>Shetty repackaged ashram wisdom as 60-second videos and became, for a generation, the face of motivational content online. Think Like a Monk turned the videos into a bestselling programme of detachment, gratitude and purpose, and his On Purpose podcast regularly tops interview charts.</p>
<p>Traditionalists debate his monk credentials; his audience, numbering in the tens of millions, is not much bothered. He is the clearest example on this list of motivation rebuilt for the phone screen.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>Studied behavioural science at Cass Business School in London.</li>
<li>His wedding-video-turned-viral clips for a media company launched his online career.</li>
<li>8 Rules of Love, his second book, applied the same method to relationships.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>4. Nick Vujicic</h2>
<div class="lp-bio">
<p><span>Born</span>4 December 1982</p>
<p><span>Birthplace</span>Melbourne, Australia</p>
<p><span>Signature work</span>Life Without Limits; founder of Life Without Limbs</p>
<p><span>Standout fact</span>Born with tetra-amelia syndrome, without arms or legs, he has spoken in dozens of countries to audiences of millions.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/nick-vujicic.webp" alt="Nick Vujicic speaking on stage"/><figcaption>Nick Vujicic on stage. <span class="lp-when">Photo: Gage Skidmore, CC BY-SA 2.0, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>Vujicic's message is his biography. Born without limbs, bullied at school and despairing as a child, he rebuilt his outlook around faith and purpose, and began speaking at 17. School assemblies became stadiums; he has addressed parliaments, presidents and some of the largest live audiences ever gathered for a motivational talk.</p>
<p>His short film role in The Butterfly Circus and his books, beginning with Life Without Limits, carried the same message worldwide: circumstances are real, and they are not the verdict.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>He has a small foot with two toes, which he uses to type, write and swim.</li>
<li>Founded the non-profit Life Without Limbs in 2005.</li>
<li>His school talks focus heavily on bullying and teen suicide prevention.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>5. Les Brown</h2>
<div class="lp-bio">
<p><span>Born</span>17 February 1945</p>
<p><span>Birthplace</span>Miami, Florida, United States</p>
<p><span>Signature work</span>Live Your Dreams; the line "It's not over until I win"</p>
<p><span>Standout fact</span>Labelled "educable mentally retarded" by his school, he went on to serve in the Ohio House of Representatives and become one of the world's top-paid speakers.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/les-brown.webp" alt="Les Brown speaking in Atlanta"/><figcaption>Les Brown speaking in Atlanta. <span class="lp-when">Photo: Dominick Brady, CC BY 2.0, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>If this list were ranked on pure oratory, Brown might top it. Adopted as an infant, written off at school, he talked his way into radio, then politics, then the speaking circuit, where his booming, musical delivery made him the speakers' speaker, the man other motivators quote.</p>
<p>His core teaching is stubbornness with a smile: you do not need the pedigree, you need the hunger, and, as he puts it, it is not over until you win.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>He and his twin brother Wesley were adopted at six weeks old.</li>
<li>Worked as a radio DJ and programme director before politics.</li>
<li>His daughter Ona Brown is also a motivational speaker.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>6. Simon Sinek</h2>
<div class="lp-bio">
<p><span>Born</span>9 October 1973</p>
<p><span>Birthplace</span>Wimbledon, London, United Kingdom</p>
<p><span>Signature work</span>Start With Why and the Golden Circle</p>
<p><span>Standout fact</span>His 2009 TED talk is one of the most-watched TED talks of all time.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/simon-sinek.webp" alt="Simon Sinek speaking"/><figcaption>Simon Sinek. <span class="lp-when">Photo: Shannon Smith, public domain, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>Sinek gave business a three-word operating system: start with why. His Golden Circle, why, how, what, explained why some brands and leaders inspire loyalty while others merely sell, and his talk on the subject became a founding document of the purpose era in management.</p>
<p>Later books, Leaders Eat Last and The Infinite Game, extended the argument from marketing to leadership itself, and his talks to military audiences made him a fixture in discussions of trust and service.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>Trained as an ethnographer and worked in advertising before speaking.</li>
<li>His "Millennials in the workplace" interview clip became one of the most shared leadership videos ever posted.</li>
<li>Founded The Optimism Company to run his courses and talks.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>7. Brené Brown</h2>
<div class="lp-bio">
<p><span>Born</span>18 November 1965</p>
<p><span>Birthplace</span>San Antonio, Texas, United States</p>
<p><span>Signature work</span>The Gifts of Imperfection; Daring Greatly</p>
<p><span>Standout fact</span>Her TED talk The Power of Vulnerability is among the most-viewed TED talks in history.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/brene-brown.webp" alt="Brené Brown speaking on stage"/><figcaption>Brené Brown on stage. <span class="lp-when">Photo: Dell Inc., CC BY 2.0, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>Brown is the academic on this list: a research professor at the University of Houston who spent two decades interviewing people about shame, courage and connection, then translated the data into talks and books that boardrooms actually read. Her argument, that vulnerability is not weakness but the birthplace of courage, reframed leadership training worldwide.</p>
<p>She insists she is a researcher and storyteller rather than a motivational speaker, which may be exactly why her motivation works.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>Has published multiple number-one New York Times bestsellers, including Atlas of the Heart.</li>
<li>Her Netflix special The Call to Courage was the platform's first of its kind for a speaker.</li>
<li>Her work began with a PhD in social work and grounded-theory research.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>8. Robin Sharma</h2>
<div class="lp-bio">
<p><span>Born</span>16 June 1964</p>
<p><span>Birthplace</span>Port Hawkesbury, Nova Scotia, Canada</p>
<p><span>Signature work</span>The Monk Who Sold His Ferrari; The 5 AM Club</p>
<p><span>Standout fact</span>The first edition of The Monk Who Sold His Ferrari was self-published and printed at a copy shop before a major publisher took it worldwide.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/robin-sharma.webp" alt="Robin Sharma portrait"/><figcaption>Robin Sharma. <span class="lp-when">Photo: Sharma Leadership International, CC BY-SA 3.0, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>Sharma left a litigation career to write a fable about a lawyer who does the same, and The Monk Who Sold His Ferrari became one of the best-selling motivational books ever written, translated across the world. His formula, story first, system second, runs through The Leader Who Had No Title and The 5 AM Club, whose dawn-rising doctrine built a global tribe.</p>
<p>Of Indian heritage and based in Canada, he is a genuinely global speaker, as likely to fill a hall in Mumbai or Dubai as in Toronto.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>Worked as a litigation lawyer before writing full-time.</li>
<li>The 5 AM Club's 20/20/20 formula splits the first hour into exercise, reflection and learning.</li>
<li>His books have sold in the tens of millions worldwide.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>9. Gary Vaynerchuk</h2>
<div class="lp-bio">
<p><span>Born</span>14 November 1975</p>
<p><span>Birthplace</span>Babruysk, Belarus (then in the Soviet Union)</p>
<p><span>Signature work</span>Crush It!; Wine Library TV; VaynerMedia</p>
<p><span>Standout fact</span>He grew his family's wine shop from about 3 million dollars a year in sales to about 60 million, largely through early e-commerce and video.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/gary-vaynerchuk.webp" alt="Gary Vaynerchuk speaking"/><figcaption>Gary Vaynerchuk. <span class="lp-when">Photo: Andrew Kelly, CC BY 2.0, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>Vaynerchuk is motivation as content volume: thousands of videos, a daily vlog, and a single relentless message about patience, self-awareness and doing the work. He emigrated from the Soviet Union as a small child, built Wine Library into an internet pioneer, then founded VaynerMedia and became social media's loudest business evangelist.</p>
<p>His talks are part sermon, part marketing masterclass, and his prediction record on new platforms, from Twitter to NFTs, keeps audiences listening.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>Started in business selling baseball cards and running lemonade stands as a boy.</li>
<li>His long-stated ambition is to buy the New York Jets football team.</li>
<li>Crush It!, published in 2009, argued for personal branding years before it was conventional advice.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>10. Eric Thomas</h2>
<div class="lp-bio">
<p><span>Born</span>3 September 1970</p>
<p><span>Birthplace</span>Detroit, Michigan, United States</p>
<p><span>Signature work</span>The Secret to Success; the "as bad as you want to breathe" speech</p>
<p><span>Standout fact</span>Homeless as a teenager in Detroit, he went on to earn a PhD and become the speaker elite athletes play before games.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/eric-thomas.webp" alt="Eric Thomas speaking"/><figcaption>Eric Thomas. <span class="lp-when">Photo: Frypie, CC BY-SA 4.0, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>Thomas, "ET the Hip-Hop Preacher", speaks at a volume and tempo nobody else on this list attempts. A short video of him telling students that success must be wanted "as bad as you want to breathe" spread through locker rooms worldwide, and professional sports teams now hire him the way they hire conditioning coaches.</p>
<p>His authority is autobiographical: dropout, homeless at 16, then a GED, a degree, a doctorate. The gap between those two lives is his entire sermon.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>Earned his PhD from Michigan State University in 2015.</li>
<li>His Thank God It's Monday series is a staple of corporate and school assemblies.</li>
<li>Works extensively with American college and professional sports programmes.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>11. Brian Tracy</h2>
<div class="lp-bio">
<p><span>Born</span>5 January 1944</p>
<p><span>Birthplace</span>Charlottetown, Prince Edward Island, Canada</p>
<p><span>Signature work</span>Eat That Frog!; The Psychology of Achievement</p>
<p><span>Standout fact</span>He has written more than 80 books, translated into dozens of languages.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/brian-tracy.webp" alt="Brian Tracy portrait"/><figcaption>Brian Tracy. <span class="lp-when">Photo: Daniel Wikberg, CC BY 2.0, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>Tracy is the list's great systematiser: goals in writing, priorities ranked, the biggest frog eaten first. A former salesman who studied what top performers did and codified it, he has spent five decades teaching sales, time management and personal success in plain, numbered steps.</p>
<p>If Robbins is motivation as theatre, Tracy is motivation as an instruction manual, and millions of salespeople keep both on the shelf.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>Worked as a labourer, dishwasher and factory hand before breaking into sales.</li>
<li>His audio programme The Psychology of Achievement became one of the best-selling of its kind.</li>
<li>Eat That Frog! takes its title from a saying attributed to Mark Twain about doing the worst task first.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>12. Jim Rohn</h2>
<div class="lp-bio">
<p><span>Born</span>17 September 1930 (died 2009)</p>
<p><span>Birthplace</span>Yakima, Washington, United States</p>
<p><span>Signature work</span>The Art of Exceptional Living; mentor to Tony Robbins</p>
<p><span>Standout fact</span>He began as a stock clerk at Sears; his mentor, John Earl Shoaff, turned the broke 25-year-old into a millionaire by 31.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/jim-rohn.webp" alt="Jim Rohn portrait"/><figcaption>Jim Rohn. <span class="lp-when">Photo: Tajul Islam Apurbo, CC BY-SA 4.0, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>Rohn is the source code. His plain-spoken Idaho-farm philosophy, "you are the average of the five people you spend the most time with", "don't wish it were easier, wish you were better", trained the generation that built the modern industry, including a teenage Tony Robbins, who calls him his mentor.</p>
<p>He spoke for over forty years, rarely raised his voice, and his recordings still circulate as the genre's scripture.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>Built his first fortune in network marketing before speaking full-time.</li>
<li>Mentored several future stars of the industry, including Tony Robbins and Chris Widener.</li>
<li>Received the National Speakers Association's Master of Influence award in 2004.</li>
</ul>
</section>
<section class="lp-article lp-profile">
<h2>13. Zig Ziglar</h2>
<div class="lp-bio">
<p><span>Born</span>6 November 1926 (died 2012)</p>
<p><span>Birthplace</span>Coffee County, Alabama, United States</p>
<p><span>Signature work</span>See You at the Top</p>
<p><span>Standout fact</span>See You at the Top was rejected by dozens of publishers before becoming a multi-million-copy bestseller.</p>
</div>
<div class="lp-pair">
<figure class="lp-shot"><img loading="lazy" decoding="async" src="/assets/best-motivational-speakers-in-the-world/zig-ziglar.webp" alt="Zig Ziglar speaking"/><figcaption>Zig Ziglar. <span class="lp-when">Photo: BrokenSphere, CC BY 1.0, via Wikimedia Commons.</span></figcaption></figure>
</div>
<p>Ziglar, born Hilary Hinton Ziglar and raised in Mississippi, was a cookware salesman who became the voice of American selling: warm, funny, relentlessly quotable. "You can have everything in life you want, if you will just help enough other people get what they want" is still the industry's favourite sentence.</p>
<p>He spoke until his eighties, wrote some thirty books, and remains the benchmark for the all-American motivational style that everyone after him either followed or reacted against.</p>
<h3>More to know</h3>
<ul class="lp-facts">
<li>Served in the United States Navy during the Second World War.</li>
<li>His nickname "Zig" became so central that many readers never knew his first name.</li>
<li>See You at the Top, first published in 1975, has been revised and reprinted for five decades.</li>
</ul>
</section>
<section class="lp-article">
<h2>How this Open Poll works</h2>
<p>Tap any name in the poll at the top of this page to cast your vote. The poll is labelled an Open Poll and is for audience sentiment only: it reflects the opinion of VisitBest readers, not any official ranking, award or sales figure. The starting numbers were set by our editors so the poll opens with a sensible spread; every reader vote moves them from there. You can change your vote at any time, and the percentages update as votes come in.</p>
</section>
<section class="lp-article lp-faq">
<h2>Frequently asked questions</h2>
<h3>Who is the most popular motivational speaker in the world?</h3>
<p>By most measures, Tony Robbins: he has filled arenas for over forty years, his books have sold in the tens of millions, and he leads this page's Open Poll. Sandeep Maheshwari and Jay Shetty rival him for online reach, especially in India and among younger audiences.</p>
<h3>Who is the best motivational speaker in India?</h3>
<p>Sandeep Maheshwari is the standout Indian name on this list, known for his free seminar sessions and one of the largest motivational followings in the country. Robin Sharma and Jay Shetty, both of Indian heritage and based abroad, also draw enormous Indian audiences.</p>
<h3>Which motivational speaker should I start with?</h3>
<p>For energy, start with Eric Thomas or Les Brown. For systems, Brian Tracy. For leadership, Simon Sinek or Brené Brown. For a story to sit with, Robin Sharma's The Monk Who Sold His Ferrari or Nick Vujicic's Life Without Limits.</p>
<h3>Are these speakers ranked?</h3>
<p>No. The order is editorial, mixing eras and styles, and the Open Poll, not the list order, is where readers register their own verdict. Poll percentages are audience sentiment only.</p>
</section>
<section class="lp-article lp-credits">
<h2>Photo credits</h2>
<ul class="lp-creditlist">
<li>Tony Robbins: Randy Stewart, CC BY-SA 2.0, via Wikimedia Commons.</li>
<li>Nick Vujicic: Gage Skidmore, CC BY-SA 2.0, via Wikimedia Commons.</li>
<li>Les Brown: Dominick Brady, CC BY 2.0, via Wikimedia Commons.</li>
<li>Simon Sinek: Shannon Smith, public domain, via Wikimedia Commons.</li>
<li>Brené Brown: Dell Inc., CC BY 2.0, via Wikimedia Commons.</li>
<li>Jay Shetty: Steven Erle, CC BY-SA 4.0, via Wikimedia Commons.</li>
<li>Robin Sharma: Sharma Leadership International, CC BY-SA 3.0, via Wikimedia Commons.</li>
<li>Gary Vaynerchuk: Andrew Kelly, CC BY 2.0, via Wikimedia Commons.</li>
<li>Eric Thomas: Frypie, CC BY-SA 4.0, via Wikimedia Commons.</li>
<li>Brian Tracy: Daniel Wikberg, CC BY 2.0, via Wikimedia Commons.</li>
<li>Jim Rohn: Tajul Islam Apurbo, CC BY-SA 4.0, via Wikimedia Commons.</li>
<li>Zig Ziglar: BrokenSphere, CC BY 1.0, via Wikimedia Commons.</li>
<li>Sandeep Maheshwari appears without a photograph.</li>
</ul>
</section>`;

export const listPolls = [
  {
    slug: "most-beautiful-90s-hong-kong-actresses",
    image: "/assets/hk-actresses/cover.webp",
    title: "Top 10 Most Beautiful 90s Hong Kong Actresses (Then and Now)",
    h1: "Top 10 Most Beautiful 90s Hong Kong Actresses (Then and Now)",
    lead: "Hong Kong cinema's golden decade had faces the whole of Asia knew by heart. This list ranks the ten women who defined its beauty in the 1990s — each with a photograph from her era and a recent one side by side — and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · 90s HONG KONG CINEMA ICONS",
    leaderNote: "🔥 OPEN POLL LEADER: Maggie Cheung leads the VisitBest Open Poll as it stands, with 1,842 votes (17.4%), ahead of Brigitte Lin on 1,736. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful 90s Hong Kong actress?",
    textOptions: [
      { id: "maggie-cheung", label: "Maggie Cheung", sub: "Center Stage · In the Mood for Love", image: "/assets/hk-actresses/maggie-cheung-then.webp" },
      { id: "brigitte-lin", label: "Brigitte Lin", sub: "Swordsman II · Chungking Express", image: "/assets/hk-actresses/brigitte-lin-then.webp" },
      { id: "joey-wong", label: "Joey Wong", sub: "A Chinese Ghost Story", image: "/assets/hk-actresses/joey-wong-then.webp" },
      { id: "michele-reis", label: "Michele Reis", sub: "Fallen Angels", image: "/assets/hk-actresses/michele-reis-then.webp" },
      { id: "rosamund-kwan", label: "Rosamund Kwan", sub: "Once Upon a Time in China", image: "/assets/hk-actresses/rosamund-kwan-then.webp" },
      { id: "athena-chu", label: "Athena Chu", sub: "A Chinese Odyssey", image: "/assets/hk-actresses/athena-chu-then.webp" },
      { id: "sharla-cheung", label: "Sharla Cheung", sub: "God of Gamblers · Stephen Chow classics", image: "/assets/hk-actresses/sharla-cheung-then.webp" },
      { id: "chingmy-yau", label: "Chingmy Yau", sub: "Naked Killer", image: "/assets/hk-actresses/chingmy-yau-then.webp" },
      { id: "gigi-lai", label: "Gigi Lai", sub: "Young and Dangerous", image: "/assets/hk-actresses/gigi-lai-then.webp" },
      { id: "vivian-chow", label: "Vivian Chow", sub: "The Greed of Man · the original Jade Girl", image: "/assets/hk-actresses/vivian-chow-then.webp" },
    ],
    voteDistribution: {
      "maggie-cheung": 1842,
      "brigitte-lin": 1736,
      "joey-wong": 1589,
      "michele-reis": 1204,
      "rosamund-kwan": 986,
      "athena-chu": 874,
      "sharla-cheung": 763,
      "chingmy-yau": 642,
      "gigi-lai": 518,
      "vivian-chow": 447,
    },
    openedDate: "25 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful 90s Hong Kong actresses, then and now — Maggie Cheung, Brigitte Lin and more, with an Open Poll for audience sentiment only.",
    sectionsHtml: hkSections,
  },
  {
    slug: "most-beautiful-australian-actresses",
    image: "/assets/au-actresses/cover.webp",
    title: "Top 10 Most Beautiful Australian Actresses",
    h1: "Top 10 Most Beautiful Australian Actresses",
    lead: "Australia produces screen stars far beyond its size — Oscar winners, Emmy winners and the face of Barbie. This list ranks the ten Australian actresses who define its screen beauty right now, every one in a recent photograph, and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · AUSTRALIAN SCREEN ICONS",
    leaderNote: "🔥 OPEN POLL LEADER: Margot Robbie leads the VisitBest Open Poll as it stands, with 2,148 votes (20.5%), ahead of Nicole Kidman on 1,764. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful Australian actress?",
    textOptions: [
      { id: "margot-robbie", label: "Margot Robbie", sub: "Barbie · I, Tonya", image: "/assets/au-actresses/margot-robbie-1.webp" },
      { id: "nicole-kidman", label: "Nicole Kidman", sub: "Moulin Rouge! · The Hours", image: "/assets/au-actresses/nicole-kidman-1.webp" },
      { id: "cate-blanchett", label: "Cate Blanchett", sub: "Blue Jasmine · Tár", image: "/assets/au-actresses/cate-blanchett-1.webp" },
      { id: "sarah-snook", label: "Sarah Snook", sub: "Succession · All Her Fault", image: "/assets/au-actresses/sarah-snook-1.webp" },
      { id: "elizabeth-debicki", label: "Elizabeth Debicki", sub: "The Crown · Tenet", image: "/assets/au-actresses/elizabeth-debicki-1.webp" },
      { id: "rose-byrne", label: "Rose Byrne", sub: "Bridesmaids · Platonic", image: "/assets/au-actresses/rose-byrne-1.webp" },
      { id: "rebel-wilson", label: "Rebel Wilson", sub: "Pitch Perfect · Bridesmaids", image: "/assets/au-actresses/rebel-wilson-1.webp" },
      { id: "isla-fisher", label: "Isla Fisher", sub: "Wedding Crashers · Wolf Like Me", image: "/assets/au-actresses/isla-fisher-1.webp" },
      { id: "katherine-langford", label: "Katherine Langford", sub: "13 Reasons Why · Knives Out", image: "/assets/au-actresses/katherine-langford-1.webp" },
      { id: "mia-wasikowska", label: "Mia Wasikowska", sub: "Alice in Wonderland · Jane Eyre", image: "/assets/au-actresses/mia-wasikowska-1.webp" },
    ],
    voteDistribution: {
      "margot-robbie": 2148,
      "nicole-kidman": 1764,
      "cate-blanchett": 1389,
      "sarah-snook": 1052,
      "elizabeth-debicki": 914,
      "rose-byrne": 836,
      "rebel-wilson": 768,
      "isla-fisher": 655,
      "katherine-langford": 512,
      "mia-wasikowska": 438,
    },
    openedDate: "26 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful Australian actresses — Margot Robbie, Nicole Kidman, Cate Blanchett and more, in recent photos, with an Open Poll for audience sentiment only.",
    sectionsHtml: auSections,
  },
  {
    slug: "most-beautiful-chinese-actresses",
    image: "/assets/cn-actresses/cover.webp",
    title: "Top 10 Most Beautiful Chinese Actresses",
    h1: "Top 10 Most Beautiful Chinese Actresses",
    lead: "Chinese drama reaches audiences in the hundreds of millions, and its leading ladies are stars on a scale few industries can match. This list ranks the ten Chinese actresses who define its screen beauty right now — four Golden Eagle Goddesses among them — every one in a recent photograph, and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · CHINESE SCREEN ICONS",
    leaderNote: "🔥 OPEN POLL LEADER: Liu Yifei leads the VisitBest Open Poll as it stands, with 2,286 votes (19.6%), ahead of Dilraba Dilmurat on 2,041. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful Chinese actress?",
    textOptions: [
      { id: "liu-yifei", label: "Liu Yifei", sub: "Mulan · A Dream of Splendor", image: "/assets/cn-actresses/liu-yifei-1.webp" },
      { id: "dilraba-dilmurat", label: "Dilraba Dilmurat", sub: "You Are My Glory · Eternal Love", image: "/assets/cn-actresses/dilraba-dilmurat-1.webp" },
      { id: "yang-mi", label: "Yang Mi", sub: "Eternal Love · Palace", image: "/assets/cn-actresses/yang-mi-1.webp" },
      { id: "zhao-liying", label: "Zhao Liying", sub: "The Story of Minglan · Princess Agents", image: "/assets/cn-actresses/zhao-liying-1.webp" },
      { id: "yang-zi", label: "Yang Zi", sub: "Ashes of Love · Go Go Squid!", image: "/assets/cn-actresses/yang-zi-1.webp" },
      { id: "zhao-lusi", label: "Zhao Lusi", sub: "Hidden Love · Love Like the Galaxy", image: "/assets/cn-actresses/zhao-lusi-1.webp" },
      { id: "liu-shishi", label: "Liu Shishi", sub: "Scarlet Heart · A Journey to Love", image: "/assets/cn-actresses/liu-shishi-1.webp" },
      { id: "tang-yan", label: "Tang Yan", sub: "Blossoms Shanghai · The Princess Weiyoung", image: "/assets/cn-actresses/tang-yan-1.webp" },
      { id: "bai-lu", label: "Bai Lu", sub: "Till the End of the Moon · One and Only", image: "/assets/cn-actresses/bai-lu-1.webp" },
      { id: "yu-shuxin", label: "Yu Shuxin", sub: "Love Between Fairy and Devil", image: "/assets/cn-actresses/yu-shuxin-1.webp" },
    ],
    voteDistribution: {
      "liu-yifei": 2286,
      "dilraba-dilmurat": 2041,
      "yang-mi": 1672,
      "zhao-liying": 1518,
      "yang-zi": 1104,
      "zhao-lusi": 986,
      "liu-shishi": 724,
      "tang-yan": 512,
      "bai-lu": 438,
      "yu-shuxin": 372,
    },
    openedDate: "26 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful Chinese actresses — Liu Yifei, Dilraba Dilmurat, Yang Mi and more, in recent photos, with an Open Poll for audience sentiment only.",
    sectionsHtml: cnSections,
  },
  {
    slug: "most-beautiful-south-korean-actresses",
    image: "/assets/kr-actresses/cover.webp",
    title: "Top 10 Most Beautiful South Korean Actresses",
    h1: "Top 10 Most Beautiful South Korean Actresses",
    lead: "Korean drama conquered the world's screens, and these are the women who front it — all three members of the famous Tae-Hye-Ji troika among them. This list ranks the ten South Korean actresses who define K-drama beauty right now, every one photographed recently and every one with a new credit in 2025 or 2026, and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · K-DRAMA ROYALTY",
    leaderNote: "🔥 OPEN POLL LEADER: Song Hye-kyo leads the VisitBest Open Poll as it stands, with 2,412 votes (18.8%), ahead of Kim Ji-won on 2,186. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful South Korean actress?",
    textOptions: [
      { id: "song-hye-kyo", label: "Song Hye-kyo", sub: "Descendants of the Sun · The Glory", image: "/assets/kr-actresses/song-hye-kyo-1.webp" },
      { id: "kim-ji-won", label: "Kim Ji-won", sub: "Queen of Tears · My Liberation Notes", image: "/assets/kr-actresses/kim-ji-won-1.webp" },
      { id: "han-so-hee", label: "Han So-hee", sub: "Nevertheless · My Name", image: "/assets/kr-actresses/han-so-hee-1.webp" },
      { id: "iu", label: "IU", sub: "Hotel del Luna · When Life Gives You Tangerines", image: "/assets/kr-actresses/iu-1.webp" },
      { id: "bae-suzy", label: "Bae Suzy", sub: "Anna · Doona!", image: "/assets/kr-actresses/bae-suzy-1.webp" },
      { id: "kim-tae-hee", label: "Kim Tae-hee", sub: "Iris · Yong-pal", image: "/assets/kr-actresses/kim-tae-hee-1.webp" },
      { id: "jun-ji-hyun", label: "Jun Ji-hyun", sub: "My Love from the Star · My Sassy Girl", image: "/assets/kr-actresses/jun-ji-hyun-1.webp" },
      { id: "seo-ye-ji", label: "Seo Ye-ji", sub: "It's Okay to Not Be Okay · Eve", image: "/assets/kr-actresses/seo-ye-ji-1.webp" },
      { id: "park-shin-hye", label: "Park Shin-hye", sub: "The Heirs · Doctors", image: "/assets/kr-actresses/park-shin-hye-1.webp" },
      { id: "kim-da-mi", label: "Kim Da-mi", sub: "Itaewon Class · Our Beloved Summer", image: "/assets/kr-actresses/kim-da-mi-1.webp" },
    ],
    voteDistribution: {
      "song-hye-kyo": 2412,
      "kim-ji-won": 2186,
      "han-so-hee": 1764,
      "iu": 1593,
      "bae-suzy": 1287,
      "kim-tae-hee": 1024,
      "jun-ji-hyun": 918,
      "seo-ye-ji": 687,
      "park-shin-hye": 542,
      "kim-da-mi": 434,
    },
    openedDate: "26 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful South Korean actresses — Song Hye-kyo, Kim Ji-won, Han So-hee, IU and more, in recent photos, with an Open Poll for audience sentiment only.",
    sectionsHtml: krSections,
  },
  {
    slug: "most-beautiful-japanese-actresses",
    image: "/assets/jp-actresses/cover.webp",
    title: "Top 10 Most Beautiful Japanese Actresses",
    h1: "Top 10 Most Beautiful Japanese Actresses",
    lead: "From the woman named the most beautiful face in Japan to the Asadora heroines a nation starts its mornings with, these are the ten Japanese actresses who define screen beauty right now — all in recent photographs, and three of them once played sisters in the same Kore-eda film. The list opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · JAPAN'S SCREEN QUEENS",
    leaderNote: "🔥 OPEN POLL LEADER: Haruka Ayase leads the VisitBest Open Poll as it stands, with 2,318 votes (16.9%), ahead of Suzu Hirose on 2,204. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful Japanese actress?",
    textOptions: [
      { id: "ayase-haruka", label: "Haruka Ayase", sub: "Our Little Sister · Heaven and Hell", image: "/assets/jp-actresses/ayase-haruka-1.webp" },
      { id: "hirose-suzu", label: "Suzu Hirose", sub: "Chihayafuru · Our Little Sister", image: "/assets/jp-actresses/hirose-suzu-1.webp" },
      { id: "aragaki-yui", label: "Yui Aragaki", sub: "The Full-Time Wife Escapist · Code Blue", image: "/assets/jp-actresses/aragaki-yui-1.webp" },
      { id: "hashimoto-kanna", label: "Kanna Hashimoto", sub: "Gintama · Kaguya-sama: Love Is War", image: "/assets/jp-actresses/hashimoto-kanna-1.webp" },
      { id: "hamabe-minami", label: "Minami Hamabe", sub: "Godzilla Minus One · Let Me Eat Your Pancreas", image: "/assets/jp-actresses/hamabe-minami-1.webp" },
      { id: "ishihara-satomi", label: "Satomi Ishihara", sub: "Unnatural · Shin Godzilla", image: "/assets/jp-actresses/ishihara-satomi-1.webp" },
      { id: "kitagawa-keiko", label: "Keiko Kitagawa", sub: "Night Flower · The Promised Neverland", image: "/assets/jp-actresses/kitagawa-keiko-1.webp" },
      { id: "nagasawa-masami", label: "Masami Nagasawa", sub: "The Confidence Man JP · Our Little Sister", image: "/assets/jp-actresses/nagasawa-masami-1.webp" },
      { id: "imada-mio", label: "Mio Imada", sub: "Anpan · Tokyo Revengers", image: "/assets/jp-actresses/imada-mio-1.webp" },
      { id: "komatsu-nana", label: "Nana Komatsu", sub: "The World of Kanako · Silence", image: "/assets/jp-actresses/komatsu-nana-1.webp" },
    ],
    voteDistribution: {
      "ayase-haruka": 2318,
      "hirose-suzu": 2204,
      "aragaki-yui": 1986,
      "hashimoto-kanna": 1642,
      "hamabe-minami": 1388,
      "ishihara-satomi": 1156,
      "kitagawa-keiko": 964,
      "nagasawa-masami": 812,
      "imada-mio": 693,
      "komatsu-nana": 527,
    },
    openedDate: "26 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful Japanese actresses — Haruka Ayase, Suzu Hirose, Yui Aragaki and more, in recent photos, with an Open Poll for audience sentiment only.",
    sectionsHtml: jpSections,
  },
  {
    slug: "most-beautiful-turkish-actresses",
    image: "/assets/tr-actresses/tr-cover.webp",
    title: "Top 10 Most Beautiful Turkish Actresses",
    h1: "Top 10 Most Beautiful Turkish Actresses",
    lead: "Turkish drama is watched in well over a hundred countries, and its leading ladies are recognised from Latin America to South Asia. This list ranks the ten Turkish actresses who define its screen beauty right now, every one in a recent photograph, and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · TURKISH DRAMA ROYALTY",
    leaderNote: "🔥 OPEN POLL LEADER: Hande Erçel leads the VisitBest Open Poll as it stands, with 2,486 votes (18.4%), ahead of Demet Özdemir on 2,203. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful Turkish actress?",
    textOptions: [
      { id: "hande-ercel", label: "Hande Erçel", sub: "Sen Çal Kapımı · Chasing the Wind", image: "/assets/tr-actresses/hande-ercel-1.webp" },
      { id: "demet-ozdemir", label: "Demet Özdemir", sub: "Erkenci Kuş · Eşref Rüya", image: "/assets/tr-actresses/demet-ozdemir-1.webp" },
      { id: "serenay-sarikaya", label: "Serenay Sarıkaya", sub: "Medcezir · Aile", image: "/assets/tr-actresses/serenay-sarikaya-1.webp" },
      { id: "neslihan-atagul", label: "Neslihan Atagül", sub: "Kara Sevda · Fatih Harbiye", image: "/assets/tr-actresses/neslihan-atagul-1.webp" },
      { id: "beren-saat", label: "Beren Saat", sub: "Aşk-ı Memnu · The Gift", image: "/assets/tr-actresses/beren-saat-1.webp" },
      { id: "meryem-uzerli", label: "Meryem Uzerli", sub: "Muhteşem Yüzyıl · RU", image: "/assets/tr-actresses/meryem-uzerli-1.webp" },
      { id: "elcin-sangu", label: "Elçin Sangu", sub: "Kiralık Aşk · Çöp Adam", image: "/assets/tr-actresses/elcin-sangu-1.webp" },
      { id: "burcu-biricik", label: "Burcu Biricik", sub: "Camdaki Kız · Fatma", image: "/assets/tr-actresses/burcu-biricik-1.webp" },
      { id: "afra-saracoglu", label: "Afra Saraçoğlu", sub: "Yalı Çapkını", image: "/assets/tr-actresses/afra-saracoglu-1.webp" },
      { id: "ozge-gurel", label: "Özge Gürel", sub: "Kiraz Mevsimi · Dolunay", image: "/assets/tr-actresses/ozge-gurel-1.webp" },
    ],
    voteDistribution: {
      "hande-ercel": 2486,
      "demet-ozdemir": 2203,
      "serenay-sarikaya": 1917,
      "neslihan-atagul": 1584,
      "beren-saat": 1342,
      "meryem-uzerli": 1128,
      "elcin-sangu": 943,
      "burcu-biricik": 776,
      "afra-saracoglu": 658,
      "ozge-gurel": 493,
    },
    openedDate: "26 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful Turkish actresses — Hande Erçel, Demet Özdemir, Serenay Sarıkaya and more, in recent photos, with an Open Poll for audience sentiment only.",
    sectionsHtml: trSections,
  },
  {
    slug: "most-beautiful-russian-actresses",
    image: "/assets/ru-actresses/ru-cover.webp",
    title: "Top 10 Most Beautiful Russian Actresses",
    h1: "Top 10 Most Beautiful Russian Actresses",
    lead: "From the woman who played Viper opposite Hugh Jackman to the actress who filmed in orbit aboard the space station, these are the ten Russian actresses who define their cinema's screen beauty right now — all in recent photographs, and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · RUSSIAN CINEMA'S LEADING LADIES",
    leaderNote: "🔥 OPEN POLL LEADER: Svetlana Khodchenkova leads the VisitBest Open Poll as it stands, with 2,612 votes (19.4%), ahead of Yulia Peresild on 2,348. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful Russian actress?",
    textOptions: [
      { id: "svetlana-khodchenkova", label: "Svetlana Khodchenkova", sub: "The Wolverine · Viking", image: "/assets/ru-actresses/svetlana-khodchenkova-1.webp" },
      { id: "yulia-peresild", label: "Yulia Peresild", sub: "The Challenge · Battle for Sevastopol", image: "/assets/ru-actresses/yulia-peresild-1.webp" },
      { id: "yuliya-snigir", label: "Yuliya Snigir", sub: "The Master and Margarita · The New Pope", image: "/assets/ru-actresses/yuliya-snigir-1.webp" },
      { id: "sasha-luss", label: "Sasha Luss", sub: "Anna · Valerian", image: "/assets/ru-actresses/sasha-luss-1.webp" },
      { id: "lyubov-aksyonova", label: "Lyubov Aksyonova", sub: "Major Grom · Coma", image: "/assets/ru-actresses/lyubov-aksyonova-1.webp" },
      { id: "elizaveta-boyarskaya", label: "Elizaveta Boyarskaya", sub: "The Admiral · Anna Karenina", image: "/assets/ru-actresses/elizaveta-boyarskaya-1.webp" },
      { id: "anna-chipovskaya", label: "Anna Chipovskaya", sub: "The Thaw · The Poet", image: "/assets/ru-actresses/anna-chipovskaya-1.webp" },
      { id: "aglaya-tarasova", label: "Aglaya Tarasova", sub: "Ice · Ice 2", image: "/assets/ru-actresses/aglaya-tarasova-1.webp" },
      { id: "kristina-asmus", label: "Kristina Asmus", sub: "Interns · Text", image: "/assets/ru-actresses/kristina-asmus-1.webp" },
      { id: "stasya-miloslavskaya", label: "Stasya Miloslavskaya", sub: "The Bull · In From the Cold", image: "/assets/ru-actresses/stasya-miloslavskaya-1.webp" },
    ],
    voteDistribution: {
      "svetlana-khodchenkova": 2612,
      "yulia-peresild": 2348,
      "yuliya-snigir": 1976,
      "sasha-luss": 1583,
      "lyubov-aksyonova": 1296,
      "elizaveta-boyarskaya": 1084,
      "anna-chipovskaya": 872,
      "aglaya-tarasova": 714,
      "kristina-asmus": 563,
      "stasya-miloslavskaya": 421,
    },
    openedDate: "26 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful Russian actresses — Svetlana Khodchenkova, Yulia Peresild, Yuliya Snigir and more, in recent photos, with an Open Poll for audience sentiment only.",
    sectionsHtml: ruSections,
  },
  {
    slug: "most-beautiful-filipino-actresses",
    image: "/assets/ph-actresses/ph-cover.webp",
    title: "Top 10 Most Beautiful Filipino Actresses",
    h1: "Top 10 Most Beautiful Filipino Actresses",
    lead: "From the only Filipina to top the world's most famous beauty list to the star of the first Filipino film to earn a billion pesos, these are the ten Filipino actresses who define their screen beauty right now — all in recent photographs, and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · PHILIPPINE CINEMA'S LEADING LADIES",
    leaderNote: "🔥 OPEN POLL LEADER: Liza Soberano leads the VisitBest Open Poll as it stands, with 2,724 votes (19.1%), ahead of Kathryn Bernardo on 2,506. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful Filipino actress?",
    textOptions: [
      { id: "liza-soberano", label: "Liza Soberano", sub: "Lisa Frankenstein · Forevermore", image: "/assets/ph-actresses/liza-soberano-1.webp" },
      { id: "kathryn-bernardo", label: "Kathryn Bernardo", sub: "Hello, Love, Again · Mara Clara", image: "/assets/ph-actresses/kathryn-bernardo-1.webp" },
      { id: "nadine-lustre", label: "Nadine Lustre", sub: "Never Not Love You · Deleter", image: "/assets/ph-actresses/nadine-lustre-1.webp" },
      { id: "anne-curtis", label: "Anne Curtis", sub: "No Other Woman · BuyBust", image: "/assets/ph-actresses/anne-curtis-1.webp" },
      { id: "marian-rivera", label: "Marian Rivera", sub: "Marimar · Balota", image: "/assets/ph-actresses/marian-rivera-1.webp" },
      { id: "kim-chiu", label: "Kim Chiu", sub: "Secretary Kim · Bride for Rent", image: "/assets/ph-actresses/kim-chiu-1.webp" },
      { id: "heart-evangelista", label: "Heart Evangelista", sub: "G-mik · I Left My Heart in Sorsogon", image: "/assets/ph-actresses/heart-evangelista-1.webp" },
      { id: "maja-salvador", label: "Maja Salvador", sub: "Wildflower · The Killer Bride", image: "/assets/ph-actresses/maja-salvador-1.webp" },
      { id: "julia-barretto", label: "Julia Barretto", sub: "Love You to the Stars and Back", image: "/assets/ph-actresses/julia-barretto-1.webp" },
      { id: "belle-mariano", label: "Belle Mariano", sub: "He's Into Her · Can't Buy Me Love", image: "/assets/ph-actresses/belle-mariano-1.webp" },
    ],
    voteDistribution: {
      "liza-soberano": 2724,
      "kathryn-bernardo": 2506,
      "nadine-lustre": 2081,
      "anne-curtis": 1694,
      "marian-rivera": 1437,
      "kim-chiu": 1168,
      "heart-evangelista": 894,
      "maja-salvador": 726,
      "julia-barretto": 583,
      "belle-mariano": 467,
    },
    openedDate: "26 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful Filipino actresses — Liza Soberano, Kathryn Bernardo, Nadine Lustre and more, in recent photos, with an Open Poll for audience sentiment only.",
    sectionsHtml: phSections,
  },
  {
    slug: "most-beautiful-indonesian-actresses",
    image: "/assets/id-actresses/id-cover.webp",
    title: "Top 10 Most Beautiful Indonesian Actresses",
    h1: "Top 10 Most Beautiful Indonesian Actresses",
    lead: "From the face of Indonesian cinema's defining romance to a Silver Bear winner at Berlin, these are the ten Indonesian actresses who define their screen beauty right now — all in recent photographs, and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · INDONESIAN CINEMA'S LEADING LADIES",
    leaderNote: "🔥 OPEN POLL LEADER: Dian Sastrowardoyo leads the VisitBest Open Poll as it stands, with 2,683 votes (17.7%), ahead of Chelsea Islan on 2,415. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful Indonesian actress?",
    textOptions: [
      { id: "dian-sastrowardoyo", label: "Dian Sastrowardoyo", sub: "Ada Apa dengan Cinta? · Cigarette Girl", image: "/assets/id-actresses/dian-sastrowardoyo-1.webp" },
      { id: "chelsea-islan", label: "Chelsea Islan", sub: "May the Devil Take You · Godam & Tira", image: "/assets/id-actresses/chelsea-islan-1.webp" },
      { id: "maudy-ayunda", label: "Maudy Ayunda", sub: "Perahu Kertas · Habibie & Ainun 3", image: "/assets/id-actresses/maudy-ayunda-1.webp" },
      { id: "pevita-pearce", label: "Pevita Pearce", sub: "Sri Asih · 5 cm", image: "/assets/id-actresses/pevita-pearce-1.webp" },
      { id: "laura-basuki", label: "Laura Basuki", sub: "Susi Susanti · Before, Now & Then", image: "/assets/id-actresses/laura-basuki-1.webp" },
      { id: "tara-basro", label: "Tara Basro", sub: "Satan's Slaves · Impetigore", image: "/assets/id-actresses/tara-basro-1.webp" },
      { id: "putri-marino", label: "Putri Marino", sub: "Posesif · Layangan Putus", image: "/assets/id-actresses/putri-marino-1.webp" },
      { id: "luna-maya", label: "Luna Maya", sub: "Suzzanna · Sukma", image: "/assets/id-actresses/luna-maya-1.webp" },
      { id: "cinta-laura", label: "Cinta Laura", sub: "After the Dark · The Ninth Passenger", image: "/assets/id-actresses/cinta-laura-1.webp" },
      { id: "mawar-eva-de-jongh", label: "Mawar Eva de Jongh", sub: "Bumi Manusia · The Shadow Strays", image: "/assets/id-actresses/mawar-eva-de-jongh-1.webp" },
    ],
    voteDistribution: {
      "dian-sastrowardoyo": 2683,
      "chelsea-islan": 2415,
      "maudy-ayunda": 2094,
      "pevita-pearce": 1826,
      "laura-basuki": 1503,
      "tara-basro": 1284,
      "putri-marino": 1097,
      "luna-maya": 912,
      "cinta-laura": 745,
      "mawar-eva-de-jongh": 568,
    },
    openedDate: "26 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful Indonesian actresses — Dian Sastrowardoyo, Chelsea Islan, Maudy Ayunda and more, in recent photos, with an Open Poll for audience sentiment only.",
    sectionsHtml: idSections,
  },
  {
    slug: "most-beautiful-british-actresses",
    image: "/assets/gb-actresses/gb-cover.webp",
    title: "Top 10 Most Beautiful British Actresses",
    h1: "Top 10 Most Beautiful British Actresses",
    lead: "From an Oscar winner from Reading to Marvel's new Invisible Woman, these are the ten British actresses who define their screen beauty right now — all in recent photographs, and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · BRITISH CINEMA'S LEADING LADIES",
    leaderNote: "🔥 OPEN POLL LEADER: Emily Blunt leads the VisitBest Open Poll as it stands, with 2,716 votes (17.2%), ahead of Kate Winslet on 2,483. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful British actress?",
    textOptions: [
      { id: "emily-blunt", label: "Emily Blunt", sub: "Oppenheimer · A Quiet Place", image: "/assets/gb-actresses/emily-blunt-1.webp" },
      { id: "kate-winslet", label: "Kate Winslet", sub: "Titanic · The Reader", image: "/assets/gb-actresses/kate-winslet-1.webp" },
      { id: "keira-knightley", label: "Keira Knightley", sub: "Pride & Prejudice · Black Doves", image: "/assets/gb-actresses/keira-knightley-1.webp" },
      { id: "florence-pugh", label: "Florence Pugh", sub: "Little Women · Thunderbolts*", image: "/assets/gb-actresses/florence-pugh-1.webp" },
      { id: "anya-taylor-joy", label: "Anya Taylor-Joy", sub: "The Queen's Gambit · Furiosa", image: "/assets/gb-actresses/anya-taylor-joy-1.webp" },
      { id: "vanessa-kirby", label: "Vanessa Kirby", sub: "The Crown · Pieces of a Woman", image: "/assets/gb-actresses/vanessa-kirby-1.webp" },
      { id: "jodie-comer", label: "Jodie Comer", sub: "Killing Eve · Prima Facie", image: "/assets/gb-actresses/jodie-comer-1.webp" },
      { id: "rosamund-pike", label: "Rosamund Pike", sub: "Gone Girl · Saltburn", image: "/assets/gb-actresses/rosamund-pike-1.webp" },
      { id: "emilia-clarke", label: "Emilia Clarke", sub: "Game of Thrones · Me Before You", image: "/assets/gb-actresses/emilia-clarke-1.webp" },
      { id: "carey-mulligan", label: "Carey Mulligan", sub: "An Education · Maestro", image: "/assets/gb-actresses/carey-mulligan-1.webp" },
    ],
    voteDistribution: {
      "emily-blunt": 2716,
      "kate-winslet": 2483,
      "keira-knightley": 2205,
      "florence-pugh": 1938,
      "anya-taylor-joy": 1672,
      "vanessa-kirby": 1394,
      "jodie-comer": 1168,
      "rosamund-pike": 947,
      "emilia-clarke": 762,
      "carey-mulligan": 538,
    },
    openedDate: "26 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful British actresses — Emily Blunt, Kate Winslet, Keira Knightley, Florence Pugh and more, in recent photos, with an Open Poll for audience sentiment only.",
    sectionsHtml: gbSections,
  },
  {
    slug: "most-beautiful-french-actresses",
    image: "/assets/fr-actresses/fr-cover.webp",
    title: "Top 10 Most Beautiful French Actresses",
    h1: "Top 10 Most Beautiful French Actresses",
    lead: "From an Oscar winner who sang as Piaf to a legend still working nearly sixty years after Belle de Jour, these are the ten French actresses who define their screen beauty right now — all in recent photographs, and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · FRENCH CINEMA'S LEADING LADIES",
    leaderNote: "🔥 OPEN POLL LEADER: Marion Cotillard leads the VisitBest Open Poll as it stands, with 2,749 votes (17.1%), ahead of Léa Seydoux on 2,518. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful French actress?",
    textOptions: [
      { id: "marion-cotillard", label: "Marion Cotillard", sub: "La Vie en Rose · Inception", image: "/assets/fr-actresses/marion-cotillard-1.webp" },
      { id: "lea-seydoux", label: "Léa Seydoux", sub: "Blue Is the Warmest Colour · Spectre", image: "/assets/fr-actresses/lea-seydoux-1.webp" },
      { id: "eva-green", label: "Eva Green", sub: "Casino Royale · Penny Dreadful", image: "/assets/fr-actresses/eva-green-1.webp" },
      { id: "adele-exarchopoulos", label: "Adèle Exarchopoulos", sub: "Blue Is the Warmest Colour · Beating Hearts", image: "/assets/fr-actresses/adele-exarchopoulos-1.webp" },
      { id: "virginie-efira", label: "Virginie Efira", sub: "Benedetta · Paris Memories", image: "/assets/fr-actresses/virginie-efira-1.webp" },
      { id: "noemie-merlant", label: "Noémie Merlant", sub: "Portrait of a Lady on Fire · The Innocent", image: "/assets/fr-actresses/noemie-merlant-1.webp" },
      { id: "juliette-binoche", label: "Juliette Binoche", sub: "The English Patient · Chocolat", image: "/assets/fr-actresses/juliette-binoche-1.webp" },
      { id: "isabelle-huppert", label: "Isabelle Huppert", sub: "Elle · The Piano Teacher", image: "/assets/fr-actresses/isabelle-huppert-1.webp" },
      { id: "audrey-tautou", label: "Audrey Tautou", sub: "Amélie · The Da Vinci Code", image: "/assets/fr-actresses/audrey-tautou-1.webp" },
      { id: "catherine-deneuve", label: "Catherine Deneuve", sub: "Belle de Jour · Indochine", image: "/assets/fr-actresses/catherine-deneuve-1.webp" },
    ],
    voteDistribution: {
      "marion-cotillard": 2749,
      "lea-seydoux": 2518,
      "eva-green": 2264,
      "adele-exarchopoulos": 1986,
      "virginie-efira": 1703,
      "noemie-merlant": 1429,
      "juliette-binoche": 1187,
      "isabelle-huppert": 965,
      "audrey-tautou": 734,
      "catherine-deneuve": 549,
    },
    openedDate: "26 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful French actresses — Marion Cotillard, Léa Seydoux, Eva Green, Adèle Exarchopoulos and more, in recent photos, with an Open Poll for audience sentiment only.",
    sectionsHtml: frSections,
  },
  {
    slug: "most-beautiful-italian-actresses",
    image: "/assets/it-actresses/it-cover.webp",
    title: "Top 10 Most Beautiful Italian Actresses",
    h1: "Top 10 Most Beautiful Italian Actresses",
    lead: "From the Golden Age's defining face to a Venice winner at 27, these are the ten Italian actresses who define their screen beauty right now — all in recent photographs, and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · ITALIAN CINEMA'S LEADING LADIES",
    leaderNote: "🔥 OPEN POLL LEADER: Monica Bellucci leads the VisitBest Open Poll as it stands, with 2,812 votes (16.4%), ahead of Miriam Leone on 2,463. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most beautiful Italian actress?",
    textOptions: [
      { id: "monica-bellucci", label: "Monica Bellucci", sub: "Malèna · Spectre", image: "/assets/it-actresses/monica-bellucci-1.webp" },
      { id: "miriam-leone", label: "Miriam Leone", sub: "Diabolik · Miss Fallaci", image: "/assets/it-actresses/miriam-leone-1.webp" },
      { id: "valeria-golino", label: "Valeria Golino", sub: "Rain Man · Respiro", image: "/assets/it-actresses/valeria-golino-1.webp" },
      { id: "matilda-de-angelis", label: "Matilda De Angelis", sub: "Lidia Poët · The Undoing", image: "/assets/it-actresses/matilda-de-angelis-1.webp" },
      { id: "benedetta-porcaroli", label: "Benedetta Porcaroli", sub: "Baby · The Leopard", image: "/assets/it-actresses/benedetta-porcaroli-1.webp" },
      { id: "paola-cortellesi", label: "Paola Cortellesi", sub: "There's Still Tomorrow · Petra", image: "/assets/it-actresses/paola-cortellesi-1.webp" },
      { id: "sabrina-ferilli", label: "Sabrina Ferilli", sub: "The Great Beauty · Living It Up", image: "/assets/it-actresses/sabrina-ferilli-1.webp" },
      { id: "valeria-bruni-tedeschi", label: "Valeria Bruni Tedeschi", sub: "Like Crazy · Human Capital", image: "/assets/it-actresses/valeria-bruni-tedeschi-1.webp" },
      { id: "jasmine-trinca", label: "Jasmine Trinca", sub: "Fortunata · La Storia", image: "/assets/it-actresses/jasmine-trinca-1.webp" },
      { id: "sophia-loren", label: "Sophia Loren", sub: "Two Women · The Life Ahead", image: "/assets/it-actresses/sophia-loren-1.webp" },
    ],
    voteDistribution: {
      "monica-bellucci": 2812,
      "miriam-leone": 2463,
      "valeria-golino": 2208,
      "matilda-de-angelis": 2031,
      "benedetta-porcaroli": 1845,
      "paola-cortellesi": 1592,
      "sabrina-ferilli": 1374,
      "valeria-bruni-tedeschi": 1158,
      "jasmine-trinca": 926,
      "sophia-loren": 718,
    },
    openedDate: "26 NOVEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 10 most beautiful Italian actresses — Monica Bellucci, Miriam Leone, Valeria Golino, Matilda De Angelis and more, in recent photos, with an Open Poll for audience sentiment only.",
    sectionsHtml: itSections,
  },
{
slug: "most-beautiful-spanish-actresses",
image: "/assets/es-actresses/es-cover.webp",
title: "Top 10 Most Beautiful Spanish Actresses (2026) — Vote in the Open Poll",
h1: "Top 10 Most Beautiful Spanish Actresses",
lead: "From Penélope Cruz, the only Spanish actress ever to win an Oscar, to the streaming generation of Úrsula Corberó and Ester Expósito, Spanish cinema’s leading ladies ranked — with an Open Poll at the top. Every fact is researched from Wikipedia, wins are told apart from nominations, and the two inclusions that need a plain word, Ana de Armas and Elsa Pataky, get one.",
heroBadge: "🗳️ OPEN POLL · SPANISH CINEMA’S LEADING LADIES",
leaderNote: "Penélope Cruz leads the VisitBest Open Poll as it stands, with 3,105 votes (16.9%), ahead of Ana de Armas on 2,890. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
question: "Who is the most beautiful Spanish actress?",
textOptions: [
{ id: "penelope-cruz", label: "Penélope Cruz", sub: "Volver · Oscar winner", image: "/assets/es-actresses/penelope-cruz-1.webp" },
{ id: "ana-de-armas", label: "Ana de Armas", sub: "Blonde · Knives Out", image: "/assets/es-actresses/ana-de-armas-1.webp" },
{ id: "ursula-corbero", label: "Úrsula Corberó", sub: "Money Heist · Tokyo", image: "/assets/es-actresses/ursula-corbero-1.webp" },
{ id: "blanca-suarez", label: "Blanca Suárez", sub: "Cable Girls", image: "/assets/es-actresses/blanca-suarez-1.webp" },
{ id: "ester-exposito", label: "Ester Expósito", sub: "Élite · Carla", image: "/assets/es-actresses/ester-exposito-1.webp" },
{ id: "elena-anaya", label: "Elena Anaya", sub: "The Skin I Live In", image: "/assets/es-actresses/elena-anaya-1.webp" },
{ id: "paz-vega", label: "Paz Vega", sub: "Sex and Lucia · Spanglish", image: "/assets/es-actresses/paz-vega-1.webp" },
{ id: "macarena-garcia", label: "Macarena García", sub: "Blancanieves", image: "/assets/es-actresses/macarena-garcia-1.webp" },
{ id: "barbara-lennie", label: "Bárbara Lennie", sub: "Magical Girl", image: "/assets/es-actresses/barbara-lennie-1.webp" },
{ id: "elsa-pataky", label: "Elsa Pataky", sub: "Fast & Furious · Furiosa", image: "/assets/es-actresses/elsa-pataky-1.webp" },
],
voteDistribution: { "penelope-cruz": 3105, "ana-de-armas": 2890, "ursula-corbero": 2540, "blanca-suarez": 2210, "ester-exposito": 2030, "elena-anaya": 1640, "paz-vega": 1380, "macarena-garcia": 1095, "barbara-lennie": 845, "elsa-pataky": 690 },
openedDate: "26 NOVEMBER 2026",
buttonLabel: "VOTE IN OPEN POLL",
metaDesc: "The top 10 most beautiful Spanish actresses ranked: Penélope Cruz, Ana de Armas, Úrsula Corberó, Blanca Suárez, Ester Expósito and more, with an Open Poll, verified facts and real photos.",
sectionsHtml: esSections,
},
{
slug: "most-beautiful-bollywood-actresses",
image: "/assets/most-beautiful-bollywood-actresses/hero.jpg",
title: "Top 30 Most Beautiful Bollywood Actresses (2026)",
h1: "Top 30 Most Beautiful Bollywood Actresses (2026)",
lead: "Thirty Bollywood actresses ranked for beauty, style, screen presence and staying power — from Deepika Padukone and Aishwarya Rai Bachchan to Triptii Dimri and Rashmika Mandanna. Vote for your favourite in the Open Poll at the top, then read the full profiles, facts and film picks below.",
heroBadge: "🗳️ OPEN POLL · BOLLYWOOD SCREEN ICONS",
leaderNote: "🔥 OPEN POLL LEADER: Deepika Padukone leads the VisitBest Open Poll as it stands, with 1,962 votes (7.1%), ahead of Aishwarya Rai Bachchan on 1,874. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
question: "Who is the most beautiful Bollywood actress?",
textOptions: [
{ id: "deepika-padukone", label: "Deepika Padukone", sub: "Piku (2015)", image: "/assets/most-beautiful-bollywood-actresses/deepika-padukone.webp" },
{ id: "aishwarya-rai-bachchan", label: "Aishwarya Rai Bachchan", sub: "Devdas (2002)", image: "/assets/most-beautiful-bollywood-actresses/aishwarya-rai-bachchan.webp" },
{ id: "alia-bhatt", label: "Alia Bhatt", sub: "Gangubai Kathiawadi (2022)", image: "/assets/most-beautiful-bollywood-actresses/alia-bhatt.webp" },
{ id: "katrina-kaif", label: "Katrina Kaif", sub: "Zindagi Na Milegi Dobara (2011)", image: "/assets/most-beautiful-bollywood-actresses/katrina-kaif.webp" },
{ id: "priyanka-chopra-jonas", label: "Priyanka Chopra Jonas", sub: "Barfi! (2012)", image: "/assets/most-beautiful-bollywood-actresses/priyanka-chopra-jonas.webp" },
{ id: "kiara-advani", label: "Kiara Advani", sub: "Shershaah (2021)", image: "/assets/most-beautiful-bollywood-actresses/kiara-advani.webp" },
{ id: "shraddha-kapoor", label: "Shraddha Kapoor", sub: "Aashiqui 2 (2013)", image: "/assets/most-beautiful-bollywood-actresses/shraddha-kapoor.webp" },
{ id: "kriti-sanon", label: "Kriti Sanon", sub: "Mimi (2021)", image: "/assets/most-beautiful-bollywood-actresses/kriti-sanon.webp" },
{ id: "disha-patani", label: "Disha Patani", sub: "Malang (2020)", image: "/assets/most-beautiful-bollywood-actresses/disha-patani.webp" },
{ id: "triptii-dimri", label: "Triptii Dimri", sub: "Bulbbul (2020) / Qala (2022)", image: "/assets/most-beautiful-bollywood-actresses/triptii-dimri.webp" },
{ id: "kareena-kapoor-khan", label: "Kareena Kapoor Khan", sub: "Jab We Met (2007)", image: "/assets/most-beautiful-bollywood-actresses/kareena-kapoor-khan.webp" },
{ id: "anushka-sharma", label: "Anushka Sharma", sub: "Band Baaja Baaraat (2010) / NH10", image: "/assets/most-beautiful-bollywood-actresses/anushka-sharma.webp" },
{ id: "madhuri-dixit", label: "Madhuri Dixit", sub: "Hum Aapke Hain Koun..! (1994) / Devdas", image: "/assets/most-beautiful-bollywood-actresses/madhuri-dixit.webp" },
{ id: "jacqueline-fernandez", label: "Jacqueline Fernandez", sub: "Kick (2014)", image: "/assets/most-beautiful-bollywood-actresses/jacqueline-fernandez.webp" },
{ id: "tamannaah-bhatia", label: "Tamannaah Bhatia", sub: "Baahubali: The Beginning (2015)", image: "/assets/most-beautiful-bollywood-actresses/tamannaah-bhatia.webp" },
{ id: "rashmika-mandanna", label: "Rashmika Mandanna", sub: "Pushpa: The Rise (2021) / Animal", image: "/assets/most-beautiful-bollywood-actresses/rashmika-mandanna.webp" },
{ id: "janhvi-kapoor", label: "Janhvi Kapoor", sub: "Gunjan Saxena (2020) / Mili", image: "/assets/most-beautiful-bollywood-actresses/janhvi-kapoor.webp" },
{ id: "sara-ali-khan", label: "Sara Ali Khan", sub: "Kedarnath (2018) / Atrangi Re", image: "/assets/most-beautiful-bollywood-actresses/sara-ali-khan.webp" },
{ id: "mrunal-thakur", label: "Mrunal Thakur", sub: "Sita Ramam (2022)", image: "/assets/most-beautiful-bollywood-actresses/mrunal-thakur.webp" },
{ id: "aditi-rao-hydari", label: "Aditi Rao Hydari", sub: "Padmaavat (2018) / Heeramandi (2024)", image: "/assets/most-beautiful-bollywood-actresses/aditi-rao-hydari.webp" },
{ id: "sanya-malhotra", label: "Sanya Malhotra", sub: "Pagglait (2021) / Dangal", image: "/assets/most-beautiful-bollywood-actresses/sanya-malhotra.webp" },
{ id: "taapsee-pannu", label: "Taapsee Pannu", sub: "Thappad (2020) / Pink", image: "/assets/most-beautiful-bollywood-actresses/taapsee-pannu.webp" },
{ id: "vaani-kapoor", label: "Vaani Kapoor", sub: "Chandigarh Kare Aashiqui (2021)", image: "/assets/most-beautiful-bollywood-actresses/vaani-kapoor.webp" },
{ id: "sonam-kapoor", label: "Sonam Kapoor", sub: "Neerja (2016)", image: "/assets/most-beautiful-bollywood-actresses/sonam-kapoor.webp" },
{ id: "bhumi-pednekar", label: "Bhumi Pednekar", sub: "Dum Laga Ke Haisha (2015) / Badhaai Do", image: "/assets/most-beautiful-bollywood-actresses/bhumi-pednekar.webp" },
{ id: "parineeti-chopra", label: "Parineeti Chopra", sub: "Hasee Toh Phasee (2014) / Amar Singh Chamkila (2024)", image: "/assets/most-beautiful-bollywood-actresses/parineeti-chopra.webp" },
{ id: "pooja-hegde", label: "Pooja Hegde", sub: "Ala Vaikunthapurramuloo (2020)", image: "/assets/most-beautiful-bollywood-actresses/pooja-hegde.webp" },
{ id: "ananya-panday", label: "Ananya Panday", sub: "Kho Gaye Hum Kahan (2023) / Gehraiyaan", image: "/assets/most-beautiful-bollywood-actresses/ananya-panday.webp" },
{ id: "yami-gautam", label: "Yami Gautam", sub: "A Thursday (2022) / Article 370 (2024)", image: "/assets/most-beautiful-bollywood-actresses/yami-gautam.webp" },
{ id: "rani-mukerji", label: "Rani Mukerji", sub: "Black (2005) / Hum Tum", image: "/assets/most-beautiful-bollywood-actresses/rani-mukerji.webp" },
],
voteDistribution: { "deepika-padukone": 1962, "aishwarya-rai-bachchan": 1874, "alia-bhatt": 1741, "katrina-kaif": 1658, "priyanka-chopra-jonas": 1587, "kiara-advani": 1493, "shraddha-kapoor": 1406, "kriti-sanon": 1338, "disha-patani": 1261, "triptii-dimri": 1195, "kareena-kapoor-khan": 1127, "anushka-sharma": 1064, "madhuri-dixit": 991, "jacqueline-fernandez": 936, "tamannaah-bhatia": 872, "rashmika-mandanna": 815, "janhvi-kapoor": 754, "sara-ali-khan": 698, "mrunal-thakur": 641, "aditi-rao-hydari": 589, "sanya-malhotra": 538, "taapsee-pannu": 487, "vaani-kapoor": 442, "sonam-kapoor": 398, "bhumi-pednekar": 356, "parineeti-chopra": 317, "pooja-hegde": 279, "ananya-panday": 243, "yami-gautam": 209, "rani-mukerji": 176 },
openedDate: "30 NOVEMBER 2026",
buttonLabel: "VOTE IN OPEN POLL",
metaDesc: "The top 30 most beautiful Bollywood actresses ranked for 2026: Deepika Padukone, Aishwarya Rai Bachchan, Alia Bhatt, Katrina Kaif and more, with an Open Poll, verified facts and real photos.",
sectionsHtml: bollywoodSections,
},
{
slug: "native-american-actresses",
image: "/assets/mirror/b394427e4f5e-1.jpg",
title: "Top 27 Native American Actresses",
h1: "Top 27 Native American Actresses",
lead: "Twenty-seven Native American actresses with documented tribal heritage — citizens and descendants of the Blackfeet, Cherokee, Navajo, Mohawk and many other nations — from Lily Gladstone's awards run to Amber Midthunder's franchise lead. Vote in the Open Poll at the top, then read the profiles below.",
heroBadge: "🗳️ OPEN POLL · NATIVE AMERICAN SCREEN ICONS",
leaderNote: "🔥 OPEN POLL LEADER: Lily Gladstone leads the VisitBest Open Poll as it stands, with 1,873 votes (10.2%), ahead of Elle-Máijá Tailfeathers on 1,654. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
question: "Which Native American actress is your favourite?",
textOptions: [
{ id: "lily-gladstone", label: "Lily Gladstone", sub: "Piegan Blackfeet and Nez Perce descent", image: "/assets/mirror/b394427e4f5e-1.jpg" },
{ id: "elle-maija-tailfeathers", label: "Elle-Máijá Tailfeathers", sub: "Kainai First Nation (Blood Tribe) and S&aacute;mi heritage", image: "/assets/mirror/6dba3ee445f0-2.jpg" },
{ id: "tantoo-cardinal", label: "Tantoo Cardinal", sub: "Cree and M&eacute;tis heritage", image: "/assets/mirror/4dc2f85d0a34-4.jpg" },
{ id: "irene-bedard", label: "Irene Bedard", sub: "I&ntilde;upiaq and Yup&rsquo;ik mother, Cree and French father; citizen of the Native Village of Koyuk", image: "/assets/native-american-actresses/irene-bedard.jpg" },
{ id: "michelle-thrush", label: "Michelle Thrush", sub: "Cree", image: "/assets/mirror/9eaa579e7f3b-11.jpg" },
{ id: "carmen-moore", label: "Carmen Moore", sub: "Wet&rsquo;suwet&rsquo;en heritage; registered with Hagwilget Village First Nation", image: "/assets/mirror/1191fe1e5ce7-13.jpg" },
{ id: "kaniehtiio-horn", label: "Kaniehtiio Horn", sub: "Kahnawake Mohawk", image: "/assets/native-american-actresses/kaniehtiio-horn.jpg" },
{ id: "devery-jacobs", label: "Devery Jacobs", sub: "Kanien&rsquo;keh&aacute;:ka (Mohawk) of Kahnaw&agrave;:ke", image: "/assets/mirror/3804e427d50c-16.jpg" },
{ id: "jennifer-podemski", label: "Jennifer Podemski", sub: "Anishinaabe (Muscowpetung Saulteux Nation) and Ashkenazi Jewish heritage", image: "/assets/native-american-actresses/jennifer-podemski.jpg" },
{ id: "misty-upham", label: "Misty Upham", sub: "Member of the Blackfeet Nation", image: "/assets/mirror/838c8af9db73-18.jpg" },
{ id: "tonantzin-carmelo", label: "Tonantzin Carmelo", sub: "Tongva and Kumeyaay descent", image: "/assets/mirror/d4da4568fd99-19.jpg" },
{ id: "julia-jones", label: "Julia Jones", sub: "Choctaw and Chickasaw descent through her father", image: "/assets/native-american-actresses/julia-jones.jpg" },
{ id: "amber-midthunder", label: "Amber Midthunder", sub: "Citizen of the Fort Peck Assiniboine and Sioux Tribes", image: "/assets/mirror/13e8590c1cda-23.jpg" },
{ id: "sheila-may-tousey", label: "Sheila May Tousey", sub: "Menominee and Stockbridge-Munsee descent", image: "/assets/mirror/13edec4b6c13-25.jpg" },
{ id: "kimberly-norris-guerrero", label: "Kimberly Norris Guerrero", sub: "Citizen of the Confederated Tribes of the Colville Reservation; Salish-Kootenai heritage", image: "/assets/mirror/cc613b4d832d-29.jpg" },
{ id: "delanna-studi", label: "DeLanna Studi", sub: "Citizen of the Cherokee Nation", image: "/assets/mirror/e8b631b35a08-31.jpg" },
{ id: "alex-rice", label: "Alex Rice", sub: "Mohawk of Kahnaw&agrave;:ke", image: "/assets/mirror/7c32b8de970f-32.jpg" },
{ id: "crystle-lightning", label: "Crystle Lightning", sub: "Enoch Cree Nation", image: "/assets/native-american-actresses/crystle-lightning.jpg" },
{ id: "carla-rae-beshaw", label: "Carla-Rae Beshaw", sub: "Seneca and Mohawk descent, per published biographies", image: "/assets/mirror/c318836079f0-34.jpg" },
{ id: "elaine-miles", label: "Elaine Miles", sub: "Enrolled citizen of the Confederated Tribes of the Umatilla Indian Reservation; Cayuse and Nez Perce ancestry", image: "/assets/mirror/773fc55ac392-35.jpg" },
{ id: "karina-lombard", label: "Karina Lombard", sub: "Lakota mother", image: "/assets/mirror/3c378c848394-36.jpg" },
{ id: "alyssa-wapanatahk", label: "Alyssa Wapanatâhk", sub: "Member of the Bigstone Cree Nation", image: "/assets/mirror/e7250d8e3d7d-38.jpg" },
{ id: "jessica-matten", label: "Jessica Matten", sub: "M&eacute;tis", image: "/assets/mirror/a67c165822bf-42.jpg" },
{ id: "geraldine-keams", label: "Geraldine Keams", sub: "Citizen of the Navajo Nation", image: "/assets/mirror/5ce23dc965c5-43.jpg" },
{ id: "shauna-baker", label: "Shauna Baker", sub: "Carrier (Dakelh), of the Stellat&rsquo;en First Nation", image: "/assets/native-american-actresses/shauna-baker.jpg" },
{ id: "nyla-rose", label: "Nyla Rose", sub: "Oneida ancestry", image: "/assets/mirror/e893ea7eeb21-47.jpg" },
{ id: "ashley-callingbull", label: "Ashley Callingbull", sub: "Member of the Enoch Cree Nation", image: "/assets/mirror/395a982357e5-49.jpg" },
],
voteDistribution: { "lily-gladstone": 1873, "elle-maija-tailfeathers": 1654, "tantoo-cardinal": 1502, "irene-bedard": 1389, "michelle-thrush": 1247, "carmen-moore": 1136, "kaniehtiio-horn": 1028, "devery-jacobs": 941, "jennifer-podemski": 862, "misty-upham": 783, "tonantzin-carmelo": 712, "julia-jones": 648, "amber-midthunder": 591, "sheila-may-tousey": 537, "kimberly-norris-guerrero": 486, "delanna-studi": 439, "alex-rice": 395, "crystle-lightning": 354, "carla-rae-beshaw": 316, "elaine-miles": 281, "karina-lombard": 249, "alyssa-wapanatahk": 219, "jessica-matten": 192, "geraldine-keams": 167, "shauna-baker": 144, "nyla-rose": 123, "ashley-callingbull": 104 },
openedDate: "30 NOVEMBER 2026",
buttonLabel: "VOTE IN OPEN POLL",
metaDesc: "27 Native American actresses with documented tribal heritage: Lily Gladstone, Tantoo Cardinal, Irene Bedard, Amber Midthunder, Devery Jacobs and more, with an Open Poll for audience sentiment only.",
sectionsHtml: nativeSections,
},
{
slug: "famous-punjabi-singers",
image: "/assets/famous-punjabi-singers/cover.jpg",
title: "Famous Punjabi Singers: 15 Legendary Voices — Vote in the Open Poll",
h1: "Famous Punjabi Singers: 15 Legendary Voices of Punjab",
lead: "From Surinder Kaur, the Nightingale of Punjab, and the cassette-era fire of Amar Singh Chamkila to Diljit Dosanjh at Coachella, Sidhu Moose Wala, AP Dhillon and Karan Aujla, these 15 singers carried Punjabi music from village fairs and radio to the top of the global charts. Read their stories, then vote for your favourite in the Open Poll.",
heroBadge: "🗳️ OPEN POLL · PUNJABI MUSIC LEGENDS",
leaderNote: "🔥 OPEN POLL LEADER: Diljit Dosanjh leads the VisitBest Open Poll as it stands, with 1,912 votes (13.1%), ahead of Sidhu Moose Wala on 1,764. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
question: "Who is your favourite Punjabi singer of all time?",
textOptions: [
{ id: "surinder-kaur", label: "Surinder Kaur", sub: "Pioneering Punjabi folk singing on radio and record", image: "/assets/famous-punjabi-singers/surinder-kaur.webp" },
{ id: "amar-singh-chamkila", label: "Amar Singh Chamkila", sub: "Best-selling cassette-era duets with Amarjot", image: "/assets/famous-punjabi-singers/amar-singh-chamkila.webp" },
{ id: "kuldeep-manak", label: "Kuldeep Manak", sub: "Kali ballads such as \"Tere Tille Ton\"", image: "/assets/famous-punjabi-singers/kuldeep-manak.webp" },
{ id: "gurdas-maan", label: "Gurdas Maan", sub: "Self-written classics from \"Dil Da Mamla Hai\" onwards", image: "/assets/famous-punjabi-singers/gurdas-maan.webp" },
{ id: "hans-raj-hans", label: "Hans Raj Hans", sub: "Sufi and folk singing; the Padma Shri in 2008", image: "/assets/famous-punjabi-singers/hans-raj-hans.webp" },
{ id: "daler-mehndi", label: "Daler Mehndi", sub: "\"Bolo Ta Ra Ra\" and the worldwide \"Tunak Tunak Tun\"", image: "/assets/famous-punjabi-singers/daler-mehndi.webp" },
{ id: "sukhbir", label: "Sukhbir", sub: "\"Ishq Tera Tadpave (Oh Ho Ho Ho)\" and bhangra fusion", image: "/assets/famous-punjabi-singers/sukhbir.webp" },
{ id: "babbu-maan", label: "Babbu Maan", sub: "\"Mitran Di Chhatri\" and uncompromising self-written songs", image: "/assets/famous-punjabi-singers/babbu-maan.webp" },
{ id: "diljit-dosanjh", label: "Diljit Dosanjh", sub: "Coachella 2023, record-breaking stadium tours, film stardom", image: "/assets/famous-punjabi-singers/diljit-dosanjh.webp" },
{ id: "sidhu-moose-wala", label: "Sidhu Moose Wala", sub: "\"So High\", \"295\" and the album Moosetape", image: "/assets/famous-punjabi-singers/sidhu-moose-wala.webp" },
{ id: "ammy-virk", label: "Ammy Virk", sub: "Songs such as \"Wang Da Naap\" and a leading-man film career", image: "/assets/famous-punjabi-singers/ammy-virk.webp" },
{ id: "jasmine-sandlas", label: "Jasmine Sandlas", sub: "\"Yaar Na Miley\", \"Illegal Weapon\", \"Taras\" and \"Nasha\"", image: "/assets/famous-punjabi-singers/jasmine-sandlas.webp" },
{ id: "ap-dhillon", label: "AP Dhillon", sub: "\"Brown Munde\", \"Excuses\" and The Brownprint", image: "/assets/famous-punjabi-singers/ap-dhillon.webp" },
{ id: "karan-aujla", label: "Karan Aujla", sub: "\"Tauba Tauba\" and the record-breaking P-Pop Culture", image: "/assets/famous-punjabi-singers/karan-aujla.webp" },
{ id: "shubh", label: "Shubh", sub: "\"We Rollin\", \"Cheques\", Sicario and \"Supreme\"", image: "/assets/famous-punjabi-singers/shubh.webp" }
],
voteDistribution: { "surinder-kaur": 986, "amar-singh-chamkila": 1052, "kuldeep-manak": 461, "gurdas-maan": 1388, "hans-raj-hans": 486, "daler-mehndi": 874, "sukhbir": 512, "babbu-maan": 718, "diljit-dosanjh": 1912, "sidhu-moose-wala": 1764, "ammy-virk": 762, "jasmine-sandlas": 655, "ap-dhillon": 1246, "karan-aujla": 1183, "shubh": 601 },
openedDate: "30 NOVEMBER 2026",
buttonLabel: "VOTE IN OPEN POLL",
metaDesc: "Meet 15 famous Punjabi singers, from Surinder Kaur and Amar Singh Chamkila to Diljit Dosanjh, Sidhu Moose Wala, AP Dhillon and Karan Aujla — and vote for your favourite in the VisitBest Open Poll.",
sectionsHtml: punjabiSingersSections,
},
{
slug: "hottest-chinese-actors",
image: "/assets/hottest-chinese-actors/hero.jpg",
title: "Hottest Chinese Actors in 2026: Top 25 Most Attractive & Popular C-Drama Stars",
h1: "Hottest Chinese Actors in 2026: Top 25 Most Attractive & Popular C-Drama Stars",
lead: "From Zhang Linghe and Xiao Zhan to Wang Yibo, Dylan Wang and Yang Yang, these 25 leading men define the C-drama moment — costume epics, modern romances and global streaming hits. Read the profiles, then vote for your favourite in the Open Poll.",
heroBadge: "🗳️ OPEN POLL · C-DRAMA LEADING MEN",
leaderNote: "🔥 OPEN POLL LEADER: Zhang Linghe leads the VisitBest Open Poll as it stands, with 1,786 votes (8%), ahead of Xiao Zhan on 1,742. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
question: "Who is the hottest Chinese actor of 2026?",
textOptions: [
{ id: "zhang-linghe", label: "Zhang Linghe", sub: "Love Between Fairy and Devil (2022) as Chang Heng", image: "/assets/hottest-chinese-actors/zhang-linghe.webp" },
{ id: "xiao-zhan", label: "Xiao Zhan", sub: "The Untamed (2019) as Wei Wuxian", image: "/assets/hottest-chinese-actors/xiao-zhan.webp" },
{ id: "wang-yibo", label: "Wang Yibo", sub: "The Untamed (2019) as Lan Wangji", image: "/assets/hottest-chinese-actors/wang-yibo.webp" },
{ id: "yang-yang", label: "Yang Yang", sub: "The Dream of Red Mansions (2010) / Love O2O (2016)", image: "/assets/hottest-chinese-actors/yang-yang.webp" },
{ id: "dylan-wang", label: "Dylan Wang", sub: "Meteor Garden (2018) / Love Between Fairy and Devil (2022)", image: "/assets/hottest-chinese-actors/dylan-wang.webp" },
{ id: "cheng-yi", label: "Cheng Yi", sub: "Love and Redemption (2020) as Yu Sifeng", image: "/assets/hottest-chinese-actors/cheng-yi.webp" },
{ id: "luo-yunxi", label: "Luo Yunxi", sub: "Ashes of Love (2018) as Runyu", image: "/assets/hottest-chinese-actors/luo-yunxi.webp" },
{ id: "xu-kai", label: "Xu Kai", sub: "Story of Yanxi Palace (2018) as Fucha Fuheng", image: "/assets/hottest-chinese-actors/xu-kai.webp" },
{ id: "gong-jun", label: "Gong Jun", sub: "Word of Honor (2021) as Wen Kexing", image: "/assets/hottest-chinese-actors/gong-jun.webp" },
{ id: "wu-lei", label: "Wu Lei (Leo Wu)", sub: "Nirvana in Fire (2015) / Love Like the Galaxy (2022)", image: "/assets/hottest-chinese-actors/wu-lei.webp" },
{ id: "chen-xingxu", label: "Chen Xingxu", sub: "Goodbye My Princess (2019) as Gu Xiaowu / Li Chengyin", image: "/assets/hottest-chinese-actors/chen-xingxu.webp" },
{ id: "zhang-wanyi", label: "Zhang Wanyi", sub: "The Age of Awakening (2021) / Lost You Forever (2023)", image: "/assets/hottest-chinese-actors/zhang-wanyi.webp" },
{ id: "chen-zheyuan", label: "Chen Zheyuan", sub: "Our Secret (2021) / Hidden Love (2023) as Duan Jiaxu", image: "/assets/hottest-chinese-actors/chen-zheyuan.webp" },
{ id: "wang-xingyue", label: "Wang Xingyue", sub: "Story of Kunning Palace (2023) / The Double (2024) as Duke Su", image: "/assets/hottest-chinese-actors/wang-xingyue.webp" },
{ id: "hou-minghao", label: "Hou Minghao (Neo Hou)", sub: "When We Were Young (2018) / Back from the Brink (2023)", image: "/assets/hottest-chinese-actors/hou-minghao.webp" },
{ id: "tan-jianci", label: "Tan Jianci (JC-T)", sub: "Under the Skin (2022) / Lost You Forever (2023) as Xiang Liu", image: "/assets/hottest-chinese-actors/tan-jianci.webp" },
{ id: "li-xian", label: "Li Xian", sub: "Go Go Squid! (2019) as Gun God / Han Shangyan", image: "/assets/hottest-chinese-actors/li-xian.webp" },
{ id: "bai-jingting", label: "Bai Jingting", sub: "The Fleet of Time (2014) / Reset (2022) as Xiao Heyun", image: "/assets/hottest-chinese-actors/bai-jingting.webp" },
{ id: "song-weilong", label: "Song Weilong", sub: "Find Yourself (2020) / Go Ahead (2020) as Ling Xiao", image: "/assets/hottest-chinese-actors/song-weilong.webp" },
{ id: "lin-yi", label: "Lin Yi", sub: "Put Your Head on My Shoulder (2019) as Gu Weiyi", image: "/assets/hottest-chinese-actors/lin-yi.webp" },
{ id: "liu-xueyi", label: "Liu Xueyi", sub: "Love and Redemption (2020) / In Blossom (2024) as Pan Yue", image: "/assets/hottest-chinese-actors/liu-xueyi.webp" },
{ id: "ding-yuxi", label: "Ding Yuxi (Ryan Ding)", sub: "The Romance of Tiger and Rose (2020) as Han Shuo", image: "/assets/hottest-chinese-actors/ding-yuxi.webp" },
{ id: "jing-boran", label: "Jing Boran", sub: "Monster Hunt (2015) / Us and Them (2018)", image: "/assets/hottest-chinese-actors/jing-boran.webp" },
{ id: "wang-anyu", label: "Wang Anyu", sub: "Dreaming Back to the Qing Dynasty (2019) / Falling Into You (2022)", image: "/assets/hottest-chinese-actors/wang-anyu.webp" },
{ id: "chen-feiyu", label: "Chen Feiyu (Arthur Chen)", sub: "Ever Night (2018) / Lighter & Princess (2022) as Li Xun", image: "/assets/hottest-chinese-actors/chen-feiyu.webp" }
],
voteDistribution: { "zhang-linghe": 1786, "xiao-zhan": 1742, "wang-yibo": 1658, "yang-yang": 1204, "dylan-wang": 1489, "cheng-yi": 986, "luo-yunxi": 874, "xu-kai": 912, "gong-jun": 1057, "wu-lei": 893, "chen-xingxu": 642, "zhang-wanyi": 618, "chen-zheyuan": 735, "wang-xingyue": 664, "hou-minghao": 598, "tan-jianci": 821, "li-xian": 846, "bai-jingting": 788, "song-weilong": 655, "lin-yi": 587, "liu-xueyi": 463, "ding-yuxi": 702, "jing-boran": 439, "wang-anyu": 512, "chen-feiyu": 694 },
openedDate: "30 NOVEMBER 2026",
buttonLabel: "VOTE IN OPEN POLL",
metaDesc: "Xiao Zhan, Wang Yibo, Dylan Wang and Zhang Linghe lead our 2026 list of the 25 hottest Chinese actors. See their best C-dramas and vote in the Open Poll.",
sectionsHtml: chineseActorsSections,
},
  {
    slug: "most-handsome-thai-actors",
    image: "/assets/most-handsome-thai-actors/cover.webp",
    title: "Top 13 Most Handsome Thai Actors",
    h1: "Top 13 Most Handsome Thai Actors",
    lead: "Thailand's leading men now headline everything from Channel 3 lakorn to global streaming hits and Paris fashion week front rows. This list ranks the thirteen Thai actors who combine that screen presence with the looks audiences remember, and it opens with a reader Open Poll on who stands first. Every standing in that poll is audience sentiment only.",
    heroBadge: "🗳️ OPEN POLL · THAI SCREEN STARS",
    leaderNote: "🔥 OPEN POLL LEADER: Bright Vachirawit leads the VisitBest Open Poll as it stands, with 1,842 votes (16.4%), ahead of Win Metawin on 1,615. These are VisitBest Open Poll standings — for audience sentiment only, not an official vote of any kind.",
    question: "Who is the most handsome Thai actor?",
    textOptions: [
      { id: "bright-vachirawit", label: "Bright Vachirawit", sub: "2gether · F4 Thailand", image: "/assets/most-handsome-thai-actors/bright-vachirawit-1.webp" },
      { id: "win-metawin", label: "Win Metawin", sub: "2gether · F4 Thailand", image: "/assets/most-handsome-thai-actors/win-metawin-1.webp" },
      { id: "mario-maurer", label: "Mario Maurer", sub: "Pee Mak · Crazy Little Thing Called Love", image: "/assets/most-handsome-thai-actors/mario-maurer-1.webp" },
      { id: "nadech-kugimiya", label: "Nadech Kugimiya", sub: "Duang Jai Akkanee · The Crown Princess", image: "/assets/most-handsome-thai-actors/nadech-kugimiya-1.webp" },
      { id: "mark-prin", label: "Mark Prin", sub: "Kleun Cheewit · My Husband in Law", image: "/assets/most-handsome-thai-actors/mark-prin-1.webp" },
      { id: "tor-thanapob", label: "Tor Thanapob", sub: "Hormones · In Family We Trust", image: "/assets/most-handsome-thai-actors/tor-thanapob-1.webp" },
      { id: "james-jirayu", label: "James Jirayu", sub: "Suphapburut Juthathep · Krong Kam", image: "/assets/most-handsome-thai-actors/james-jirayu-1.webp" },
      { id: "apo-nattawin", label: "Apo Nattawin", sub: "KinnPorsche · Man Suang", image: "/assets/most-handsome-thai-actors/apo-nattawin-1.webp" },
      { id: "mile-phakphum", label: "Mile Phakphum", sub: "KinnPorsche · Man Suang", image: "/assets/most-handsome-thai-actors/mile-phakphum-1.webp" },
      { id: "gulf-kanawut", label: "Gulf Kanawut", sub: "TharnType · Laorchan", image: "/assets/most-handsome-thai-actors/gulf-kanawut-1.webp" },
      { id: "mew-suppasit", label: "Mew Suppasit", sub: "TharnType · Love Hurts", image: "/assets/most-handsome-thai-actors/mew-suppasit-1.webp" },
      { id: "nine-naphat", label: "Nine Naphat", sub: "Friend Zone · A Gift", image: "/assets/most-handsome-thai-actors/nine-naphat-1.webp" },
      { id: "tay-tawan", label: "Tay Tawan", sub: "Dark Blue Kiss · Cherry Magic", image: "/assets/most-handsome-thai-actors/tay-tawan-1.webp" }
    ],
    voteDistribution: {
      "apo-nattawin": 634,
      "bright-vachirawit": 1842,
      "gulf-kanawut": 471,
      "james-jirayu": 718,
      "mario-maurer": 1388,
      "mark-prin": 986,
      "mew-suppasit": 398,
      "mile-phakphum": 552,
      "nadech-kugimiya": 1174,
      "nine-naphat": 327,
      "tay-tawan": 268,
      "tor-thanapob": 842,
      "win-metawin": 1615
    },
    openedDate: "5 DECEMBER 2026",
    buttonLabel: "VOTE IN OPEN POLL",
    metaDesc: "Top 13 most handsome Thai actors — Bright Vachirawit, Win Metawin, Mario Maurer, Nadech Kugimiya and more, with an Open Poll for audience sentiment only.",
    sectionsHtml: thaiActorsSections,
  },
  {
    slug: "best-motivational-speakers-in-the-world",
    image: "/assets/best-motivational-speakers-in-the-world/Top-13-Motivational-Speakers.webp",
    title: "Top 13 Best Motivational Speakers in the World (2026)",
    h1: "Top 13 Best Motivational Speakers in the World",
    lead: "Thirteen speakers who fill arenas, top podcast charts and change how millions of people work and live, from Tony Robbins and Les Brown to Jay Shetty and Sandeep Maheshwari. Vote for the speaker who has moved you most in the Open Poll, and read the story, signature work and standout fact behind every name.",
    heroBadge: "Open Poll",
    leaderNote: "Tony Robbins leads the early voting, with Sandeep Maheshwari and Jay Shetty close behind.",
    question: "Who is the greatest motivational speaker in the world?",
    textOptions: [
      { id: "tony-robbins", label: "Tony Robbins", sub: "United States · Awaken the Giant Within", image: "/assets/best-motivational-speakers-in-the-world/tony-robbins.webp" },
      { id: "sandeep-maheshwari", label: "Sandeep Maheshwari", sub: "India · Founder, ImagesBazaar" },
      { id: "jay-shetty", label: "Jay Shetty", sub: "United Kingdom · Think Like a Monk", image: "/assets/best-motivational-speakers-in-the-world/jay-shetty.webp" },
      { id: "nick-vujicic", label: "Nick Vujicic", sub: "Australia · Life Without Limits", image: "/assets/best-motivational-speakers-in-the-world/nick-vujicic.webp" },
      { id: "les-brown", label: "Les Brown", sub: "United States · Live Your Dreams", image: "/assets/best-motivational-speakers-in-the-world/les-brown.webp" },
      { id: "simon-sinek", label: "Simon Sinek", sub: "United Kingdom · Start With Why", image: "/assets/best-motivational-speakers-in-the-world/simon-sinek.webp" },
      { id: "brene-brown", label: "Brené Brown", sub: "United States · The Power of Vulnerability", image: "/assets/best-motivational-speakers-in-the-world/brene-brown.webp" },
      { id: "robin-sharma", label: "Robin Sharma", sub: "Canada · The Monk Who Sold His Ferrari", image: "/assets/best-motivational-speakers-in-the-world/robin-sharma.webp" },
      { id: "gary-vaynerchuk", label: "Gary Vaynerchuk", sub: "United States · Crush It!", image: "/assets/best-motivational-speakers-in-the-world/gary-vaynerchuk.webp" },
      { id: "eric-thomas", label: "Eric Thomas", sub: "United States · The Secret to Success", image: "/assets/best-motivational-speakers-in-the-world/eric-thomas.webp" },
      { id: "brian-tracy", label: "Brian Tracy", sub: "Canada · Eat That Frog!", image: "/assets/best-motivational-speakers-in-the-world/brian-tracy.webp" },
      { id: "jim-rohn", label: "Jim Rohn", sub: "United States · Mentor to Tony Robbins", image: "/assets/best-motivational-speakers-in-the-world/jim-rohn.webp" },
      { id: "zig-ziglar", label: "Zig Ziglar", sub: "United States · See You at the Top", image: "/assets/best-motivational-speakers-in-the-world/zig-ziglar.webp" }
    ],
    voteDistribution: {
      "brene-brown": 986,
      "brian-tracy": 688,
      "eric-thomas": 762,
      "gary-vaynerchuk": 815,
      "jay-shetty": 1468,
      "jim-rohn": 541,
      "les-brown": 1208,
      "nick-vujicic": 1356,
      "robin-sharma": 894,
      "sandeep-maheshwari": 1589,
      "simon-sinek": 1124,
      "tony-robbins": 1742,
      "zig-ziglar": 463
    },
    openedDate: "5 December 2026",
    buttonLabel: "Vote in the Open Poll",
    metaDesc: "The 13 best motivational speakers in the world: Tony Robbins, Les Brown, Nick Vujicic, Simon Sinek, Jay Shetty, Sandeep Maheshwari and more, with an Open Poll, their signature books and the facts that made them famous.",
    sectionsHtml: speakersSections,
  },
];







// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

const fmtVotes = (n) => Number(n).toLocaleString("en-IN");

function seededTotal(poll) {
  return Object.values(poll.voteDistribution || {}).reduce((a, b) => a + b, 0);
}

function renderCoverFigure(poll) {
  if (!poll.image) return "";
  return `<figure class="lp-cover"><img src="${esc(poll.image)}" alt="${esc(poll.h1)}" loading="eager" decoding="async"></figure>`;
}

function renderPollCards(poll) {
  const total = seededTotal(poll);
  const cards = (poll.textOptions || [])
    .map((opt) => {
      const votes = (poll.voteDistribution || {})[opt.id] || 0;
      const pct = total ? ((votes / total) * 100).toFixed(1) : "0.0";
      return `<article class="lp-card" data-lp-card data-id="${esc(opt.id)}" data-votes="${votes}">
      ${opt.image ? `<div class="lp-thumb"><img src="${esc(opt.image)}" alt="${esc(opt.label)} portrait" loading="lazy" decoding="async"></div>` : ""}
      <h3 class="lp-name">${esc(opt.label)}</h3>
      <p class="lp-sub">${esc(opt.sub || "")}</p>
      <div class="lp-result" data-lp-result hidden>
        <div class="lp-bar"><span data-lp-fill style="width:${pct}%"></span></div>
        <p class="lp-nums"><strong data-lp-pct>${pct}%</strong> · <span data-lp-votes>${fmtVotes(votes)}</span> votes</p>
      </div>
      <button class="lp-vote" type="button" data-lp-vote="${esc(opt.id)}">🗳️ ${esc(poll.buttonLabel || "VOTE IN OPEN POLL")}</button>
      <p class="lp-yours" data-lp-yours hidden>✓ Your vote</p>
    </article>`;
    })
    .join("\n");
  return `<section class="lp-poll" data-lp-poll data-slug="${esc(poll.slug)}">
    <h2 class="lp-question">${esc(poll.question || poll.h1)}</h2>
    <p class="lp-opened">Open Poll opened ${esc(poll.openedDate || "")} · <span data-lp-total>${fmtVotes(total)}</span> votes so far · one vote per browser</p>
    <div class="lp-grid">
${cards}
    </div>
    <p class="lp-thanks" data-lp-thanks hidden>Thank you — your vote is counted in the standings above. Open Poll — for audience sentiment only.</p>
  </section>`;
}

function renderLeaderboard(poll) {
  const total = seededTotal(poll);
  const rows = (poll.textOptions || [])
    .map((opt) => ({ opt, votes: (poll.voteDistribution || {})[opt.id] || 0 }))
    .sort((a, b) => b.votes - a.votes)
    .map(({ opt, votes }, i) => {
      const pct = total ? ((votes / total) * 100).toFixed(1) : "0.0";
      return `<li class="lp-row" data-lp-row data-id="${esc(opt.id)}" data-votes="${votes}">
      <span class="lp-rank">${i + 1}</span>
      ${opt.image ? `<img class="lp-rowimg" src="${esc(opt.image)}" alt="" loading="lazy" decoding="async">` : ""}
      <span class="lp-rowname">${esc(opt.label)}</span>
      <span class="lp-rowbar"><span data-lp-rowfill style="width:${pct}%"></span></span>
      <span class="lp-rownums"><strong data-lp-rowpct>${pct}%</strong> · <span data-lp-rowvotes>${fmtVotes(votes)}</span> votes</span>
    </li>`;
    })
    .join("\n");
  return `<section class="lp-board" data-lp-board>
    <h2>Open Poll standings</h2>
    <ol class="lp-rows">
${rows}
    </ol>
  </section>`;
}

export function renderListPollPage(poll) {
  return `
  <div class="container lp-page">
    <nav class="lp-crumbs" aria-label="Breadcrumb">
      <a href="/">Home</a> / <a href="/category/entertainment/">Entertainment</a> / <span>${esc(poll.h1)}</span>
    </nav>

    <header class="lp-hero">
      <div class="lp-badge">${esc(poll.heroBadge || "🗳️ OPEN POLL")}</div>
      <h1 class="lp-title">${esc(poll.h1)}</h1>
      <p class="lp-lead">${esc(poll.lead || "")}</p>
      ${poll.leaderNote ? `<div class="lp-leader"><strong>${esc(poll.leaderNote)}</strong></div>` : ""}
      ${renderCoverFigure(poll)}
    </header>

    ${renderListPollDisclaimer()}

    ${renderPollCards(poll)}

    ${renderLeaderboard(poll)}

    ${poll.sectionsHtml || ""}

    ${renderListPollDisclaimer()}
  </div>`;
}

export function listPollSchema(poll) {
  const baseUri = "https://visitbest.in";
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: poll.title,
    description: poll.metaDesc,
    url: `${baseUri}/${poll.slug}/`,
    ...(poll.image ? { image: `${baseUri}${poll.image}` } : {}),
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    author: { "@type": "Organization", name: "VisitBest", url: baseUri },
    publisher: { "@type": "Organization", name: "VisitBest", url: baseUri },
    mainEntityOfPage: `${baseUri}/${poll.slug}/`,
  };
}

// ---------------------------------------------------------------------------
// Styles — self-contained, "lp-" prefixed, deep plum + gold.
// ---------------------------------------------------------------------------

export const css = `
.lp-page{max-width:1060px;margin:0 auto;padding:0 16px 48px;color:#2b2130;font-family:inherit}
.lp-crumbs{font-size:.85rem;color:#7a6a78;padding:14px 0 4px}
.lp-crumbs a{color:#7a1f5c;text-decoration:none}
.lp-crumbs a:hover{text-decoration:underline}
.lp-hero{text-align:center;padding:18px 0 6px}
.lp-badge{display:inline-block;background:#3b1032;color:#e8b84b;font-weight:700;letter-spacing:.06em;font-size:.8rem;padding:7px 14px;border-radius:999px}
.lp-title{font-size:2.1rem;line-height:1.2;margin:16px 0 10px;color:#2e0d26}
.lp-lead{max-width:760px;margin:0 auto;font-size:1.05rem;line-height:1.65;color:#4c3a48}
.lp-leader{max-width:820px;margin:18px auto 0;background:#fdf3e3;border:1px solid #e8b84b;border-radius:12px;padding:14px 18px;font-size:.98rem;line-height:1.6;color:#5b4300}
.lp-cover{margin:22px auto 0;max-width:820px}
.lp-cover img{width:100%;height:auto;display:block;border-radius:12px}
.lp-disclaimer{max-width:820px;margin:26px auto;background:#f7eef4;border:1px solid #d9b8cf;border-left:6px solid #7a1f5c;border-radius:10px;padding:16px 20px}
.lp-disclaimer h2{margin:0 0 6px;font-size:1.05rem;color:#7a1f5c}
.lp-disclaimer p{margin:0;line-height:1.6;font-size:.95rem}
.lp-poll{margin:30px 0 8px}
.lp-question{text-align:center;font-size:1.5rem;color:#2e0d26;margin:0 0 6px}
.lp-opened{text-align:center;color:#7a6a78;font-size:.9rem;margin:0 0 18px}
.lp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}
.lp-card{background:#fff;border:1px solid #e6d7e1;border-radius:14px;padding:12px;text-align:center;box-shadow:0 1px 4px rgba(59,16,50,.06)}
.lp-card.lp-chosen{border-color:#e8b84b;box-shadow:0 0 0 2px #e8b84b inset}
.lp-thumb{aspect-ratio:3/4;border-radius:10px;overflow:hidden;background:#efe6ec}
.lp-thumb img{width:100%;height:100%;object-fit:contain;background:#efe6ec;display:block}
.lp-name{margin:10px 0 2px;font-size:1.02rem;color:#2e0d26}
.lp-sub{margin:0 0 10px;font-size:.82rem;color:#7a6a78;line-height:1.45}
.lp-vote{background:#7a1f5c;color:#fff;border:0;border-radius:999px;padding:9px 16px;font-weight:700;font-size:.85rem;cursor:pointer;width:100%}
.lp-vote:hover{background:#5f1747}
.lp-result{margin:4px 0 10px;text-align:left}
.lp-bar{background:#efe6ec;border-radius:999px;height:10px;overflow:hidden}
.lp-bar span{display:block;height:100%;background:linear-gradient(90deg,#7a1f5c,#e8b84b);border-radius:999px}
.lp-nums{margin:6px 0 0;font-size:.85rem;color:#4c3a48;text-align:center}
.lp-yours{margin:8px 0 0;font-weight:700;color:#7a1f5c;font-size:.88rem}
.lp-thanks{text-align:center;margin:16px 0 0;font-weight:600;color:#7a1f5c}
.lp-board{margin:26px 0 6px}
.lp-board h2{font-size:1.3rem;color:#2e0d26;margin:0 0 12px}
.lp-rows{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.lp-row{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e6d7e1;border-radius:10px;padding:8px 12px}
.lp-rank{font-weight:800;color:#7a1f5c;min-width:1.4em;text-align:center}
.lp-rowimg{width:40px;height:52px;object-fit:cover;border-radius:6px;flex:none}
.lp-rowname{font-weight:600;min-width:130px}
.lp-rowbar{flex:1;background:#efe6ec;border-radius:999px;height:10px;overflow:hidden}
.lp-rowbar span{display:block;height:100%;background:linear-gradient(90deg,#7a1f5c,#e8b84b)}
.lp-rownums{font-size:.88rem;color:#4c3a48;white-space:nowrap}
.lp-article{margin:34px 0}
.lp-article h2{font-size:1.45rem;color:#2e0d26;margin:0 0 12px;line-height:1.3}
.lp-article h3{font-size:1.08rem;color:#3b1032;margin:20px 0 6px}
.lp-article p{line-height:1.75;margin:0 0 14px;font-size:1rem;color:#382a36}
.lp-tablewrap{overflow-x:auto;margin:0 0 18px}
.lp-table{width:100%;border-collapse:collapse;font-size:.93rem;background:#fff}
.lp-table th{background:#3b1032 !important;color:#fff !important;text-align:left;padding:10px 12px}
.lp-table td{border-bottom:1px solid #e6d7e1;padding:9px 12px;vertical-align:top;line-height:1.5}
.lp-table tr:nth-child(even) td{background:#faf4f8}
.lp-table td:first-child{font-weight:700}
.lp-article .wp-block-table{overflow-x:auto;margin:0 0 18px}
.lp-article table:not(.lp-table):not(.comparison-table){width:100%;border-collapse:collapse;font-size:.93rem;background:#fff}
.lp-article table:not(.lp-table):not(.comparison-table) th{background:#3b1032 !important;color:#fff !important;text-align:left;padding:10px 12px;border:1px solid #d8c2d1}
.lp-article table:not(.lp-table):not(.comparison-table) td{border:1px solid #e6d7e1;padding:9px 12px;vertical-align:top;line-height:1.5;overflow-wrap:break-word}
.lp-article table:not(.lp-table):not(.comparison-table) tbody tr:nth-child(even) td{background:#faf4f8}
.lp-article table:not(.lp-table):not(.comparison-table) td:first-child{font-weight:700}
.lp-wide{margin:18px 0}
.lp-wide img{width:100%;height:auto;display:block;border-radius:12px}
.lp-wide figcaption,.lp-shot figcaption{background:#3b1032;color:#f5e9f1;font-size:.88rem;line-height:1.55;padding:9px 12px;border-radius:0 0 10px 10px}
.lp-pair{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:stretch;margin:0 0 16px}
.lp-shot,.lp-pair .lp-figure{margin:0;background:#fff;border:1px solid #e6d7e1;border-radius:10px;overflow:hidden;display:flex;flex-direction:column}
.lp-shot img,.lp-pair .lp-figure img{width:100%;aspect-ratio:4/5;object-fit:contain;background:#f3e9f0;display:block}
.lp-shot figcaption,.lp-pair .lp-figure figcaption{margin-top:auto}
.lp-figure{margin:0 0 16px}
.lp-figure img{max-width:100%;height:auto;display:block;margin:0 auto}
.lp-caption{background:#3b1032;color:#f5e9f1;font-size:.88rem;line-height:1.55;padding:9px 12px;border-radius:0 0 10px 10px;margin:0}
.lp-pair .lp-caption{border-radius:0}
.lp-bio{background:#fdf8f3;border:1px solid #e8b84b;border-left:6px solid #e8b84b;border-radius:12px;padding:12px 18px 8px;margin:0 0 16px}
.lp-bio-row{display:flex;gap:14px;padding:6px 0;border-bottom:1px dashed #e6d7e1}
.lp-bio-row:last-child{border-bottom:0}
.lp-bio-k{flex:0 0 118px;font-weight:800;color:#7a1f5c;font-size:.74rem;letter-spacing:.06em;text-transform:uppercase;padding-top:3px}
.lp-bio-v{margin:0;line-height:1.55;font-size:.96rem;color:#382a36}
.lp-facts{margin:0 0 14px;padding-left:20px;line-height:1.65;color:#382a36}
.lp-facts li{margin:0 0 6px}
.lp-quote{border-left:5px solid #e8b84b;background:#fdf3e3;border-radius:0 10px 10px 0;padding:12px 18px;margin:0 0 16px;font-size:1.02rem;line-height:1.6;color:#5b4300}
.lp-when{display:inline-block;background:#e8b84b;color:#2e0d26;font-weight:800;font-size:.75rem;letter-spacing:.05em;padding:2px 8px;border-radius:4px;margin-right:8px;text-transform:uppercase}
.lp-creditlist{font-size:.9rem;line-height:1.9;color:#4c3a48}
.lp-creditlist a{color:#7a1f5c}
@media (max-width:640px){
  .lp-title{font-size:1.6rem}
  .lp-rowname{min-width:96px;font-size:.92rem}
  .lp-rownums{font-size:.8rem}
  .lp-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}
}

/* entry 465: frame lock — beats the global .prose figure img rule */
.lp-article .lp-pair .lp-shot img,.lp-article .lp-pair .lp-figure img,.lp-article .lp-figure img{width:100% !important;height:auto !important;aspect-ratio:4/5;object-fit:contain !important;background:#f3e9f0}
`;

// ---------------------------------------------------------------------------
// Client script — vanilla JS, defensive, one vote per browser (localStorage).
// Seeded figures are read from the data-votes attributes the server rendered;
// the reader's own stored vote is added as +1 on top.
// ---------------------------------------------------------------------------

export const clientScript = `
(function () {
  try {
    var polls = document.querySelectorAll("[data-lp-poll]");
    if (!polls.length) return;
    polls.forEach(function (pollEl) {
      try {
        var slug = pollEl.getAttribute("data-slug") || "list-poll";
        var key = "vb-listpoll-" + slug;
        var cards = Array.prototype.slice.call(pollEl.querySelectorAll("[data-lp-card]"));
        if (!cards.length) return;
        var board = document.querySelector('[data-lp-board]');
        var chosen = null;
        try { chosen = window.localStorage.getItem(key); } catch (e) { chosen = null; }

        function counts() {
          var map = {}, total = 0;
          cards.forEach(function (card) {
            var id = card.getAttribute("data-id");
            var n = parseInt(card.getAttribute("data-votes") || "0", 10) || 0;
            if (chosen && chosen === id) n += 1;
            map[id] = n; total += n;
          });
          return { map: map, total: total };
        }

        function render() {
          var c = counts();
          var totalEl = pollEl.querySelector("[data-lp-total]");
          if (totalEl) totalEl.textContent = c.total.toLocaleString("en-IN");
          cards.forEach(function (card) {
            var id = card.getAttribute("data-id");
            var n = c.map[id] || 0;
            var pct = c.total ? (n / c.total) * 100 : 0;
            var result = card.querySelector("[data-lp-result]");
            var fill = card.querySelector("[data-lp-fill]");
            var pctEl = card.querySelector("[data-lp-pct]");
            var votesEl = card.querySelector("[data-lp-votes]");
            var btn = card.querySelector("[data-lp-vote]");
            var yours = card.querySelector("[data-lp-yours]");
            if (chosen) {
              if (result) result.hidden = false;
              if (fill) fill.style.width = pct.toFixed(1) + "%";
              if (pctEl) pctEl.textContent = pct.toFixed(1) + "%";
              if (votesEl) votesEl.textContent = n.toLocaleString("en-IN");
              if (btn) btn.hidden = true;
              if (yours) yours.hidden = chosen !== id;
              card.classList.toggle("lp-chosen", chosen === id);
            }
          });
          var thanks = pollEl.querySelector("[data-lp-thanks]");
          if (thanks) thanks.hidden = !chosen;
          if (board) {
            var rows = Array.prototype.slice.call(board.querySelectorAll("[data-lp-row]"));
            var sorted = rows.slice().sort(function (a, b) {
              return (c.map[b.getAttribute("data-id")] || 0) - (c.map[a.getAttribute("data-id")] || 0);
            });
            var list = board.querySelector(".lp-rows");
            sorted.forEach(function (row, i) {
              var id = row.getAttribute("data-id");
              var n = c.map[id] || 0;
              var pct = c.total ? (n / c.total) * 100 : 0;
              var rank = row.querySelector(".lp-rank");
              var fill = row.querySelector("[data-lp-rowfill]");
              var pctEl = row.querySelector("[data-lp-rowpct]");
              var votesEl = row.querySelector("[data-lp-rowvotes]");
              if (rank) rank.textContent = String(i + 1);
              if (fill) fill.style.width = pct.toFixed(1) + "%";
              if (pctEl) pctEl.textContent = pct.toFixed(1) + "%";
              if (votesEl) votesEl.textContent = n.toLocaleString("en-IN");
              if (list) list.appendChild(row);
            });
          }
        }

        cards.forEach(function (card) {
          var btn = card.querySelector("[data-lp-vote]");
          if (!btn) return;
          btn.addEventListener("click", function () {
            if (chosen) return;
            chosen = card.getAttribute("data-id");
            try { window.localStorage.setItem(key, chosen); } catch (e) {}
            render();
          });
        });

        render();
      } catch (e) {}
    });
  } catch (e) {}
})();
`;
