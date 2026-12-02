const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#nav-menu");

toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

const scheduleBody = document.querySelector("#schedule tbody");
let activeFilter = "all";

function applyScheduleFilter() {
  const rows = [...scheduleBody.querySelectorAll("tr[data-kind]")];
  rows.forEach((row) => {
    row.classList.toggle("is-hidden", activeFilter !== "all" && row.dataset.kind !== activeFilter);
  });
  const visible = rows.some((row) => !row.classList.contains("is-hidden"));
  scheduleBody.querySelector(".schedule-note")?.remove();
  if (!visible) {
    scheduleBody.insertAdjacentHTML(
      "beforeend",
      `<tr class="schedule-note"><td colspan="7">${escapeHtml(WCG.t("schedule.none"))}</td></tr>`,
    );
  }
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    activeFilter = button.dataset.filter;
    applyScheduleFilter();
  });
});

function scheduleQuery() {
  return `*[_type == "course" && language == "${WCG.slug}" && count(classSchedule) > 0]{
  chineseName,
  englishName,
  "slug": slug.current,
  "avatar": avatar.asset->url,
  classSchedule[]{
    title,
    start,
    end,
    format,
    isFree,
    fee,
    registrationUrl,
    repeatWeekly,
    repeatUntil,
    instructor->{
      chineseName,
      englishName,
      "slug": slug.current,
      "avatar": avatar.asset->url
    }
  }
}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hongKongParts(iso) {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Hong_Kong",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const read = (type) => parts.find((part) => part.type === type)?.value;
  return { year: read("year"), month: read("month"), day: read("day"), hour: read("hour"), minute: read("minute") };
}

function formatDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  if (WCG.locale === "en") {
    return new Intl.DateTimeFormat("en-HK", {
      timeZone: "Asia/Hong_Kong",
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  }
  const parts = hongKongParts(iso);
  return parts ? `${parts.year}年${parts.month}月${parts.day}日` : "—";
}

function formatWeekday(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(WCG.intl, {
    timeZone: "Asia/Hong_Kong",
    weekday: "long",
  }).format(date);
}

function formatClock(iso) {
  const parts = hongKongParts(iso);
  return parts ? `${parts.hour}:${parts.minute}` : "";
}

function sessionHasEnded(session) {
  if (session.repeatWeekly) {
    if (!session.repeatUntil) return false;
    const until = new Date(`${session.repeatUntil}T23:59:59+08:00`).getTime();
    return Number.isFinite(until) && until < Date.now();
  }
  const cutoff = new Date(session.end || session.start).getTime();
  return Number.isFinite(cutoff) && cutoff < Date.now();
}

function feeInfo(session) {
  if (session.isFree === false || (typeof session.fee === "number" && session.fee > 0)) {
    const amount = typeof session.fee === "number" ? `HK$${session.fee.toLocaleString("en-HK")}` : "—";
    return { text: amount, kind: "paid" };
  }
  if (session.isFree === true || session.fee === 0) return { text: WCG.t("schedule.freeFee"), kind: "free" };
  return { text: "—", kind: "unknown" };
}

function renderSchedule(courses) {
  const sessions = courses
    .flatMap((course) =>
      (course.classSchedule || []).map((session) => ({
        ...session,
        courseName: course.chineseName || course.englishName || "",
        courseEnglishName: course.englishName || "",
        courseSlug: course.slug || "",
        courseAvatar: course.avatar || "",
      })),
    )
    .filter((session) => session.start)
    .sort((a, b) => new Date(b.start) - new Date(a.start));

  if (!sessions.length) {
    scheduleBody.innerHTML = `<tr class="schedule-note"><td colspan="7">${escapeHtml(WCG.t("schedule.empty"))}</td></tr>`;
    return;
  }

  scheduleBody.innerHTML = sessions
    .map((session) => {
      const person = session.instructor || {};
      const chineseName = person.chineseName || session.courseName;
      const englishName = person.englishName || (person.chineseName ? "" : session.courseEnglishName);
      const name = (WCG.locale === "en" ? englishName || chineseName : [chineseName, englishName].filter(Boolean).join(" ")) || "—";
      const avatar = person.avatar || session.courseAvatar;
      const avatarHtml =
        typeof avatar === "string" && avatar.startsWith("https://")
          ? `<img src="${escapeHtml(avatar)}" alt="">`
          : "";
      const slug = person.slug || session.courseSlug;
      const profileHref = slug ? `https://wcghk.com/${WCG.slug}/finance-courses/${encodeURIComponent(slug)}` : "";
      const identity = `${avatarHtml}${escapeHtml(name)}`;
      const whoHtml = profileHref
        ? `<a class="who-link" href="${escapeHtml(profileHref)}">${identity}</a>`
        : identity;
      const formatLabel = session.format === "online" ? WCG.t("schedule.online") : session.format === "inPerson" ? WCG.t("schedule.room") : "—";
      const fee = feeInfo(session);
      const ended = sessionHasEnded(session);
      const buttonClass = ended ? "btn-expired" : fee.kind === "paid" ? "btn-gold" : "btn-pink";
      const link = typeof session.registrationUrl === "string" ? session.registrationUrl : "";
      const action = ended
        ? `<button type="button" class="btn btn-sm ${buttonClass}" disabled>${escapeHtml(WCG.t("course.enroll"))}</button>`
        : /^https?:\/\//.test(link)
          ? `<a class="btn btn-sm ${buttonClass}" href="${escapeHtml(link)}" target="_blank" rel="noopener">${escapeHtml(WCG.t("course.enroll"))}</a>`
          : `<button type="button" class="btn btn-sm ${buttonClass}">${escapeHtml(WCG.t("course.enroll"))}</button>`;
      const endLabel = formatClock(session.end);
      const time = endLabel ? `${formatClock(session.start)} - ${endLabel}` : formatClock(session.start) || "—";

      return `<tr data-kind="${fee.kind}">
        <td>${escapeHtml(session.title || "—")}</td>
        <td>${session.repeatWeekly ? formatWeekday(session.start) : formatDate(session.start)}</td>
        <td>${time}</td>
        <td>${formatLabel}</td>
        <td class="who">${whoHtml}</td>
        <td>${escapeHtml(fee.text)}</td>
        <td>${action}</td>
      </tr>`;
    })
    .join("");
  applyScheduleFilter();
}

let scheduleRequest = 0;
function loadSchedule() {
  const request = ++scheduleRequest;
  scheduleBody.innerHTML = `<tr class="schedule-note"><td colspan="7">${escapeHtml(WCG.t("schedule.loading"))}</td></tr>`;
  fetch(`https://a5oezc13.api.sanity.io/v2025-12-17/data/query/prod?query=${encodeURIComponent(scheduleQuery())}`)
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json();
    })
    .then((payload) => {
      if (request !== scheduleRequest) return;
      renderSchedule(Array.isArray(payload.result) ? payload.result : []);
    })
    .catch(() => {
      if (request !== scheduleRequest) return;
      scheduleBody.innerHTML = `<tr class="schedule-note"><td colspan="7">${escapeHtml(WCG.t("schedule.failed"))}</td></tr>`;
    });
}

document.querySelectorAll(".faq-item").forEach((item) => {
  const button = item.querySelector(".faq-q");
  button.addEventListener("click", () => {
    const open = item.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
  });
});

const adSection = document.querySelector("#free");
const adFrame = adSection.querySelector(".ad-frame");
const adDots = adSection.querySelector(".ad-dots");

function bannerQuery() {
  return `*[_type == "course" && language == "${WCG.slug}" && category == "course_instructors"] | order(chineseName asc){
  "banners": pageBuilder[_type == "clickableBanner"]{
    autoplay,
    autoplayInterval,
    images[]{
      alt,
      buttonPosition,
      "image": image.asset->url,
      primaryCta{label, href},
      secondaryCta{label, href}
    }
  }
}`;
}

const bannerPositions = new Set([
  "bottom-left",
  "bottom-center",
  "bottom-right",
  "top-left",
  "top-right",
  "center",
]);

function bannerLink(cta) {
  const label = String(cta?.label || "").trim();
  const href = String(cta?.href || "").trim();
  if (!label || !href) return "";
  if (/^https?:\/\//i.test(href)) {
    const external = !/^https?:\/\/(?:www\.)?wcghk\.com(?:\/|$)/i.test(href);
    const target = external ? ' target="_blank" rel="noopener"' : "";
    return `<a class="btn btn-pill btn-lg" href="${escapeHtml(href)}"${target}>${escapeHtml(label)}</a>`;
  }
  if (href.startsWith("/")) {
    const localized = /^\/(en|zh-hant|zh-hans)(\/|$)/.test(href) ? href : `/${WCG.slug}${href}`;
    return `<a class="btn btn-pill btn-lg" href="${escapeHtml(`https://wcghk.com${localized}`)}">${escapeHtml(label)}</a>`;
  }
  return "";
}

let bannerEvents = new AbortController();
function renderBanners(courses) {
  bannerEvents.abort();
  bannerEvents = new AbortController();
  const signal = bannerEvents.signal;
  const banners = courses.flatMap((course) => course.banners || []);
  const slides = banners.flatMap((banner) =>
    (banner.images || []).filter((slide) => typeof slide.image === "string" && slide.image.startsWith("https://")),
  );
  if (!slides.length) return;

  adFrame.innerHTML = slides
    .map((slide, index) => {
      const position = bannerPositions.has(slide.buttonPosition) ? slide.buttonPosition : "bottom-center";
      const actions = [bannerLink(slide.primaryCta), bannerLink(slide.secondaryCta)].filter(Boolean).join("");
      const actionsHtml = actions
        ? `<div class="ad-actions is-${position}">${actions}</div>`
        : "";
      return `<div class="ad-slide${index === 0 ? " is-active" : ""}"${index === 0 ? "" : " inert"}>
        <img src="${escapeHtml(slide.image)}" alt="${escapeHtml(slide.alt || "")}">
        ${actionsHtml}
      </div>`;
    })
    .join("");

  const slideNodes = [...adFrame.querySelectorAll(".ad-slide")];
  let current = 0;
  const show = (index) => {
    current = (index + slideNodes.length) % slideNodes.length;
    slideNodes.forEach((slide, slideIndex) => {
      const active = slideIndex === current;
      slide.classList.toggle("is-active", active);
      slide.toggleAttribute("inert", !active);
    });
    adDots.querySelectorAll(".ad-dot").forEach((dot, dotIndex) => {
      const active = dotIndex === current;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  };

  if (slideNodes.length > 1) {
    adDots.innerHTML = slideNodes
      .map((_, index) => `<button type="button" class="ad-dot${index === 0 ? " is-active" : ""}" aria-label="${escapeHtml(WCG.t("ad.dot"))} ${index + 1}"></button>`)
      .join("");
    adDots.querySelectorAll(".ad-dot").forEach((dot, index) => {
      dot.addEventListener("click", () => show(index));
    });

    const source = banners.find((banner) => (banner.images || []).length > 1) || {};
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (source.autoplay !== false && !reducedMotion) {
      const interval = Math.min(Math.max(Number(source.autoplayInterval) || 5000, 2000), 20000);
      let timer = window.setInterval(() => show(current + 1), interval);
      const pause = () => window.clearInterval(timer);
      const resume = () => {
        pause();
        timer = window.setInterval(() => show(current + 1), interval);
      };
      signal.addEventListener("abort", pause);
      adSection.addEventListener("mouseenter", pause, { signal });
      adSection.addEventListener("mouseleave", resume, { signal });
      adSection.addEventListener("focusin", pause, { signal });
      adSection.addEventListener("focusout", (event) => {
        if (!adSection.contains(event.relatedTarget)) resume();
      }, { signal });
    }
  }

  adSection.hidden = false;
}

let bannerRequest = 0;
function loadBanners() {
  const request = ++bannerRequest;
  fetch(`https://a5oezc13.api.sanity.io/v2025-12-17/data/query/prod?query=${encodeURIComponent(bannerQuery())}`)
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json();
    })
    .then((payload) => {
      if (request !== bannerRequest) return;
      adFrame.innerHTML = "";
      adDots.innerHTML = "";
      adSection.hidden = true;
      renderBanners(Array.isArray(payload.result) ? payload.result : []);
    })
    .catch(() => {});
}

loadSchedule();
loadBanners();
document.addEventListener("wcg:lang", () => {
  loadSchedule();
  loadBanners();
});
