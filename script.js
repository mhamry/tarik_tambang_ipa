// ==================================================
// ELEMENT
// ==================================================

const gambar = document.querySelector(".bg img");

const start = document.querySelector(".startGame");
const countdown = document.querySelector(".countdown");

const container = document.querySelector(".container");

// ==================================================
// AUDIO
// ==================================================

const soundBenar = new Audio("sound/benar.mp3");
const soundSalah = new Audio("sound/salah.mp3");
const soundMenang = new Audio("sound/winner.mp3");

// ==================================================
// START GAME
// ==================================================

start.addEventListener("click", () => {
  countdown.style.display = "flex";

  start.style.display = "none";

  hitungMundur();
});

// ==================================================
// COUNTDOWN
// ==================================================

function hitungMundur() {
  let angka = 5;

  const countdownEl = document.querySelector(".text");

  const timer = setInterval(() => {
    countdownEl.innerHTML = angka;

    if (angka <= 0) {
      countdownEl.innerHTML = "GO!";
    }

    if (angka < 0) {
      clearInterval(timer);

      countdown.style.display = "none";

      container.style.display = "grid";
    }

    angka--;
  }, 1000);
}

// ==================================================
// POSISI GAMBAR
// ==================================================

let posisi = 0;

// ==================================================
// DATA PERTANYAAN
// ==================================================

const pertanyaanA = [
  {
    t: "Organ pertama yang berfungsi mencerna makanan adalah...",
    j: "mulut",
    p: ["mulut", "lambung", "usus halus", "usus besar"],
  },

  {
    t: "Organ yang berfungsi mengaduk dan mencerna makanan dengan bantuan asam lambung adalah...",
    j: "lambung",
    p: ["hati", "lambung", "pankreas", "kerongkongan"],
  },

  {
    t: "Sebagian besar proses penyerapan sari-sari makanan terjadi di...",
    j: "usus halus",
    p: ["mulut", "lambung", "usus halus", "usus besar"],
  },

  {
    t: "Organ terakhir dalam saluran pencernaan yang menjadi tempat keluarnya feses adalah...",
    j: "anus",
    p: ["lambung", "anus", "usus halus", "hati"],
  },

  {
    t: "Enzim amilase yang terdapat dalam air liur berfungsi untuk mencerna...",
    j: "karbohidrat",
    p: ["protein", "lemak", "karbohidrat", "vitamin"],
  },

  {
    t: "Enzim pepsin yang terdapat di lambung berfungsi untuk membantu mencerna...",
    j: "protein",
    p: ["lemak", "protein", "vitamin", "mineral"],
  },

  {
    t: "Enzim lipase berfungsi untuk mencerna...",
    j: "lemak",
    p: ["protein", "karbohidrat", "lemak", "vitamin"],
  },

  {
    t: "Enzim tripsin membantu proses pencernaan...",
    j: "protein",
    p: ["protein", "lemak", "vitamin", "mineral"],
  },

  {
    t: "Zat yang dihasilkan hati dan membantu pencernaan lemak adalah...",
    j: "empedu",
    p: ["air liur", "empedu", "asam lambung", "insulin"],
  },

  {
    t: "Nasi, kentang, jagung, dan roti merupakan makanan yang banyak mengandung...",
    j: "karbohidrat",
    p: ["protein", "lemak", "karbohidrat", "vitamin"],
  },

  {
    t: "Zat makanan yang berfungsi sebagai sumber energi utama bagi tubuh adalah...",
    j: "karbohidrat",
    p: ["protein", "karbohidrat", "mineral", "vitamin"],
  },

  {
    t: "Makanan yang banyak mengandung serat dapat membantu mencegah...",
    j: "sembelit",
    p: ["demam", "batuk", "sembelit", "flu"],
  },

  {
    t: "Kesulitan buang air besar disebut...",
    j: "sembelit",
    p: ["diare", "sembelit", "maag", "mual"],
  },

  {
    t: "Buang air besar secara terus-menerus dengan feses yang encer disebut...",
    j: "diare",
    p: ["sembelit", "diare", "maag", "radang"],
  },

  {
    t: "Proses menghancurkan makanan dengan gigi disebut...",
    j: "mengunyah",
    p: ["menelan", "mengunyah", "mencerna", "menyerap"],
  },

  {
    t: "Organ yang menghasilkan cairan empedu adalah...",
    j: "hati",
    p: ["lambung", "hati", "pankreas", "usus besar"],
  },

  {
    t: "Organ yang menghasilkan berbagai enzim pencernaan adalah...",
    j: "pankreas",
    p: ["hati", "lambung", "pankreas", "usus besar"],
  },

  {
    t: "Saluran yang menghubungkan mulut dengan lambung disebut...",
    j: "kerongkongan",
    p: ["usus halus", "kerongkongan", "usus besar", "anus"],
  },

  {
    t: "Gerakan meremas-remas yang mendorong makanan di dalam kerongkongan disebut gerak...",
    j: "peristaltik",
    p: ["peristaltik", "refleks", "rotasi", "emulsi"],
  },

  {
    t: "Organ yang berfungsi menyerap sebagian besar air dari sisa makanan adalah...",
    j: "usus besar",
    p: ["lambung", "usus halus", "usus besar", "pankreas"],
  },

  {
    t: "Bagian usus yang berfungsi menyerap sari-sari makanan adalah...",
    j: "usus halus",
    p: ["usus besar", "usus halus", "lambung", "anus"],
  },

  {
    t: "Asam yang terdapat di dalam lambung membantu membunuh...",
    j: "kuman",
    p: ["vitamin", "protein", "kuman", "mineral"],
  },

  {
    t: "Makanan yang mengandung banyak serat antara lain...",
    j: "sayuran",
    p: ["permen", "sayuran", "minyak", "gula"],
  },

  {
    t: "Kebiasaan yang baik untuk menjaga kesehatan gigi adalah...",
    j: "menggosok gigi",
    p: ["banyak makan permen", "jarang minum air", "menggosok gigi", "tidak sarapan"],
  },

  {
    t: "Urutan organ pencernaan setelah mulut adalah...",
    j: "kerongkongan",
    p: ["lambung", "usus halus", "kerongkongan", "usus besar"],
  },
];

// ==================================================
// DATA TIM B
// ==================================================

// Buat salinan agar soal Tim B dapat diacak secara berbeda

const pertanyaanB = pertanyaanA.map((soal) => ({
  t: soal.t,
  j: soal.j,
  p: [...soal.p],
}));

// ==================================================
// ACAK ARRAY
// ==================================================

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Acak soal

shuffle(pertanyaanA);
shuffle(pertanyaanB);

// ==================================================
// INDEX SOAL
// ==================================================

let indexA = 0;
let indexB = 0;

// ==================================================
// TAMPILKAN SOAL
// ==================================================

function tampilkanSoalA() {
  if (indexA >= pertanyaanA.length) {
    document.getElementById("pertanyaanA").textContent = "Pertanyaan Tim A habis!";

    document.getElementById("pilihanA").innerHTML = "";

    return;
  }

  const soal = pertanyaanA[indexA];

  document.getElementById("pertanyaanA").textContent = soal.t;

  buatPilihan("pilihanA", soal, "A");
}

function tampilkanSoalB() {
  if (indexB >= pertanyaanB.length) {
    document.getElementById("pertanyaanB").textContent = "Pertanyaan Tim B habis!";

    document.getElementById("pilihanB").innerHTML = "";

    return;
  }

  const soal = pertanyaanB[indexB];

  document.getElementById("pertanyaanB").textContent = soal.t;

  buatPilihan("pilihanB", soal, "B");
}

// ==================================================
// BUAT PILIHAN GANDA
// ==================================================

function buatPilihan(id, soal, tim) {
  const containerPilihan = document.getElementById(id);

  containerPilihan.innerHTML = "";

  // Salin pilihan agar array asli tidak berubah

  const pilihan = [...soal.p];

  // Acak pilihan

  shuffle(pilihan);

  pilihan.forEach((jawaban, index) => {
    const button = document.createElement("button");

    const huruf = String.fromCharCode(65 + index);

    button.textContent = `${huruf}. ${jawaban}`;

    button.addEventListener("click", () => {
      pilihJawaban(jawaban, soal.j, tim);
    });

    containerPilihan.appendChild(button);
  });
}

// ==================================================
// JAWABAN
// ==================================================

function pilihJawaban(jawaban, jawabanBenar, tim) {
  // Matikan semua tombol agar tidak bisa
  // diklik berkali-kali

  const semuaTombol = document.querySelectorAll(".pilihan button");

  semuaTombol.forEach((button) => {
    button.disabled = true;
  });

  // ==================================================
  // JAWABAN BENAR
  // ==================================================

  if (jawaban.toLowerCase().trim() === jawabanBenar.toLowerCase().trim()) {
    soundBenar.currentTime = 0;

    soundBenar.play();

    // Tim A bergerak ke kiri

    if (tim === "A") {
      posisi -= 2;

      gambar.style.transform = `translateX(${posisi}%)`;
    }

    // Tim B bergerak ke kanan

    if (tim === "B") {
      posisi += 2;

      gambar.style.transform = `translateX(${posisi}%)`;
    }
  }

  // ==================================================
  // JAWABAN SALAH
  // ==================================================
  else {
    soundSalah.currentTime = 0;

    soundSalah.play();
  }

  // Tunggu sebentar kemudian lanjut soal

  setTimeout(() => {
    if (tim === "A") {
      indexA++;

      tampilkanSoalA();
    }

    if (tim === "B") {
      indexB++;

      tampilkanSoalB();
    }

    cekPemenang();
  }, 1000);
}

// ==================================================
// CEK PEMENANG
// ==================================================

function cekPemenang() {
  const alertPemenangA = document.querySelector(".alert-pemenangA");

  const alertPemenangB = document.querySelector(".alert-pemenangB");

  const bg = document.querySelector(".bg");

  // ==================================================
  // TIM A MENANG
  // ==================================================

  if (posisi <= -14) {
    soundMenang.currentTime = 0;

    soundMenang.play();

    alertPemenangA.style.display = "block";

    bg.style.opacity = "0.1";

    // Nonaktifkan semua pilihan

    document.querySelectorAll(".pilihan button").forEach((button) => {
      button.disabled = true;
    });
  }

  // ==================================================
  // TIM B MENANG
  // ==================================================

  if (posisi >= 14) {
    soundMenang.currentTime = 0;

    soundMenang.play();

    alertPemenangB.style.display = "block";

    bg.style.opacity = "0.1";

    // Nonaktifkan semua pilihan

    document.querySelectorAll(".pilihan button").forEach((button) => {
      button.disabled = true;
    });
  }
}

// ==================================================
// MULAI TAMPILKAN SOAL
// ==================================================

tampilkanSoalA();

tampilkanSoalB();
