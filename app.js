(() => {
  "use strict";

  const STORAGE_KEY = "attendx_data_v1";
  const THEME_KEY = "attendx_theme_v1";

  const uid = () =>
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : "id_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  const todayISO = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const daysAgoISO = (n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const daysFromNowISO = (n) => daysAgoISO(-n);

  const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const getDefaultWeekday = () => {
    const d = new Date().getDay();
    return d === 0 ? 1 : d;
  };

  const formatTime12 = (hhmm) => {
    if (!hhmm || !hhmm.includes(":")) return hhmm || "";
    const [hRaw, m] = hhmm.split(":").map(Number);
    const suffix = hRaw >= 12 ? "PM" : "AM";
    const h = hRaw % 12 === 0 ? 12 : hRaw % 12;
    return `${h}:${String(m).padStart(2, "0")} ${suffix}`;
  };

  const formatDate = (iso) => {
    if (!iso) return "—";
    const [y, m, d] = iso.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const escapeHtml = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  function createSampleData() {
    const s1 = uid();
    const s2 = uid();
    const s3 = uid();
    const s4 = uid();
    const s5 = uid();

    const subjects = [
      { id: s1, name: "Data Structures & Algorithms", code: "CS201", professor: "Dr. R. Sharma", credits: 4, target: null, color: "#3B82F6" },
      { id: s2, name: "Database Management Systems", code: "CS204", professor: "Prof. A. Mehta", credits: 4, target: null, color: "#10B981" },
      { id: s3, name: "Operating Systems", code: "CS207", professor: "Dr. K. Nair", credits: 3, target: null, color: "#0EA5E9" },
      { id: s4, name: "Discrete Mathematics", code: "MA202", professor: "Prof. S. Verma", credits: 3, target: null, color: "#F59E0B" },
      { id: s5, name: "Computer Networks", code: "CS210", professor: "Dr. P. Iyer", credits: 3, target: null, color: "#8B5CF6" },
    ];

    const pattern = (subjectId, statuses, noteMap = {}) =>
      statuses.map((status, idx) => ({
        id: uid(),
        subjectId,
        date: daysAgoISO(idx + 1),
        status,
        note: noteMap[idx] || "",
      }));

    const attendance = [
      ...pattern(s1, ["present", "present", "present", "absent", "present", "present", "present", "present", "present", "cancelled"], { 9: "Faculty conference" }),
      ...pattern(s2, ["present", "present", "present", "present", "absent", "present", "present", "present", "present", "present"]),
      ...pattern(s3, ["absent", "present", "absent", "present", "absent", "present", "present", "absent", "present", "present"], { 0: "Missed morning lecture" }),
      ...pattern(s4, ["present", "absent", "present", "present", "present", "absent", "present", "present", "present", "cancelled"]),
      ...pattern(s5, ["present", "present", "present", "present", "present", "present", "absent", "present", "present", "present"], { 2: "Lab demo" }),
    ];

    const marks = [
      { id: uid(), subjectId: s1, title: "Mid-Semester Exam", type: "Mid-Sem", date: daysAgoISO(12), scored: 43, max: 50 },
      { id: uid(), subjectId: s1, title: "Quiz 1 — Trees & Graphs", type: "Quiz", date: daysAgoISO(6), scored: 18, max: 20 },
      { id: uid(), subjectId: s2, title: "Mid-Semester Exam", type: "Mid-Sem", date: daysAgoISO(11), scored: 40, max: 50 },
      { id: uid(), subjectId: s2, title: "SQL Lab Practical", type: "Lab / Practical", date: daysAgoISO(4), scored: 27, max: 30 },
      { id: uid(), subjectId: s3, title: "Mid-Semester Exam", type: "Mid-Sem", date: daysAgoISO(10), scored: 34, max: 50 },
      { id: uid(), subjectId: s3, title: "Process Scheduling Assignment", type: "Assignment", date: daysAgoISO(3), scored: 16, max: 20 },
      { id: uid(), subjectId: s4, title: "Internal Assessment 1", type: "Internal", date: daysAgoISO(9), scored: 23, max: 30 },
      { id: uid(), subjectId: s4, title: "Quiz — Graph Theory", type: "Quiz", date: daysAgoISO(2), scored: 9, max: 10 },
      { id: uid(), subjectId: s5, title: "Mid-Semester Exam", type: "Mid-Sem", date: daysAgoISO(8), scored: 45, max: 50 },
    ];

    const timetable = [
      // Monday
      { id: uid(), day: 1, subjectId: s1, start: "09:00", end: "10:00", room: "LH-201" },
      { id: uid(), day: 1, subjectId: s2, start: "10:15", end: "11:15", room: "LH-104" },
      { id: uid(), day: 1, subjectId: s3, start: "11:30", end: "12:30", room: "LH-204" },
      // Tuesday
      { id: uid(), day: 2, subjectId: s1, start: "09:00", end: "10:00", room: "LH-201" },
      { id: uid(), day: 2, subjectId: s4, start: "10:15", end: "11:15", room: "CR-102" },
      { id: uid(), day: 2, subjectId: s5, start: "14:00", end: "16:00", room: "Net Lab 2" },
      // Wednesday
      { id: uid(), day: 3, subjectId: s2, start: "09:00", end: "10:00", room: "LH-104" },
      { id: uid(), day: 3, subjectId: s3, start: "10:15", end: "11:15", room: "LH-204" },
      { id: uid(), day: 3, subjectId: s1, start: "13:30", end: "15:30", room: "DS Lab 1" },
      // Thursday
      { id: uid(), day: 4, subjectId: s4, start: "09:00", end: "10:00", room: "CR-102" },
      { id: uid(), day: 4, subjectId: s5, start: "10:15", end: "11:15", room: "LH-302" },
      { id: uid(), day: 4, subjectId: s3, start: "14:00", end: "15:00", room: "LH-204" },
      // Friday
      { id: uid(), day: 5, subjectId: s1, start: "09:00", end: "10:00", room: "LH-201" },
      { id: uid(), day: 5, subjectId: s2, start: "10:15", end: "12:15", room: "DBMS Lab" },
      // Saturday
      { id: uid(), day: 6, subjectId: s5, start: "10:00", end: "11:00", room: "LH-302" },
    ];

    const deadlines = [
      { id: uid(), subjectId: s3, title: "OS Unit 3 Quiz", type: "Quiz", date: daysFromNowISO(2), done: false },
      { id: uid(), subjectId: s1, title: "DSA Graph Assignment", type: "Assignment", date: daysFromNowISO(5), done: false },
      { id: uid(), subjectId: s2, title: "DBMS Mini Project Demo", type: "Lab", date: daysFromNowISO(9), done: false },
      { id: uid(), subjectId: s4, title: "Discrete Math End-Sem", type: "Exam", date: daysFromNowISO(16), done: false },
    ];

    return {
      settings: {
        studentName: "Ashutosh",
        collegeName: "Institute of Technology",
        rollNo: "CS2024-042",
        semester: "Semester 4",
        currentWeek: 10,
        totalWeeks: 16,
        defaultTarget: 75,
      },
      subjects,
      attendance,
      marks,
      timetable,
      deadlines,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.subjects)) {
          const subjects = parsed.subjects;
          let timetable = Array.isArray(parsed.timetable) ? parsed.timetable : null;
          let deadlines = Array.isArray(parsed.deadlines) ? parsed.deadlines : null;
          if (timetable === null && subjects.length > 0) {
            timetable = subjects.slice(0, 4).map((s, idx) => ({
              id: uid(),
              day: getDefaultWeekday(),
              subjectId: s.id,
              start: `${String(9 + idx).padStart(2, "0")}:00`,
              end: `${String(10 + idx).padStart(2, "0")}:00`,
              room: `LH-20${idx + 1}`,
            }));
          }
          if (deadlines === null && subjects.length > 0) {
            deadlines = [
              { id: uid(), subjectId: subjects[0].id, title: `${subjects[0].code || subjects[0].name} Quiz`, type: "Quiz", date: daysFromNowISO(3), done: false },
              ...(subjects[1] ? [{ id: uid(), subjectId: subjects[1].id, title: `${subjects[1].code || subjects[1].name} Assignment`, type: "Assignment", date: daysFromNowISO(7), done: false }] : []),
            ];
          }
          return {
            settings: {
              studentName: parsed.settings?.studentName || "Student",
              collegeName: parsed.settings?.collegeName || "Institute of Technology",
              rollNo: parsed.settings?.rollNo || "",
              semester: parsed.settings?.semester || "Semester 1",
              currentWeek: Number(parsed.settings?.currentWeek) || 10,
              totalWeeks: Number(parsed.settings?.totalWeeks) || 16,
              defaultTarget: Number(parsed.settings?.defaultTarget) || 75,
            },
            subjects,
            attendance: Array.isArray(parsed.attendance) ? parsed.attendance : [],
            marks: Array.isArray(parsed.marks) ? parsed.marks : [],
            timetable: timetable || [],
            deadlines: deadlines || [],
          };
        }
      }
    } catch (e) {
      console.warn("Failed to load saved state:", e);
    }
    const sample = createSampleData();
    saveState(sample);
    return sample;
  }

  function saveState(data = state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      showToast("Could not save data (storage full?)", "error");
    }
  }

  let state = loadState();
  let activeView = "dashboard";
  let subjectFilter = "all";
  let subjectSearch = "";
  let selectedSubjectColor = "#3B82F6";
  let confirmCallback = null;
  let timetableDay = getDefaultWeekday();
  let whatIfState = { subjectId: "overall", attend: 3, skip: 0 };
  let undoStack = [];

  // Helpers for calculations
  function getSubjectTarget(subject) {
    const t = Number(subject?.target);
    return t >= 1 && t <= 100 ? t : state.settings.defaultTarget;
  }

  function calcAttendance(entries, targetPct) {
    let present = 0;
    let absent = 0;
    let cancelled = 0;

    for (const e of entries) {
      if (e.status === "present") present++;
      else if (e.status === "absent") absent++;
      else if (e.status === "cancelled") cancelled++;
    }

    const total = present + absent;
    const pct = total > 0 ? (present / total) * 100 : null;
    const t = targetPct / 100;

    let status = "neutral";
    let advice = "No classes logged yet";

    if (total > 0) {
      if (pct >= targetPct) {
        status = pct >= targetPct + 5 ? "safe" : "warning";
        if (t > 0 && t < 1) {
          const canMiss = Math.floor(present / t - total);
          if (canMiss > 0) {
            advice = `Safe! You can skip ${canMiss} more ${canMiss === 1 ? "class" : "classes"}`;
          } else {
            advice = "On the edge — attend the next class to stay safe";
          }
        } else {
          advice = "100% required — do not miss any class";
        }
      } else {
        status = "danger";
        if (t >= 1) {
          advice = "Target is 100% and a class was missed";
        } else {
          const need = Math.ceil((t * total - present) / (1 - t));
          advice = `Attend the next ${need} consecutive ${need === 1 ? "class" : "classes"} for ${targetPct}%`;
        }
      }
    }

    return { present, absent, cancelled, total, pct, status, advice, targetPct };
  }

  function getSubjectStats(subject) {
    const entries = state.attendance.filter((a) => a.subjectId === subject.id);
    return calcAttendance(entries, getSubjectTarget(subject));
  }

  function getOverallAttendance() {
    return calcAttendance(state.attendance, state.settings.defaultTarget);
  }

  function getSubjectMarks(subjectId) {
    const items = state.marks.filter((m) => m.subjectId === subjectId);
    const scored = items.reduce((s, m) => s + Number(m.scored), 0);
    const max = items.reduce((s, m) => s + Number(m.max), 0);
    const pct = max > 0 ? (scored / max) * 100 : null;
    return { items, count: items.length, scored, max, pct, gradeInfo: pct !== null ? getGrade(pct) : null };
  }

  function getGrade(pct) {
    if (pct >= 90) return { grade: "O", points: 10, color: "#10B981", bg: "var(--success-soft)", text: "var(--success-text)" };
    if (pct >= 80) return { grade: "A+", points: 9, color: "#10B981", bg: "var(--success-soft)", text: "var(--success-text)" };
    if (pct >= 70) return { grade: "A", points: 8, color: "#3B82F6", bg: "var(--primary-soft)", text: "var(--primary)" };
    if (pct >= 60) return { grade: "B+", points: 7, color: "#0EA5E9", bg: "var(--primary-soft)", text: "var(--primary)" };
    if (pct >= 50) return { grade: "B", points: 6, color: "#F59E0B", bg: "var(--warning-soft)", text: "var(--warning-text)" };
    if (pct >= 40) return { grade: "C", points: 5, color: "#F59E0B", bg: "var(--warning-soft)", text: "var(--warning-text)" };
    return { grade: "F", points: 0, color: "#EF4444", bg: "var(--danger-soft)", text: "var(--danger-text)" };
  }

  function getOverallMarks() {
    const scored = state.marks.reduce((s, m) => s + Number(m.scored), 0);
    const max = state.marks.reduce((s, m) => s + Number(m.max), 0);
    const pct = max > 0 ? (scored / max) * 100 : null;

    // Estimated SGPA weighted by subject credits
    let weightedPoints = 0;
    let totalCredits = 0;
    for (const subj of state.subjects) {
      const m = getSubjectMarks(subj.id);
      if (m.pct !== null) {
        const cr = Number(subj.credits) > 0 ? Number(subj.credits) : 1;
        weightedPoints += m.gradeInfo.points * cr;
        totalCredits += cr;
      }
    }
    const sgpa = totalCredits > 0 ? weightedPoints / totalCredits : null;

    return { count: state.marks.length, scored, max, pct, sgpa };
  }

  function statusColor(status) {
    if (status === "safe") return "var(--success)";
    if (status === "warning") return "var(--warning)";
    if (status === "danger") return "var(--danger)";
    return "var(--cancelled)";
  }

  function statusBadgeLabel(status) {
    if (status === "safe") return "Safe";
    if (status === "warning") return "Near Target";
    if (status === "danger") return "Low";
    return "No Data";
  }

  // Toast
  function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 2400);
  }

  // Modals
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  }

  function openConfirm(title, message, okLabel, onConfirm) {
    document.getElementById("confirm-modal-title").textContent = title;
    document.getElementById("confirm-modal-message").textContent = message;
    document.getElementById("confirm-modal-ok").textContent = okLabel;
    confirmCallback = onConfirm;
    openModal("confirm-modal");
  }

  // Navigation
  const VIEW_META = {
    dashboard: ["Dashboard", "Track classes, attendance target, and exam marks"],
    subjects: ["Subjects", "Manage your semester subjects and bunk/attend targets"],
    attendance: ["Attendance Log", "Record Present, Absent, or Cancelled classes by date"],
    marks: ["Marks & Grades", "Track internal, mid-sem, quiz, lab, and end-sem marks"],
    settings: ["Settings", "Customize profile, target percentage, and backups"],
  };

  function switchView(view) {
    activeView = view;
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });
    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${view}`);
    });
    const [title, sub] = VIEW_META[view] || VIEW_META.dashboard;
    document.getElementById("page-title").textContent = title;
    document.getElementById("page-subtitle").textContent = sub;

    // Close mobile sidebar
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-overlay").classList.remove("open");
    renderAll();
  }

  // Populate dropdowns
  function populateSubjectSelects() {
    const selects = [
      { id: "att-subject", includeAll: false },
      { id: "mark-subject", includeAll: false },
      { id: "tt-subject", includeAll: false },
      { id: "dl-subject", includeAll: false },
      { id: "history-subject-filter", includeAll: true },
      { id: "marks-subject-filter", includeAll: true },
    ];

    for (const cfg of selects) {
      const sel = document.getElementById(cfg.id);
      if (!sel) continue;
      const prev = sel.value;
      const opts = [];
      if (cfg.includeAll) {
        opts.push(`<option value="all">All Subjects</option>`);
      }
      if (!cfg.includeAll && state.subjects.length === 0) {
        opts.push(`<option value="">No subjects added</option>`);
      }
      for (const s of state.subjects) {
        const label = s.code ? `${s.name} (${s.code})` : s.name;
        opts.push(`<option value="${escapeHtml(s.id)}">${escapeHtml(label)}</option>`);
      }
      sel.innerHTML = opts.join("");
      if (prev && [...sel.options].some((o) => o.value === prev)) {
        sel.value = prev;
      }
    }
  }

  // Sidebar, Header & Footer Meta
  function renderSidebarMeta() {
    document.getElementById("nav-subject-count").textContent = state.subjects.length;
    const semesterLabel = state.settings.semester || "College Tracker";
    document.getElementById("sidebar-semester").textContent = semesterLabel;
    const name = state.settings.studentName || "Student";
    document.getElementById("sidebar-student-name").textContent = name;
    document.getElementById("sidebar-avatar").textContent = name.trim().charAt(0).toUpperCase() || "S";
    document.getElementById("sidebar-roll").textContent =
      state.settings.rollNo ? `${state.settings.rollNo} · ${state.settings.defaultTarget}%` : `Target: ${state.settings.defaultTarget}%`;

    // Header summary pills
    const datePill = document.getElementById("header-date-pill");
    if (datePill) {
      datePill.textContent = new Date().toLocaleDateString(undefined, {
        weekday: "short",
        day: "numeric",
        month: "short",
      });
    }
    const attPill = document.getElementById("header-attendance-pill");
    if (attPill) {
      const ov = getOverallAttendance();
      attPill.textContent = ov.pct !== null
        ? `Attendance: ${ov.pct.toFixed(1)}% (Target ${state.settings.defaultTarget}%)`
        : `Target: ${state.settings.defaultTarget}%`;
      attPill.style.background =
        ov.status === "danger" ? "var(--danger-soft)" :
        ov.status === "warning" ? "var(--warning-soft)" :
        ov.status === "safe" ? "var(--success-soft)" : "var(--primary-soft)";
      attPill.style.color =
        ov.status === "danger" ? "var(--danger-text)" :
        ov.status === "warning" ? "var(--warning-text)" :
        ov.status === "safe" ? "var(--success-text)" : "var(--primary)";
      attPill.style.borderColor = "transparent";
    }

    // Footer copyright & semester
    const footerCopy = document.getElementById("footer-copy");
    if (footerCopy) {
      footerCopy.textContent = `© ${new Date().getFullYear()} AttendX · ${semesterLabel}`;
    }
  }

  // Dashboard New Widgets
  function renderHeroAndAlerts() {
    const heroEl = document.getElementById("dashboard-hero");
    if (heroEl) {
      const hour = new Date().getHours();
      const greetWord = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
      const name = state.settings.studentName || "Student";
      const college = state.settings.collegeName || "College Portal";
      const week = Math.max(1, Number(state.settings.currentWeek) || 1);
      const totalWeeks = Math.max(week, Number(state.settings.totalWeeks) || 16);
      const semPct = Math.min(100, Math.round((week / totalWeeks) * 100));
      const todayLabel = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

      heroEl.innerHTML = `
        <div class="hero-left">
          <div class="hero-eyebrow">${escapeHtml(college)} · ${escapeHtml(todayLabel)}</div>
          <h2 class="hero-greeting">${greetWord}, ${escapeHtml(name)} 👋</h2>
          <div class="hero-sub">${escapeHtml(state.settings.semester)}${state.settings.rollNo ? ` · Roll ${escapeHtml(state.settings.rollNo)}` : ""} · Attendance Target ${state.settings.defaultTarget}%</div>
        </div>
        <div class="hero-progress-wrap">
          <div class="hero-progress-head">
            <span>Semester Progress (Week ${week} of ${totalWeeks})</span>
            <span class="hero-progress-pct">${semPct}%</span>
          </div>
          <div class="progress-track lg">
            <div class="progress-fill" style="width:${semPct}%;background:linear-gradient(90deg, var(--primary-solid), #38bdf8)"></div>
          </div>
        </div>
      `;
    }

    const alertsEl = document.getElementById("dashboard-alerts");
    if (alertsEl) {
      const lowList = state.subjects
        .map((s) => ({ subject: s, stats: getSubjectStats(s) }))
        .filter((x) => x.stats.total > 0 && x.stats.pct < x.stats.targetPct);

      if (state.subjects.length === 0) {
        alertsEl.innerHTML = "";
      } else if (lowList.length > 0) {
        alertsEl.innerHTML = lowList
          .map(({ subject, stats }) => `
            <div class="alert-strip danger">
              <div class="alert-strip-left">
                <span>⚠️</span>
                <span><strong>${escapeHtml(subject.name)}</strong> is at <strong>${stats.pct.toFixed(1)}%</strong> — ${escapeHtml(stats.advice)}</span>
              </div>
              <button class="btn btn-secondary btn-sm" data-goto="subjects">View Subject</button>
            </div>
          `)
          .join("");
      } else {
        alertsEl.innerHTML = `
          <div class="alert-strip safe">
            <div class="alert-strip-left">
              <span>✓</span>
              <span>All subjects are on track! Every active subject meets your attendance target.</span>
            </div>
          </div>
        `;
      }
    }
  }

  function renderTimetable() {
    const daySelect = document.getElementById("timetable-day-select");
    if (daySelect) daySelect.value = String(timetableDay);
    const descEl = document.getElementById("timetable-day-desc");
    const isToday = timetableDay === new Date().getDay();
    if (descEl) {
      descEl.textContent = isToday ? `Today's (${DAY_NAMES[timetableDay]}) classes & quick mark` : `Scheduled classes for ${DAY_NAMES[timetableDay]}`;
    }

    const container = document.getElementById("dashboard-timetable");
    if (!container) return;
    const subjectMap = new Map(state.subjects.map((s) => [s.id, s]));
    const slots = (state.timetable || [])
      .filter((t) => Number(t.day) === Number(timetableDay) && subjectMap.has(t.subjectId))
      .sort((a, b) => (a.start || "").localeCompare(b.start || ""));

    if (slots.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-desc">No classes scheduled for ${DAY_NAMES[timetableDay]}. Click <strong>+ Class</strong> to add one.</div></div>`;
      return;
    }

    container.innerHTML = slots
      .map((slot) => {
        const s = subjectMap.get(slot.subjectId);
        return `
          <div class="tt-item">
            <div class="tt-left">
              <div class="tt-time-badge">
                <span>${escapeHtml(formatTime12(slot.start))}</span>
                <span class="tt-time-end">${escapeHtml(formatTime12(slot.end))}</span>
              </div>
              <div class="tt-info">
                <div class="tt-subject">
                  <span class="color-indicator" style="background:${escapeHtml(s.color)}"></span>
                  <span>${escapeHtml(s.name)}</span>
                </div>
                <div class="tt-meta">${slot.room ? escapeHtml(slot.room) : "Room TBA"}${s.professor ? ` · ${escapeHtml(s.professor)}` : ""}</div>
              </div>
            </div>
            <div class="tt-actions">
              <button class="status-btn present" data-quick-today="${escapeHtml(s.id)}" data-status="present" title="Mark Present">P</button>
              <button class="status-btn absent" data-quick-today="${escapeHtml(s.id)}" data-status="absent" title="Mark Absent">A</button>
              <button class="status-btn cancelled" data-quick-today="${escapeHtml(s.id)}" data-status="cancelled" title="Mark Cancelled">C</button>
              <button class="icon-btn danger" data-delete-tt="${escapeHtml(slot.id)}" title="Remove class" aria-label="Remove class">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderDeadlines() {
    const container = document.getElementById("dashboard-deadlines");
    if (!container) return;
    const subjectMap = new Map(state.subjects.map((s) => [s.id, s]));
    const items = (state.deadlines || [])
      .filter((d) => subjectMap.has(d.subjectId))
      .sort((a, b) => {
        if (Boolean(a.done) !== Boolean(b.done)) return a.done ? 1 : -1;
        return (a.date || "").localeCompare(b.date || "");
      });

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-desc">No upcoming exams or assignments. Click <strong>+ Add</strong> to stay ahead.</div></div>`;
      return;
    }

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

    container.innerHTML = items
      .map((dl) => {
        const s = subjectMap.get(dl.subjectId);
        const [y, m, d] = (dl.date || todayISO()).split("-").map(Number);
        const targetTime = new Date(y, m - 1, d).getTime();
        const diffDays = Math.round((targetTime - todayStart) / 86400000);
        let countdownText = "";
        let badgeCls = "badge-primary";
        if (dl.done) {
          countdownText = "Done";
          badgeCls = "badge-safe";
        } else if (diffDays < 0) {
          countdownText = `${Math.abs(diffDays)}d overdue`;
          badgeCls = "badge-danger";
        } else if (diffDays === 0) {
          countdownText = "Today!";
          badgeCls = "badge-danger";
        } else if (diffDays === 1) {
          countdownText = "Tomorrow";
          badgeCls = "badge-warning";
        } else if (diffDays <= 4) {
          countdownText = `${diffDays} days left`;
          badgeCls = "badge-warning";
        } else {
          countdownText = `${diffDays} days left`;
          badgeCls = "badge-primary";
        }

        return `
          <div class="dl-item ${dl.done ? "done" : ""}">
            <div class="dl-left">
              <button class="dl-check ${dl.done ? "checked" : ""}" data-toggle-dl="${escapeHtml(dl.id)}" title="Mark complete" aria-label="Toggle complete">${dl.done ? "✓" : ""}</button>
              <div style="min-width:0">
                <div class="dl-title">${escapeHtml(dl.title)}</div>
                <div class="dl-sub">
                  <span class="color-indicator" style="background:${escapeHtml(s.color)}"></span>
                  <span>${escapeHtml(s.code || s.name)}</span>
                  <span>· ${escapeHtml(dl.type)}</span>
                  <span>· ${formatDate(dl.date)}</span>
                </div>
              </div>
            </div>
            <div class="dl-right">
              <span class="badge ${badgeCls}">${countdownText}</span>
              <button class="icon-btn danger" data-delete-dl="${escapeHtml(dl.id)}" title="Delete deadline" aria-label="Delete deadline">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderHeatmap() {
    const container = document.getElementById("dashboard-heatmap");
    const streakPill = document.getElementById("streak-pill");
    const descEl = document.getElementById("heatmap-streak-desc");
    if (!container) return;

    const byDate = new Map();
    for (const a of state.attendance) {
      if (!byDate.has(a.date)) byDate.set(a.date, { present: 0, absent: 0, cancelled: 0 });
      const b = byDate.get(a.date);
      if (a.status === "present") b.present++;
      else if (a.status === "absent") b.absent++;
      else if (a.status === "cancelled") b.cancelled++;
    }

    const loggedDates = [...byDate.keys()].sort((a, b) => b.localeCompare(a));
    let streak = 0;
    for (const dt of loggedDates) {
      const b = byDate.get(dt);
      if (b.present === 0 && b.absent === 0) continue;
      if (b.present >= b.absent && b.present > 0) streak++;
      else break;
    }
    if (streakPill) streakPill.textContent = `🔥 ${streak} ${streak === 1 ? "day" : "days"} streak`;

    const todayStr = todayISO();
    const cols = 12;
    const totalCells = cols * 7;
    const colsHtml = [];
    for (let c = 0; c < cols; c++) {
      let cellsHtml = "";
      for (let r = 0; r < 7; r++) {
        const dayIndex = c * 7 + r;
        const offset = totalCells - 1 - dayIndex;
        const iso = daysAgoISO(offset);
        const b = byDate.get(iso);
        let cls = "";
        let title = `${formatDate(iso)}: No classes logged`;
        if (b) {
          title = `${formatDate(iso)}: ${b.present} Present, ${b.absent} Absent${b.cancelled ? `, ${b.cancelled} Cancelled` : ""}`;
          if (b.present === 0 && b.absent === 0) cls = "level-cancelled";
          else if (b.absent === 0 && b.present >= 3) cls = "level-present-high";
          else if (b.absent === 0) cls = "level-present-low";
          else if (b.present > 0 && b.absent > 0) cls = "level-mixed";
          else cls = "level-absent";
        }
        if (iso === todayStr) cls += " is-today";
        cellsHtml += `<div class="hm-cell ${cls}" title="${escapeHtml(title)}"></div>`;
      }
      colsHtml.push(`<div class="heatmap-col">${cellsHtml}</div>`);
    }

    const activeDays = loggedDates.filter((d) => {
      const b = byDate.get(d);
      return b.present > 0 || b.absent > 0;
    }).length;
    if (descEl) descEl.textContent = `Last 12 weeks · ${activeDays} active ${activeDays === 1 ? "day" : "days"} logged`;

    container.innerHTML = `
      <div class="heatmap-grid">${colsHtml.join("")}</div>
      <div class="heatmap-legend">
        <span>12 weeks ago → Today</span>
        <div class="hm-legend-items">
          <span class="hm-legend-item"><span class="hm-swatch" style="background:var(--surface-2)"></span>None</span>
          <span class="hm-legend-item"><span class="hm-swatch" style="background:#2563eb"></span>Present</span>
          <span class="hm-legend-item"><span class="hm-swatch" style="background:#eab308"></span>Mixed</span>
          <span class="hm-legend-item"><span class="hm-swatch" style="background:#ef4444"></span>Absent</span>
        </div>
      </div>
    `;
  }

  function renderWhatIf() {
    const container = document.getElementById("dashboard-whatif");
    if (!container) return;

    if (whatIfState.subjectId !== "overall" && !state.subjects.some((s) => s.id === whatIfState.subjectId)) {
      whatIfState.subjectId = "overall";
    }

    const subjObj = whatIfState.subjectId === "overall" ? null : state.subjects.find((s) => s.id === whatIfState.subjectId);
    const baseStats = subjObj ? getSubjectStats(subjObj) : getOverallAttendance();
    const newPresent = baseStats.present + whatIfState.attend;
    const newTotal = baseStats.total + whatIfState.attend + whatIfState.skip;
    const currentPct = baseStats.pct !== null ? baseStats.pct : 0;
    const projPct = newTotal > 0 ? (newPresent / newTotal) * 100 : 0;
    const delta = projPct - currentPct;
    const target = baseStats.targetPct;
    const status = newTotal === 0 ? "neutral" : projPct >= target + 5 ? "safe" : projPct >= target ? "warning" : "danger";

    const options = [
      `<option value="overall" ${whatIfState.subjectId === "overall" ? "selected" : ""}>All Subjects (Overall)</option>`,
      ...state.subjects.map(
        (s) => `<option value="${escapeHtml(s.id)}" ${whatIfState.subjectId === s.id ? "selected" : ""}>${escapeHtml(s.name)}</option>`
      ),
    ].join("");

    container.innerHTML = `
      <div class="form-field">
        <label for="whatif-subject-select">Calculate for</label>
        <select id="whatif-subject-select" class="input">${options}</select>
      </div>
      <div class="whatif-controls">
        <div class="stepper-card">
          <span class="stepper-label">Next Classes to Attend</span>
          <div class="stepper-row">
            <button type="button" class="stepper-btn" data-whatif-step="attend" data-delta="-1">−</button>
            <span class="stepper-val" style="color:var(--primary)">+${whatIfState.attend}</span>
            <button type="button" class="stepper-btn" data-whatif-step="attend" data-delta="1">+</button>
          </div>
        </div>
        <div class="stepper-card">
          <span class="stepper-label">Next Classes to Skip</span>
          <div class="stepper-row">
            <button type="button" class="stepper-btn" data-whatif-step="skip" data-delta="-1">−</button>
            <span class="stepper-val" style="color:var(--danger-text)">+${whatIfState.skip}</span>
            <button type="button" class="stepper-btn" data-whatif-step="skip" data-delta="1">+</button>
          </div>
        </div>
      </div>
      <div class="whatif-result">
        <div class="whatif-result-head">
          <div class="whatif-pct-compare">
            <span class="whatif-current">${baseStats.pct !== null ? baseStats.pct.toFixed(1) + "%" : "—"} →</span>
            <span class="whatif-projected" style="color:${statusColor(status)}">${newTotal > 0 ? projPct.toFixed(1) + "%" : "—"}</span>
          </div>
          <span class="badge badge-${status}">${newTotal > 0 ? `${delta >= 0 ? "+" : ""}${delta.toFixed(1)}%` : "No Data"}</span>
        </div>
        <div class="progress-track lg">
          <div class="progress-fill" style="width:${Math.min(100, projPct)}%;background:${statusColor(status)}"></div>
          <div class="target-marker" style="left:${target}%" title="Target ${target}%"></div>
        </div>
        <div class="whatif-sub">Projected: <strong>${newPresent}</strong> / ${newTotal} classes held (Target ${target}%)</div>
      </div>
    `;
  }

  function renderMarksChart() {
    const chartEl = document.getElementById("dashboard-marks-chart");
    if (!chartEl) return;
    if (state.subjects.length === 0) {
      chartEl.innerHTML = `<div class="empty-state" style="padding:18px"><div class="empty-desc">Add subjects &amp; marks to see the comparison chart.</div></div>`;
      return;
    }

    const data = state.subjects.map((s) => {
      const m = getSubjectMarks(s.id);
      const shortLabel = (s.code || s.name).slice(0, 7);
      return { name: s.name, label: shortLabel, pct: m.pct !== null ? m.pct : 0, hasData: m.pct !== null, color: s.color || "#3b82f6" };
    });

    const w = 480;
    const h = 160;
    const padLeft = 32;
    const padRight = 14;
    const padTop = 20;
    const padBottom = 26;
    const innerW = w - padLeft - padRight;
    const innerH = h - padTop - padBottom;
    const slotW = innerW / data.length;
    const barW = Math.min(44, slotW * 0.56);

    const gridLines = [0, 50, 100]
      .map((val) => {
        const y = padTop + innerH * (1 - val / 100);
        return `
          <line x1="${padLeft}" y1="${y}" x2="${w - padRight}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3" stroke-width="1"/>
          <text x="${padLeft - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--text-soft)">${val}</text>
        `;
      })
      .join("");

    const bars = data
      .map((d, idx) => {
        const cx = padLeft + slotW * idx + slotW / 2;
        const barH = Math.max(2, (Math.min(100, d.pct) / 100) * innerH);
        const y = padTop + innerH - barH;
        const fill = d.hasData ? d.color : "var(--surface-2)";
        return `
          <g>
            <title>${escapeHtml(d.name)}: ${d.hasData ? d.pct.toFixed(1) + "%" : "No marks"}</title>
            <rect x="${cx - barW / 2}" y="${y}" width="${barW}" height="${barH}" rx="6" fill="${fill}" opacity="${d.hasData ? "0.95" : "0.6"}"/>
            <text x="${cx}" y="${y - 5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">${d.hasData ? Math.round(d.pct) + "%" : "—"}</text>
            <text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-soft)">${escapeHtml(d.label)}</text>
          </g>
        `;
      })
      .join("");

    chartEl.innerHTML = `<svg class="marks-bar-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Marks percentage comparison bar chart">${gridLines}${bars}</svg>`;
  }

  // Dashboard
  function renderDashboard() {
    renderHeroAndAlerts();
    renderTimetable();
    renderDeadlines();
    renderHeatmap();
    renderWhatIf();
    renderMarksChart();

    const undoBtn = document.getElementById("quick-undo-btn");
    if (undoBtn) undoBtn.disabled = undoStack.length === 0;
    const overall = getOverallAttendance();
    const marksOverall = getOverallMarks();
    const lowSubjects = state.subjects.filter((s) => {
      const st = getSubjectStats(s);
      return st.total > 0 && st.pct < st.targetPct;
    }).length;

    const statsHtml = `
      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Overall Attendance</span>
          <span class="stat-icon" style="background:${overall.status === "danger" ? "var(--danger-soft)" : overall.status === "warning" ? "var(--warning-soft)" : "var(--success-soft)"};color:${statusColor(overall.status)}">✓</span>
        </div>
        <div class="stat-value" style="color:${overall.pct === null ? "var(--text)" : statusColor(overall.status)}">${overall.pct !== null ? overall.pct.toFixed(1) + "%" : "—"}</div>
        <div class="stat-sub">${overall.present} present of ${overall.total} held (Target ${state.settings.defaultTarget}%)</div>
      </div>

      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Classes Missed</span>
          <span class="stat-icon" style="background:var(--danger-soft);color:var(--danger-text)">✕</span>
        </div>
        <div class="stat-value">${overall.absent}</div>
        <div class="stat-sub">${overall.cancelled} cancelled / holiday ignored</div>
      </div>

      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Subjects Below Target</span>
          <span class="stat-icon" style="background:${lowSubjects > 0 ? "var(--warning-soft)" : "var(--success-soft)"};color:${lowSubjects > 0 ? "var(--warning-text)" : "var(--success-text)"}">!</span>
        </div>
        <div class="stat-value">${lowSubjects}</div>
        <div class="stat-sub">Out of ${state.subjects.length} active subjects</div>
      </div>

      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Average Marks</span>
          <span class="stat-icon" style="background:var(--primary-soft);color:var(--primary)">★</span>
        </div>
        <div class="stat-value">${marksOverall.pct !== null ? marksOverall.pct.toFixed(1) + "%" : "—"}</div>
        <div class="stat-sub">${marksOverall.sgpa !== null ? `Est. SGPA: ${marksOverall.sgpa.toFixed(2)} / 10` : `${marksOverall.count} exams logged`}</div>
      </div>
    `;
    document.getElementById("dashboard-stats").innerHTML = statsHtml;

    // Subject bar chart
    const chartEl = document.getElementById("dashboard-subject-chart");
    if (state.subjects.length === 0) {
      chartEl.innerHTML = emptyStateHtml("No subjects yet", "Add your college subjects to start tracking attendance.", "+ Add Subject", "open-subject-modal");
    } else {
      chartEl.innerHTML = state.subjects
        .map((s) => {
          const st = getSubjectStats(s);
          const pctVal = st.pct !== null ? st.pct : 0;
          const pctLabel = st.pct !== null ? `${st.pct.toFixed(1)}%` : "—";
          return `
            <div class="chart-row">
              <div class="chart-row-head">
                <div class="chart-subject-label">
                  <span class="color-indicator" style="background:${escapeHtml(s.color)}"></span>
                  <span class="chart-subject-name">${escapeHtml(s.name)}</span>
                </div>
                <div class="chart-row-meta">
                  <span style="color:var(--text-soft)">${st.present}/${st.total}</span>
                  <span class="badge badge-${st.status}">${pctLabel}</span>
                </div>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${Math.min(100, pctVal)}%;background:${statusColor(st.status)}"></div>
                <div class="target-marker" style="left:${st.targetPct}%" title="Target ${st.targetPct}%"></div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Ring chart
    const ringEl = document.getElementById("dashboard-ring");
    const r = 74;
    const circ = 2 * Math.PI * r;
    const pctNum = overall.pct !== null ? overall.pct : 0;
    const dashOffset = circ * (1 - Math.min(100, pctNum) / 100);
    const ringColor = overall.pct === null ? "var(--border-strong)" : statusColor(overall.status);

    ringEl.innerHTML = `
      <div class="ring-wrap">
        <svg width="184" height="184" viewBox="0 0 184 184" style="transform:rotate(-90deg)">
          <circle cx="92" cy="92" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="15"/>
          <circle cx="92" cy="92" r="${r}" fill="none" stroke="${ringColor}" stroke-width="15"
            stroke-linecap="round" stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}"
            style="transition:stroke-dashoffset 0.45s ease"/>
        </svg>
        <div class="ring-center">
          <div class="ring-pct" style="color:${overall.pct === null ? "var(--text)" : ringColor}">${overall.pct !== null ? overall.pct.toFixed(1) + "%" : "—"}</div>
          <div class="ring-label">${statusBadgeLabel(overall.status)}</div>
        </div>
      </div>
      <div class="ring-legend">
        <div class="legend-item">
          <div class="legend-value" style="color:var(--success-text)">${overall.present}</div>
          <div class="legend-name">Present</div>
        </div>
        <div class="legend-item">
          <div class="legend-value" style="color:var(--danger-text)">${overall.absent}</div>
          <div class="legend-name">Absent</div>
        </div>
        <div class="legend-item">
          <div class="legend-value" style="color:var(--text-soft)">${overall.cancelled}</div>
          <div class="legend-name">Cancelled</div>
        </div>
      </div>
    `;
    document.getElementById("overall-ring-desc").textContent = overall.advice;

    // Quick mark panel
    const dateInput = document.getElementById("quick-mark-date");
    if (!dateInput.value) dateInput.value = todayISO();
    const selectedDate = dateInput.value;
    document.getElementById("today-date-label").textContent = `Logging for ${formatDate(selectedDate)}`;

    const quickList = document.getElementById("quick-mark-list");
    if (state.subjects.length === 0) {
      quickList.innerHTML = `<div class="empty-state"><div class="empty-desc">Add subjects first to mark attendance quickly.</div></div>`;
    } else {
      quickList.innerHTML = state.subjects
        .map((s) => {
          const st = getSubjectStats(s);
          const dayEntries = state.attendance.filter((a) => a.subjectId === s.id && a.date === selectedDate);
          const latestStatus = dayEntries.length > 0 ? dayEntries[dayEntries.length - 1].status : null;
          return `
            <div class="quick-mark-item">
              <div class="quick-mark-info">
                <div class="quick-mark-name">
                  <span class="color-indicator" style="background:${escapeHtml(s.color)}"></span>
                  <span>${escapeHtml(s.name)}</span>
                </div>
                <div class="quick-mark-sub">${st.present}/${st.total} (${st.pct !== null ? st.pct.toFixed(1) + "%" : "—"}) · ${dayEntries.length > 0 ? `${dayEntries.length} logged on date` : "Not marked"}</div>
              </div>
              <div class="quick-mark-btns">
                <button class="status-btn present ${latestStatus === "present" ? "active" : ""}" data-quick-mark="${escapeHtml(s.id)}" data-status="present">Present</button>
                <button class="status-btn absent ${latestStatus === "absent" ? "active" : ""}" data-quick-mark="${escapeHtml(s.id)}" data-status="absent">Absent</button>
                <button class="status-btn cancelled ${latestStatus === "cancelled" ? "active" : ""}" data-quick-mark="${escapeHtml(s.id)}" data-status="cancelled">Cancel</button>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Marks snapshot
    const snapEl = document.getElementById("dashboard-marks-snapshot");
    if (state.subjects.length === 0) {
      snapEl.innerHTML = `<div class="empty-state"><div class="empty-desc">No subjects to show marks for yet.</div></div>`;
    } else {
      snapEl.innerHTML = state.subjects
        .map((s) => {
          const m = getSubjectMarks(s.id);
          return `
            <div class="snapshot-row">
              <div class="snapshot-left">
                <span class="color-indicator" style="background:${escapeHtml(s.color)}"></span>
                <div style="min-width:0">
                  <div class="snapshot-title">${escapeHtml(s.name)}</div>
                  <div class="snapshot-sub">${m.count > 0 ? `${m.scored}/${m.max} marks · ${m.count} ${m.count === 1 ? "exam" : "exams"}` : "No marks logged"}</div>
                </div>
              </div>
              <div class="snapshot-right">
                ${
                  m.pct !== null
                    ? `<span class="snapshot-pct">${m.pct.toFixed(1)}%</span><span class="grade-pill" style="background:${m.gradeInfo.bg};color:${m.gradeInfo.text}">${m.gradeInfo.grade}</span>`
                    : `<button class="btn btn-ghost btn-sm" data-add-mark-for="${escapeHtml(s.id)}">+ Add</button>`
                }
              </div>
            </div>
          `;
        })
        .join("");
    }
  }

  // Subjects View
  function renderSubjects() {
    const grid = document.getElementById("subjects-grid");
    const q = subjectSearch.trim().toLowerCase();

    const filtered = state.subjects.filter((s) => {
      const st = getSubjectStats(s);
      if (subjectFilter !== "all" && st.status !== subjectFilter) return false;
      if (q) {
        const hay = `${s.name} ${s.code || ""} ${s.professor || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.subjects.length === 0) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1">${emptyStateHtml("No subjects added yet", "Add your subjects to track Present, Absent, and exam marks.", "+ Add First Subject", "open-subject-modal")}</div>`;
      return;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1"><div class="empty-state"><div class="empty-title">No matching subjects</div><div class="empty-desc">Try changing your search or status filter.</div></div></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((s) => {
        const st = getSubjectStats(s);
        const m = getSubjectMarks(s.id);
        const pctLabel = st.pct !== null ? `${st.pct.toFixed(1)}%` : "—";
        return `
          <div class="subject-card">
            <div class="subject-card-accent" style="background:${escapeHtml(s.color)}"></div>
            <div class="subject-card-head">
              <div>
                <div class="subject-code-row">
                  ${s.code ? `<span class="subject-code">${escapeHtml(s.code)}</span>` : ""}
                  <span class="subject-credits">${s.credits || 0} credits · Target ${st.targetPct}%</span>
                </div>
                <h3 class="subject-title">${escapeHtml(s.name)}</h3>
                ${s.professor ? `<div class="subject-prof">${escapeHtml(s.professor)}</div>` : ""}
              </div>
              <div class="subject-card-actions">
                <button class="icon-btn" data-edit-subject="${escapeHtml(s.id)}" title="Edit subject" aria-label="Edit subject">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                </button>
                <button class="icon-btn danger" data-delete-subject="${escapeHtml(s.id)}" title="Delete subject" aria-label="Delete subject">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                </button>
              </div>
            </div>

            <div class="subject-metrics">
              <div class="subject-pct" style="color:${st.pct === null ? "var(--text)" : statusColor(st.status)}">${pctLabel}</div>
              <span class="badge badge-${st.status}">${statusBadgeLabel(st.status)}</span>
            </div>

            <div class="progress-track lg">
              <div class="progress-fill" style="width:${Math.min(100, st.pct ?? 0)}%;background:${statusColor(st.status)}"></div>
              <div class="target-marker" style="left:${st.targetPct}%" title="Target ${st.targetPct}%"></div>
            </div>

            <div class="subject-counts">
              <div class="count-box">
                <div class="count-num" style="color:var(--success-text)">${st.present}</div>
                <div class="count-lbl">Present</div>
              </div>
              <div class="count-box">
                <div class="count-num" style="color:var(--danger-text)">${st.absent}</div>
                <div class="count-lbl">Absent</div>
              </div>
              <div class="count-box">
                <div class="count-num" style="color:var(--text-soft)">${st.cancelled}</div>
                <div class="count-lbl">Cancelled</div>
              </div>
            </div>

            <div class="advice-box ${st.status}">${escapeHtml(st.advice)}</div>

            <div class="subject-quick-actions">
              <button class="status-btn present" data-quick-today="${escapeHtml(s.id)}" data-status="present">+ Present</button>
              <button class="status-btn absent" data-quick-today="${escapeHtml(s.id)}" data-status="absent">+ Absent</button>
              <button class="status-btn cancelled" data-quick-today="${escapeHtml(s.id)}" data-status="cancelled">+ Cancel</button>
            </div>

            <div class="subject-marks-strip">
              <span>Marks: ${m.pct !== null ? `<strong>${m.scored}/${m.max}</strong> (${m.pct.toFixed(1)}% · ${m.gradeInfo.grade})` : "No marks yet"}</span>
              <button class="btn btn-ghost btn-sm" data-add-mark-for="${escapeHtml(s.id)}">+ Marks</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Attendance Log View
  function renderAttendanceView() {
    const attDateEl = document.getElementById("att-date");
    if (!attDateEl.value) attDateEl.value = todayISO();

    const subjFilter = document.getElementById("history-subject-filter").value || "all";
    const statusFilter = document.getElementById("history-status-filter").value || "all";

    const subjectMap = new Map(state.subjects.map((s) => [s.id, s]));

    const rows = state.attendance
      .filter((a) => {
        if (!subjectMap.has(a.subjectId)) return false;
        if (subjFilter !== "all" && a.subjectId !== subjFilter) return false;
        if (statusFilter !== "all" && a.status !== statusFilter) return false;
        return true;
      })
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

    document.getElementById("history-count-label").textContent = `${rows.length} ${rows.length === 1 ? "entry" : "entries"}`;

    const tbody = document.getElementById("attendance-history-body");
    if (rows.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5"><div class="empty-state"><div class="empty-title">No attendance entries found</div><div class="empty-desc">Use the form above or quick mark on Dashboard to log classes.</div></div></td></tr>`;
      return;
    }

    tbody.innerHTML = rows
      .map((a) => {
        const s = subjectMap.get(a.subjectId);
        const statusText = a.status === "present" ? "Present" : a.status === "absent" ? "Absent" : "Cancelled";
        return `
          <tr>
            <td class="tabular">${formatDate(a.date)}</td>
            <td>
              <div class="cell-subject">
                <span class="color-indicator" style="background:${escapeHtml(s.color)}"></span>
                <span>${escapeHtml(s.name)}</span>
              </div>
            </td>
            <td><span class="badge badge-${escapeHtml(a.status)}">${statusText}</span></td>
            <td style="color:var(--text-soft)">${a.note ? escapeHtml(a.note) : "—"}</td>
            <td class="text-right">
              <button class="icon-btn" data-toggle-att="${escapeHtml(a.id)}" title="Cycle status (Present / Absent / Cancelled)" aria-label="Change status">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
              </button>
              <button class="icon-btn danger" data-delete-att="${escapeHtml(a.id)}" title="Delete entry" aria-label="Delete entry">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
              </button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  // Marks View
  function renderMarksView() {
    const overall = getOverallMarks();
    const subjectMap = new Map(state.subjects.map((s) => [s.id, s]));

    let bestSubject = null;
    for (const s of state.subjects) {
      const m = getSubjectMarks(s.id);
      if (m.pct !== null && (!bestSubject || m.pct > bestSubject.pct)) {
        bestSubject = { name: s.name, pct: m.pct, grade: m.gradeInfo.grade };
      }
    }

    document.getElementById("marks-summary-stats").innerHTML = `
      <div class="stat-card">
        <div class="stat-top"><span class="stat-label">Overall Score</span><span class="stat-icon" style="background:var(--primary-soft);color:var(--primary)">%</span></div>
        <div class="stat-value">${overall.pct !== null ? overall.pct.toFixed(1) + "%" : "—"}</div>
        <div class="stat-sub">${overall.max > 0 ? `${overall.scored} / ${overall.max} total marks` : "No marks logged yet"}</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span class="stat-label">Estimated SGPA</span><span class="stat-icon" style="background:var(--success-soft);color:var(--success-text)">G</span></div>
        <div class="stat-value">${overall.sgpa !== null ? overall.sgpa.toFixed(2) : "—"}</div>
        <div class="stat-sub">Credit-weighted on 10-point scale</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span class="stat-label">Exams Logged</span><span class="stat-icon" style="background:var(--warning-soft);color:var(--warning-text)">#</span></div>
        <div class="stat-value">${overall.count}</div>
        <div class="stat-sub">Across ${state.subjects.length} subjects</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span class="stat-label">Top Subject</span><span class="stat-icon" style="background:var(--success-soft);color:var(--success-text)">↑</span></div>
        <div class="stat-value" style="font-size:20px">${bestSubject ? `${bestSubject.pct.toFixed(1)}% (${bestSubject.grade})` : "—"}</div>
        <div class="stat-sub">${bestSubject ? escapeHtml(bestSubject.name) : "Add exam marks to see"}</div>
      </div>
    `;

    // Subject summary table
    const summaryBody = document.getElementById("marks-subject-summary-body");
    if (state.subjects.length === 0) {
      summaryBody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><div class="empty-desc">Add subjects to view performance summaries.</div></div></td></tr>`;
    } else {
      summaryBody.innerHTML = state.subjects
        .map((s) => {
          const m = getSubjectMarks(s.id);
          return `
            <tr>
              <td>
                <div class="cell-subject">
                  <span class="color-indicator" style="background:${escapeHtml(s.color)}"></span>
                  <span>${escapeHtml(s.name)}</span>
                </div>
              </td>
              <td class="tabular">${m.count}</td>
              <td class="tabular">${m.max > 0 ? `${m.scored} / ${m.max}` : "—"}</td>
              <td class="tabular" style="font-weight:700">${m.pct !== null ? m.pct.toFixed(1) + "%" : "—"}</td>
              <td>${m.gradeInfo ? `<span class="grade-pill" style="background:${m.gradeInfo.bg};color:${m.gradeInfo.text}">${m.gradeInfo.grade}</span>` : "—"}</td>
              <td>
                <div class="mini-progress">
                  <div class="mini-progress-fill" style="width:${m.pct !== null ? Math.min(100, m.pct) : 0}%;background:${m.gradeInfo ? m.gradeInfo.color : "var(--border-strong)"}"></div>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    // All marks table
    const subjFilter = document.getElementById("marks-subject-filter").value || "all";
    const typeFilter = document.getElementById("marks-type-filter").value || "all";

    const list = state.marks
      .filter((m) => {
        if (!subjectMap.has(m.subjectId)) return false;
        if (subjFilter !== "all" && m.subjectId !== subjFilter) return false;
        if (typeFilter !== "all" && m.type !== typeFilter) return false;
        return true;
      })
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

    document.getElementById("marks-entry-count").textContent = `${list.length} ${list.length === 1 ? "entry" : "entries"}`;

    const listBody = document.getElementById("marks-list-body");
    if (list.length === 0) {
      listBody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-title">No marks recorded yet</div><div class="empty-desc">Click "+ Add Exam Marks" to log your scores.</div></div></td></tr>`;
      return;
    }

    listBody.innerHTML = list
      .map((m) => {
        const s = subjectMap.get(m.subjectId);
        const pct = Number(m.max) > 0 ? (Number(m.scored) / Number(m.max)) * 100 : 0;
        const g = getGrade(pct);
        return `
          <tr>
            <td style="font-weight:600">${escapeHtml(m.title)}</td>
            <td>
              <div class="cell-subject">
                <span class="color-indicator" style="background:${escapeHtml(s.color)}"></span>
                <span>${escapeHtml(s.name)}</span>
              </div>
            </td>
            <td><span class="badge badge-neutral">${escapeHtml(m.type)}</span></td>
            <td class="tabular">${formatDate(m.date)}</td>
            <td class="tabular" style="font-weight:600">${m.scored} / ${m.max}</td>
            <td class="tabular"><span class="badge" style="background:${g.bg};color:${g.text}">${pct.toFixed(1)}% (${g.grade})</span></td>
            <td class="text-right">
              <button class="icon-btn" data-edit-mark="${escapeHtml(m.id)}" title="Edit marks" aria-label="Edit marks">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              </button>
              <button class="icon-btn danger" data-delete-mark="${escapeHtml(m.id)}" title="Delete marks" aria-label="Delete marks">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
              </button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  // Settings View
  function renderSettings() {
    document.getElementById("setting-name").value = state.settings.studentName || "";
    document.getElementById("setting-college").value = state.settings.collegeName || "";
    document.getElementById("setting-roll").value = state.settings.rollNo || "";
    document.getElementById("setting-semester").value = state.settings.semester || "";
    document.getElementById("setting-week").value = state.settings.currentWeek || 10;
    document.getElementById("setting-total-weeks").value = state.settings.totalWeeks || 16;
    document.getElementById("setting-target").value = state.settings.defaultTarget || 75;
  }

  function emptyStateHtml(title, desc, btnLabel, action) {
    return `
      <div class="empty-state">
        <div class="empty-icon">📚</div>
        <div class="empty-title">${escapeHtml(title)}</div>
        <div class="empty-desc">${escapeHtml(desc)}</div>
        ${btnLabel ? `<button class="btn btn-primary btn-sm" data-empty-action="${escapeHtml(action)}">${escapeHtml(btnLabel)}</button>` : ""}
      </div>
    `;
  }

  function renderAll() {
    renderSidebarMeta();
    populateSubjectSelects();
    renderDashboard();
    renderSubjects();
    renderAttendanceView();
    renderMarksView();
    if (activeView === "settings") renderSettings();
  }

  // Subject Modal helpers
  function openSubjectModal(subject = null) {
    document.getElementById("subject-form").reset();
    document.getElementById("subject-id").value = subject ? subject.id : "";
    document.getElementById("subject-modal-title").textContent = subject ? "Edit Subject" : "Add Subject";
    document.getElementById("subject-save-btn").textContent = subject ? "Update Subject" : "Save Subject";
    document.getElementById("subject-name").value = subject ? subject.name : "";
    document.getElementById("subject-code").value = subject ? subject.code || "" : "";
    document.getElementById("subject-credits").value = subject ? subject.credits ?? 3 : 3;
    document.getElementById("subject-prof").value = subject ? subject.professor || "" : "";
    document.getElementById("subject-target").value = subject && subject.target ? subject.target : "";
    document.getElementById("subject-target").placeholder = `Default (${state.settings.defaultTarget})`;

    selectedSubjectColor = subject ? subject.color : "#3B82F6";
    document.querySelectorAll("#subject-color-picker .color-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.color.toLowerCase() === selectedSubjectColor.toLowerCase());
    });
    openModal("subject-modal");
    setTimeout(() => document.getElementById("subject-name").focus(), 40);
  }

  // Mark Modal helpers
  function openMarkModal(mark = null, prefillSubjectId = null) {
    if (state.subjects.length === 0) {
      showToast("Add a subject first before logging marks", "error");
      openSubjectModal();
      return;
    }
    populateSubjectSelects();
    document.getElementById("mark-form").reset();
    document.getElementById("mark-id").value = mark ? mark.id : "";
    document.getElementById("mark-modal-title").textContent = mark ? "Edit Exam Marks" : "Add Exam Marks";
    document.getElementById("mark-save-btn").textContent = mark ? "Update Marks" : "Save Marks";
    document.getElementById("mark-subject").value = mark ? mark.subjectId : prefillSubjectId || state.subjects[0].id;
    document.getElementById("mark-title").value = mark ? mark.title : "";
    document.getElementById("mark-type").value = mark ? mark.type : "Mid-Sem";
    document.getElementById("mark-date").value = mark ? mark.date : todayISO();
    document.getElementById("mark-scored").value = mark ? mark.scored : "";
    document.getElementById("mark-max").value = mark ? mark.max : "50";
    openModal("mark-modal");
    setTimeout(() => document.getElementById("mark-title").focus(), 40);
  }

  // Actions
  function addAttendanceEntry(subjectId, date, status, note = "", trackUndo = true) {
    const id = uid();
    state.attendance.push({
      id,
      subjectId,
      date: date || todayISO(),
      status,
      note: note.trim(),
    });
    if (trackUndo) {
      undoStack.push([id]);
      if (undoStack.length > 20) undoStack.shift();
    }
    saveState();
    renderAll();
    const s = state.subjects.find((x) => x.id === subjectId);
    const lbl = status === "present" ? "Present" : status === "absent" ? "Absent" : "Cancelled";
    showToast(`Marked ${s ? s.name : "class"} as ${lbl}`, "success");
  }

  function markAllPresent(date) {
    if (state.subjects.length === 0) {
      showToast("Add subjects first", "error");
      return;
    }
    const targetDate = date || todayISO();
    const batchIds = [];
    for (const s of state.subjects) {
      const id = uid();
      state.attendance.push({
        id,
        subjectId: s.id,
        date: targetDate,
        status: "present",
        note: "Quick mark all",
      });
      batchIds.push(id);
    }
    undoStack.push(batchIds);
    if (undoStack.length > 20) undoStack.shift();
    saveState();
    renderAll();
    showToast(`Marked all ${state.subjects.length} subjects Present`, "success");
  }

  function undoLastAttendance() {
    if (undoStack.length === 0) return;
    const batch = undoStack.pop();
    const idSet = new Set(batch);
    state.attendance = state.attendance.filter((a) => !idSet.has(a.id));
    saveState();
    renderAll();
    showToast(`Undid last action (${batch.length} ${batch.length === 1 ? "entry" : "entries"} removed)`, "info");
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function csvCell(val) {
    const str = String(val ?? "");
    if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
    return str;
  }

  // Theme (Default: Blue & Black)
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }

  function toggleTheme() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem(THEME_KEY, "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem(THEME_KEY, "light");
    }
  }

  // Wire up events
  function bindEvents() {
    // Nav items
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Mobile sidebar
    document.getElementById("mobile-menu-btn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebar-overlay").classList.add("open");
    });
    document.getElementById("sidebar-overlay").addEventListener("click", () => {
      document.getElementById("sidebar").classList.remove("open");
      document.getElementById("sidebar-overlay").classList.remove("open");
    });

    // Theme toggle
    document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
    const headerThemeBtn = document.getElementById("header-theme-toggle");
    if (headerThemeBtn) headerThemeBtn.addEventListener("click", toggleTheme);

    // Topbar buttons
    document.getElementById("quick-add-subject-btn").addEventListener("click", () => openSubjectModal());
    document.getElementById("quick-add-mark-btn").addEventListener("click", () => openMarkModal());
    document.getElementById("marks-view-add-btn").addEventListener("click", () => openMarkModal());

    // Close modals
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => closeModal(m.id));
      }
    });

    // Confirm OK
    document.getElementById("confirm-modal-ok").addEventListener("click", () => {
      if (typeof confirmCallback === "function") confirmCallback();
      confirmCallback = null;
      closeModal("confirm-modal");
    });

    // Color picker
    document.querySelectorAll("#subject-color-picker .color-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        selectedSubjectColor = dot.dataset.color;
        document.querySelectorAll("#subject-color-picker .color-dot").forEach((d) => d.classList.remove("active"));
        dot.classList.add("active");
      });
    });

    // Subject form submit
    document.getElementById("subject-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("subject-id").value;
      const name = document.getElementById("subject-name").value.trim();
      const code = document.getElementById("subject-code").value.trim();
      const credits = Number(document.getElementById("subject-credits").value) || 0;
      const professor = document.getElementById("subject-prof").value.trim();
      const targetRaw = document.getElementById("subject-target").value.trim();
      const target = targetRaw ? Math.min(100, Math.max(1, Number(targetRaw))) : null;

      if (!name) return;

      if (id) {
        const subj = state.subjects.find((s) => s.id === id);
        if (subj) {
          Object.assign(subj, { name, code, credits, professor, target, color: selectedSubjectColor });
          showToast("Subject updated", "success");
        }
      } else {
        state.subjects.push({ id: uid(), name, code, credits, professor, target, color: selectedSubjectColor });
        showToast("Subject added", "success");
      }

      saveState();
      closeModal("subject-modal");
      renderAll();
    });

    // Mark form submit
    document.getElementById("mark-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("mark-id").value;
      const subjectId = document.getElementById("mark-subject").value;
      const title = document.getElementById("mark-title").value.trim();
      const type = document.getElementById("mark-type").value;
      const date = document.getElementById("mark-date").value || todayISO();
      const scored = Number(document.getElementById("mark-scored").value);
      const max = Number(document.getElementById("mark-max").value);

      if (!subjectId || !title || max <= 0 || scored < 0) return;
      if (scored > max) {
        showToast("Marks obtained cannot exceed maximum marks", "error");
        return;
      }

      if (id) {
        const m = state.marks.find((x) => x.id === id);
        if (m) {
          Object.assign(m, { subjectId, title, type, date, scored, max });
          showToast("Marks updated", "success");
        }
      } else {
        state.marks.push({ id: uid(), subjectId, title, type, date, scored, max });
        showToast("Marks added", "success");
      }

      saveState();
      closeModal("mark-modal");
      renderAll();
    });

    // Quick mark date change, All Present, Undo
    document.getElementById("quick-mark-date").addEventListener("change", renderDashboard);
    document.getElementById("quick-all-present-btn").addEventListener("click", () => {
      markAllPresent(document.getElementById("quick-mark-date").value || todayISO());
    });
    document.getElementById("quick-undo-btn").addEventListener("click", undoLastAttendance);

    // Timetable controls
    document.getElementById("timetable-day-select").addEventListener("change", (e) => {
      timetableDay = Number(e.target.value) || 1;
      renderTimetable();
    });
    document.getElementById("add-timetable-btn").addEventListener("click", () => {
      if (state.subjects.length === 0) {
        showToast("Add a subject first", "error");
        openSubjectModal();
        return;
      }
      populateSubjectSelects();
      document.getElementById("timetable-form").reset();
      document.getElementById("tt-day").value = String(timetableDay);
      document.getElementById("tt-start").value = "09:00";
      document.getElementById("tt-end").value = "10:00";
      openModal("timetable-modal");
    });
    document.getElementById("timetable-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const subjectId = document.getElementById("tt-subject").value;
      const day = Number(document.getElementById("tt-day").value);
      const room = document.getElementById("tt-room").value.trim();
      const start = document.getElementById("tt-start").value;
      const end = document.getElementById("tt-end").value;
      if (!subjectId || !start) return;
      state.timetable.push({ id: uid(), day, subjectId, start, end, room });
      timetableDay = day;
      saveState();
      closeModal("timetable-modal");
      renderTimetable();
      showToast("Class added to timetable", "success");
    });

    // Deadline controls
    document.getElementById("add-deadline-btn").addEventListener("click", () => {
      if (state.subjects.length === 0) {
        showToast("Add a subject first", "error");
        openSubjectModal();
        return;
      }
      populateSubjectSelects();
      document.getElementById("deadline-form").reset();
      document.getElementById("dl-date").value = daysFromNowISO(3);
      openModal("deadline-modal");
    });
    document.getElementById("deadline-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("dl-title").value.trim();
      const subjectId = document.getElementById("dl-subject").value;
      const type = document.getElementById("dl-type").value;
      const date = document.getElementById("dl-date").value;
      if (!title || !subjectId || !date) return;
      state.deadlines.push({ id: uid(), title, subjectId, type, date, done: false });
      saveState();
      closeModal("deadline-modal");
      renderDeadlines();
      showToast("Deadline added", "success");
    });

    // What-If controls
    document.getElementById("whatif-reset-btn").addEventListener("click", () => {
      whatIfState = { subjectId: "overall", attend: 0, skip: 0 };
      renderWhatIf();
    });
    document.addEventListener("change", (e) => {
      if (e.target.id === "whatif-subject-select") {
        whatIfState.subjectId = e.target.value;
        renderWhatIf();
      }
    });

    // Subject search & filters
    document.getElementById("subject-search").addEventListener("input", (e) => {
      subjectSearch = e.target.value;
      renderSubjects();
    });
    document.querySelectorAll("#subject-filter-pills .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        subjectFilter = pill.dataset.filter;
        document.querySelectorAll("#subject-filter-pills .pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderSubjects();
      });
    });

    // Attendance entry form
    document.getElementById("attendance-entry-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const subjectId = document.getElementById("att-subject").value;
      if (!subjectId) {
        showToast("Please add a subject first", "error");
        return;
      }
      const date = document.getElementById("att-date").value || todayISO();
      const status = document.getElementById("att-status").value;
      const note = document.getElementById("att-note").value;
      addAttendanceEntry(subjectId, date, status, note);
      document.getElementById("att-note").value = "";
    });

    // Filters
    document.getElementById("history-subject-filter").addEventListener("change", renderAttendanceView);
    document.getElementById("history-status-filter").addEventListener("change", renderAttendanceView);
    document.getElementById("marks-subject-filter").addEventListener("change", renderMarksView);
    document.getElementById("marks-type-filter").addEventListener("change", renderMarksView);

    // Settings form
    document.getElementById("settings-form").addEventListener("submit", (e) => {
      e.preventDefault();
      state.settings.studentName = document.getElementById("setting-name").value.trim() || "Student";
      state.settings.collegeName = document.getElementById("setting-college").value.trim() || "College Portal";
      state.settings.rollNo = document.getElementById("setting-roll").value.trim();
      state.settings.semester = document.getElementById("setting-semester").value.trim() || "Semester 1";
      const totalW = Math.max(1, Number(document.getElementById("setting-total-weeks").value) || 16);
      const curW = Math.min(totalW, Math.max(1, Number(document.getElementById("setting-week").value) || 1));
      state.settings.currentWeek = curW;
      state.settings.totalWeeks = totalW;
      const t = Number(document.getElementById("setting-target").value);
      state.settings.defaultTarget = t >= 1 && t <= 100 ? t : 75;
      saveState();
      renderAll();
      showToast("Settings saved", "success");
    });

    // Export / Import / Sample / Reset
    document.getElementById("export-json-btn").addEventListener("click", () => {
      downloadFile(`attendx-backup-${todayISO()}.json`, JSON.stringify(state, null, 2), "application/json");
      showToast("Backup exported as JSON", "success");
    });

    document.getElementById("import-json-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !Array.isArray(parsed.subjects)) {
            throw new Error("Invalid backup format");
          }
          state = {
            settings: {
              studentName: parsed.settings?.studentName || "Student",
              collegeName: parsed.settings?.collegeName || "Institute of Technology",
              rollNo: parsed.settings?.rollNo || "",
              semester: parsed.settings?.semester || "Semester 1",
              currentWeek: Number(parsed.settings?.currentWeek) || 10,
              totalWeeks: Number(parsed.settings?.totalWeeks) || 16,
              defaultTarget: Number(parsed.settings?.defaultTarget) || 75,
            },
            subjects: parsed.subjects,
            attendance: Array.isArray(parsed.attendance) ? parsed.attendance : [],
            marks: Array.isArray(parsed.marks) ? parsed.marks : [],
            timetable: Array.isArray(parsed.timetable) ? parsed.timetable : [],
            deadlines: Array.isArray(parsed.deadlines) ? parsed.deadlines : [],
          };
          undoStack = [];
          saveState();
          renderAll();
          showToast("Backup restored successfully", "success");
        } catch (err) {
          showToast("Invalid JSON backup file", "error");
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });

    document.getElementById("load-sample-btn").addEventListener("click", () => {
      openConfirm(
        "Load Sample Data",
        "This will replace your current subjects, attendance logs, and marks with example college data.",
        "Load Sample",
        () => {
          state = createSampleData();
          saveState();
          renderAll();
          showToast("Sample data loaded", "success");
        }
      );
    });

    document.getElementById("reset-all-btn").addEventListener("click", () => {
      openConfirm(
        "Clear All Data",
        "Are you sure you want to permanently delete all subjects, attendance logs, and marks?",
        "Clear Everything",
        () => {
          state = {
            settings: { ...state.settings },
            subjects: [],
            attendance: [],
            marks: [],
            timetable: [],
            deadlines: [],
          };
          undoStack = [];
          saveState();
          renderAll();
          showToast("All data cleared", "success");
        }
      );
    });

    // CSV exports
    document.getElementById("export-attendance-csv").addEventListener("click", () => {
      const sMap = new Map(state.subjects.map((s) => [s.id, s]));
      const lines = ["Date,Subject,Code,Status,Note"];
      for (const a of state.attendance) {
        const s = sMap.get(a.subjectId);
        if (!s) continue;
        lines.push([a.date, s.name, s.code || "", a.status, a.note || ""].map(csvCell).join(","));
      }
      downloadFile(`attendance-log-${todayISO()}.csv`, lines.join("\n"), "text/csv;charset=utf-8");
      showToast("Attendance CSV exported", "success");
    });

    document.getElementById("export-marks-csv").addEventListener("click", () => {
      const sMap = new Map(state.subjects.map((s) => [s.id, s]));
      const lines = ["Date,Subject,Code,Exam Title,Type,Scored,Max,Percentage"];
      for (const m of state.marks) {
        const s = sMap.get(m.subjectId);
        if (!s) continue;
        const pct = m.max > 0 ? ((m.scored / m.max) * 100).toFixed(2) + "%" : "";
        lines.push([m.date, s.name, s.code || "", m.title, m.type, m.scored, m.max, pct].map(csvCell).join(","));
      }
      downloadFile(`marks-report-${todayISO()}.csv`, lines.join("\n"), "text/csv;charset=utf-8");
      showToast("Marks CSV exported", "success");
    });

    // Delegated click actions
    document.addEventListener("click", (e) => {
      const goto = e.target.closest("[data-goto]");
      if (goto) {
        switchView(goto.dataset.goto);
        return;
      }

      const emptyAct = e.target.closest("[data-empty-action]");
      if (emptyAct && emptyAct.dataset.emptyAction === "open-subject-modal") {
        openSubjectModal();
        return;
      }

      const quickMark = e.target.closest("[data-quick-mark]");
      if (quickMark) {
        const date = document.getElementById("quick-mark-date").value || todayISO();
        addAttendanceEntry(quickMark.dataset.quickMark, date, quickMark.dataset.status);
        return;
      }

      const quickToday = e.target.closest("[data-quick-today]");
      if (quickToday) {
        addAttendanceEntry(quickToday.dataset.quickToday, todayISO(), quickToday.dataset.status);
        return;
      }

      const editSubj = e.target.closest("[data-edit-subject]");
      if (editSubj) {
        const subj = state.subjects.find((s) => s.id === editSubj.dataset.editSubject);
        if (subj) openSubjectModal(subj);
        return;
      }

      const delSubj = e.target.closest("[data-delete-subject]");
      if (delSubj) {
        const subj = state.subjects.find((s) => s.id === delSubj.dataset.deleteSubject);
        if (!subj) return;
        openConfirm(
          "Delete Subject",
          `Delete "${subj.name}" along with all its attendance logs and marks?`,
          "Delete Subject",
          () => {
            state.subjects = state.subjects.filter((s) => s.id !== subj.id);
            state.attendance = state.attendance.filter((a) => a.subjectId !== subj.id);
            state.marks = state.marks.filter((m) => m.subjectId !== subj.id);
            state.timetable = state.timetable.filter((t) => t.subjectId !== subj.id);
            state.deadlines = state.deadlines.filter((d) => d.subjectId !== subj.id);
            saveState();
            renderAll();
            showToast("Subject deleted", "success");
          }
        );
        return;
      }

      const addMarkFor = e.target.closest("[data-add-mark-for]");
      if (addMarkFor) {
        openMarkModal(null, addMarkFor.dataset.addMarkFor);
        return;
      }

      const toggleAtt = e.target.closest("[data-toggle-att]");
      if (toggleAtt) {
        const entry = state.attendance.find((a) => a.id === toggleAtt.dataset.toggleAtt);
        if (entry) {
          const order = ["present", "absent", "cancelled"];
          entry.status = order[(order.indexOf(entry.status) + 1) % order.length];
          saveState();
          renderAll();
          showToast(`Updated status to ${entry.status}`, "success");
        }
        return;
      }

      const delAtt = e.target.closest("[data-delete-att]");
      if (delAtt) {
        state.attendance = state.attendance.filter((a) => a.id !== delAtt.dataset.deleteAtt);
        saveState();
        renderAll();
        showToast("Attendance entry deleted", "success");
        return;
      }

      const editMark = e.target.closest("[data-edit-mark]");
      if (editMark) {
        const mark = state.marks.find((m) => m.id === editMark.dataset.editMark);
        if (mark) openMarkModal(mark);
        return;
      }

      const delMark = e.target.closest("[data-delete-mark]");
      if (delMark) {
        const mark = state.marks.find((m) => m.id === delMark.dataset.deleteMark);
        if (!mark) return;
        openConfirm(
          "Delete Mark Entry",
          `Delete "${mark.title}" (${mark.scored}/${mark.max})?`,
          "Delete",
          () => {
            state.marks = state.marks.filter((m) => m.id !== mark.id);
            saveState();
            renderAll();
            showToast("Marks deleted", "success");
          }
        );
        return;
      }

      const delTt = e.target.closest("[data-delete-tt]");
      if (delTt) {
        state.timetable = state.timetable.filter((t) => t.id !== delTt.dataset.deleteTt);
        saveState();
        renderTimetable();
        showToast("Class removed from timetable", "info");
        return;
      }

      const toggleDl = e.target.closest("[data-toggle-dl]");
      if (toggleDl) {
        const dl = state.deadlines.find((d) => d.id === toggleDl.dataset.toggleDl);
        if (dl) {
          dl.done = !dl.done;
          saveState();
          renderDeadlines();
        }
        return;
      }

      const delDl = e.target.closest("[data-delete-dl]");
      if (delDl) {
        state.deadlines = state.deadlines.filter((d) => d.id !== delDl.dataset.deleteDl);
        saveState();
        renderDeadlines();
        showToast("Deadline removed", "info");
        return;
      }

      const whatifStep = e.target.closest("[data-whatif-step]");
      if (whatifStep) {
        const key = whatifStep.dataset.whatifStep;
        const delta = Number(whatifStep.dataset.delta);
        whatIfState[key] = Math.max(0, Math.min(100, whatIfState[key] + delta));
        renderWhatIf();
      }
    });
  }

  // Initialize
  initTheme();
  bindEvents();
  document.getElementById("quick-mark-date").value = todayISO();
  document.getElementById("att-date").value = todayISO();
  renderAll();
})();
