const STORAGE_KEY = "dojoflow-data-v1";
const today = new Date();
const dateISO = (date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};
const todayISO = dateISO(today);
const offsetDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return dateISO(date);
};
const monthKey = (date) => date.slice(0, 7);
const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);
const seededStudents = new Map([
  ["s1", "Lucía Fernández"], ["s2", "Mateo González"], ["s3", "Sofía Martínez"],
  ["s4", "Diego Ramírez"], ["s5", "Valentina Torres"], ["s6", "Tomás Herrera"],
  ["s7", "Camila Rojas"],
]);
const seededPayments = new Map([["p1", "s1"], ["p2", "s3"], ["p3", "s4"], ["p4", "s6"], ["p5", "s7"]]);
const DEFAULT_DISCIPLINE_NAMES = [
  "Karate", "Jiu-jitsu", "Taekwondo", "Judo", "Kickboxing", "Muay Thai",
  "Boxeo", "MMA", "Aikido", "Lucha olímpica", "Sambo", "Capoeira",
];
const belt = (name, color, options = {}) => ({ name, color, marking: "solid", ...options });
const beltTemplates = {
  karate: [
    belt("Cinturón blanco", "#f7f7f3"),
    belt("Blanco / amarillo (medio)", "#f7f7f3", { marking: "half", secondaryColor: "#f1c84b" }),
    belt("Cinturón amarillo", "#f1c84b"),
    belt("Amarillo / naranja (medio)", "#f1c84b", { marking: "half", secondaryColor: "#e98736" }),
    belt("Cinturón naranja", "#e98736"),
    belt("Naranja / verde (medio)", "#e98736", { marking: "half", secondaryColor: "#4b9b63" }),
    belt("Cinturón verde", "#4b9b63"),
    belt("Verde / azul (medio)", "#4b9b63", { marking: "half", secondaryColor: "#4778bf" }),
    belt("Cinturón azul", "#4778bf"),
    belt("Azul / marrón (medio)", "#4778bf", { marking: "half", secondaryColor: "#80533d" }),
    belt("Cinturón marrón", "#80533d"),
    belt("Marrón / negro (medio)", "#80533d", { marking: "half", secondaryColor: "#282b2a" }),
    belt("Cinturón negro", "#282b2a", { degrees: 10 }),
  ],
  "jiu-jitsu": [
    belt("Faixa branca", "#f7f7f3", { degrees: 4 }),
    belt("Faixa azul", "#4778bf", { degrees: 4 }),
    belt("Faixa roxa", "#8061a8", { degrees: 4 }),
    belt("Faixa marrom", "#80533d", { degrees: 4 }),
    belt("Faixa preta", "#282b2a", { degrees: 4 }),
  ],
  taekwondo: [
    belt("Blanco · 10.º kup", "#f7f7f3"),
    belt("Blanco punta amarilla · 9.º kup", "#f7f7f3", { marking: "tip", secondaryColor: "#f1c84b" }),
    belt("Amarillo · 8.º kup", "#f1c84b"),
    belt("Amarillo punta verde · 7.º kup", "#f1c84b", { marking: "tip", secondaryColor: "#4b9b63" }),
    belt("Verde · 6.º kup", "#4b9b63"),
    belt("Verde punta azul · 5.º kup", "#4b9b63", { marking: "tip", secondaryColor: "#4778bf" }),
    belt("Azul · 4.º kup", "#4778bf"),
    belt("Azul punta roja · 3.º kup", "#4778bf", { marking: "tip", secondaryColor: "#b74740" }),
    belt("Rojo · 2.º kup", "#b74740"),
    belt("Rojo punta negra · 1.º kup", "#b74740", { marking: "tip", secondaryColor: "#282b2a" }),
    belt("Negro · 1.º dan", "#282b2a"),
  ],
  judo: [
    belt("Cinturón blanco", "#f7f7f3"),
    belt("Blanco / amarillo (medio)", "#f7f7f3", { marking: "half", secondaryColor: "#f1c84b" }),
    belt("Cinturón amarillo", "#f1c84b"),
    belt("Amarillo / naranja (medio)", "#f1c84b", { marking: "half", secondaryColor: "#e98736" }),
    belt("Cinturón naranja", "#e98736"),
    belt("Naranja / verde (medio)", "#e98736", { marking: "half", secondaryColor: "#4b9b63" }),
    belt("Cinturón verde", "#4b9b63"),
    belt("Verde / azul (medio)", "#4b9b63", { marking: "half", secondaryColor: "#4778bf" }),
    belt("Cinturón azul", "#4778bf"),
    belt("Azul / marrón (medio)", "#4778bf", { marking: "half", secondaryColor: "#80533d" }),
    belt("Cinturón marrón", "#80533d"),
    belt("Marrón / negro (medio)", "#80533d", { marking: "half", secondaryColor: "#282b2a" }),
    belt("Cinturón negro", "#282b2a"),
  ],
  kickboxing: [
    belt("Principiante", "#f7f7f3"), belt("Intermedio", "#4778bf"),
    belt("Avanzado", "#b74740"), belt("Instructor", "#282b2a"),
  ],
  default: [
    belt("Blanco", "#f7f7f3"), belt("Amarillo", "#f1c84b"), belt("Naranja", "#e98736"), belt("Verde", "#4b9b63"),
    belt("Azul", "#4778bf"), belt("Morado", "#8061a8"), belt("Marrón", "#80533d"), belt("Negro", "#282b2a"),
  ],
};
const makeDiscipline = (name, id = `d-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`) => {
  const key = name.toLocaleLowerCase("es");
  const templateKey = disciplineTemplateKey(name);
  return {
    id,
    name,
    belts: beltTemplates[templateKey].map((template, index) => ({
      id: `${id}-belt-${index + 1}`,
      ...template,
      order: index + 1,
    })),
  };
};
function disciplineTemplateKey(name) {
  const key = name.toLocaleLowerCase("es");
  if (key.includes("jiu") || key.includes("bjj") || key.includes("brazilian")) return "jiu-jitsu";
  if (key.includes("taekwondo") || key.includes("tae kwon") || key.includes("taekwon")) return "taekwondo";
  if (key.includes("judo")) return "judo";
  if (key.includes("kick") || key.includes("box") || key.includes("muay")) return "kickboxing";
  if (key.includes("karate")) return "karate";
  return "default";
}
function normalizeDisciplines(saved, students, seedPopular = false) {
  const disciplines = Array.isArray(saved) ? saved.filter((item) => item && typeof item.name === "string").map((item) => ({
    id: String(item.id || `d-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`),
    name: item.name.trim(),
    belts: Array.isArray(item.belts) ? item.belts.filter((belt) => belt && typeof belt.name === "string").map((belt, index) => ({
      id: String(belt.id || `${item.id}-belt-${index}`),
      name: belt.name,
      color: /^#[0-9a-f]{6}$/i.test(belt.color) ? belt.color : "#4778bf",
      marking: ["solid", "half", "tip", "stripes", "degrees"].includes(belt.marking) ? belt.marking : "solid",
      secondaryColor: /^#[0-9a-f]{6}$/i.test(belt.secondaryColor) ? belt.secondaryColor : "#f7f7f3",
      stripes: Math.min(10, Math.max(0, Number(belt.stripes) || 0)),
      degrees: Math.min(10, Math.max(0, Number(belt.degrees) || 0)),
      stripeColor: /^#[0-9a-f]{6}$/i.test(belt.stripeColor) ? belt.stripeColor : "#f7f7f3",
      order: Number(belt.order) || index + 1,
    })).sort((a, b) => a.order - b.order) : [],
  })).map((discipline) => {
    const defaults = beltTemplates[disciplineTemplateKey(discipline.name)];
    const legacyNames = {
      karate: ["Cinturón blanco", "Cinturón amarillo", "Cinturón naranja", "Cinturón verde", "Cinturón azul", "Cinturón marrón", "Cinturón negro"],
      "jiu-jitsu": ["Faixa branca", "Faixa azul", "Faixa roxa", "Faixa marrom", "Faixa preta"],
      taekwondo: ["Blanco · 10.º kup", "Blanco punta amarilla · 9.º kup", "Amarillo · 8.º kup", "Amarillo punta verde · 7.º kup", "Verde · 6.º kup", "Verde punta azul · 5.º kup", "Azul · 4.º kup", "Azul punta roja · 3.º kup", "Rojo · 2.º kup", "Rojo punta negra · 1.º kup", "Negro · 1.º dan"],
      judo: ["Cinturón blanco", "Cinturón amarillo", "Cinturón naranja", "Cinturón verde", "Cinturón azul", "Cinturón marrón", "Cinturón negro"],
      kickboxing: ["Principiante", "Intermedio", "Avanzado", "Instructor"],
      default: ["Blanco", "Amarillo", "Naranja", "Verde", "Azul", "Morado", "Marrón", "Negro"],
    }[disciplineTemplateKey(discipline.name)];
    const currentNames = discipline.belts.map((item) => item.name);
    if (disciplineTemplateKey(discipline.name) !== "default"
      && currentNames.length === legacyNames.length
      && currentNames.every((name, index) => name === legacyNames[index])
      && discipline.belts.every((item) => item.marking === "solid" && item.stripes === 0)) {
      discipline.belts = defaults.map((template, index) => ({
        id: index < discipline.belts.length ? discipline.belts[index].id : `${discipline.id}-belt-${index + 1}`,
        ...template,
        order: index + 1,
      }));
    }
    if (disciplineTemplateKey(discipline.name) === "jiu-jitsu") {
      discipline.belts.forEach((item) => {
        item.degrees = Math.min(4, Math.max(1, item.degrees || (item.marking === "stripes" ? item.stripes : 4)));
        if (item.marking === "stripes") item.marking = "degrees";
        if (!["solid", "half", "degrees"].includes(item.marking)) item.marking = "solid";
        item.stripes = 0;
      });
    }
    if (disciplineTemplateKey(discipline.name) === "karate") {
      const blackBelt = discipline.belts.find((item) => item.name.toLocaleLowerCase("es") === "cinturón negro");
      if (blackBelt) {
        blackBelt.degrees = 10;
        blackBelt.marking = "solid";
        blackBelt.stripes = 0;
      }
    }
    if (disciplineTemplateKey(discipline.name) === "judo"
      && currentNames.length === legacyNames.length
      && currentNames.every((name, index) => name === legacyNames[index])
      && discipline.belts.every((item) => item.marking === "solid" && item.stripes === 0)) {
      discipline.belts = defaults.map((template, index) => ({
        id: discipline.belts[index]?.id || `${discipline.id}-belt-${index + 1}`,
        ...template,
        order: index + 1,
      }));
    }
    if (disciplineTemplateKey(discipline.name) === "taekwondo") {
      const blackBelt = discipline.belts.find((item) => item.name.toLocaleLowerCase("es").includes("negro"));
      if (blackBelt) {
        blackBelt.marking = "solid";
        blackBelt.stripes = 0;
      }
    }
    return discipline;
  }) : [];
  const names = disciplines.map((item) => item.name.toLocaleLowerCase("es"));
  const studentNames = [...new Set(students.map((student) => student.discipline).filter(Boolean))];
  const initialNames = seedPopular || !disciplines.length ? DEFAULT_DISCIPLINE_NAMES : [];
  [...initialNames, ...studentNames].forEach((name) => {
    if (!names.includes(name.toLocaleLowerCase("es"))) {
      disciplines.push(makeDiscipline(name));
      names.push(name.toLocaleLowerCase("es"));
    }
  });
  return disciplines;
}
const freshState = () => ({
  academy: { name: "Kensei Dojo", currency: "$", teacherTitle: "sensei" },
  students: [],
  disciplines: normalizeDisciplines(DEFAULT_DISCIPLINE_NAMES.map((name) => makeDiscipline(name)), []),
  disciplineCatalogInitialized: true,
  theme: "light",
  attendance: {},
  payments: [],
});

let shouldPersistSeedCleanup = false;

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return freshState();
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.students) || !parsed.academy || !Array.isArray(parsed.payments)) {
      throw new Error("Los datos guardados no tienen el formato esperado.");
    }
    const removedSeedIds = new Set(parsed.students
      .filter((student) => student && seededStudents.get(student.id) === student.name)
      .map((student) => student.id));
    if (removedSeedIds.size) {
      parsed.students = parsed.students.filter((student) => !removedSeedIds.has(student.id));
      parsed.payments = parsed.payments.filter((payment) => {
        if (!payment) return false;
        const seededStudentId = seededPayments.get(payment.id);
        return !seededStudentId || !removedSeedIds.has(seededStudentId) || payment.studentId !== seededStudentId;
      });
      parsed.attendance = parsed.attendance && typeof parsed.attendance === "object" ? parsed.attendance : {};
      Object.values(parsed.attendance).forEach((records) => {
        if (records && typeof records === "object") removedSeedIds.forEach((id) => { delete records[id]; });
      });
      shouldPersistSeedCleanup = true;
    }
    return {
      academy: { ...parsed.academy, teacherTitle: String(parsed.academy.teacherTitle || "sensei") },
      students: parsed.students,
      disciplines: normalizeDisciplines(parsed.disciplines, parsed.students, parsed.disciplineCatalogInitialized !== true),
      disciplineCatalogInitialized: parsed.disciplineCatalogInitialized === true,
      theme: parsed.theme === "dark" ? "dark" : "light",
      attendance: parsed.attendance && typeof parsed.attendance === "object" ? parsed.attendance : {},
      payments: parsed.payments,
    };
  } catch (error) {
    console.error("No se pudieron cargar los datos locales de DojoFlow.", error);
    return freshState();
  }
}

let state = loadState();
let currentView = "dashboard";
history.replaceState({ ...(history.state && typeof history.state === "object" ? history.state : {}), dojoFlowView: currentView }, "", location.href);
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const currency = (amount) => `${state.academy.currency || "$"}${Number(amount || 0).toLocaleString("es", { maximumFractionDigits: 0 })}`;
const shortDate = (date) => new Date(`${date}T12:00:00`).toLocaleDateString("es", { day: "numeric", month: "short" });
const getAttendance = (date = todayISO) => state.attendance[date] || {};
const presentStudents = (date = todayISO) => state.students.filter((student) => getAttendance(date)[student.id] === "present");
const paidThisMonth = () => state.payments.filter((payment) => monthKey(payment.date) === monthKey(todayISO));
const pendingStudents = () => state.students.filter((student) => !student.paid);

function saveState() {
  try {
    state.disciplineCatalogInitialized = true;
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialized);
    if (localStorage.getItem(STORAGE_KEY) !== serialized) {
      throw new Error("Los datos guardados no coinciden con los cambios.");
    }
    return true;
  } catch (error) {
    console.error("No se pudieron guardar los cambios en este dispositivo.", error);
    showToast("No se pudieron guardar los cambios. Revisa el espacio disponible.");
    return false;
  }
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("visible"), 2600);
}

function validateForm(form, message) {
  if (form.checkValidity()) return true;
  form.querySelector(":invalid")?.focus();
  showToast(message);
  return false;
}

let pendingConfirmation = null;
function showConfirmation({ title, message, confirmLabel = "Eliminar", onConfirm }) {
  pendingConfirmation = onConfirm;
  $("#confirm-title").textContent = title;
  $("#confirm-message").textContent = message;
  $("#confirm-submit-button").textContent = confirmLabel;
  $("#confirm-modal").classList.remove("hidden");
  $("#confirm-submit-button").focus();
}

function closeConfirmation() {
  pendingConfirmation = null;
  $("#confirm-modal").classList.add("hidden");
}

function personMarkup(student) {
  return `<span class="person-cell"><span class="person-avatar">${escapeHTML(initials(student.name))}</span><span class="person-info"><strong>${escapeHTML(student.name)}</strong><small>${escapeHTML(student.discipline)}</small></span></span>`;
}

function disciplineByName(name) {
  return state.disciplines.find((discipline) => discipline.name === name);
}

function renderDisciplineOptions(select, selectedValue = "") {
  const previous = selectedValue || select.value;
  select.innerHTML = state.disciplines.map((discipline) =>
    `<option value="${escapeHTML(discipline.name)}">${escapeHTML(discipline.name)}</option>`).join("");
  if (state.disciplines.some((discipline) => discipline.name === previous)) select.value = previous;
  else if (state.disciplines.length) select.value = state.disciplines[0].name;
}

function renderRankOptions(selectedValue = "") {
  const discipline = disciplineByName($("#student-discipline").value);
  const belts = discipline?.belts || [];
  const legacyRank = selectedValue && !belts.some((belt) => belt.name === selectedValue)
    ? `<option value="${escapeHTML(selectedValue)}">${escapeHTML(selectedValue)} (actual)</option>` : "";
  $("#student-rank").innerHTML = `${legacyRank}${belts.map((belt) => {
    const isKarateDan = disciplineTemplateKey(discipline?.name || "") === "karate" && belt.name.toLocaleLowerCase("es") === "cinturón negro";
    const detail = isKarateDan && belt.degrees ? ` · ${belt.degrees} danes` : belt.marking === "stripes" && belt.stripes ? ` · ${belt.stripes} franjas` : "";
    return `<option value="${escapeHTML(belt.name)}">${escapeHTML(belt.name + detail)}</option>`;
  }).join("")}`;
  if (selectedValue && [...$("#student-rank").options].some((option) => option.value === selectedValue)) {
    $("#student-rank").value = selectedValue;
  }
}

function renderStudentDegreeOptions(selectedDegree = 0) {
  const belt = disciplineByName($("#student-discipline").value)?.belts.find((item) => item.name === $("#student-rank").value);
  const field = $("#student-degree-field");
  const isJiuJitsu = disciplineTemplateKey($("#student-discipline").value) === "jiu-jitsu";
  const isKarateDan = disciplineTemplateKey($("#student-discipline").value) === "karate" && belt?.name.toLocaleLowerCase("es") === "cinturón negro";
  const degreeCount = isJiuJitsu || isKarateDan ? belt?.degrees || 0 : belt?.marking === "stripes" ? belt.stripes : 0;
  const degreeUnit = isKarateDan ? "dan" : "grado";
  $("#student-degree-field").firstChild.textContent = isKarateDan ? "Dan" : isJiuJitsu ? "Grado de cinturón" : "Franjas del cinturón";
  field.classList.toggle("hidden", degreeCount < 1);
  $("#student-degree").innerHTML = `<option value="0">${isKarateDan ? "Sin dan" : isJiuJitsu ? "Sin grado" : "Sin franjas"}</option>${Array.from({ length: degreeCount }, (_, index) =>
    `<option value="${index + 1}">${index + 1}.º ${degreeUnit}</option>`).join("")}`;
  const degree = Math.min(degreeCount, Math.max(0, Number(selectedDegree) || 0));
  $("#student-degree").value = String(degree);
}

function renderSettings() {
  $("#academy-name-input").value = state.academy.name;
  const title = state.academy.teacherTitle || "sensei";
  const knownTitles = [...$("#teacher-title-input").options].map((option) => option.value).filter((value) => value !== "custom");
  const isCustomTitle = !knownTitles.includes(title);
  $("#teacher-title-input").value = isCustomTitle ? "custom" : title;
  $("#teacher-title-custom-input").value = isCustomTitle ? title : "";
  $("#teacher-title-custom-field").classList.toggle("hidden", !isCustomTitle);
  renderDisciplineOptions($("#student-discipline"));
  renderDisciplineOptions($("#belt-discipline-filter"));
  renderDisciplineOptions($("#belt-form-discipline"), $("#belt-discipline-filter").value);
  renderRankOptions($("#student-rank").value);
}

function renderDisciplineCatalog() {
  $("#discipline-count-label").textContent = `${state.disciplines.length} disciplinas en tu academia`;
  $("#discipline-catalog").innerHTML = state.disciplines.map((discipline) => {
    const assigned = state.students.filter((student) => student.discipline === discipline.name).length;
    const canRemove = assigned === 0;
    return `<article class="discipline-card"><div class="discipline-card-icon">◈</div><div class="discipline-card-main"><h2>${escapeHTML(discipline.name)}</h2><p>${discipline.belts.length} cinturones configurados</p></div><div class="discipline-card-students"><strong>${assigned}</strong><span>${assigned === 1 ? "alumno" : "alumnos"}</span></div><button class="table-action delete-action" data-action="remove-discipline" data-id="${escapeHTML(discipline.id)}" aria-label="Eliminar ${escapeHTML(discipline.name)}" ${canRemove ? "" : "disabled title=\"Esta disciplina tiene alumnos asignados\""}>×</button></article>`;
  }).join("") || '<div class="panel belt-empty"><strong>Aún no hay disciplinas</strong><p>Agrega la primera disciplina para empezar.</p></div>';
}

function studentRankLabel(student) {
  const degree = Number(student.degree) || 0;
  if (!student.rank) return "—";
  const isKarateDan = disciplineTemplateKey(student.discipline) === "karate" && student.rank.toLocaleLowerCase("es") === "cinturón negro";
  return `${student.rank}${degree ? ` · ${degree}.º ${isKarateDan ? "dan" : "grado"}` : ""}`;
}

function studentBeltMarkup(student) {
  const belt = disciplineByName(student.discipline)?.belts.find((item) => item.name === student.rank);
  if (!belt) return "";
  const isJiuJitsu = disciplineTemplateKey(student.discipline) === "jiu-jitsu";
  const isKarateDan = disciplineTemplateKey(student.discipline) === "karate" && belt.name.toLocaleLowerCase("es") === "cinturón negro";
  const degreeCount = isJiuJitsu || isKarateDan ? Math.min(Number(student.degree) || 0, belt.degrees || 0) : 0;
  const degreeMarks = degreeCount ? `<span class="student-belt-degree-marks">${Array.from({ length: degreeCount }, () => "<i></i>").join("")}</span>` : "";
  const degreeLabel = degreeCount ? `, ${degreeCount} ${isKarateDan ? "dan" : degreeCount === 1 ? "grado" : "grados"}` : "";
  return `<span class="student-belt-preview" role="img" aria-label="Cinturón ${escapeHTML(belt.name)}${degreeLabel}" data-marking="${escapeHTML(belt.marking)}" style="--student-belt-color:${escapeHTML(belt.color)};--student-belt-secondary:${escapeHTML(belt.secondaryColor)}"><span class="student-belt-knot"></span>${degreeMarks}</span>`;
}

function renderBelts() {
  renderDisciplineOptions($("#belt-discipline-filter"));
  const discipline = disciplineByName($("#belt-discipline-filter").value);
  $("#belt-discipline-title").textContent = discipline?.name || "Disciplinas";
  const count = state.students.filter((student) => student.discipline === discipline?.name).length;
  $("#belt-overview-description").textContent = `${discipline?.belts.length || 0} cinturones · ${count} ${count === 1 ? "alumno" : "alumnos"} en esta disciplina`;
  $("#belt-track").innerHTML = discipline?.belts.length ? discipline.belts.map((belt, index) => {
    const assigned = state.students.filter((student) => student.discipline === discipline.name && student.rank === belt.name);
    const percentage = count ? Math.round((assigned.length / count) * 100) : 0;
    const isJiuJitsu = disciplineTemplateKey(discipline.name) === "jiu-jitsu";
    const marks = isJiuJitsu && belt.marking === "degrees"
      ? `<span class="belt-degree-markers">${Array.from({ length: Math.min(belt.degrees || 0, 10) }, () => "<i></i>").join("")}</span>`
      : belt.marking === "stripes" ? `<span class="belt-stripes">${Array.from({ length: Math.min(belt.stripes, 10) }, () => "<i></i>").join("")}</span>` : "";
    const isKarateDan = disciplineTemplateKey(discipline.name) === "karate" && belt.name.toLocaleLowerCase("es") === "cinturón negro";
    const progress = isJiuJitsu ? `${belt.degrees || 0} grados disponibles` : isKarateDan ? `${belt.degrees || 10} danes disponibles` : belt.marking === "stripes" ? `${belt.stripes} franjas` : belt.marking === "half" ? "Medio cinturón" : belt.marking === "tip" ? "Cinturón de punta" : "Grado completo";
    const degreeSummary = isJiuJitsu && assigned.length
      ? `<span class="belt-degree-summary">${Array.from({ length: belt.degrees || 0 }, (_, degree) => {
        const total = assigned.filter((student) => Number(student.degree) === degree + 1).length;
        return total ? `${degree + 1}.º grado: ${total}` : "";
      }).filter(Boolean).join(" · ") || "Sin grados asignados"}</span>` : "";
    return `<article class="belt-card"><div class="belt-card-top"><span class="belt-step">CINTURÓN ${index + 1}</span><span class="belt-student-count">${assigned.length} ${assigned.length === 1 ? "alumno" : "alumnos"}</span></div><div class="belt-visual" data-marking="${escapeHTML(belt.marking)}" style="--belt-color:${escapeHTML(belt.color)};--belt-secondary:${escapeHTML(belt.secondaryColor)};--stripe-color:${escapeHTML(belt.stripeColor)}"><span class="belt-left"></span><i class="belt-knot"></i><span class="belt-right">${marks}</span></div><h3>${escapeHTML(belt.name)}</h3>${degreeSummary}<div class="belt-progress-track"><span style="width:${percentage}%;background:${escapeHTML(belt.color)}"></span></div><small>${escapeHTML(progress)} · ${percentage}% de alumnos</small><div class="belt-card-actions"><button class="belt-edit-button" type="button" data-action="edit-belt" data-id="${escapeHTML(belt.id)}" aria-label="Editar ${escapeHTML(belt.name)}">✎ Editar</button><button class="belt-delete-button" type="button" data-action="delete-belt" data-id="${escapeHTML(belt.id)}" aria-label="Eliminar ${escapeHTML(belt.name)}">Eliminar</button></div></article>`;
  }).join("") : '<div class="panel belt-empty"><strong>Esta disciplina todavía no tiene cinturones</strong><p>Agrega los cinturones o niveles que usa tu academia.</p></div>';
}

function applyTheme() {
  const dark = state.theme === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $("#theme-toggle").textContent = dark ? "☀" : "☾";
  $("#theme-toggle").setAttribute("aria-label", dark ? "Activar modo claro" : "Activar modo oscuro");
  $("meta[name=\"theme-color\"]").content = dark ? "#0f1514" : "#111827";
}

function renderDashboard() {
  const students = state.students;
  const attendance = getAttendance();
  const present = presentStudents().length;
  const absent = students.filter((student) => attendance[student.id] === "absent").length;
  const unmarked = students.length - present - absent;
  const pending = pendingStudents();
  const income = paidThisMonth().reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
  $("#stat-active").textContent = students.length;
  $("#stat-total").textContent = students.length;
  $("#stat-attendance").textContent = present;
  $("#attendance-rate").textContent = `${students.length ? Math.round((present / students.length) * 100) : 0}%`;
  $("#stat-income").textContent = currency(income);
  $("#stat-pending").textContent = pending.length;
  $("#pending-foot").textContent = pending.length ? `${currency(pending.reduce((sum, student) => sum + Number(student.fee), 0))} por cobrar` : "Todo al día";
  $("#student-nav-count").textContent = students.length;
  $("#donut-number").textContent = present;
  $("#legend-present").textContent = present;
  $("#legend-unmarked").textContent = unmarked;
  $("#legend-absent").textContent = absent;
  $("#attendance-donut").style.setProperty("--progress", `${students.length ? present / students.length * 360 : 0}deg`);
  $("#attendance-date-short").textContent = shortDate(todayISO);
  $("#recent-attendance").innerHTML = students.filter((student) => attendance[student.id]).slice(0, 3).map((student) =>
    `<div class="mini-row">${personMarkup(student)}<span class="attendance-tag ${attendance[student.id] === "absent" ? "absent" : ""}">${attendance[student.id] === "present" ? "Presente" : "Ausente"}</span></div>`).join("")
    || '<p class="empty-hint">Aún no registraste asistencia.</p>';
  const disciplines = state.disciplines.slice(0, 4);
  $("#schedule-list").innerHTML = disciplines.map((discipline, index) => {
    const count = students.filter((student) => student.discipline === discipline.name).length;
    return `<div class="schedule-row"><span class="schedule-time">0${index + 1}</span><i class="schedule-line"></i><span class="schedule-info"><strong>${escapeHTML(discipline.name)}</strong><small>Alumnos inscritos en esta disciplina</small></span><span class="schedule-count">${count} ${count === 1 ? "alumno" : "alumnos"}</span></div>`;
  }).join("") || '<p class="empty-hint">Agrega alumnos para ver las disciplinas de tu academia.</p>';
  $("#recent-students").innerHTML = students.slice(0, 4).map((student) =>
    `<tr><td>${personMarkup(student)}</td><td><span class="discipline-pill"><i></i>${escapeHTML(student.discipline)}</span></td><td><span class="status-pill ${student.paid ? "status-active" : "status-pending"}">${student.paid ? "Activo" : "Pendiente"}</span></td></tr>`).join("");
  $("#pending-list").innerHTML = pending.slice(0, 3).map((student) =>
    `<div class="pending-row">${personMarkup(student)}<span class="pending-amount">${currency(student.fee)}</span></div>`).join("")
    || '<p class="empty-hint">No hay cuotas pendientes. ¡Buen trabajo!</p>';
}

function renderStudents() {
  const disciplineFilter = $("#student-discipline-filter");
  const previousDiscipline = disciplineFilter.value;
  const filterOptions = ["all", ...state.disciplines.map((discipline) => discipline.name)];
  const existingOptions = [...disciplineFilter.options].map((option) => option.value);
  if (filterOptions.length !== existingOptions.length || filterOptions.some((value, index) => value !== existingOptions[index])) {
    disciplineFilter.innerHTML = `<option value="all">Todas las disciplinas</option>${state.disciplines.map((discipline) =>
      `<option value="${escapeHTML(discipline.name)}">${escapeHTML(discipline.name)}</option>`).join("")}`;
  }
  if ([...disciplineFilter.options].some((option) => option.value === previousDiscipline)) disciplineFilter.value = previousDiscipline;
  const query = $("#student-search").value.trim().toLocaleLowerCase("es");
  const filter = $("#student-filter").value;
  const selectedDiscipline = disciplineFilter.value;
  const students = state.students.filter((student) => {
    const matchesText = `${student.name} ${student.discipline} ${student.rank}`.toLocaleLowerCase("es").includes(query);
    const matchesDiscipline = selectedDiscipline === "all" || student.discipline === selectedDiscipline;
    return matchesText && matchesDiscipline && (filter === "all" || (filter === "pending" ? !student.paid : student.paid));
  });
  $("#students-table").innerHTML = students.map((student) =>
    `<tr><td data-label="Alumno">${personMarkup(student)}</td><td data-label="Disciplina"><span class="discipline-pill"><i></i>${escapeHTML(student.discipline)}</span></td><td data-label="Cinturón"><span class="student-rank-cell">${studentBeltMarkup(student)}<span>${escapeHTML(studentRankLabel(student))}</span></span></td><td data-label="Cuota">${currency(student.fee)}</td><td data-label="Pago"><span class="status-pill ${student.paid ? "status-active" : "status-pending"}">${student.paid ? "Al día" : "Pendiente"}</span></td><td data-label="Acciones"><span class="row-actions"><button class="table-action" data-action="edit-student" data-id="${escapeHTML(student.id)}" aria-label="Editar ${escapeHTML(student.name)}">✎</button><button class="table-action delete-action" data-action="delete-student" data-id="${escapeHTML(student.id)}" aria-label="Eliminar ${escapeHTML(student.name)}">×</button></span></td></tr>`).join("");
  $("#students-empty").classList.toggle("hidden", students.length > 0);
}

function renderAttendance() {
  const date = $("#attendance-date").value || todayISO;
  const attendance = getAttendance(date);
  const present = state.students.filter((student) => attendance[student.id] === "present").length;
  const absent = state.students.filter((student) => attendance[student.id] === "absent").length;
  $("#attendance-present-count").textContent = present;
  $("#attendance-absent-count").textContent = absent;
  $("#attendance-unmarked-count").textContent = state.students.length - present - absent;
  $("#attendance-roster-list").innerHTML = state.students.map((student) =>
    `<div class="roster-row">${personMarkup(student)}<div class="roster-actions"><button class="attend-button ${attendance[student.id] === "present" ? "selected-present" : ""}" data-action="attendance" data-id="${escapeHTML(student.id)}" data-status="present" aria-pressed="${attendance[student.id] === "present"}">✓ Presente</button><button class="attend-button ${attendance[student.id] === "absent" ? "selected-absent" : ""}" data-action="attendance" data-id="${escapeHTML(student.id)}" data-status="absent" aria-pressed="${attendance[student.id] === "absent"}">× Ausente</button></div></div>`).join("")
    || '<div class="empty-state"><span>♙</span><strong>No hay alumnos registrados</strong><p>Agrega alumnos para poder pasar asistencia.</p></div>';
}

function renderPayments() {
  const filter = $("#payment-filter").value;
  const students = state.students.filter((student) => filter === "all" || (filter === "pending" ? !student.paid : student.paid));
  const income = paidThisMonth().reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
  $("#payments-income").textContent = currency(income);
  $("#payments-pending").textContent = pendingStudents().length;
  $("#payments-active").textContent = state.students.length - pendingStudents().length;
  $("#payments-table").innerHTML = students.map((student) =>
    `<tr><td data-label="Alumno">${personMarkup(student)}</td><td data-label="Disciplina"><span class="discipline-pill"><i></i>${escapeHTML(student.discipline)}</span></td><td data-label="Cuota">${currency(student.fee)}</td><td class="date-cell" data-label="Vencimiento">${shortDate(student.due)}</td><td data-label="Estado"><span class="status-pill ${student.paid ? "status-paid" : "status-pending"}">${student.paid ? "Al día" : "Pendiente"}</span></td><td data-label="Acción">${student.paid ? '<span class="payment-confirmed">✓ Registrado</span>' : `<button class="button button-outline payment-action" data-action="pay" data-id="${escapeHTML(student.id)}">Registrar pago</button>`}</td></tr>`).join("")
    || '<tr><td colspan="6">No hay alumnos para mostrar.</td></tr>';
}

function renderAll() {
  $("#academy-name-side").textContent = state.academy.name;
  $("#academy-name-side").title = state.academy.name;
  $(".academy-avatar").textContent = initials(state.academy.name).slice(0, 1);
  $("#teacher-title-display").textContent = state.academy.teacherTitle || "sensei";
  renderSettings();
  renderDisciplineCatalog();
  renderBelts();
  applyTheme();
  renderDashboard();
  renderStudents();
  renderAttendance();
  renderPayments();
}

function openStudentModal(student) {
  $("#student-form").reset();
  $("#student-id").value = student?.id || "";
  $("#modal-title").textContent = student ? "Editar alumno" : "Nuevo alumno";
  $("#student-name").value = student?.name || "";
  renderDisciplineOptions($("#student-discipline"), student?.discipline);
  renderRankOptions(student?.rank || "");
  renderStudentDegreeOptions(student?.degree || 0);
  $("#student-fee").value = student?.fee ?? 45;
  $("#student-due").value = student?.due || offsetDate(30);
  $("#student-paid").value = String(student?.paid ?? true);
  $("#student-modal").classList.remove("hidden");
  $("#student-name").focus();
}

function closeStudentModal() {
  $("#student-modal").classList.add("hidden");
}

function openBeltModal() {
  renderDisciplineOptions($("#belt-form-discipline"), $("#belt-discipline-filter").value);
  $("#belt-form").reset();
  $("#belt-id").value = "";
  renderDisciplineOptions($("#belt-form-discipline"), $("#belt-discipline-filter").value);
  $("#belt-form-discipline").disabled = false;
  $("#belt-modal-title").textContent = "Agregar cinturón";
  $("#belt-submit-button").textContent = "Agregar cinturón";
  const templateKey = disciplineTemplateKey($("#belt-form-discipline").value);
  $("#belt-marking").value = templateKey === "taekwondo" ? "tip" : templateKey === "karate" ? "half" : "solid";
  $("#belt-stripes").value = "4";
  $("#belt-degree-count").value = "4";
  $("#belt-color").value = "#d34d48";
  $("#belt-secondary-color").value = "#f7f7f3";
  $("#belt-stripe-color").value = "#f7f7f3";
  updateBeltMarkingFields();
  $("#belt-modal").classList.remove("hidden");
  $("#belt-name").focus();
}

function openBeltEditModal(beltId) {
  const discipline = state.disciplines.find((item) => item.belts.some((belt) => belt.id === beltId));
  const belt = discipline?.belts.find((item) => item.id === beltId);
  if (!discipline || !belt) return;
  $("#belt-form").reset();
  renderDisciplineOptions($("#belt-form-discipline"), discipline.name);
  $("#belt-form-discipline").disabled = true;
  $("#belt-id").value = belt.id;
  $("#belt-name").value = belt.name;
  $("#belt-marking").value = belt.marking;
  $("#belt-color").value = belt.color;
  $("#belt-secondary-color").value = belt.secondaryColor || "#f7f7f3";
  $("#belt-stripes").value = String(Math.max(1, belt.stripes || 4));
  $("#belt-degree-count").value = String(Math.max(1, belt.degrees ?? 4));
  $("#belt-stripe-color").value = belt.stripeColor || "#f7f7f3";
  $("#belt-modal-title").textContent = "Editar cinturón";
  $("#belt-submit-button").textContent = "Guardar cambios";
  updateBeltMarkingFields();
  $("#belt-modal").classList.remove("hidden");
  $("#belt-name").focus();
}

function updateBeltMarkingFields() {
  const marking = $("#belt-marking").value;
  const isJiuJitsu = disciplineTemplateKey($("#belt-form-discipline").value) === "jiu-jitsu";
  $("#belt-marking-field").classList.toggle("hidden", isJiuJitsu);
  $("#jiu-belt-style-field").classList.toggle("hidden", !isJiuJitsu);
  $(".belt-secondary-field").classList.toggle("hidden", !["half", "tip"].includes(marking));
  $(".belt-stripes-field").classList.toggle("hidden", marking !== "stripes" || isJiuJitsu);
  $(".belt-stripe-color-field").classList.toggle("hidden", marking !== "stripes" || isJiuJitsu);
  $("#belt-degree-count-field").classList.toggle("hidden", !isJiuJitsu || marking !== "degrees");
  $$(".belt-style-option").forEach((button) => {
    const selected = button.dataset.beltStyle === marking;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  $$(".belt-degree-level").forEach((button) => {
    const selected = button.dataset.degreeLevel === $("#belt-degree-count").value;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  const preview = $("#belt-preview-swatch");
  preview.dataset.style = marking;
  preview.style.setProperty("--preview-primary", $("#belt-color").value);
  preview.style.setProperty("--preview-secondary", $("#belt-secondary-color").value);
  preview.innerHTML = marking === "degrees"
    ? Array.from({ length: Math.min(4, Math.max(1, Number($("#belt-degree-count").value) || 4)) }, () => "<i></i>").join("")
    : "";
  const styleLabels = { solid: "Cinturón liso", half: "Cinturón bicolor", tip: "Cinturón con punta", stripes: "Cinturón con franjas", degrees: `Cinturón con ${$("#belt-degree-count").value || 4} ${Number($("#belt-degree-count").value) === 1 ? "grado" : "grados"}` };
  $("#belt-preview-label").textContent = styleLabels[marking] || "Vista previa";
}

function suggestMarkingForDiscipline() {
  const templateKey = disciplineTemplateKey($("#belt-form-discipline").value);
  $("#belt-marking").value = templateKey === "taekwondo" ? "tip" : templateKey === "karate" ? "half" : "solid";
  updateBeltMarkingFields();
}

function closeModal(id) {
  $(`#${id}`).classList.add("hidden");
}

function setSidebarOpen(open) {
  const sidebar = $("#sidebar");
  sidebar.classList.toggle("open", open);
  $("#sidebar-backdrop").classList.toggle("visible", open);
  $("#mobile-menu").setAttribute("aria-expanded", String(open));
  $("#mobile-menu").setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
}

function navigate(view, updateHistory = true) {
  const previousView = currentView;
  if (updateHistory && view !== previousView) {
    if (view === "dashboard" && history.state?.dojoFlowView) {
      history.back();
    } else if (view !== "dashboard" && previousView === "dashboard") {
      history.pushState({ ...(history.state && typeof history.state === "object" ? history.state : {}), dojoFlowView: view }, "", location.href);
    } else if (view !== "dashboard") {
      history.replaceState({ ...(history.state && typeof history.state === "object" ? history.state : {}), dojoFlowView: view }, "", location.href);
    }
  }
  currentView = view;
  const names = { dashboard: "Resumen", students: "Alumnos", disciplines: "Disciplinas", belts: "Cinturones", attendance: "Asistencia", payments: "Pagos" };
  $$(".view").forEach((section) => section.classList.toggle("active", section.id === `view-${view}`));
  $$(".nav-item[data-view]").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  $("#breadcrumb-current").textContent = names[view] || "Resumen";
  setSidebarOpen(false);
  if (view === "attendance") renderAttendance();
  if (view === "students") renderStudents();
  if (view === "payments") renderPayments();
  if (view === "belts") renderBelts();
  if (view === "disciplines") renderDisciplineCatalog();
}

window.addEventListener("popstate", (event) => {
  const targetView = event.state?.dojoFlowView;
  if (targetView && targetView !== currentView) {
    navigate(targetView, false);
  } else if (!targetView && currentView !== "dashboard") {
    navigate("dashboard", false);
  }
});

function recordPayment(studentId) {
  const student = state.students.find((item) => item.id === studentId);
  if (!student) return;
  student.paid = true;
  student.due = offsetDate(30);
  state.payments.unshift({ id: `p${Date.now()}`, studentId, amount: Number(student.fee), date: todayISO });
  saveState();
  renderAll();
  showToast(`Pago de ${student.name} registrado.`);
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    event.preventDefault();
    navigate(viewButton.dataset.view);
  }
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const { action, id } = actionButton.dataset;
  if (action === "settings") {
    renderSettings();
    $("#settings-modal").classList.remove("hidden");
    $("#academy-name-input").focus();
  }
  if (action === "close-settings") closeModal("settings-modal");
  if (action === "close-belt-modal") closeModal("belt-modal");
  if (action === "cancel-confirm") closeConfirmation();
  if (action === "edit-belt") openBeltEditModal(id);
  if (action === "delete-belt") {
    const discipline = state.disciplines.find((item) => item.belts.some((belt) => belt.id === id));
    const belt = discipline?.belts.find((item) => item.id === id);
    if (!discipline || !belt) return;
    const assigned = state.students.filter((student) => student.discipline === discipline.name && student.rank === belt.name);
    const consequence = assigned.length
      ? ` ${assigned.length} ${assigned.length === 1 ? "alumno tiene" : "alumnos tienen"} este cinturón asignado. Al eliminarlo, se quitará también de sus perfiles.`
      : "";
    showConfirmation({
      title: `¿Eliminar «${belt.name}»?`,
      message: `Se eliminará de ${discipline.name}.${consequence}`,
      onConfirm: () => {
        const previousBelts = discipline.belts.map((item) => ({ ...item }));
        const previousStudents = state.students.map((student) => ({ ...student }));
        discipline.belts = discipline.belts.filter((item) => item.id !== id);
        assigned.forEach((student) => {
          student.rank = "";
          student.degree = 0;
        });
        if (!saveState()) {
          discipline.belts = previousBelts;
          state.students = previousStudents;
          renderAll();
          return;
        }
        renderAll();
        showToast(`Cinturón «${belt.name}» eliminado.`);
      },
    });
  }
  if (action === "add-student") openStudentModal();
  if (action === "close-modal") closeStudentModal();
  if (action === "remove-discipline") {
    const discipline = state.disciplines.find((item) => item.id === id);
    if (!discipline) return;
    const assignedStudents = state.students.filter((student) => student.discipline === discipline.name);
    if (assignedStudents.length) {
      showToast("No puedes eliminar una disciplina que tiene alumnos asignados.");
      return;
    }
    showConfirmation({
      title: `¿Eliminar «${discipline.name}»?`,
      message: `Se eliminará la disciplina y sus ${discipline.belts.length} cinturones configurados.`,
      onConfirm: () => {
        const previousDisciplines = state.disciplines;
        state.disciplines = state.disciplines.filter((item) => item.id !== id);
        if (!saveState()) {
          state.disciplines = previousDisciplines;
          renderAll();
          return;
        }
        renderAll();
        showToast(`${discipline.name} eliminada del catálogo.`);
      },
    });
  }
  if (action === "edit-student") {
    const student = state.students.find((item) => item.id === id);
    if (student) openStudentModal(student);
  }
  if (action === "delete-student") {
    const student = state.students.find((item) => item.id === id);
    if (!student) return;
    showConfirmation({
      title: `¿Eliminar a ${student.name}?`,
      message: "Se eliminará su perfil y sus registros de asistencia.",
      onConfirm: () => {
        const previousStudents = state.students.map((item) => ({ ...item }));
        const previousAttendance = JSON.stringify(state.attendance);
        state.students = state.students.filter((item) => item.id !== id);
        Object.values(state.attendance).forEach((records) => { delete records[id]; });
        if (!saveState()) {
          state.students = previousStudents;
          state.attendance = JSON.parse(previousAttendance);
          renderAll();
          return;
        }
        renderAll();
        showToast("Alumno eliminado de la academia.");
      },
    });
  }
  if (action === "attendance") {
    const date = $("#attendance-date").value || todayISO;
    state.attendance[date] ||= {};
    state.attendance[date][id] = actionButton.dataset.status;
    saveState();
    renderAll();
  }
  if (action === "pay") recordPayment(id);
});

$("#settings-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateForm(event.currentTarget, "Completa los campos obligatorios con valores válidos.")) return;
  const name = $("#academy-name-input").value.trim();
  if (!name) return showToast("Escribe el nombre de tu academia.");
  const selectedTitle = $("#teacher-title-input").value;
  const teacherTitle = selectedTitle === "custom" ? $("#teacher-title-custom-input").value.trim() : selectedTitle;
  if (!teacherTitle) return showToast("Escribe el tratamiento para el profesor.");
  const previousAcademy = { ...state.academy };
  state.academy.name = name;
  state.academy.teacherTitle = teacherTitle;
  if (!saveState()) {
    state.academy = previousAcademy;
    renderAll();
    return;
  }
  renderAll();
  closeModal("settings-modal");
  showToast("Configuración guardada en este dispositivo.");
});

$("#teacher-title-input").addEventListener("change", () => {
  const isCustom = $("#teacher-title-input").value === "custom";
  $("#teacher-title-custom-field").classList.toggle("hidden", !isCustom);
  if (isCustom) $("#teacher-title-custom-input").focus();
});

$("#discipline-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#new-discipline-name");
  const name = input.value.trim();
  if (!name) return showToast("Escribe el nombre de la disciplina.");
  if (state.disciplines.some((discipline) => discipline.name.toLocaleLowerCase("es") === name.toLocaleLowerCase("es"))) {
    return showToast("Esa disciplina ya está en la lista.");
  }
  state.disciplines.push(makeDiscipline(name));
  saveState();
  renderDisciplineCatalog();
  renderDisciplineOptions($("#student-discipline"), name);
  renderDisciplineOptions($("#belt-discipline-filter"), name);
  renderDisciplineOptions($("#belt-form-discipline"), name);
  renderRankOptions();
  renderStudentDegreeOptions();
  renderDashboard();
  renderBelts();
  input.value = "";
  showToast(`${name} agregada con una progresión inicial de grados.`);
});

$("#settings-modal").addEventListener("click", (event) => {
  if (event.target === $("#settings-modal")) closeModal("settings-modal");
});
$("#belt-modal").addEventListener("click", (event) => {
  if (event.target === $("#belt-modal")) closeModal("belt-modal");
});

$("#student-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateForm(event.currentTarget, "Revisa los datos obligatorios del alumno.")) return;
  const id = $("#student-id").value;
  const studentData = {
    id: id || `s${Date.now()}`,
    name: $("#student-name").value.trim(),
    discipline: $("#student-discipline").value.trim(),
    rank: $("#student-rank").value.trim(),
    degree: Number($("#student-degree").value || 0),
    fee: Number($("#student-fee").value),
    due: $("#student-due").value,
    paid: $("#student-paid").value === "true",
  };
  if (!studentData.name || !studentData.discipline || !studentData.due || !Number.isFinite(studentData.fee) || studentData.fee < 0) {
    showToast("Revisa los datos del alumno antes de guardar.");
    return;
  }
  const existingIndex = state.students.findIndex((student) => student.id === id);
  if (existingIndex >= 0) state.students[existingIndex] = studentData;
  else state.students.unshift(studentData);
  saveState();
  closeStudentModal();
  renderAll();
  showToast(existingIndex >= 0 ? "Alumno actualizado." : "Alumno agregado a tu academia.");
});

$("#student-search").addEventListener("input", renderStudents);
$("#student-filter").addEventListener("change", renderStudents);
$("#student-discipline-filter").addEventListener("change", renderStudents);
$("#payment-filter").addEventListener("change", renderPayments);
$("#student-discipline").addEventListener("change", () => renderRankOptions());
$("#student-discipline").addEventListener("change", () => renderStudentDegreeOptions());
$("#student-rank").addEventListener("change", () => renderStudentDegreeOptions());
$("#belt-discipline-filter").addEventListener("change", renderBelts);
$("#belt-marking").addEventListener("change", updateBeltMarkingFields);
$("#belt-form-discipline").addEventListener("change", suggestMarkingForDiscipline);
$("#belt-modal").addEventListener("click", (event) => {
  const styleButton = event.target.closest("[data-belt-style]");
  if (styleButton) {
    $("#belt-marking").value = styleButton.dataset.beltStyle;
    updateBeltMarkingFields();
    return;
  }
  const degreeButton = event.target.closest("[data-degree-level]");
  if (degreeButton) {
    $("#belt-degree-count").value = degreeButton.dataset.degreeLevel;
    $$(".belt-degree-level").forEach((button) => {
      const selected = button === degreeButton;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    updateBeltMarkingFields();
  }
});
$("#belt-color").addEventListener("input", updateBeltMarkingFields);
$("#belt-secondary-color").addEventListener("input", updateBeltMarkingFields);
$("#belt-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateForm(event.currentTarget, "Revisa los datos del cinturón antes de guardar.")) return;
  const discipline = disciplineByName($("#belt-form-discipline").value);
  const name = $("#belt-name").value.trim();
  const beltId = $("#belt-id").value;
  if (!discipline || !name) return showToast("Selecciona una disciplina y escribe el nombre del cinturón.");
  if (discipline.belts.some((belt) => belt.id !== beltId && belt.name.toLocaleLowerCase("es") === name.toLocaleLowerCase("es"))) {
    return showToast("Ese cinturón ya existe en esta disciplina.");
  }
  const beltData = {
    id: beltId || `${discipline.id}-belt-${Date.now()}`,
    name,
    color: $("#belt-color").value,
    marking: $("#belt-marking").value,
    secondaryColor: $("#belt-secondary-color").value,
    stripes: disciplineTemplateKey(discipline.name) !== "jiu-jitsu" && $("#belt-marking").value === "stripes" ? Number($("#belt-stripes").value) : 0,
    degrees: disciplineTemplateKey(discipline.name) === "jiu-jitsu"
      ? Math.min(4, Math.max(1, Number($("#belt-degree-count").value) || 4))
      : disciplineTemplateKey(discipline.name) === "karate" && name.toLocaleLowerCase("es") === "cinturón negro" ? 10 : 0,
    stripeColor: $("#belt-stripe-color").value,
  };
  const previousBelts = discipline.belts.map((belt) => ({ ...belt }));
  const previousStudents = state.students.map((student) => ({ ...student }));
  if (beltId) {
    const beltIndex = discipline.belts.findIndex((belt) => belt.id === beltId);
    if (beltIndex < 0) return showToast("No se encontró el cinturón para editar.");
    beltData.order = discipline.belts[beltIndex].order;
    const oldName = discipline.belts[beltIndex].name;
    discipline.belts[beltIndex] = beltData;
    if (oldName !== name) {
      state.students.filter((student) => student.discipline === discipline.name && student.rank === oldName)
        .forEach((student) => { student.rank = name; });
    }
    if (disciplineTemplateKey(discipline.name) === "jiu-jitsu") {
      state.students.filter((student) => student.discipline === discipline.name && student.rank === name)
        .forEach((student) => { student.degree = Math.min(Number(student.degree) || 0, beltData.degrees); });
    }
  } else {
    beltData.order = Math.max(0, ...discipline.belts.map((belt) => belt.order)) + 1;
    discipline.belts.push(beltData);
  }
  if (!saveState()) {
    discipline.belts = previousBelts;
    state.students = previousStudents;
    renderAll();
    return;
  }
  renderAll();
  closeModal("belt-modal");
  showToast(beltId ? "Cambios guardados en el cinturón." : `${name} agregado a ${discipline.name}.`);
});
$("#add-belt-button").addEventListener("click", openBeltModal);
$("#attendance-date").value = todayISO;
$("#attendance-date").addEventListener("change", renderAttendance);
$("#mark-all-present").addEventListener("click", () => {
  const date = $("#attendance-date").value || todayISO;
  state.attendance[date] ||= {};
  state.students.forEach((student) => { state.attendance[date][student.id] = "present"; });
  saveState();
  renderAll();
  showToast("Todos los alumnos quedaron marcados como presentes.");
});
$("#record-payment").addEventListener("click", () => {
  const student = pendingStudents()[0];
  if (!student) return showToast("No hay cuotas pendientes para registrar.");
  recordPayment(student.id);
});
$("#mobile-menu").addEventListener("click", () => setSidebarOpen(!$("#sidebar").classList.contains("open")));
$("#sidebar-backdrop").addEventListener("click", () => setSidebarOpen(false));
let sidebarTouchStart = null;
document.addEventListener("touchstart", (event) => {
  if (event.touches.length !== 1 || window.matchMedia("(min-width: 761px)").matches) return;
  const touch = event.touches[0];
  if (event.target instanceof Element && event.target.closest(".modal-backdrop")) return;
  const sidebarOpen = $("#sidebar").classList.contains("open");
  if (sidebarOpen || touch.clientX <= 24) {
    sidebarTouchStart = { x: touch.clientX, y: touch.clientY, sidebarOpen };
  } else {
    sidebarTouchStart = null;
  }
}, { passive: true });
document.addEventListener("touchend", (event) => {
  if (!sidebarTouchStart || event.changedTouches.length !== 1) return;
  const touch = event.changedTouches[0];
  const deltaX = touch.clientX - sidebarTouchStart.x;
  const deltaY = Math.abs(touch.clientY - sidebarTouchStart.y);
  if (deltaY < 90 && deltaX > 80 && !sidebarTouchStart.sidebarOpen) setSidebarOpen(true);
  if (deltaY < 90 && deltaX < -80 && sidebarTouchStart.sidebarOpen) setSidebarOpen(false);
  sidebarTouchStart = null;
}, { passive: true });
window.addEventListener("resize", () => {
  if (window.matchMedia("(min-width: 761px)").matches) setSidebarOpen(false);
});
$("#confirm-modal").addEventListener("click", (event) => {
  if (event.target === $("#confirm-modal")) closeConfirmation();
});
$("#confirm-submit-button").addEventListener("click", () => {
  const confirm = pendingConfirmation;
  closeConfirmation();
  confirm?.();
});
$("#student-modal").addEventListener("click", (event) => {
  if (event.target === $("#student-modal")) closeStudentModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeStudentModal();
    closeModal("settings-modal");
    closeModal("belt-modal");
    closeConfirmation();
    setSidebarOpen(false);
  }
});
$("#theme-toggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  applyTheme();
});

const dateText = today.toLocaleDateString("es", { weekday: "long", day: "numeric", month: "long" });
$("#today-label").textContent = today.toLocaleDateString("es", { day: "numeric", month: "short", year: "numeric" });
$("#welcome-date").textContent = dateText.toLocaleUpperCase("es");
$("#footer-year").textContent = new Date().getFullYear();
renderAll();
if (shouldPersistSeedCleanup) saveState();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("No se pudo activar el modo sin conexión.", error);
    });
  });
}
