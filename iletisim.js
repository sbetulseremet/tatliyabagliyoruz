/* =========================================================
   İletişim Sayfası - JavaScript

   11. hafta konuları: fonksiyon, parametre, return, if/else
   Formdaki bilgileri kontrol ediyoruz. Hata yoksa
   ekrana teşekkür mesajı yazıyoruz.
   ========================================================= */

// Formu ve formun içindeki elemanları id ile buluyoruz.
let form = document.getElementById("iletisimForm");
let ad = document.getElementById("ad");
let eposta = document.getElementById("eposta");
let mesaj = document.getElementById("mesaj");
let mesajSonuc = document.getElementById("mesajSonuc");
let gonderDugmesi = document.getElementById("gonderDugmesi");

// Parametre olarak aldığı adı kullanan ve geriye yazı döndüren fonksiyon.
function tesekkurMesaji(adSoyad) {
  return "Teşekkürler " + adSoyad + "! Mesajın bana ulaştı.";
}

// "Mesajı gönder" düğmesine basılınca çalışan fonksiyon.
function formuGonder() {
  // Kutulardaki yazıları alıp baştaki ve sondaki boşlukları siliyoruz.
  let adDegeri = ad.value.trim();
  let epostaDegeri = eposta.value.trim();
  let mesajDegeri = mesaj.value.trim();

  // Sırayla kontrolleri yapıyoruz.
  if (adDegeri.length < 3) {
    mesajSonuc.textContent = "Lütfen adını en az 3 harfle yaz.";
    mesajSonuc.className = "sonuc hata";
  } else if (epostaDegeri.indexOf("@") === -1) {
    mesajSonuc.textContent = "Geçerli bir e-posta adresi yaz (içinde @ işareti olsun).";
    mesajSonuc.className = "sonuc hata";
  } else if (mesajDegeri.length < 10) {
    mesajSonuc.textContent = "Mesajın en az 10 karakter olsun.";
    mesajSonuc.className = "sonuc hata";
  } else {
    // Hata yoksa teşekkür mesajını gösterip formu temizliyoruz.
    mesajSonuc.textContent = tesekkurMesaji(adDegeri);
    mesajSonuc.className = "sonuc basarili";
    form.reset();
  }
}

// Düğmeye tıklama olayını bağlıyoruz.
gonderDugmesi.onclick = formuGonder;
