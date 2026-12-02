// Calendario de Adviento de María. Una sorpresa por fecha y por navegador.
const surprises = [
  { emoji:"💌", title:"Una carta para ti", message:"Mi niña, gracias por estar en mi vida. Incluso en los días complicados, sigo eligiéndote a ti. Te quiero muchísimo.", photo:1 },
  { emoji:"🌹", title:"Una flor para ti", message:"Si pudiera, hoy te regalaría un ramo enorme. Como no puedo, te mando esta rosa y un beso de los que no se acaban.", photo:4 },
  { emoji:"📸", title:"Un recuerdo nuestro", message:"Qué bonito es tener recuerdos contigo. Y qué ganas de seguir llenando nuestra historia de momentos así.", photo:2 },
  { emoji:"😘", title:"Vale por muchos besos", message:"Canjeable por todos los besos que quieras. Sin límite y sin fecha de caducidad.", photo:3 },
  { emoji:"😂", title:"Un reto", message:"Hoy tienes que mandarme una foto haciendo tu cara más graciosa. Prometo no reírme… demasiado.", photo:5 },
  { emoji:"❤️", title:"Tres cosas que adoro de ti", message:"Tu forma de ser, cómo consigues alegrarme el día y esa manera tan tuya de hacer que todo sea especial.", photo:4 },
  { emoji:"🎶", title:"Nuestra Cancion ", message:"Te dedjo que esta cancion para que te cuerdes de ese beso que solo de pensarlo se me pone la piel de gallina", photo:1 },
  { emoji:"🫂", title:"Un abrazo pendiente", message:"Te debo el abrazo más largo del mundo. De esos en los que no hace falta decir nada.", photo:3 },
  { emoji:"🍿", title:"Plan de peli", message:"Vale por una tarde de película, manta, algo rico para picar y tú pegadita a mí.", photo:2 },
  { emoji:"💗", title:"Un recordatorio", message:"No tienes que tener un día perfecto para ser increíble. Para mí ya lo eres.", photo:5 },
  { emoji:"🌟", title:"Tu superpoder", message:"Tienes la capacidad de hacer especiales hasta los momentos más normales. Nunca dejes de ser tú.", photo:4 },
  { emoji:"💋", title:"Beso sorpresa", message:"Cierra los ojos un segundo e imagina que te doy un beso en la frente, otro en la nariz y otro enorme.", photo:1 },
  { emoji:"📝", title:"Una promesa", message:"Prometo seguir aprendiendo, cuidando lo nuestro y buscando motivos para verte sonreír.", photo:3 },
  { emoji:"🐻", title:"Día de mimos", message:"Hoy te corresponden mimos extra. Puedes reclamar todos los que quieras.", photo:5 },
  { emoji:"🌈", title:"Un deseo", message:"Deseo que nos queden muchísimos días de risas, aventuras, abrazos y recuerdos juntos.", photo:2 },
  { emoji:"🍫", title:"Vale", message:"Vale por una cena romantica. Tú eliges y yo invito a la cena.", photo:4 },
  { emoji:"💞", title:"Lo que quiero", message:"Quiero seguir conociéndote, crecer contigo y compartir tanto los días buenos como los no tan buenos.", photo:1 },
  { emoji:"🎁", title:"Un regalo invisible", message:"Te regalo un día sin prisas: tiempo juntos, tranquilidad y toda mi atención.", photo:5 },
  { emoji:"🥰", title:"Mi persona favorita", message:"Entre tanta gente, qué suerte haber coincidido contigo. Eres muy especial para mí.", photo:2 },
  { emoji:"📖", title:"Nuestro siguiente capítulo", message:"Todavía nos quedan sitios por conocer, planes por improvisar y miles de historias que escribir.", photo:3 },
  { emoji:"🧸", title:"Vale por una noche de abrazos", message:"Una noche de estar juntitos, hablar de cualquier tontería y quedarnos dormidos abrazados.", photo:4 },
  { emoji:"💐", title:"Gracias", message:"Gracias por tus detalles, por tus sonrisas y por todos esos pequeños gestos que quizá no sabes cuánto significan para mí.", photo:5 },
  { emoji:"✨", title:"Pide un deseo", message:"Pide un deseo para nosotros. Yo ya tengo el mío: que sigamos sumando momentos juntos.", photo:1 },
  { emoji:"❤️", title:"Feliz Navidad, mi gorda", message:"Mi vida, este calendario termina, pero mis ganas de hacerte feliz no. Te Amo muchisimo y el ultimo dia de regalo tienes un vale infinito de masajes con final feliz ajajajajajjaja.", photo:3 }
];

const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const today = new Date();
const isDecember = today.getMonth() === 11;
const todayKey = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
const dayNumber = isDecember ? today.getDate() : 0;
const STORAGE_KEY = "calendarioMaria_adviento_v3";

function readProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { openedDays: [], lastOpenedDate: "" }; }
  catch { return { openedDays: [], lastOpenedDate: "" }; }
}
let progress = readProgress();


function showModal(emoji, title, message, photoPath = "", soundcloud = false) {
  document.getElementById("modal-emoji").textContent = emoji;
  document.getElementById("modal-day").textContent = title;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-message").textContent = message;
  const photo = document.getElementById("modal-photo");
  if (photoPath) { photo.src = photoPath; photo.classList.add("visible"); }
  else { photo.classList.remove("visible"); }

  const player = document.getElementById("soundcloud-player");
  const frame = document.getElementById("soundcloud-frame");
  if (soundcloud) {
    const trackUrl = encodeURIComponent("https://soundcloud.com/markitusi/true-love");
    frame.src = `https://w.soundcloud.com/player/?url=${trackUrl}&color=%23b94d70&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true`;
    player.classList.add("visible");
  } else {
    frame.src = "about:blank";
    player.classList.remove("visible");
  }
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
document.getElementById("close-modal").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target.dataset.close) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

const unlockedThrough = isDecember ? Math.min(dayNumber, 24) : 0;

if (!isDecember) {
  document.getElementById("date-message").textContent =
    "Las sorpresas se desbloquean del 1 al 24 de diciembre. ❤️";
} else if (dayNumber > 24) {
  document.getElementById("date-message").textContent =
    "¡Ya están desbloqueadas todas las sorpresas! Puedes descubrir una cada día. ❤️";
} else {
  document.getElementById("date-message").textContent =
    `Hoy es ${dayNumber} de diciembre: puedes abrir cualquier sorpresa desbloqueada que aún tengas pendiente, pero solo una al día. 💗`;
}

function renderCalendar() {
  [...calendar.children].forEach((button, index) => {
    const number = index + 1;
    const opened = progress.openedDays.includes(number);
    const unlocked = number <= unlockedThrough;
    const alreadyOpenedToday = progress.lastOpenedDate === todayKey;

    button.className = "day";
    button.disabled = true;

    if (opened) {
      // Las sorpresas ya descubiertas se pueden volver a consultar cualquier día.
      button.classList.add("opened");
      button.disabled = false;
      button.querySelector(".status").textContent = "Volver a abrir ♥";
    } else if (!unlocked) {
      button.classList.add("locked");
      button.querySelector(".status").textContent = "Espera a tu día 🔒";
    } else if (alreadyOpenedToday) {
      button.classList.add("locked");
      button.querySelector(".status").textContent = "Vuelve mañana 🔒";
    } else {
      button.classList.add("available");
      button.disabled = false;
      button.querySelector(".status").textContent =
        number === dayNumber ? "Sorpresa de hoy ✨" : "Ya desbloqueado 💗";
    }
  });
}

surprises.forEach((surprise, index) => {
  const number = index + 1;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "day";
  button.innerHTML = `<span class="num">${String(number).padStart(2,"0")}</span><span class="status"></span>`;

  button.addEventListener("click", () => {
    // Comprueba de nuevo el progreso para impedir abrir dos sorpresas el mismo día.
    progress = readProgress();
    const isUnlocked = isDecember && number <= unlockedThrough;
    const wasOpenedBefore = progress.openedDays.includes(number);

    if (!isUnlocked) {
      renderCalendar();
      return;
    }

    // Si ya se había descubierto, se puede volver a abrir sin gastar la sorpresa del día.
    if (!wasOpenedBefore) {
      if (progress.lastOpenedDate === todayKey) {
        showModal("🔒", "¡Una sorpresa nueva al día!", "Hoy ya has descubierto una sorpresa nueva. Puedes volver a mirar las anteriores, y mañana tendrás otra disponible. ❤️");
        renderCalendar();
        return;
      }

      progress.openedDays.push(number);
      progress.lastOpenedDate = todayKey;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      renderCalendar();
    }

    showModal(
      surprise.emoji,
      `DÍA ${number} · ${surprise.title}`,
      surprise.message,
      `fotos/foto${surprise.photo}.webp`,
      number === 9
    );
  });

  calendar.appendChild(button);
});

renderCalendar();
