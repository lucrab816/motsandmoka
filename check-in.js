
/* Check-ins are derived from study progress, with a browser-local archive
   to retain review dates after the underlying progress entry is updated. */
const checkIn = (() => {
  const panel = document.querySelector("#checkin-dialog");
  const article = panel.querySelector(".checkin-panel");
  const title = panel.querySelector("#checkin-title");
  const calendar = panel.querySelector("#checkin-calendar");
  const memory = new Map();
  let selectedMonth;
  const localDate = (y, m, d = 1) => new Date(y, m, d, 12);
  const localMonth = d => localDate(d.getFullYear(), d.getMonth());
  const offsetFromMonday = d => (d.getDay() + 6) % 7;
  const locale = () => MokaLocale.get() === "en" ? "en" : "zh-CN";
  const dayFormat = d => new Intl.DateTimeFormat(locale(), { year:"numeric",month:"long",day:"numeric" }).format(d);
  const shortDays = () => MokaLocale.get() === "en"
    ? ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"] : ["周一","周二","周三","周四","周五","周六","周日"];
  const t = MokaLocale.t;
  function dateFromKey(key) {
    if (typeof key !== "string" || !/^\d{4}-\d{1,2}-\d{1,2}$/.test(key)) return null;
    const d = localDate(...key.split("-").map(Number));
    return Number.isFinite(d.getTime()) && dayKey(d) === key ? d : null;
  }
  function observe() {
    const key = activeStorageKey + "-checkins-v1";
    const now = new Date();
    const todayEnd = localDate(now.getFullYear(), now.getMonth(), now.getDate() + 1).setHours(0,0,0,0);
    const valid = k => { const d = dateFromKey(k); return d !== null && d.getTime() < todayEnd; };
    let before = new Set(memory.get(key) || []);
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(saved)) for (const k of saved) if (valid(k)) before.add(k);
    } catch {}
    const days = new Set(before);
    const addKey = k => { if (valid(k)) days.add(k); };
    const addTime = ts => {
      if (!Number.isFinite(ts) || ts <= 0 || ts >= todayEnd) return;
      const d = new Date(ts);
      if (Number.isFinite(d.getTime())) addKey(dayKey(d));
    };
    for (const row of Object.values(state.history || {})) {
      if (!row) continue;
      addKey(row.introduced);
      addKey(row.consolidatedOn);
      addTime(row.reviewedAt);
    }
    for (const row of Object.values(state.classroomProgress || {})) addTime(row?.completedAt);
    memory.set(key, days);
    if (days.size !== before.size) {
      try { localStorage.setItem(key,JSON.stringify([...days])); } catch {}
    }
    return days;
  }
  function star(on) {
    return '<span class="checkin-star' + (on ? ' is-studied' : '') + '" aria-hidden="true">' + (on ? '★' : '☆') + '</span>';
  }
  function dayLabel(d, on) {
    return escapeHtml(dayFormat(d) + " · " + (on ? t("已打卡","Studied") : t("未打卡","Not studied")));
  }
  function week() {
    const now = new Date(), days = observe();
    const monday = localDate(now.getFullYear(),now.getMonth(),now.getDate() - offsetFromMonday(now));
    const cells = shortDays().map((name,i) => {
      const date=localDate(monday.getFullYear(),monday.getMonth(),monday.getDate()+i), on=days.has(dayKey(date));
      return '<span class="checkin-day" aria-label="'+dayLabel(date,on)+'" role="img">'+star(on)+'<small aria-hidden="true">'+name+'</small></span>';
    }).join("");
    return '<button type="button" class="card check-in checkin-open" data-checkin-open aria-haspopup="dialog" aria-controls="checkin-dialog">'+
      '<span class="checkin-heading"><strong>'+t("本周打卡","This week")+'</strong><small>'+t("查看日历","View calendar")+' <span aria-hidden="true">›</span></small></span>'+
      '<span class="check-in-week">'+cells+'</span></button>';
  }
  function calendarStamp(date) {
    // A date seeds the placement so stamps look hand-placed without shifting on refresh.
    let seed = 2166136261;
    for (const c of dayKey(date)) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619) >>> 0;
    const dx = (seed % 7) - 3;
    const dy = ((seed >>> 8) % 5) - 2;
    const tilt = ((seed >>> 16) % 27) - 13;
    const ink = ["#8b639d", "#b4654a", "#4d8272"][(seed >>> 24) % 3];
    return '<svg class="checkin-stamp" viewBox="0 0 32 32" aria-hidden="true" focusable="false" style="' +
      '--stamp-x:' + dx + 'px;--stamp-y:' + dy + 'px;--stamp-tilt:' + tilt + 'deg;--stamp-ink:' + ink + '">' +
      '<path d="M16 1.8c7.7.2 14 6.2 14.2 14.1-.1 8-6.3 14.2-14.2 14.2S1.9 23.8 1.8 16 8.3 1.9 16 1.8Z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-dasharray="1.35 1.6"/>' +
      '<path d="M12.5 9.5h8l-1.6 6.2h-4.8l-1.6-6.2Zm1.9 7.25h4.35l1.85 6.4h-8.3l2.1-6.4Z" fill="currentColor" opacity=".24"/>' +
      '<path d="M11.5 10 14 7.9h5.3l1.9 2.15-1.85 6.5 1.9 7.1H12l2.1-7.12-1.6-6.1L9 10.1l1.7 2.5 1.9.9m8.6-2.85h2.6c2.35 0 2.4 4.1.12 5.2l-3.5 1.15M15.9 7.9V6.4m-1.8 10.1h5.25" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="7.5" cy="18.2" r=".65" fill="currentColor"/><circle cx="24.8" cy="20.7" r=".55" fill="currentColor"/></svg>';
  }
  function showMonth() {
    const y=selectedMonth.getFullYear(), m=selectedMonth.getMonth(), days=observe(), now=new Date();
    const prefix=Array.from({ length:offsetFromMonday(selectedMonth) },()=>'<span aria-hidden="true"></span>').join("");
    const cells=Array.from({length:localDate(y,m+1,0).getDate()},(_,i)=>{
      const date=localDate(y,m,i+1), on=days.has(dayKey(date));
      return '<span class="checkin-cell" role="img" aria-label="'+dayLabel(date,on)+'"'+
        (dayKey(date)===dayKey(now)?' aria-current="date"':'')+'><span class="checkin-date" aria-hidden="true">'+(i+1)+'</span>'+(on?calendarStamp(date):'')+'</span>';
    }).join("");
    title.textContent=t("打卡日历","Study calendar");
    panel.querySelector("[data-checkin-close]").textContent=t("关闭","Close");
    panel.querySelector("[data-checkin-prev]").setAttribute("aria-label",t("上个月","Previous month"));
    panel.querySelector("[data-checkin-next]").setAttribute("aria-label",t("下个月","Next month"));
    panel.querySelector("[data-checkin-next]").disabled=+selectedMonth>=+localMonth(now);
    panel.querySelector("#checkin-month-label").textContent=new Intl.DateTimeFormat(locale(),{year:"numeric",month:"long"}).format(selectedMonth);
    calendar.innerHTML='<div class="checkin-month-grid">'+shortDays().map(day=>'<small>'+day+'</small>').join("")+prefix+cells+'</div>';
  }
  document.addEventListener("click", event => {
    if (!event.target.closest("[data-checkin-open]") || panel.open) return;
    selectedMonth = localMonth(new Date());
    showMonth();
    panel.showModal();
    title.focus({preventScroll:true});
  });
  panel.querySelector(".settings-backdrop").addEventListener("click",()=>panel.close());
  article.querySelector("[data-checkin-prev]").addEventListener("click",()=>{
    selectedMonth=localDate(selectedMonth.getFullYear(),selectedMonth.getMonth()-1);
    showMonth();
  });
  article.querySelector("[data-checkin-next]").addEventListener("click",()=>{
    if (+selectedMonth>=+localMonth(new Date())) return;
    selectedMonth=localDate(selectedMonth.getFullYear(),selectedMonth.getMonth()+1);
    showMonth();
  });
  return { week, observe };
})();

