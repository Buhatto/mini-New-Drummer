function startCountdown() {
  const el = document.getElementById("countdown");
  if (!el) return;

  let time = 3600 * 5;

  const update = () => {
    if (time < 0) return clearInterval(timerId);

    let h = Math.floor(time / 3600)
      .toString()
      .padStart(2, "0");
    let m = Math.floor((time % 3600) / 60)
      .toString()
      .padStart(2, "0");
    let s = (time % 60).toString().padStart(2, "0");

    el.textContent = `${h}:${m}:${s}`;
    time--;
  };

  update();
  const timerId = setInterval(update, 1000);
}

document.addEventListener("DOMContentLoaded", startCountdown);

const drumForm = document.getElementById("drumForm");

if (drumForm) {
  drumForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const levelSelect = document.getElementById("level");
    if (!levelSelect || !levelSelect.value) return false;

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    console.log(
      `Новая заявка: Имя: ${name}, Email: ${email}, Опыт: ${levelSelect.value}`,
    );

    openSuccessModal();
    drumForm.reset();
  });
}

function openSuccessModal() {
  const successModal = document.getElementById("successModal");
  if (successModal) {
    successModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeSuccessModal() {
  const successModal = document.getElementById("successModal");
  if (successModal) {
    successModal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function showInfo(element) {
  const infoBox = document.getElementById("kit-info-box");
  const title = document.getElementById("info-title");
  const text = document.getElementById("info-text");

  if (!infoBox) return;

  const data = {
    snare: {
      title: "Малый барабан (Snare Drum)",
      desc: "Основной рабочий барабан. На нем играются акценты на 2 и 4 доли в рок-музыке. Обладает резким, пробивающим звучанием благодаря металлической пружине снизу.",
    },
    bass: {
      title: "Бас-бочка (Bass Drum)",
      desc: "Управляется правой ногой при помощи педали (или обеими ногами, если используется кардан). Отвечает за тяжелый сильный удар на 1 и 3 доли, синхронизируется с бас-гитарой.",
    },
    hihat: {
      title: "Хай-хэт (Hi-Hat)",
      desc: "Пара тарелок на стойке с педалью под левую ногу. Позволяет изменять звук от короткого «шепчущего» (в закрытом состоянии) до громкого «грязного» (в открытом).",
    },
    toms: {
      title: "Том-томы (Tom-Toms)",
      desc: "Обычно это два подвесных тома (высокий и средний) и один напольный (низкий). Используются для заполнений, брейков, соло и экспрессивных переходов между частями трека.",
    },
    cymbals: {
      title: "Тарелки Crash & Ride",
      desc: "Краш (Crash) выдает мощный взрывной звук для отметки начала musical квадрата. Райд (Ride) имеет звонкий, пингующий звук для ведения длительных ритмических партий.",
    },
  };

  if (data[element]) {
    title.textContent = data[element].title;
    text.textContent = data[element].desc;
    infoBox.style.display = "block";
    infoBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function toggleFaq(element) {
  const answer = element.nextElementSibling;
  const span = element.querySelector("span");

  if (answer.style.maxHeight && answer.style.maxHeight !== "0px") {
    answer.style.maxHeight = "0px";
    answer.style.padding = "0 20px";
    span.textContent = "+";
  } else {
    answer.style.maxHeight = answer.scrollHeight + "px";
    answer.style.padding = "15px 20px";
    span.textContent = "−";
  }
}

function openModal() {
  const modal = document.getElementById("bonusModal");
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeModal() {
  const modal = document.getElementById("bonusModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

window.addEventListener("click", function (event) {
  const successModal = document.getElementById("successModal");
  const bonusModal = document.getElementById("bonusModal");

  if (event.target === successModal) closeSuccessModal();
  if (event.target === bonusModal) closeModal();
});
