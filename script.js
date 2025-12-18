/* =========================
   AUTH
========================= */
function login() {
  alert("Login successful!");
  window.location.href = "languages.html";
}

function register() {
  alert("Registration successful! Please login.");
  window.location.href = "index.html";
}

/* =========================
   LANGUAGE SELECT
========================= */
function startCourse(lang) {
  localStorage.setItem("selectedLanguage", lang);
  localStorage.setItem("lessonIndex", 0);
  window.location.href = "description.html";
}

/* =========================
   START LESSON
========================= */
function startLessons() {
  localStorage.setItem("lessonIndex", 0);
  window.location.href = "lesson.html";
}

/* =========================
   LESSON DATA (10 LINES EACH)
========================= */
const lessonData = {
  German: [
    {
      topic: "Basic Words",
      content: [
        "Hallo – Hello",
        "Danke – Thank you",
        "Bitte – Please",
        "Ja – Yes",
        "Nein – No",
        "Freund – Friend",
        "Familie – Family",
        "Wasser – Water",
        "Essen – Food",
        "Haus – House"
      ]
    },
    {
      topic: "Numbers",
      content: [
        "Eins – One",
        "Zwei – Two",
        "Drei – Three",
        "Vier – Four",
        "Fünf – Five",
        "Sechs – Six",
        "Sieben – Seven",
        "Acht – Eight",
        "Neun – Nine",
        "Zehn – Ten"
      ]
    },
    {
      topic: "Greetings",
      content: [
        "Guten Morgen – Good morning",
        "Guten Tag – Good day",
        "Guten Abend – Good evening",
        "Gute Nacht – Good night",
        "Wie geht es Ihnen? – How are you?",
        "Mir geht es gut – I am fine",
        "Bis bald – See you soon",
        "Willkommen – Welcome",
        "Auf Wiedersehen – Goodbye",
        "Tschüss – Bye"
      ]
    },
    {
      topic: "Sentences",
      content: [
        "Ich heiße Anna – My name is Anna",
        "Woher kommen Sie? – Where are you from?",
        "Ich komme aus Indien – I am from India",
        "Wie alt sind Sie? – How old are you?",
        "Ich bin Student – I am a student",
        "Ich lerne Deutsch – I am learning German",
        "Das ist gut – That is good",
        "Ich verstehe – I understand",
        "Ich verstehe nicht – I don’t understand",
        "Können Sie helfen? – Can you help?"
      ]
    },
    {
      topic: "Daily Use",
      content: [
        "Entschuldigung – Excuse me",
        "Kein Problem – No problem",
        "Wie viel kostet das? – How much is this?",
        "Ich brauche Hilfe – I need help",
        "Bitte warten – Please wait",
        "Gute Arbeit – Good job",
        "Alles klar – All clear",
        "Natürlich – Of course",
        "Vielleicht – Maybe",
        "Genau – Exactly"
      ]
    }
  ]
};

/* =========================
   PAGE LOAD
========================= */
document.addEventListener("DOMContentLoaded", () => {
  const lang = localStorage.getItem("selectedLanguage") || "German";
  const index = Number(localStorage.getItem("lessonIndex")) || 0;

  /* DESCRIPTION PAGE */
  if (document.getElementById("language-title")) {
    document.getElementById("language-title").innerText = lang;
    document.getElementById("language-description").innerText =
      `This course helps you learn ${lang} with structured lessons covering 
       basic words, numbers, greetings, sentences, and daily usage.`;
  }

  /* LESSON PAGE */
  if (document.getElementById("lesson-title")) {
    const lesson = lessonData[lang][index];

    document.getElementById("lesson-title").innerText =
      `Lesson ${index + 1}: ${lesson.topic}`;

    const body = document.getElementById("lesson-body");
    body.innerHTML = "";

    lesson.content.forEach(line => {
      const p = document.createElement("p");
      p.innerText = line;
      body.appendChild(p);
    });
  }

  /* LOAD REVIEWS */
  if (document.getElementById("reviews-list")) {
    const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    const container = document.getElementById("reviews-list");

    reviews.forEach(r => {
      const p = document.createElement("p");
      p.innerText = `⭐ ${r.rating} – ${r.text}`;
      container.appendChild(p);
    });
  }
});

/* =========================
   NAVIGATION
========================= */
function nextLesson() {
  let index = Number(localStorage.getItem("lessonIndex")) + 1;

  if (index >= 5) {
    window.location.href = "review.html";
  } else {
    localStorage.setItem("lessonIndex", index);
    location.reload();
  }
}

function prevLesson() {
  let index = Number(localStorage.getItem("lessonIndex"));

  if (index === 0) {
    window.location.href = "description.html";
  } else {
    localStorage.setItem("lessonIndex", index - 1);
    location.reload();
  }
}

/* =========================
   REVIEW SUBMIT
========================= */
function submitReview() {
  const text = document.getElementById("review-text").value;
  const rating = document.getElementById("review-rating").value;

  if (text.trim() === "") {
    alert("Please write a review");
    return;
  }

  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  reviews.push({ text, rating });

  localStorage.setItem("reviews", JSON.stringify(reviews));

  alert("Thank you for your review!");

  document.getElementById("review-text").value = "";
  location.reload();
}
