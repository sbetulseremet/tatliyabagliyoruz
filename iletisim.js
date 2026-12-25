let form = document.getElementById("iletisimForm");
let ad = document.getElementById("ad");
let eposta = document.getElementById("eposta");
let mesaj = document.getElementById("mesaj");
let mesajSonuc = document.getElementById("mesajSonuc");
let gonderDugmesi = document.getElementById("gonderDugmesi");


function tesekkurMesaji(adSoyad) {
  return "Teşekkürler " + adSoyad + "! Mesajın bana ulaştı.";
}


function formuGonder() {
  let adDegeri = ad.value.trim();
  let epostaDegeri = eposta.value.trim();
  let mesajDegeri = mesaj.value.trim();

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
    mesajSonuc.textContent = tesekkurMesaji(adDegeri);
    mesajSonuc.className = "sonuc basarili";
    form.reset();
  }
}

gonderDugmesi.onclick = formuGonder;
