/* Brindle Recovery's script. It runs in a sandbox of its own (no page, no game
 * globals) and reaches the game only through `relay`.
 *
 * Two career checkers for brindle.rlycareer, rolled ahead of time by the game:
 *
 *   triage  a batch of intake drives, one row each, with what the owner said.
 *           The right answer per row is the bench from the routing table.
 *   donor   a patient drive needing heads or a board, and a shelf of donors.
 *           The right answer per row is use or reject, by the donor rules.
 *
 * The rules are the ones in notes/world.md, the induction, the site and Bench. */

'use strict';

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const int = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const shuffle = (list) => {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
};

/* A case number like BDR-2608-0417, from this month's game date when we have it. */
let month = '2611';
function caseNumber() { return 'BDR-' + month + '-' + String(int(100, 9999)).padStart(4, '0'); }

/* --- triage ------------------------------------------------------------------ */

const HARD = ['Strata Bedrock BR2000 (2 TB)', 'Strata Bedrock BR4000 (4 TB)', 'Strata Bedrock BR8000 (8 TB)',
              'Strata Cobble CB1000 portable (1 TB)', 'Strata Cobble CB2000 portable (2 TB)', 'laptop drive, 1 TB'];
const FLASH = ['Strata Shale SH500 SSD', 'Strata Shale SH1000 SSD', 'Strata Flint FL1000 NVMe', 'camera memory card, 128 GB',
               'USB stick, 64 GB'];
const ARRAYS = ['two-bay NAS, 2x Strata Vault VN4000', 'four-bay NAS, 4x Strata Vault VN8000',
                'four-bay NAS, 4x Strata Vault VN12000', 'office server, 6-drive array'];

/* What owners say, by the bench it really means. A few of these are near
 * neighbors on purpose: dropped running is heads, dropped while off is motor. */
const SAYS = {
  logical: [
    'Deleted the wrong folder and emptied the trash. Drive is fine otherwise.',
    'Plugged it into my brother\'s computer and it asked to format it. He said yes.',
    'Shows the right size but all the folders are empty.',
    'Reinstalled the system onto the wrong drive. It works, but my photos are gone.',
    'Partition just disappeared after an update. Spins normally, no noise.',
  ],
  firmware: [
    'Shows up as "BEDROCK SAFE MODE" and 0 bytes.',
    'Computer freezes at startup whenever it\'s plugged in. Drive sounds normal.',
    'Detected, but as a 3 MB drive. It spins quietly like always.',
    'Worked yesterday. Today it\'s listed with a strange name and no size.',
  ],
  pcb: [
    'Used the wrong power adapter. Now nothing: no spin, no sound.',
    'There was a power cut and now it\'s completely dead. Smells a bit burnt.',
    'No lights, no spin, no noise at all since the storm.',
    'Plugged it into a different power supply and it went quiet for good.',
  ],
  heads: [
    'Clicks every couple of seconds and never shows up.',
    'Knocked the laptop off the desk while it was copying. Now it ticks.',
    'Makes a clunk, spins down, spins up, clunk again.',
    'Started clicking during a backup. I restarted it a few times to check.',
  ],
  motor: [
    'Hums but doesn\'t spin up. Then beeps.',
    'Dropped it in its bag on the way to work. It was off. Now it just buzzes.',
    'Beeps three times and nothing else happens.',
    'You can hear it trying to start but it never gets going. No clicking.',
  ],
  flash: [
    'Not detected at all. Was working this morning.',
    'Shows as "SHALE-RO 2MB" and won\'t let me copy anything.',
    'Went read-only. I can see the files but can\'t copy them off.',
    'Camera says "card error". Computer doesn\'t see it.',
  ],
  raid: [
    'Two lights are orange and the volume says degraded, then offline.',
    'One drive failed, I swapped it, and during the rebuild another one died.',
    'The NAS says the volume needs to be initialized. Please don\'t.',
    'Array went offline after a power cut. All four drives spin.',
  ],
};
const ROUTES = Object.keys(SAYS);

/* Which kinds of device a route can come in on. */
function deviceFor(route) {
  if (route === 'flash') return pick(FLASH);
  if (route === 'raid') return pick(ARRAYS);
  return pick(HARD);
}

relay.career.checker('triage', (ctx) => {
  const want = Math.max(3, Math.min(8, parseInt((ctx.args && ctx.args.rows) || '4', 10) || 4));
  const people = (ctx.directory || []).filter(p => p && p.full);
  /* Different routes where we can, so a batch isn't four of the same. */
  const routes = shuffle(ROUTES.slice()).slice(0, want);
  while (routes.length < want) routes.push(pick(ROUTES));
  const rows = routes.map(route => ({
    case: caseNumber(),
    owner: people.length ? pick(people).full : 'Walk-in',
    drive: deviceFor(route),
    says: pick(SAYS[route]),
  }));
  const facts = { batch: 'B' + int(10, 99), count: rows.length };
  if (people.length) facts.who = pick(people);
  return { facts, rows, outcomes: ROUTES, right: routes };
});

/* --- donor ------------------------------------------------------------------- */

/* Each model's firmware families (a later build changed the heads, so the
 * family isn't the model), boards and the sites that built it. */
const MODELS = {
  BR2000: { fam: ['BR20', 'BR2A'], fw: ['SF12', 'SF14'], pcb: ['100-718-02', '100-718-04'] },
  BR4000: { fam: ['BR40', 'BR4A'], fw: ['SF14', 'SF15'], pcb: ['100-724-03', '100-731-01'] },
  BR8000: { fam: ['BR80'], fw: ['SF15', 'SF16'], pcb: ['100-742-01', '100-742-05'] },
  VN4000: { fam: ['VN40'], fw: ['NF21', 'NF22'], pcb: ['200-310-02', '200-314-01'] },
  VN8000: { fam: ['VN80', 'VN8B'], fw: ['NF22', 'NF23'], pcb: ['200-322-01', '200-322-03'] },
  VN12000: { fam: ['VN12'], fw: ['NF23'], pcb: ['200-340-01', '200-340-02'] },
  CB2000: { fam: ['CB20'], fw: ['UB30', 'UB31'], pcb: ['300-118-02', '300-118-04'] },
};
const SITES = ['TAV', 'SER', 'OKA'];
const REVS = ['REV A', 'REV B', 'REV C'];

/* yyww, as weeks since year 0 (a year is 52 weeks, as the label means it). */
const weeks = (d) => Math.floor(d / 100) * 52 + (d % 100);
function dateFrom(w) { const yy = Math.floor((w - 1) / 52), ww = w - yy * 52; return yy * 100 + ww; }
const dateText = (d) => String(d).padStart(4, '0');

function label(model, over) {
  const m = MODELS[model];
  const l = {
    model,
    firmware: pick(m.fam) + '.' + pick(m.fw),
    pcb: pick(m.pcb) + ' ' + pick(REVS),
    site: pick(SITES),
    date: dateFrom(int(weeks(2318), weeks(2448))),
  };
  return Object.assign(l, over || {});
}

/* The donor rules, as in the induction. */
function fits(need, patient, donor) {
  if (donor.model !== patient.model) return false;
  if (need === 'pcb') return patient.model.slice(0, 2) !== 'CB' && donor.pcb === patient.pcb;
  return donor.firmware.split('.')[0] === patient.firmware.split('.')[0] && donor.site === patient.site &&
    Math.abs(weeks(donor.date) - weeks(patient.date)) <= 12;
}

/* A donor that fails the rules in exactly one way, so each reject teaches one rule. */
function nearMiss(need, patient) {
  const m = MODELS[patient.model];
  const other = (list, not) => pick(list.filter(x => x !== not));
  const near = () => dateFrom(weeks(patient.date) + int(-10, 10));
  const twin = () => Object.assign({}, patient, { firmware: patient.firmware.split('.')[0] + '.' + pick(m.fw), date: near() });
  const ways = need === 'pcb'
    ? [
      () => Object.assign(twin(), { pcb: patient.pcb.split(' ')[0] + ' ' + other(REVS, patient.pcb.split(' ').slice(1).join(' ')) }),
      () => m.pcb.length > 1 ? Object.assign(twin(), { pcb: other(m.pcb, patient.pcb.split(' ')[0]) + ' ' + patient.pcb.split(' ').slice(1).join(' ') }) : null,
      /* A sibling capacity on the same board number: it looks right, and its
       * firmware and adaptives don't fit the patient's. */
      () => {
        const kin = Object.keys(MODELS).filter(k => k !== patient.model && k.slice(0, 2) === patient.model.slice(0, 2));
        return kin.length ? label(pick(kin), { pcb: patient.pcb }) : null;
      },
    ]
    : [
      () => Object.assign(twin(), { site: other(SITES, patient.site) }),
      () => m.fam.length > 1 ? Object.assign(twin(), { firmware: other(m.fam, patient.firmware.split('.')[0]) + '.' + pick(m.fw) }) : null,
      () => Object.assign(twin(), { date: dateFrom(weeks(patient.date) + (Math.random() < 0.5 ? -1 : 1) * int(13, 40)) }),
      () => label(other(Object.keys(MODELS).filter(k => k[0] === patient.model[0]), patient.model), { site: patient.site, date: near() }),
    ];
  for (let tries = 0; tries < 8; tries++) {
    const d = pick(ways)();
    if (d && !fits(need, patient, d)) return d;
  }
  return Object.assign(twin(), { model: patient.model === 'BR4000' ? 'BR8000' : 'BR4000' });
}

relay.career.checker('donor', (ctx) => {
  const need = Math.random() < 0.55 ? 'heads' : 'pcb';
  /* A Cobble only ever needs its own board repaired: on a board ticket, now and then. */
  const models = Object.keys(MODELS).filter(k => need === 'pcb' || k[0] !== 'C');
  const model = need === 'pcb' && Math.random() < 0.15 ? 'CB2000' : pick(models.filter(k => k[0] !== 'C'));
  const patient = label(model);

  const shelf = [];
  const good = model[0] === 'C' ? 0 : int(1, 2);
  for (let i = 0; i < good; i++) {
    const near = dateFrom(weeks(patient.date) + int(-12, 12));
    shelf.push(need === 'pcb'
      ? label(model, { pcb: patient.pcb })
      : label(model, { firmware: patient.firmware.split('.')[0] + '.' + pick(MODELS[model].fw), site: patient.site, date: near }));
  }
  while (shelf.length < 5) shelf.push(nearMiss(need, patient));
  shuffle(shelf);

  const rows = shelf.map((d, i) => ({
    shelf: 'D' + (i + 1), model: d.model, firmware: d.firmware, pcb: d.pcb, site: d.site, date: dateText(d.date),
  }));
  const people = (ctx.directory || []).filter(p => p && p.full);
  const facts = {
    need: need === 'pcb' ? 'a board' : 'a head stack',
    patient: { case: caseNumber(), model, firmware: patient.firmware, pcb: patient.pcb, site: patient.site,
               date: dateText(patient.date) },
  };
  if (people.length) facts.who = pick(people);
  return {
    variant: need,
    facts,
    rows,
    outcomes: ['use', 'reject'],
    right: shelf.map(d => (fits(need, patient, d) ? 'use' : 'reject')),
  };
});

/* --- the month, for case numbers --------------------------------------------- */

relay.on('session', async () => {
  try {
    const now = new Date(await relay.clock.now());
    if (!isNaN(now)) month = String(now.getFullYear() % 100).padStart(2, '0') + String(now.getMonth() + 1).padStart(2, '0');
  } catch (e) { /* the clock is optional; case numbers keep the default month */ }
});
