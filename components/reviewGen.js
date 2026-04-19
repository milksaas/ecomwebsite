// ============================================================
// MANMADE — Review Generator
// Provides window.MMReviews.generate({ count, productKey, filter, withImages, page, productLabel })
// Returns an array of review objects for ReviewWall / review widgets.
// ============================================================

(function () {
  const FIRST = ['Marcus','Jason','David','Ryan','Brian','Kyle','Tyler','Chris','Mike','Alex','Nick','Jordan','Matt','Ben','Dan','Greg','Trevor','Eric','Sam','Kevin','Luis','Jose','Anthony','Patrick','Scott','Adam','Ethan','Dylan','Sean','Will','Jake','Andrew','Derek','Tom','Paul','Jeremy','Josh','Nate','Omar','Vince','Caleb','Miles','Ian','Cole','Hunter','Wes','Evan','Reed','Graham','Xavier'];
  const LAST_INITIAL = ['M.','J.','D.','R.','B.','K.','T.','C.','S.','A.','N.','P.','W.','L.','G.','F.','H.','E.'];
  const LOCATIONS = ['Austin, TX','Denver, CO','Brooklyn, NY','Los Angeles, CA','Chicago, IL','Atlanta, GA','Seattle, WA','Phoenix, AZ','Miami, FL','Boston, MA','Portland, OR','Dallas, TX','Nashville, TN','San Diego, CA','Minneapolis, MN','Charlotte, NC','Philadelphia, PA','Houston, TX','Kansas City, MO','Salt Lake City, UT'];

  const DAYS = ['2 days ago','5 days ago','1 week ago','2 weeks ago','3 weeks ago','1 month ago','6 weeks ago','2 months ago','3 months ago'];

  // Reviews organized by angle. Each filter pulls from a matching bucket.
  const REVIEWS = {
    bumps: [
      { stars: 5, title: 'Bumps are gone.', body: "Been fighting razor bumps since college. Two weeks with this and my neck is finally clear. The ceramic head doesn't tug.", tags: ['Razor bumps','Sensitive skin'] },
      { stars: 5, title: 'First trimmer that didn\'t wreck my skin.', body: "Ingrown hairs were a constant. Switched to this and within a month they're basically gone. Not sure what's different but it works.", tags: ['Ingrowns','Skin'] },
      { stars: 5, title: 'Dermatologist approved (mine).', body: "Showed this to my derm. She said the rounded ceramic head was smart — less trauma. Cleared up my bumps in about 3 weeks.", tags: ['Razor bumps','Dermatologist'] },
      { stars: 4, title: 'Works as advertised.', body: "Bumps faded after consistent use. Took about 10 days. Worth it.", tags: ['Razor bumps'] },
      { stars: 5, title: 'Finally.', body: "Every other trimmer gave me razor burn. This one doesn't. Idk what else to say. It just works.", tags: ['Razor burn'] },
    ],
    safety: [
      { stars: 5, title: 'Zero cuts.', body: "Three months of use. Including some risky areas. Not a single nick. That's never happened with any trimmer I've owned.", tags: ['No cuts','SkinSafe'] },
      { stars: 5, title: 'Peace of mind.', body: "The way the head is shaped, it physically can't pinch or cut. I've stopped being nervous about shaving.", tags: ['Skin safety'] },
      { stars: 5, title: 'My wife noticed.', body: "She said, \"You're not complaining about cuts anymore.\" She was right. Haven't had one since I switched.", tags: ['Partner noticed'] },
      { stars: 4, title: 'Legit safe.', body: "Can't cut myself with this thing. Tried. Doesn't happen.", tags: ['No cuts'] },
      { stars: 5, title: 'Dry shave, no blood.', body: "I shave dry because I'm lazy. Every other trimmer = at least one nick. This one, nothing.", tags: ['Dry shave','No cuts'] },
    ],
    speed: [
      { stars: 5, title: '3 minutes, done.', body: "My whole routine went from 15 minutes to about 3. Charge lasts forever too. Haven't plugged it in in 2 weeks.", tags: ['Fast','Battery'] },
      { stars: 5, title: 'Morning routine saver.', body: "Quick, clean, no mess. I do it in the shower in like 90 seconds and move on.", tags: ['Fast','Shower'] },
      { stars: 5, title: 'Battery is insane.', body: "Charged it once when it arrived. 6 weeks later, still going. I shave daily.", tags: ['Battery'] },
      { stars: 4, title: 'Fast & quiet.', body: "Way quieter than my old one. My kid sleeps through it now.", tags: ['Quiet','Fast'] },
      { stars: 5, title: 'Cuts my time in half.', body: "Used to dread the shower. Now I don't. Takes 2 minutes tops.", tags: ['Speed','Routine'] },
    ],
    partner: [
      { stars: 5, title: 'Wife approved.', body: "She told me whatever I did recently, keep doing it. This is what I did.", tags: ['Partner noticed'] },
      { stars: 5, title: 'Girlfriend noticed immediately.', body: "First night after using this, she said I felt different. In a good way. Didn't tell her about the trimmer for a week.", tags: ['Partner noticed','Confidence'] },
      { stars: 5, title: 'Changed intimacy.', body: "Not exaggerating — things have been noticeably better in bed. I feel cleaner, she notices. Worth way more than $65.", tags: ['Intimacy','Partner noticed'] },
      { stars: 5, title: 'My wife bought me a second one.', body: "For travel. That's how much she likes the difference.", tags: ['Partner noticed','Travel'] },
      { stars: 4, title: 'Subtle but real.', body: "She hasn't said anything directly but I can tell she's noticed. Feel better about it.", tags: ['Partner noticed','Confidence'] },
    ],
    over40: [
      { stars: 5, title: '47 and finally got it right.', body: "Tried every razor, trimmer, and cream over 25 years. Nothing touches this. Wish I'd had it at 25.", tags: ['Over 40'] },
      { stars: 5, title: 'Easier on older skin.', body: "My skin doesn't bounce back like it used to. This doesn't irritate. Huge difference.", tags: ['Over 40','Sensitive skin'] },
      { stars: 5, title: '52, been looking for this forever.', body: "At my age I need something that works without drama. This is it. Simple.", tags: ['Over 40'] },
      { stars: 4, title: 'Good tool for grown men.', body: "Not a gimmick. Just a well-engineered trimmer. Appreciate that.", tags: ['Over 40','Quality'] },
    ],
    under30: [
      { stars: 5, title: 'Worth the hype.', body: "Saw it on TikTok and was skeptical. It's actually that good. Ordered another for my brother.", tags: ['Under 30'] },
      { stars: 5, title: '24 and cleared up.', body: "Fought ingrowns since puberty. Three weeks in, they're gone. Don't sleep on this.", tags: ['Under 30','Ingrowns'] },
      { stars: 5, title: 'Best purchase of the year.', body: "I've spent stupid money on tech. This $65 thing made more daily difference than any of it.", tags: ['Under 30','Value'] },
      { stars: 4, title: 'Good rec from a buddy.', body: "Friend told me about it. Glad I listened. Smooth, no cuts.", tags: ['Under 30'] },
    ],
    photo: [
      { stars: 5, title: 'Before / after.', body: "Pic 1: 6 weeks ago with my old razor. Pic 2: now. The difference is wild.", tags: ['Before/After','Photos'], photoLabel: 'BEFORE / AFTER' },
      { stars: 5, title: 'Proof.', body: "Posting a photo because I didn't believe the reviews either. Skin is genuinely clear now.", tags: ['Photos'], photoLabel: 'CLEAR SKIN' },
      { stars: 5, title: 'Unboxing + result.', body: "Arrived in unmarked box like they said. Set up in 30 seconds. Results in a week.", tags: ['Unboxing','Photos'], photoLabel: 'UNBOXING' },
      { stars: 4, title: 'Night & day.', body: "Photo is my neck 3 weeks apart. Not even the same skin.", tags: ['Before/After','Photos'], photoLabel: 'NECK 3 WEEKS' },
    ],
    general: [
      { stars: 5, title: 'Actually lives up to the hype.', body: "I was skeptical of the marketing. It's real. Best trimmer I've owned, hands down.", tags: ['Quality'] },
      { stars: 5, title: 'Build quality is great.', body: "Feels solid in the hand. Not cheap plastic. Worth $65.", tags: ['Build','Quality'] },
      { stars: 5, title: 'Charging is simple.', body: "USB-C, which I have 10 of. Full charge in like an hour.", tags: ['Charging','Easy'] },
      { stars: 4, title: 'Very happy.', body: "Does what it says. Shaves close. Doesn't cut. Battery lasts.", tags: ['Overall'] },
      { stars: 5, title: 'Glad I found this.', body: "Cancelled my Philips order after reading the reviews. No regrets.", tags: ['Quality'] },
      { stars: 5, title: 'Packaging was classy.', body: "Tiny detail but the unboxing felt premium. Good first impression.", tags: ['Packaging'] },
      { stars: 3, title: 'Good but not perfect.', body: "Works well. Wish the charging cable was longer.", tags: ['Minor issue'] },
      { stars: 5, title: 'Travels well.', body: "Fits in my dopp kit. Battery handles a 2-week trip easily.", tags: ['Travel','Battery'] },
      { stars: 5, title: 'Quiet.', body: "My last trimmer sounded like a dentist drill. This is a hum. Love that.", tags: ['Quiet'] },
      { stars: 4, title: 'Does the job.', body: "Solid tool. Not life-changing but not overhyped either.", tags: ['Overall'] },
    ],
  };

  const FILTER_MAP = {
    all:     [...REVIEWS.general, ...REVIEWS.bumps, ...REVIEWS.safety, ...REVIEWS.speed, ...REVIEWS.partner, ...REVIEWS.over40, ...REVIEWS.under30, ...REVIEWS.photo],
    photos:  REVIEWS.photo,
    bumps:   REVIEWS.bumps,
    safety:  REVIEWS.safety,
    speed:   REVIEWS.speed,
    partner: REVIEWS.partner,
    over40:  REVIEWS.over40,
    under30: REVIEWS.under30,
  };

  // Seeded pseudo-random so the same page/filter gives a stable set
  function mulberry32(seed) {
    return function () {
      let t = seed += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashKey(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function generate(opts = {}) {
    const {
      count = 9,
      productKey = 'trimmer',
      productLabel = 'ManMade Precision Trimmer',
      filter = 'all',
      withImages = true,
      page = 1,
    } = opts;

    const bucket = FILTER_MAP[filter] || REVIEWS.general;
    const seed = hashKey(`${productKey}|${filter}|${page}`);
    const rand = mulberry32(seed);

    const out = [];
    for (let i = 0; i < count; i++) {
      const base = bucket[Math.floor(rand() * bucket.length)];
      const first = FIRST[Math.floor(rand() * FIRST.length)];
      const lastI = LAST_INITIAL[Math.floor(rand() * LAST_INITIAL.length)];
      const loc = LOCATIONS[Math.floor(rand() * LOCATIONS.length)];
      const days = DAYS[Math.floor(rand() * DAYS.length)];

      // Give every card on page 1 a photo if filter is 'photos' OR 'all' and slot is early
      const isPhotoFilter = filter === 'photos' || base.photoLabel;
      const hasPhoto = withImages && (isPhotoFilter || (filter === 'all' && i % 3 === 0));

      out.push({
        id: `${seed}-${i}`,
        stars: base.stars,
        title: base.title,
        body: base.body,
        tags: base.tags || [],
        name: `${first} ${lastI}`,
        location: loc,
        days,
        verified: rand() > 0.05,
        hasPhoto,
        photoLabel: base.photoLabel || (hasPhoto ? ['RESULT PHOTO','IN USE','UNBOXING','BATHROOM','SKIN PROGRESS'][i % 5] : null),
        productLabel,
      });
    }
    return out;
  }

  window.MMReviews = {
    generate,
    // expose raw buckets for custom widgets
    _raw: REVIEWS,
  };
})();
