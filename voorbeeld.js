/* Een verzonnen persoon die een jaar invulde, tot en met vandaag. Alles hier is bedacht. De app laadt dit bestand alleen als je het voorbeeld opent, en bewaart er niets van.
   Elk stukje dagboek staat er in 2 talen, met soms wanneer het past: [Nederlands, Engels, voorwaarde]. In de laatste 3 maanden komt geen stukje 2 keer voor. */
globalThis.VOORBEELD = (vandaag, { add, wd, mon }, taal) => {
  const T = {
    goed: [
      ['Lang gewandeld met L. en daarna soep gegeten bij haar thuis. Veel gelachen. Ik kwam lichter thuis dan ik vertrok.', 'Long walk with L., then soup at her place. We laughed a lot. I came home lighter than I left.', x => !x.werk && x.soc && x.t === 'Wandelen'],
      ['Eindelijk de berging opgeruimd. Daarna een uur zitten tekenen, zonder op mijn telefoon te kijken.', 'Finally cleared out the storage room. Then sat drawing for an hour, without looking at my phone.', x => !x.werk && !x.soc],
      ['Gaan lopen in het park. Eerst geen zin, daarna veel meer energie.', 'Went for a run in the park. Did not feel like it at first, much more energy afterwards.', x => x.t === 'Hardlopen'],
      ['Mijn ouders op bezoek. Gezellig, en ik was er met mijn hoofd ook echt bij.', 'My parents came over. It was nice, and my mind was really there too.', x => !x.werk && x.soc],
      ['Goed gesprek met T. over het project. Ik zei wat ik dacht en er werd geluisterd.', 'Good talk with T. about the project. I said what I thought and was listened to.', x => x.werk],
      ['Rustige dag. Koffie in de zon en wat getekend aan de keukentafel. Meer had ik niet nodig.', 'Quiet day. Coffee in the sun and some drawing at the kitchen table. I did not need more than that.', x => !x.werk && !x.soc],
      ['Gekookt voor vrienden. Iedereen bleef tot laat hangen, moe maar blij.', 'Cooked for friends. Everyone stayed late, tired but happy.', x => x.soc && x.avond],
      ['Vroeg wakker en uitgerust. Alles ging vandaag wat makkelijker.', 'Woke up early and rested. Everything was a bit easier today.', x => x.sleep > 3 && !x.laat],
      ['Gebeld met L. Ze vroeg hoe het echt ging, en ik heb het ook echt verteld.', 'Phone call with L. She asked how I was really doing, and I really told her.'],
      ['Nee gezegd tegen een extra taak op het werk. Dat voelde raar, maar vooral goed.', 'Said no to an extra task at work. That felt odd, but mostly good.', x => x.werk],
      ['Naar de markt geweest en verse groenten gehaald. Fijn om niets te moeten.', 'Went to the market for fresh vegetables. Nice not to have to do anything.', x => !x.werk],
      ['Een hele avond getekend. Ik vergat de tijd, en dat gebeurt me zelden.', 'Spent a whole evening drawing. I lost track of time, which rarely happens to me.', x => !x.soc],
      ['Compliment gekregen over mijn presentatie. Ik merkte dat ik het deze keer ook geloofde.', 'Got a compliment on my presentation. I noticed that this time I believed it.', x => x.werk],
      ['Regenwandeling met T. in de pauze. Doorweekt terug en toch vrolijk.', 'Walk in the rain with T. during the break. Came back soaked and still cheerful.', x => x.werk && x.soc && x.t === 'Wandelen'],
      ['De tekening voor L. afgemaakt en gegeven. Ze was er stil van.', 'Finished the drawing for L. and gave it to her. It left her speechless.', x => x.soc],
      ['Uitgeslapen, ontbijt op bed, boek uitgelezen. Zo mag een zondag vaker zijn.', 'Slept in, breakfast in bed, finished my book. Sundays can be like this more often.', x => x.w === 6],
      ['Met de buren gepraat aan de voordeur. Tien minuten, en toch bleef het de hele dag hangen.', 'Chatted with the neighbours at the front door. Ten minutes, yet it stayed with me all day.', x => x.soc],
      ['Langer gelopen dan ooit. Trots, en vanavond lekker loom op de bank.', 'My longest run ever. Proud, and pleasantly sluggish on the couch tonight.', x => x.t === 'Hardlopen' && x.min > 30]],
    gewoon: [
      ['Gewone dag. Vergadering in de voormiddag, daarna goed kunnen doorwerken.', 'Ordinary day. Meeting in the morning, then got a good stretch of work done.', x => x.werk],
      ['Thuis gewerkt. Te weinig buiten geweest, dat merk ik wel.', 'Worked from home. Too little time outside, and I notice it.', x => x.werk && !x.buiten],
      ['Boodschappen, wassen, wat gelezen. Niets bijzonders, maar wel rustig.', 'Groceries, laundry, some reading. Nothing special, but calm.', x => !x.werk],
      ['Druk op het werk, maar \'s avonds lekker gekookt.', 'Busy at work, but cooked something nice in the evening.', x => x.werk],
      ['Veel gepraat vandaag, vooral over praktische dingen. Weinig over hoe het gaat.', 'Talked a lot today, mostly about practical things. Little about how things are.', x => x.soc],
      ['De dag was voorbij voor ik het doorhad. Morgen wil ik een echte pauze nemen.', 'The day was over before I knew it. Tomorrow I want to take a real break.', x => x.werk],
      ['Wat moe begonnen, na de middag ging het beter. Een blokje om hielp.', 'Started a bit tired, better in the afternoon. A walk around the block helped.', x => x.t === 'Wandelen' && x.energy < 4],
      ['Mijn broer M. belde. Hij vroeg of ik zaterdag kan helpen. Ik heb gezegd dat ik erover nadenk.', 'My brother M. called. He asked if I can help on Saturday. I said I would think about it.', x => x.w < 5],
      ['Afspraak bij de tandarts, alles in orde. Daarna boodschappen en vroeg gegeten.', 'Dentist appointment, all fine. Then groceries and an early dinner.', x => x.w < 5],
      ['Een serie gekeken en niet veel gedaan. Dat was ook goed.', 'Watched a series and did not do much. That was fine too.', x => !x.soc && !x.t],
      ['Lange dag met veel kleine dingen. Niets fout, niets echt leuk.', 'Long day with many small things. Nothing wrong, nothing really fun.', x => x.werk],
      ['Collega ziek, dus wat overgenomen. Viel mee.', 'Colleague was ill, so I took over some work. It was not too bad.', x => x.werk],
      ['Stil in huis. Ik had zin om iemand te bellen, maar heb het niet gedaan.', 'Quiet at home. I felt like calling someone, but did not.', x => !x.soc],
      ['Trein had vertraging, dus een halfuur gelezen op het perron. Eigenlijk wel fijn.', 'Train was delayed, so I read on the platform for half an hour. Quite nice, actually.', x => x.werk],
      ['Papieren geregeld die al weken bleven liggen. Opgelucht, niet meer dan dat.', 'Sorted out paperwork that had been lying around for weeks. Relieved, nothing more.', x => !x.soc],
      ['Restjes gegeten, plantjes verpot, op tijd in bed.', 'Ate leftovers, repotted some plants, in bed on time.', x => !x.soc]],
    slecht: [
      ['Slecht geslapen en de hele dag moe. Kortaf geweest tegen T., dat zit me dwars.', 'Slept badly and tired all day. I was short with T., and that bothers me.', x => x.sleep < 3 && x.werk],
      ['M. gezegd dat ik zaterdag kom helpen, terwijl ik eigenlijk wou rusten. Nu ben ik boos op mezelf.', 'Told M. I will come and help on Saturday, while I really wanted to rest. Now I am angry with myself.', x => x.w < 5],
      ['Weinig gedaan vandaag en me daar schuldig over gevoeld.', 'Did little today and felt guilty about it.', x => !x.werk && !x.t],
      ['Hoofd zat vol. Nergens echt aan toegekomen.', 'My head was full. Did not really get to anything.'],
      ['Weer ja gezegd op iets waar ik geen tijd voor heb. Waarom doe ik dat toch?', 'Said yes again to something I have no time for. Why do I keep doing that?', x => x.werk],
      ['Ruzie over iets kleins. Het ging eigenlijk over iets anders, denk ik.', 'Argument about something small. I think it was really about something else.'],
      ['Afspraak met L. afgezegd omdat ik te moe was. Nu mis ik haar.', 'Cancelled on L. because I was too tired. Now I miss her.', x => !x.soc && x.energy < 4],
      ['De hele dag het gevoel dat ik achterliep. Ook thuis kon ik het niet loslaten.', 'Felt behind all day. Could not let go of it at home either.', x => x.werk],
      ['Te lang op mijn telefoon gezeten en te laat gaan slapen. Vandaag betaal ik ervoor.', 'Too long on my phone and too late to bed. Today I am paying for it.', x => x.laat && x.sleep < 4],
      ['Regen, geen puf en niemand gezien. Zo\'n dag.', 'Rain, no energy and saw nobody. One of those days.', x => !x.soc && !x.t],
      ['M. was teleurgesteld dat ik niet kon. Ik voel me er nog altijd schuldig over.', 'M. was disappointed that I could not make it. I still feel guilty about it.']],
    druk: [
      ['De deadline is een week vervroegd. Ik heb niets gezegd in de vergadering, terwijl ik wist dat het niet kan.', 'The deadline was moved up a week. I said nothing in the meeting, although I knew it is not possible.', x => x.werk],
      ['Tot acht uur gewerkt. Wakker gelegen met lijstjes in mijn hoofd.', 'Worked until eight. Lay awake with lists in my head.', x => x.werk],
      ['Ik heb het werk van een collega erbij genomen. Niemand vroeg of dat kon, en ik zei ook niets.', 'I took on a colleague\'s work as well. Nobody asked if that was possible, and I did not say anything either.', x => x.werk],
      ['Middag overgeslagen, hoofdpijn tegen de avond. Morgen neem ik pauze, zeg ik elke dag.', 'Skipped lunch, headache by the evening. Tomorrow I will take a break, I say every day.', x => x.werk],
      ['T. vroeg of het nog gaat. Ik zei ja. Dat was niet waar.', 'T. asked if I was still coping. I said yes. That was not true.', x => x.werk],
      ['Vandaag bijna geen woord gezegd dat niet over het werk ging.', 'Hardly said a word today that was not about work.', x => x.werk],
      ['Eindelijk opgeleverd. Ik had blij moeten zijn, maar ik was vooral leeg.', 'Finally delivered. I should have been happy, but mostly I was empty.', x => x.werk]],
    oma: [
      ['Telefoon van mama: oma is gevallen en ligt in het ziekenhuis. Meteen gaan kijken. Ze is zo klein in dat bed.', 'Call from mum: grandma fell and is in hospital. Went to see her right away. She looks so small in that bed.'],
      ['Bij oma geweest. Ze herkende me, maar was snel moe. In de auto kwamen de tranen.', 'Visited grandma. She recognised me, but tired quickly. In the car the tears came.'],
      ['Gewerkt, naar het ziekenhuis, thuis, slapen. Meer is er niet.', 'Work, hospital, home, sleep. That is all there is.', x => x.werk],
      ['Met M. aan oma\'s bed gezeten. Voor het eerst in lang geen gedoe tussen ons.', 'Sat at grandma\'s bedside with M. For the first time in ages there was no friction between us.'],
      ['De dokter is voorzichtig positief. Ik merk nu pas hoe gespannen ik was.', 'The doctor is cautiously positive. Only now do I notice how tense I was.'],
      ['Oma mag naar huis. Ze vroeg of ik nog teken. Dat raakte me.', 'Grandma can go home. She asked if I still draw. That touched me.']],
    weg: [
      ['Eerste dag weg. Het duurt altijd even voor mijn hoofd ook op reis is.', 'First day away. It always takes a while before my mind is travelling too.'],
      ['Lange wandeling langs de kust. Vier uur niet aan het werk gedacht.', 'Long walk along the coast. Did not think about work for four hours.', x => !!x.t],
      ['Getekend op een terras. Iemand kwam kijken en we raakten aan de praat.', 'Drew at a café. Someone came to look and we got talking.', x => x.soc],
      ['Niets gepland en toch een volle dag. Zo wil ik me thuis ook voelen.', 'Nothing planned and still a full day. I want to feel like this at home too.']]
  };
  /* wat het meest bezighield, per onderwerp */
  const BEZIG = {
    oma: [['Oma in het ziekenhuis', 'Grandma in hospital'], ['Hoe het met oma gaat', 'How grandma is doing']], druk: [['De deadline', 'The deadline'], ['Of het project op tijd af raakt', 'Whether the project will be done in time'], ['Het overleg van morgen', 'The meeting tomorrow']],
    work: [['Het overleg met T.', 'The meeting with T.'], ['Een mail die ik nog moet beantwoorden', 'An email I still have to answer'], ['Hoe ik mijn week moet plannen', 'How to plan my week'], ['Mijn presentatie', 'My presentation']],
    fam: [['Een gesprek met M.', 'A talk with M.'], ['Het verjaardagsfeest van mama', 'Mum\'s birthday party'], ['Wat papa zei aan de telefoon', 'What dad said on the phone']],
    friend: [['Het verhaal van L.', 'What L. told me'], ['Een oude vriend die ik al lang niet zag', 'An old friend I have not seen in ages']], health: [['Ziek zijn', 'Being ill']],
    other: [['Mijn tekeningen', 'My drawings'], ['De keuken', 'The kitchen'], ['Een boek dat ik lees', 'A book I am reading'], ['Waar we op vakantie naartoe gaan', 'Where to go on holiday']] };
  /* iets om te onthouden: elk 1 keer, op de eerste dag die past vanaf dag n van het jaar */
  const ONTHOUD = [[9, 'L.: "Je mag ook gewoon moe zijn."', 'L.: "You are allowed to just be tired."', x => x.soc], [31, 'De buurjongen vroeg of ik een echte kunstenaar ben.', 'The boy next door asked if I am a real artist.'], [58, 'Eerste dag zonder jas.', 'First day without a coat.', x => x.buiten], [83, 'M. die van zijn stoel viel van het lachen.', 'M. falling off his chair laughing.', x => x.soc], [112, 'Zin uit mijn boek: je hoeft niet alles te dragen wat je optilt.', 'Line from my book: you do not have to carry everything you pick up.'], [140, 'Oma: "Rimpels zijn gewoon lachen dat is blijven staan."', 'Grandma: "Wrinkles are just laughter that stayed."'], [168, 'Tot elf uur buiten gezeten. Niemand keek op zijn telefoon.', 'Sat outside until eleven. Nobody looked at their phone.', x => x.soc], [195, 'De geur van dennen na de regen.', 'The smell of pine after the rain.', x => x.buiten], [221, 'De keuken is af. Hij is geler dan gepland en ik vind het mooi.', 'The kitchen is done. It is yellower than planned and I like it.'], [262, 'T. zei: "Zonder jou was dit niet gelukt."', 'T. said: "This would not have worked without you."', x => x.werk], [301, 'Oma heeft mijn tekening boven haar bed gehangen.', 'Grandma hung my drawing above her bed.'], [338, 'Zelf nee gezegd, en de wereld draaide gewoon door.', 'I said no myself, and the world just kept turning.'], [356, 'Sneeuw op weg naar huis. Iedereen op de tram werd stil.', 'Snow on the way home. Everyone on the tram went quiet.']];
  let ont = 0;
  /* toeval met een vast begin: wie het voorbeeld 2 keer opent op dezelfde dag, ziet 2 keer hetzelfde */
  let z = 43; const R = () => { z = z + 0x6D2B79F5 | 0; let t = Math.imul(z ^ z >>> 15, 1 | z); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const G = () => Math.sqrt(-2 * Math.log(R() || 1e-9)) * Math.cos(6.2831853 * R()), k5 = x => Math.max(1, Math.min(5, Math.round(x))), kans = p => R() < p, een = l => l[Math.floor(R() * l.length)];
  const uur = m => { m = (Math.round(m / 5) * 5 + 1440) % 1440; return String(m / 60 | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const taalI = taal === 'en' ? 1 : 0, ma = mon(vandaag), week = n => add(ma, -7 * n), begin = add(vandaag, -364);
  /* wat er dat jaar gebeurde, in weken voor deze week */
  const stappen = [{ k: 'bed', y: 'sleep', n: 5, van: 44, tot: 40 }, { k: 'bed', y: 'sleep', n: 5, van: 40, tot: 36, ronde: 2 }, { k: 'eat', y: 'energy', n: 5, van: 27, tot: 23 }, { k: 'mv', y: 'mood', n: 4, van: 22, tot: 18 }, { k: 'mv', y: 'mood', n: 4, van: 18, tot: 14, ronde: 2 }].map(s => ({ ...s, van: week(s.van), tot: week(s.tot) }));
  const proef = { k: 'caf', q: 'sleep', ja: false, t: ['Cafeïne na 14 uur', 'Caffeine after 2 pm'][taalI], start: week(34), plan: 'ABBAAB' }, nu = { k: 'out', y: 'mood', n: 5, r: .43, start: week(2), ronde: 1 };
  const in_ = (d, a, b) => d >= a && d <= b, druk = d => in_(d, week(11), add(week(8), 4)), oma = d => in_(d, add(week(7), 1), add(week(5), 2)), ziek = d => in_(d, add(week(47), 1), add(week(47), 5)) || in_(d, add(week(16), 2), add(week(16), 4));
  const stap = (k, d) => stappen.find(s => s.k === k && d >= s.van && d < s.tot) || nu.k === k && d >= nu.start, na = (k, d) => stappen.some(s => s.k === k && d >= s.tot), hoe = (k, d, [voor, bij, erna]) => stap(k, d) ? bij : na(k, d) ? erna : voor;
  const pw = d => { const i = Math.floor(Math.round((Date.parse(d) - Date.parse(proef.start)) / 864e5) / 7); return i >= 0 && i < 6 ? proef.plan[i] : ''; };
  const days = {}, weeks = {}, months = {}, op = {}; let g = {}, traag = 0, vorige = -9;
  /* het stukje dat het langst geleden is en bij de dag past. Past er geen, dan bleef het dagboek die dag leeg */
  const zin = (s, x, i) => { const l = T[s], o = op[s] ??= l.map((_, n) => (n * 7 + Math.floor(R() * 5)) % l.length - 999); let b = -1; l.forEach((t, n) => { if ((!t[2] || t[2](x)) && i - o[n] > 95 && (b < 0 || o[n] < o[b])) b = n; }); if (b < 0) return; o[b] = i; return l[b][taalI]; };
  /* de vaste verhalen staan in volgorde */
  const rij = { druk: 0, oma: 0, weg: 0 };
  for (let i = 0; i < 365; i++) {
    const d = add(begin, i), w = wd(d), vrij = d.slice(5) >= '07-10' && d.slice(5) <= '07-23' && !druk(d) && !oma(d) || d.slice(5) >= '12-24' || d.slice(5) === '01-01', reis = vrij && d.slice(5, 7) === '07', zk = ziek(d), avond = w === 4 || w === 5;
    traag = .9 * traag + .16 * G();
    const werk = w < 5 && !vrij && !zk && !kans(.03), laat = kans(hoe('bed', d, [avond ? .75 : .45, avond ? .4 : .12, avond ? .6 : .2])), bed = laat ? 5 + R() * 80 : 1440 - 80 + R() * 70, uit = werk ? 405 + R() * 25 : 480 + R() * 70 + (laat ? 25 : 0);
    const sleep = k5(3.7 + .3 * traag - (g.alc ? .6 : 0) - (laat ? .45 : 0) - (g.tens > 3 ? .5 : 0) - (g.caf ? .4 : 0) - (zk ? 1 : 0) + .65 * G());
    const soc = !zk && kans(druk(d) ? .1 : w > 4 || vrij ? .65 : .28), mv = !zk && kans(hoe('mv', d, [.33, .62, .42]) * (druk(d) ? .5 : 1)), buiten = mv || kans(nu.start <= d ? .75 : w > 4 || vrij ? .6 : .25);
    const tens = k5(2.3 + (werk ? .4 : 0) + (druk(d) ? 1.1 : 0) + (oma(d) ? .9 : 0) - (vrij ? .5 : 0) - .3 * traag - (mv ? .2 : 0) + .7 * G());
    const energy = k5(3.1 + .3 * traag + .5 * (sleep - 3.3) + (g.mv ? .15 : 0) - (zk ? 1.2 : 0) - (druk(d) ? .3 : 0) + .55 * G());
    const mood = k5(3.6 + .45 * traag + .2 * (sleep - 3.3) + (soc ? .45 : 0) + (mv ? .2 : 0) - .25 * (tens - 2.5) - (zk ? .6 : 0) - (oma(d) ? .9 : 0) - (druk(d) ? .7 : 0) + (vrij ? .6 : 0) + .5 * G());
    const alc = !zk && kans(avond ? .6 : vrij ? .4 : .1), caf = !zk && kans(pw(d) === 'A' ? .05 : werk ? .5 : .2), snack = kans(druk(d) ? .45 : .2) ? 3 : kans(.5) ? 2 : 1; g = { alc, tens, caf, mv };
    if (kans(.035) || reis && kans(.1)) continue;
    const goedEten = hoe('eat', d, [.4, .7, .55]) * (druk(d) ? .6 : 1), food = { veg: kans(goedEten) ? 3 : kans(.8) ? 2 : 1 };
    for (const [k, p] of [['frt', goedEten + .1], ['gra', .55], ['nut', .25], ['leg', .15], ['fish', .18], ['prot', .7], ['red', .2], ['proc', .18], ['fast', druk(d) ? .2 : avond ? .22 : .04], ['much', .1]]) if (kans(p)) food[k] = true;
    const eigen = avond && kans(.25) || vrij && kans(.3), th = []; if (werk && kans(druk(d) ? .9 : .4)) th.push('work'); if (oma(d) || kans(.12)) th.push('fam'); if (soc && kans(.3)) th.push('friend'); if (zk) th.push('health'); if (eigen && th.length < 2) th.push('other'); if (!th.length) th.push('none');
    const tag = []; if (kans(.55)) tag.push('Genoeg water'); if (alc) tag.push('Alcohol'); if (soc) tag.push('Tijd met anderen'); if (buiten) tag.push('Buiten geweest'); if (zk) tag.push('Ziek'); if (reis) tag.push('Op reis');
    const o = days[d] = { d, vk: true, sleep, energy, mood, tens, tb: uur(bed), tu: uur(uit), bed: bed >= 1380 ? 2 : bed > 720 ? 1 : 3, work: werk ? (kans(.08) ? 2 : 3) : 1, food, snack, ...(tag.length ? { tag } : {}), ...(soc && kans(.8) ? { con: mood > 3 ? een([2, 3, 3]) : een([1, 2, 2]) } : {}), ...(caf ? { x: { caf: true } } : {}) };
    if (mv) { const r = R(), t = reis ? 'Wandelen' : r < .4 ? 'Wandelen' : r < .7 ? 'Hardlopen' : r < .85 ? 'Kracht' : r < .95 || w < 5 ? 'Fietsen' : 'Hiken'; o.mv = [{ t, min: t === 'Hiken' ? een([120, 180]) : t === 'Hardlopen' ? een([30, 30, 45]) : t === 'Wandelen' ? een([30, 30, 45, 60]) : een([45, 60]), z: t === 'Wandelen' ? 3 : een([5, 5, 7]) }]; } else o.rest = true;
    /* wat bezighield is een open vraag. Soms bleef ze leeg */
    const bz = th[0] === 'none' ? null : BEZIG[oma(d) ? 'oma' : druk(d) && werk ? 'druk' : th[0]]; if (!bz) o.th = ['none']; else if (i % 5) { o.th = ['other']; o.tho = bz[i % bz.length][taalI]; }
    const x = { werk, soc, buiten, laat, avond, w, sleep, energy, t: o.mv?.[0].t, min: o.mv?.[0].min };
    const k = ONTHOUD[ont]; if (k && i >= k[0] && (!k[3] || k[3](x))) { o.keep = k[1 + taalI]; ont++; }
    const s = oma(d) ? 'oma' : druk(d) ? 'druk' : reis ? 'weg' : mood > 3 ? 'goed' : mood < 3 ? 'slecht' : 'gewoon';
    if (s in rij) { const n = s === 'oma' ? 6 : s === 'druk' ? 7 : 4, van = s === 'oma' ? 15 : s === 'druk' ? 26 : 14; const t = T[s][rij[s]]; if (rij[s] < n && i - vorige >= van / n - 1.2 && (!t[2] || t[2](x))) { o.note = T[s][rij[s]++][taalI]; vorige = i; } }
    else if (kans(i > 270 ? .45 : .38)) { const t = zin(s, x, i); if (t) { o.note = t; vorige = i; } }
  }
  /* het weekgesprek: wat gaf en wat kostte energie. Zonder toeval, zodat de rest van het jaar hetzelfde blijft */
  const GAF = { druk: [['Vroeg naar bed op vrijdag', 'Going to bed early on Friday'], ['Weinig. Een korte wandeling op zondag', 'Not much. A short walk on Sunday']], oma: [['Dat M. er was', 'That M. was there'], ['Even stil in de tuin zitten', 'Sitting quietly in the garden for a while']], gewoon: [['Tekenen zonder plan', 'Drawing without a plan'], ['Bellen met L.', 'Calling L.'], ['Een lange wandeling in het bos', 'A long walk in the woods'], ['Dat ik nee zei tegen extra werk', 'Saying no to extra work'], ['Koken voor vrienden', 'Cooking for friends']] };
  const NAM = { druk: [['Elke dag tot laat werken', 'Working late every day'], ['Dat ik niets zeg als het te veel is', 'Not saying anything when it is too much']], oma: [['De onzekerheid over oma', 'Not knowing how grandma will be'], ['Alles tegelijk moeten regelen', 'Having to arrange everything at once']], gewoon: [['Slecht slapen door laat op te blijven', 'Sleeping badly after staying up late'], ['Te veel overleg op 1 dag', 'Too many meetings in one day'], ['Piekeren over dingen die nog niet gebeurd zijn', 'Worrying about things that have not happened yet'], ['Een avond scrollen op mijn telefoon', 'An evening of scrolling on my phone']] };
  const LIG = { druk: [['Bellen met L.', 'Calling L.'], ['Zeggen dat het te veel is', 'Saying that it is too much']], oma: [['Mijn schetsboek', 'My sketchbook'], ['Antwoorden op berichten van vrienden', 'Replying to messages from friends']], gewoon: [['Een moeilijk gesprek met M.', 'A difficult talk with M.'], ['De belastingbrief', 'The tax letter'], ['Een afspraak maken bij de dokter', 'Making a doctor\'s appointment'], ['Mijn mails van vorige week', 'My emails from last week'], ['De berging opruimen', 'Clearing out the storage room']] };
  let nw = 0;
  for (let w = mon(begin); add(w, 6) <= vandaag; w = add(w, 7)) {
    const l = [0, 1, 2, 3, 4, 5, 6].map(i => days[add(w, i)]).filter(Boolean); if (l.length < 4) continue; const m = k => l.reduce((a, d) => a + d[k], 0) / l.length;
    weeks[w] = { d: w, weight: Math.round((74.5 + .4 * G()) * 10) / 10, guess: { mood: k5(m('mood') + .5 * G()), tens: k5(m('tens') + .5 * G()), sleep: k5(m('sleep') + .5 * G()) } };
    const p = {}; if (in_(w, week(30), week(21))) p.akeuken = een([1, 2, 3, 3]); if (w >= week(12) && !druk(w)) p.atekenen = een([2, 2, 3]); if (Object.keys(p).length) weeks[w].prog = p;
    const h = add(w, 3), t = oma(h) ? 'oma' : druk(h) ? 'druk' : 'gewoon', d3 = v => v > 3.6 ? 3 : v > 2.6 ? 2 : 1, met = l.filter(d => d.tag?.includes('Tijd met anderen')).length; nw++;
    weeks[w].nood = { a: d3(6.2 - m('tens')), c: d3(m('energy') + .5), r: met > 2 ? 3 : met ? 2 : 1 };
    if (nw % 4) weeks[w].gaf = GAF[t][nw % GAF[t].length][taalI]; if (nw % 3) weeks[w].nam = NAM[t][nw % NAM[t].length][taalI]; if (nw % 3 === 1) weeks[w].lig = LIG[t][nw % LIG[t].length][taalI];
  }
  for (let d = begin; d <= vandaag; d = add(d, 1)) if (add(d, 1).slice(8) === '01') {
    const l = Array.from({ length: 14 }, (_, i) => days[add(d, -i)]).filter(Boolean); if (l.length < 7) continue; const m = l.reduce((a, x) => a + (x.mood + x.energy + 6 - x.tens) / 3, 0) / l.length;
    months[d.slice(0, 7)] = { d: d.slice(0, 7) + '-01', waist: Math.round((84 + .5 * G()) * 2) / 2, who: { ...Object.fromEntries([...'abcde'].map(k => [k, Math.max(0, Math.min(5, Math.round(1.7 * (m - 1.4) + .5 * G())))])), on: d }, vlot: { w: m < 3.1 ? 1 : m < 3.7 ? 2 : 3, t: m < 2.9 ? 1 : m < 3.9 ? 2 : 3, o: m < 3.2 ? 1 : m < 3.5 ? 2 : 3 } };
  }
  /* zorgen: [weken geleden, wat, kwam het uit, hoe ging het]. En een lijst van De laatste keer dat, met hoeveel dagen geleden */
  const zorg = [[34, 'Dat het etentje met M. op ruzie uitloopt', 'That dinner with M. will end in a fight', 1], [27, 'Dat ik de verkeerde kleur kies voor de keuken', 'That I will pick the wrong colour for the kitchen', 2, 1], [22, 'Dat de vlucht wordt afgelast', 'That the flight will be cancelled', 1], [16, 'Dat T. vindt dat ik te weinig doe', 'That T. thinks I do too little', 1], [11, 'Dat de deadline niet haalbaar is', 'That the deadline is not realistic', 3, 1], [7, 'Dat oma niet meer thuis kan wonen', 'That grandma can no longer live at home', 1], [4, 'Dat mijn presentatie misloopt', 'That my presentation will go wrong', 1], [1, 'Dat het gesprek met mijn baas moeilijk wordt', 'That the talk with my boss will be difficult']]
    .map(([n, a, b, uit, hoe], i) => ({ id: 'z' + i, t: taalI ? b : a, d: add(vandaag, -7 * n), op: add(vandaag, 14 - 7 * n), ...(uit ? { uit, ...(hoe ? { hoe } : {}), on: add(vandaag, 14 - 7 * n) } : {}) }));
  const keer = [['Een oude vriend gebeld', 'Called an old friend', [310, 201, 92]], ['Iets voor het eerst gedaan', 'Did something for the first time', [289, 166, 47]], ['Hard gelachen', 'Laughed out loud', [240, 151, 88, 30, 6]], ['In zee gezwommen', 'Swam in the sea', [159]], ['Nee gezegd', 'Said no', [71, 26]]]
    .map(([a, b, l], i) => ({ id: 'k' + i, t: taalI ? b : a, start: begin, l: l.map(n => add(vandaag, -n)).sort() }));
  return { days, weeks, months, stappen, conf: { zorg, keer, seen: true, ik: ['Ik ben 36 en werk op kantoor. T. is een collega, L. een goede vriendin en M. mijn broer. Ik wil leren om vaker nee te zeggen.', 'I am 36 and work in an office. T. is a colleague, L. a good friend and M. my brother. I want to learn to say no more often.'][taalI], goal: 3, parts: { caf: [[begin]] }, trials: [proef], step: nu,
    aims: [{ id: 'akeuken', t: ['De keuken schilderen', 'Paint the kitchen'][taalI], s: ['Zaterdag verf kiezen', 'Choose the paint on Saturday'][taalI], start: week(30), end: week(21), ok: true }, { id: 'atekenen', t: ['Elke week iets tekenen', 'Draw something every week'][taalI], s: ['Schetsboek op de keukentafel leggen', 'Put the sketchbook on the kitchen table'][taalI], start: week(12) }] } };
};
