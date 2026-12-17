// Runs on GitHub Actions with the Firebase service account (never in the game).
// 1) One time (Dec 16 2026): every ban active right now is lifted and that golfer's account is reset.
//    The ban doc keeps its strike count, gets an end date in the past (so it no longer counts) and reset: 'dec16';
//    the golfer's own game sees that and starts their progress over once.
// 2) Every run: meta/bannedList is rebuilt from the bans that are active right now, so banned golfers stay off
//    the leaderboards and ended bans come off the list, even when nobody opens the creator tools.
const admin = require('firebase-admin');
admin.initializeApp({ credential: admin.credential.applicationDefault(), projectId: 'chamigolf1' });
const db = admin.firestore();
const AMNESTY = 'dec16';
const isAuto = d => d.auto === true && !d.warn;
const isActive = (d, now) => !isAuto(d) && !d.warn && (!d.until || now < d.until);

(async () => {
  const now = Date.now();
  let snap = await db.collection('bans').get();
  const mark = db.collection('meta').doc('amnesty-' + AMNESTY);
  if (!(await mark.get()).exists) {
    const lifted = [];
    for (const doc of snap.docs) {
      const d = doc.data(); if (!isActive(d, now)) continue;
      await doc.ref.set(Object.assign({}, d, { auto: false, n: Math.max(1, d.n | 0), until: now - 1000, reset: AMNESTY, lifted: now }));
      lifted.push(doc.id);
    }
    await mark.set({ at: now, lifted });
    console.log(`Amnesty: lifted and reset ${lifted.length} account(s)`);
    snap = await db.collection('bans').get();
  }
  const uids = snap.docs.filter(doc => isActive(doc.data(), now)).map(doc => doc.id).sort();
  const listRef = db.collection('meta').doc('bannedList');
  const cur = await listRef.get();
  const old = (cur.exists && Array.isArray(cur.data().uids) ? cur.data().uids : []).slice().sort();
  if (JSON.stringify(old) !== JSON.stringify(uids)) { await listRef.set({ uids, at: now }); console.log(`bannedList updated: ${uids.length} banned`); }
  else console.log(`bannedList already up to date: ${uids.length} banned`);
})().catch(e => { console.error(e); process.exit(1); });
