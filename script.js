/* =========================================================
   Tatlıya Bağlıyoruz - Tema Düğmesi

   Bu dosya bütün sayfalarda çalışıyor.
   "Tema değiştir" düğmesine basınca body etiketine
   "koyu" class'ı ekleniyor ya da siliniyor.
   Renkler style.css içindeki .koyu kurallarından geliyor.
   ========================================================= */

// Düğmeyi id ile buluyoruz.
let temaDugmesi = document.getElementById("temaDugmesi");

// Düğmeye tıklanınca çalışacak fonksiyon.
function temayiDegistir() {
  // classList.toggle: class yoksa ekler, varsa siler.
  document.body.classList.toggle("koyu");
}

// Düğmeye tıklama olayını fonksiyonumuza bağlıyoruz.
temaDugmesi.onclick = temayiDegistir;
