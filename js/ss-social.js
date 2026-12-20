/* Star Steps social: the shared day streak, the child's profile (nickname, avatar) and friends by code.
   Shared by Star Steps (/play/) and Star Steps Classes (/classes/).
   - Days are kept on this device (ss.days) so the streak works signed out and offline.
   - When a parent is signed in and a child is active (ss.acct.childId), days, profile and friends also live on the
     server through the ss_* database functions. Friends only ever see a nickname, an avatar and a streak.
   Needs /js/ss-account.js for the server part; without it everything stays on the device. */
(function () {
  "use strict";
  var DAYS = "ss.days", PROF = "ss.profile";
  function get(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function today() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function shift(day, n) { var d = new Date(day + "T12:00:00"); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  /* days in a row up to today (or up to yesterday, if today is not done yet) */
  function run(days) {
    var set = {}, t = today(), n = 0, d;
    (days || []).forEach(function (x) { set[x] = 1; });
    d = set[t] ? t : shift(t, -1);
    while (set[d]) { n++; d = shift(d, -1); }
    return n;
  }
  function localDays() { return get(DAYS) || []; }
  function addLocal(day) { var a = localDays(); if (a.indexOf(day) < 0) { a.push(day); a.sort(); if (a.length > 400) a = a.slice(-400); put(DAYS, a); } return a; }
  /* older saves: fold in the days each app already knew about, once */
  function seed(list) { (list || []).forEach(function (d) { if (/^\d{4}-\d\d-\d\d$/.test(d)) addLocal(d); }); }

  var A = function () { return window.SSAcct || null; };
  function child() { var a = A(), s = a && a.acct && a.acct(); return s && s.childId ? s.childId : null; }
  /* a signed-in Supabase client, or null */
  function sb() {
    var a = A(); if (!a || !a.hasStoredSession() || !child()) return Promise.resolve(null);
    return a.loadLib().then(function () { var c = a.client(); return a.session(c).then(function (s) { return s ? c : null; }); }).catch(function () { return null; });
  }
  function rpc(name, args) {
    return sb().then(function (c) {
      if (!c) return { offline: true };
      return c.rpc(name, Object.assign({ p_child: child() }, args || {})).then(function (r) { if (r.error) return { error: r.error.message || "error" }; return r.data; });
    });
  }

  /* a finished lesson marks today. Resolves {streak, grew} */
  function markDay() {
    var before = run(localDays()), t = today(), had = localDays().indexOf(t) >= 0;
    var after = run(addLocal(t)), out = { streak: after, grew: !had && after > before };
    rpc("ss_mark_day", { p_today: t }).then(function (r) {
      if (r && r.streak != null && r.streak > out.streak) put("ss.serverStreak", { n: r.streak, d: t });
    });
    return out;
  }
  function streak() { var s = run(localDays()), sv = get("ss.serverStreak"); if (sv && (sv.d === today() || sv.d === shift(today(), -1))) s = Math.max(s, sv.n); return s; }
  function profile() { return get(PROF) || {}; }
  function saveProfile(nick, avatar) {
    var p = { nick: String(nick || "").slice(0, 20), avatar: avatar }; put(PROF, p);
    return rpc("ss_save_profile", { p_nick: p.nick, p_avatar: avatar });
  }
  function me() { return rpc("ss_me", { p_today: today() }); }
  function friends() { return rpc("ss_friends", { p_today: today() }); }
  function addFriend(code) { return rpc("ss_add_friend", { p_code: String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) }); }
  function answer(other, yes) { return rpc("ss_answer_friend", { p_other: other, p_accept: !!yes }); }
  function remove(other) { return rpc("ss_remove_friend", { p_other: other }); }
  function signedIn() { var a = A(); return !!(a && a.hasStoredSession() && child()); }

  window.SSSocial = { today: today, run: run, days: localDays, seed: seed, markDay: markDay, streak: streak, profile: profile, saveProfile: saveProfile,
    me: me, friends: friends, addFriend: addFriend, answer: answer, remove: remove, signedIn: signedIn, child: child };
})();
