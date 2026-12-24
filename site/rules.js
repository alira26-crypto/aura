/* Aura Studio booking rules: shared by the website (index.html) and the reception dashboard (admin.html).
   busy entries: {id, s: staffId|'' , d: 'YYYY-MM-DD', t: 'HH:MM', u: minutes, h: 1 if home visit} */
(function (g) {
  var ACTIVE = ['booked', 'confirmed', 'onway', 'arrived', 'inservice', 'done'];
  function tm(t) { var p = String(t || '0:0').split(':'); return (+p[0]) * 60 + (+p[1] || 0); }
  function t12(t) { var m = tm(t), h = Math.floor(m / 60), mm = m % 60, a = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return h + ':' + (mm < 10 ? '0' : '') + mm + ' ' + a; }
  function hhmm(m) { var h = Math.floor(m / 60), mm = m % 60; return (h < 10 ? '0' : '') + h + ':' + (mm < 10 ? '0' : '') + mm; }
  function hours(site) { var s = (site && site.settings) || {}; return { open: s.open || '11:00', close: s.close || '23:00' }; }
  function travel(site) { return +((site && site.settings && site.settings.travel) || 45); }
  function dow(d) { return new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)).getDay(); }
  function away(s, d) {
    if (!s) return '';
    if ((s.leaves || []).some(function (l) { return l.status !== 'Pending' && d >= l.from && d <= l.to; })) return 'on leave';
    if ((s.off || []).indexOf(dow(d)) >= 0) return 'day off';
    return '';
  }
  function onBreak(s, time, dur) { var a = tm(time), b = a + dur; return (s.breaks || []).filter(function (x) { return a < tm(x.to) && b > tm(x.from); })[0]; }
  function inStaffHours(s, time, dur) { return tm(time) >= tm(s.start || '00:00') && tm(time) + dur <= tm(s.end || '23:59') && !onBreak(s, time, dur); }
  function fromBookings(list) {
    return (list || []).filter(function (b) { return ACTIVE.indexOf(b.status) >= 0; })
      .map(function (b) { var u = +b.dur || 45; if (b.status === 'done' && b.endAt) u = Math.max(5, Math.min(u, tm(b.endAt) - tm(b.time))); return { id: b.id, s: b.staff || '', d: b.date, t: b.time, u: u, h: b.type === 'home' ? 1 : 0 }; });
  }
  function overlaps(x, d, time, dur, home, tr) {
    if (x.d !== d) return false;
    var a = tm(x.t), e = a + (x.u || 45);
    if (x.h && !x.g) { a -= tr; e += tr; }
    var s = tm(time), f = s + dur;
    if (home && !x.g) { s -= tr; f += tr; }
    return s < e && f > a;
  }
  function staffBusy(busy, sid, d, time, dur, home, tr, except) {
    return busy.some(function (x) { return x.id !== except && x.s === sid && overlaps(x, d, time, dur, home, tr); });
  }
  function eligible(site, sec, home) {
    return (site.staff || []).filter(function (x) { return (x.sec === sec || x.sec === 'Both') && (!home || x.home); });
  }
  function freeStaff(site, busy, o) {
    var tr = travel(site);
    return eligible(site, o.sec, o.home).filter(function (s) {
      return !away(s, o.d) && inStaffHours(s, o.time, o.dur) && !staffBusy(busy, s.id, o.d, o.time, o.dur, o.home, tr, o.except);
    });
  }
  function anyFree(site, busy, o) {
    var tr = travel(site), free = freeStaff(site, busy, o);
    var ids = eligible(site, o.sec, o.home).map(function (s) { return s.id; });
    // bookings with no stylist yet also need one of the free stylists
    var unassigned = busy.filter(function (x) { return x.id !== o.except && !x.s && overlaps(x, o.d, o.time, o.dur, o.home, tr); }).length;
    return { free: free, ok: free.length > unassigned, ids: ids };
  }
  /* o: {sec, home, sid, d, time, dur, except}  ->  {ok, msg, staff:[free stylists], times:[suggested HH:MM]} */
  // a named stylist can only be taken if the 'any stylist' bookings at that time still have someone left
  function capacityOk(site, busy, o) {
    var tr = travel(site);
    var unassigned = busy.filter(function (x) { return x.id !== o.except && !x.s && overlaps(x, o.d, o.time, o.dur, o.home, tr); }).length;
    if (!unassigned) return true;
    var others = freeStaff(site, busy, o).filter(function (x) { return x.id !== o.sid; }).length;
    return others >= unassigned;
  }
  function check(site, busy, o) {
    o.dur = +o.dur || 45;
    var H = hours(site), r = { ok: true, msg: '', staff: [], times: [] };
    if (!o.d || !o.time) return r;
    var now = new Date(), today = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
    if (!o.allowPast && (o.d < today || (o.d === today && tm(o.time) < now.getHours() * 60 + now.getMinutes()))) {
      r.ok = false; r.msg = o.d < today ? 'This date has already passed. Please choose today or a later date.' : 'This time has already passed today. Please choose a later time.'; return r;
    }
    if (tm(o.time) < tm(H.open) || tm(o.time) + o.dur > tm(H.close)) {
      r.ok = false; r.msg = 'The salon is open ' + t12(H.open) + ' – ' + t12(H.close) + '. Please choose a time in between (last booking ' + t12(hhmm(tm(H.close) - o.dur)) + ').';
      r.times = suggest(site, busy, o); return r;
    }
    if (o.sid) {
      var s = (site.staff || []).filter(function (x) { return x.id === o.sid; })[0];
      if (!s) return r;
      var a = away(s, o.d);
      if (a) { r.ok = false; r.msg = s.name + ' is ' + (a === 'on leave' ? 'on leave' : 'off') + ' on this day.'; }
      else if (onBreak(s, o.time, o.dur)) { var bk = onBreak(s, o.time, o.dur); r.ok = false; r.msg = s.name + ' is on a break ' + t12(bk.from) + ' – ' + t12(bk.to) + '.'; }
      else if (!inStaffHours(s, o.time, o.dur)) { r.ok = false; r.msg = s.name + ' works ' + t12(s.start) + ' – ' + t12(s.end) + '. Please choose a time in those hours.'; }
      else if (staffBusy(busy, s.id, o.d, o.time, o.dur, o.home, travel(site), o.except)) { r.ok = false; r.msg = s.name + ' is already booked during ' + t12(o.time) + ' – ' + t12(hhmm(tm(o.time) + o.dur)) + ' on this day.'; }
      if (r.ok && !capacityOk(site, busy, o)) { r.ok = false; r.msg = s.name + ' is already reserved at ' + t12(o.time) + ' for another booking on this day.'; }
      if (!r.ok) { r.staff = freeStaff(site, busy, o).filter(function (x) { return x.id !== o.sid && capacityOk(site, busy, { sec: o.sec, home: o.home, sid: x.id, d: o.d, time: o.time, dur: o.dur, except: o.except }); }); r.times = a ? [] : suggest(site, busy, o); }
      return r;
    }
    var af = anyFree(site, busy, o);
    if (!af.ok) { r.ok = false; r.msg = 'All stylists are booked or away at ' + t12(o.time) + ' on this day.'; r.times = suggest(site, busy, o); }
    return r;
  }
  function suggest(site, busy, o) {
    var H = hours(site), out = [], start = Math.max(tm(H.open), 0), end = tm(H.close) - o.dur, want = tm(o.time);
    var slots = [];
    for (var m = start; m <= end; m += 15) slots.push(m);
    slots.sort(function (a, b) { return Math.abs(a - want) - Math.abs(b - want); });
    for (var i = 0; i < slots.length && out.length < 4; i++) {
      var p = { sec: o.sec, home: o.home, sid: o.sid, d: o.d, time: hhmm(slots[i]), dur: o.dur, except: o.except }, ok;
      if (o.sid) {
        var s = (site.staff || []).filter(function (x) { return x.id === o.sid; })[0];
        ok = s && !away(s, o.d) && inStaffHours(s, p.time, p.dur) && !staffBusy(busy, s.id, p.d, p.time, p.dur, p.home, travel(site), p.except) && capacityOk(site, busy, p);
      } else ok = anyFree(site, busy, p).ok;
      if (ok) out.push(p.time);
    }
    return out.sort();
  }
  // minutes for a service / deal / package picked as 's:id' | 'd:id' | 'p:id'
  function durOf(site, v) { if (!v) return 45; var p = String(v).split(':'), L = p[0] === 'd' ? site.deals : p[0] === 'p' ? site.packages : site.services; var x = (L || []).filter(function (y) { return y.id === p[1]; })[0]; return (x && +x.dur) || (p[0] === 'p' ? 180 : 45); }
  /* free start-time ranges per stylist for a date/duration: [{staff, ranges:[[startMin,endMin],...]}]
     extra(time) may veto a time (e.g. the client is busy with another service then) */
  function freeSlots(site, busy, o, extra) {
    var H = hours(site), out = [];
    eligible(site, o.sec, o.home).forEach(function (s) {
      if (s.show === false || away(s, o.d)) return;
      var a = Math.max(tm(H.open), tm(s.start || H.open)), b = Math.min(tm(H.close), tm(s.end || H.close)) - o.dur, ranges = [], cur = null;
      for (var m = a; m <= b; m += 15) {
        var t = hhmm(m), ok = check(site, busy, { sec: o.sec, home: o.home, sid: s.id, d: o.d, time: t, dur: o.dur, except: o.except }).ok && (!extra || extra(t));
        if (ok) { if (cur && cur[1] === m - 15) cur[1] = m; else { cur = [m, m]; ranges.push(cur); } }
      }
      out.push({ staff: s, ranges: ranges });
    });
    return out;
  }

  // ---- Sections (Gents / Ladies / any added in admin) and service categories ----
  var DEF_SECS = [{ id: 'Gents', name: 'Gents', on: true }, { id: 'Ladies', name: 'Ladies', on: true }];
  function sections(site, all) {
    var L = (site && site.sections && site.sections.length ? site.sections : DEF_SECS).map(function (x) { return { id: x.id, name: x.name || x.id, on: x.on !== false }; });
    var have = {}; L.forEach(function (x) { have[x.id] = 1; });
    // anything already using a section that is not in the list still shows (nothing gets cut off)
    [].concat(site && site.services || [], site && site.deals || [], site && site.categories || []).forEach(function (x) {
      if (x && x.sec && x.sec !== 'Both' && !have[x.sec]) { have[x.sec] = 1; L.push({ id: x.sec, name: x.sec, on: true }); }
    });
    return all ? L : L.filter(function (x) { return x.on; });
  }
  function secName(site, id) { if (id === 'Both') return 'All sections'; var x = sections(site, true).filter(function (s) { return s.id === id; })[0]; return x ? x.name : (id || ''); }
  function categories(site, sec) {
    var L = (site && site.categories || []).map(function (c) { return { name: c.name, sec: c.sec }; }), have = {};
    L.forEach(function (c) { have[c.sec + '|' + c.name] = 1; });
    (site && site.services || []).forEach(function (x) { var k = x.sec + '|' + (x.cat || ''); if (x.cat && !have[k]) { have[k] = 1; L.push({ name: x.cat, sec: x.sec }); } });
    return sec ? L.filter(function (c) { return c.sec === sec; }) : L;
  }
  function servesSec(st, sec) { return st.sec === sec || st.sec === 'Both' || (Array.isArray(st.secs) && st.secs.indexOf(sec) >= 0); }
  g.AuraRules = { sections: sections, secName: secName, categories: categories, servesSec: servesSec, durOf: durOf, freeSlots: freeSlots, hhmm: hhmm, tm: tm, t12: t12, hours: hours, away: away, fromBookings: fromBookings, check: check, freeStaff: freeStaff, suggest: suggest };
})(window);
