const form = document.getElementById("bmiForm");
const ageInput = document.getElementById("age");
const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");

const resultEl = document.getElementById("result");
const bmiValueEl = document.getElementById("bmiValue");
const bmiBadgeEl = document.getElementById("bmiBadge");
const adviceEl = document.getElementById("advice");
const noteEl = document.getElementById("note");
const errorEl = document.getElementById("error");

const resetBtn = document.getElementById("resetBtn");

const ADVICES = {
  under: [
    "Салмақты біртіндеп қосу керек: тамақты жиірек (күніне 4–5 рет) әрі теңгерімді ішіп көр.",
    "Ақуызға бай өнімдерді көбейт: ет, жұмыртқа, балық, бұршақ, сүзбе.",
    "Калорияны ақылды өсір: жаңғақ, авокадо, зәйтүн майы сияқты пайдалы майларды қос.",
    "Күш жаттығулары көмектеседі: бұлшықет өссе, дене салмағы да дұрыс бағытта өзгереді.",
    "Ұйқы мен стресс те әсер етеді: 7–9 сағат ұйықтап, режимді тұрақтандыр.",
    "Тәбет төмен болса немесе тез арықтасаң, дәрігерге қаралған дұрыс (талдау тапсырып көр).",
  ],
  normal: [
    "Керемет! Қалыпты көрсеткіш. Қазіргідей режимді ұстап тұр: тұрақты ұйқы, дұрыс тамақ.",
    "Күнделікті қозғалысты сақта: күніне 7–10 мың қадам да үлкен плюс.",
    "Рационды әртараптандыр: көкөніс, ақуыз, күрделі көмірсу бәрі тең болсын.",
    "Суды ұмытпа: күні бойы аз-аздан ішіп отыр (дене белсенділігіне қарай).",
    "Күш + кардио балансы жақсы нәтиже береді: аптасына 2–3 рет жаттығу жеткілікті.",
    "Денеңді бақыла: бел өлшемі, көңіл-күй, энергия деңгейі — бәрі маңызды көрсеткіштер.",
  ],
  over: [
    "Бірінші қадам — тәтті мен фастфудты азайту. Кішкентай өзгеріс те үлкен нәтиже береді.",
    "Порцияны бақыла: табақты кішірейтіп, асықпай жеу көмектеседі.",
    "Көбірек ақуыз бен көкөніс қос: ұзаққа тоқ ұстап, артық тіскебасарды азайтады.",
    "Күн сайын 30 минут жаяу жүруді әдетке айналдыр — ең қарапайым әрі тиімді тәсіл.",
    "Газды сусын/шырын орнына су немесе қантсыз шай таңда — калория бірден төмендейді.",
    "Егер салмақ тез өссе немесе денсаулыққа шағым болса, дәрігермен кеңескен дұрыс.",
  ],
};

function toNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : NaN;
}

function randomFrom(list) {
  const index = Math.floor(Math.random() * list.length);
  return list[index];
}

function calcBmi(heightCm, weightKg) {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

function getCategory(bmi) {
  if (bmi < 18.5) return "under";
  if (bmi < 25) return "normal";
  return "over";
}

function categoryLabel(category) {
  if (category === "under") return "Арық";
  if (category === "normal") return "Қалыпты";
  return "Артық салмақ";
}

function setBadgeStyle(category) {
  if (category === "under") {
    bmiBadgeEl.style.background = "rgba(255, 255, 255, 0.08)";
    bmiBadgeEl.style.borderColor = "rgba(255, 255, 255, 0.16)";
    return;
  }

  if (category === "normal") {
    bmiBadgeEl.style.background = "rgba(54, 209, 220, 0.14)";
    bmiBadgeEl.style.borderColor = "rgba(54, 209, 220, 0.35)";
    return;
  }

  bmiBadgeEl.style.background = "rgba(255, 90, 107, 0.14)";
  bmiBadgeEl.style.borderColor = "rgba(255, 90, 107, 0.35)";
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
  resultEl.hidden = true;
}

function clearError() {
  errorEl.textContent = "";
  errorEl.hidden = true;
}

function showResult({ bmi, category, advice }) {
  bmiValueEl.textContent = bmi.toFixed(1);
  bmiBadgeEl.textContent = categoryLabel(category);
  adviceEl.textContent = advice;

  setBadgeStyle(category);

  noteEl.hidden = false;
  resultEl.hidden = false;
}

function resetAll() {
  form.reset();
  clearError();
  resultEl.hidden = true;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearError();

  const age = toNumber(ageInput.value);
  const height = toNumber(heightInput.value);
  const weight = toNumber(weightInput.value);

  if (!Number.isFinite(age) || age < 1 || age > 120) {
    showError("Жасты дұрыс енгіз: 1–120 аралығы.");
    return;
  }

  if (!Number.isFinite(height) || height < 50 || height > 250) {
    showError("Бойды дұрыс енгіз: 50–250 см аралығы.");
    return;
  }

  if (!Number.isFinite(weight) || weight < 10 || weight > 300) {
    showError("Салмақты дұрыс енгіз: 10–300 кг аралығы.");
    return;
  }

  const bmi = calcBmi(height, weight);
  if (!Number.isFinite(bmi) || bmi <= 0) {
    showError("Есептеу мүмкін болмады. Мәліметтерді қайта тексер.");
    return;
  }

  const category = getCategory(bmi);
  const advice = randomFrom(ADVICES[category]);

  showResult({ bmi, category, advice });
});

resetBtn.addEventListener("click", () => {
  resetAll();
});

// Бір рет ашқанда таза күй
resetAll();
