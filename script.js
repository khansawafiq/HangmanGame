const HANGMAN_PICS = [
`+---+
    |
    |
    |
=====`,

`+---+
O   |
    |
    |
=====`,

`+---+
O   |
|   |
    |
=====`,

`+---+
O   |
/|  |
    |
=====`,

`+---+
O   |
/|\\ |
    |
=====`,

`+---+
O   |
/|\\ |
/   |
=====`,

`+---+
O   |
/|\\ |
/ \\ |
=====`];

const KATA_TEMA = {
  buah: ["apel", "pisang", "semangka", "nanas", "durian", "pepaya", "stroberi", "mangga", "jeruk", "kiwi"],
  hewan: ["kucing", "anjing", "gajah", "harimau", "kangguru", "zebra", "ikan", "burung", "kelinci", "ular"],
  makanan: ["nasiuduk", "satepadang", "bakso", "rendang", "mieayam", "sotobetawi", "pempek", "tempegoreng", "ayamgoreng"]
};

let kataRahasia = "";
let hurufTebak = [];
let salah = 0;
let kesempatan = 6;

function pilihTema(tema) {
  document.getElementById("themeSelection").style.display = "none";
  document.getElementById("game").style.display = "block";
  document.getElementById("themeInfo").textContent = `Tema: ${tema.toUpperCase()}`;
  kataRahasia = KATA_TEMA[tema][Math.floor(Math.random() * KATA_TEMA[tema].length)];
  tampilkanGame();
}

function tampilkanGame() {
  const wordDisplay = kataRahasia.split("").map(h => hurufTebak.includes(h) ? h : "_").join(" ");
  document.getElementById("word").textContent = wordDisplay;
  document.getElementById("hangman").textContent = HANGMAN_PICS[salah];
  document.getElementById("letters").textContent = hurufTebak.join(", ") || "-";
  document.getElementById("lives").textContent = kesempatan - salah;
}

function tebakHuruf() {
  const input = document.getElementById("guessInput");
  const tebak = input.value.toLowerCase();
  const msg = document.getElementById("message");

  if (!tebak.match(/^[a-z]$/)) {
    msg.textContent = "Masukkan satu huruf aja!";
    input.value = "";
    return;
  }

  if (hurufTebak.includes(tebak)) {
    msg.textContent = "Huruf ini sudah kamu tebak!";
    input.value = "";
    return;
  }

  hurufTebak.push(tebak);

  if (!kataRahasia.includes(tebak)) {
    salah++;
    msg.textContent = "Salah! Jangan menyerah ya !!";
  } else {
    msg.textContent = "Betul! Kamu keren";
  }

  tampilkanGame();
  input.value = "";

  if (kataRahasia.split("").every(h => hurufTebak.includes(h))) {
    msg.textContent = "Selamat! Kamu menang!!!";
    document.getElementById("playAgain").style.display = "inline-block";
    document.getElementById("guessInput").disabled = true;
  }

  if (salah >= kesempatan) {
    msg.textContent = `Yah kalah... Kata: ${kataRahasia.toUpperCase()}`;
    document.getElementById("playAgain").style.display = "inline-block";
    document.getElementById("guessInput").disabled = true;
  }
}

function mainLagi() {
  location.reload();
}
