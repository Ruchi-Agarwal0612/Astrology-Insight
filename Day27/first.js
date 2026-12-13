const zodiacSigns = [
  { name: "Capricorn", symbol: "♑", element: "Earth", start: [12, 22], end: [1, 19] },
  { name: "Aquarius", symbol: "♒", element: "Air", start: [1, 20], end: [2, 18] },
  { name: "Pisces", symbol: "♓", element: "Water", start: [2, 19], end: [3, 20] },
  { name: "Aries", symbol: "♈", element: "Fire", start: [3, 21], end: [4, 19] },
  { name: "Taurus", symbol: "♉", element: "Earth", start: [4, 20], end: [5, 20] },
  { name: "Gemini", symbol: "♊", element: "Air", start: [5, 21], end: [6, 20] },
  { name: "Cancer", symbol: "♋", element: "Water", start: [6, 21], end: [7, 22] },
  { name: "Leo", symbol: "♌", element: "Fire", start: [7, 23], end: [8, 22] },
  { name: "Virgo", symbol: "♍", element: "Earth", start: [8, 23], end: [9, 22] },
  { name: "Libra", symbol: "♎", element: "Air", start: [9, 23], end: [10, 22] },
  { name: "Scorpio", symbol: "♏", element: "Water", start: [10, 23], end: [11, 21] },
  { name: "Sagittarius", symbol: "♐", element: "Fire", start: [11, 22], end: [12, 21] }
];

const compliments = [
  "You have a natural magnetism that draws good energy wherever you go.",
  "Your resilience and quiet determination turn tough obstacles into stepping stones.",
  "People genuinely appreciate your loyalty and grounded perspective.",
  "Your creativity shines brightest when you trust your own instincts.",
  "You bring calm clarity to situations where others feel overwhelmed.",
  "Your curiosity and sharp mind open doors others never even notice."
];

const victimCardCompliments = [
  "You always put others first, even when no one notices the extra effort you give.",
  "You carry responsibilities silently without ever asking for credit.",
  "Even when things feel unfair, you keep showing up with kindness.",
  "You forgive easily, though people rarely realize how deeply you feel things."
];

const recommendations = [
  "Focus on finishing one meaningful task today instead of juggling five at once.",
  "Take a short evening walk without your phone to reset your mental clarity.",
  "Reach out to someone you haven't spoken to in a while—a great conversation awaits.",
  "Write down your top three goals for this week and tackle the hardest one first.",
  "Stay hydrated and protect your sleep schedule tonight for peak focus tomorrow."
];

const predictions = [
  "An unexpected opportunity or positive message will arrive within the next few days.",
  "A project you've been patiently building is about to show clear momentum.",
  "Financial or academic clarity is on the horizon—stay consistent with your routine.",
  "Someone close to you will seek your advice and value your honest insight.",
  "A small risk taken with confidence will lead to a rewarding outcome soon."
];

const luckyColors = ["Royal Blue", "Emerald Green", "Golden Amber", "Crimson Red", "Cosmic Purple", "Teal", "Silver"];

function getZodiacSign(day, month) {
  for (const sign of zodiacSigns) {
    const [startM, startD] = sign.start;
    const [endM, endD] = sign.end;

    if (startM === 12 && endM === 1) {
      if ((month === 12 && day >= startD) || (month === 1 && day <= endD)) {
        return sign;
      }
    } else if (
      (month === startM && day >= startD) ||
      (month === endM && day <= endD)
    ) {
      return sign;
    }
  }
  return zodiacSigns[0];
}

function isValidCalendarDate(day, month, year) {
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

const form = document.getElementById("astroForm");
const resultEl = document.getElementById("result");
const resetBtn = document.getElementById("reset-btn");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const surname = document.getElementById("surname").value.trim();
  const day = Number(document.getElementById("day").value);
  const month = Number(document.getElementById("month").value);
  const year = Number(document.getElementById("year").value);

  resultEl.classList.remove("hidden", "error");

  if (!isValidCalendarDate(day, month, year)) {
    resultEl.classList.add("error");
    resultEl.textContent = "Please enter a valid calendar date (e.g. Feb 30 does not exist).";
    return;
  }

  const zodiac = getZodiacSign(day, month);

  // Deterministic index formulas based on user details
  const firstMessage = compliments[(day - 1) % compliments.length];
  const secondMessage = victimCardCompliments[year % victimCardCompliments.length];
  const thirdMessage = recommendations[(day * month) % recommendations.length];
  const fourthMessage = predictions[(name.length * surname.length + day) % predictions.length];
  const luckyNumber = ((day + month + year) % 9) + 1;
  const luckyColor = luckyColors[(month + name.length) % luckyColors.length];

  resultEl.innerHTML = `
    <div class="result-header">
      <span class="zodiac-title">${zodiac.symbol} ${zodiac.name}</span>
      <span class="element-tag">${zodiac.element} Sign</span>
    </div>
    <p>Hello <strong>${name} ${surname}</strong>! ${firstMessage} ${secondMessage}</p>
    <p><strong>Daily Guidance:</strong> ${thirdMessage}</p>
    <p><strong>Future Outlook:</strong> ${fourthMessage}</p>
    <p><strong>Lucky Number:</strong> ${luckyNumber} &nbsp;|&nbsp; <strong>Lucky Color:</strong> ${luckyColor}</p>
  `;
});

resetBtn.addEventListener("click", () => {
  form.reset();
  resultEl.classList.add("hidden");
  resultEl.classList.remove("error");
  resultEl.innerHTML = "";
});
