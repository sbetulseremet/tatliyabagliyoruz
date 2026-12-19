/* =========================================================
   Tarifler Sayfası - JavaScript

   10. hafta konuları: dizi, indeks, length, for döngüsü, push
   ========================================================= */

// Tarif isimlerini bir dizide tutuyoruz.
let tatlilar = ["San Sebastian Cheesecake", "Brownie", "Sütlaç", "Sufle"];

// Sayfadaki elemanları id ile buluyoruz.
let tatliListesi = document.getElementById("tatliListesi");
let yeniTatli = document.getElementById("yeniTatli");
let ekleDugmesi = document.getElementById("ekleDugmesi");

// Dizideki bütün tatlıları listeye yazan fonksiyon.
function listeyiYaz() {
  // Önce listeyi boşaltıyoruz ki aynı isimler iki kere yazılmasın.
  tatliListesi.innerHTML = "";

  // for döngüsü ile dizinin her elemanını geziyoruz.
  for (let i = 0; i < tatlilar.length; i++) {
    tatliListesi.innerHTML += "<li>" + tatlilar[i] + "</li>";
  }
}

// "Ekle" düğmesine basılınca çalışan fonksiyon.
function tatliEkle() {
  let yeniAd = yeniTatli.value.trim();

  // Girdi boşsa uyarı verip fonksiyondan çıkıyoruz.
  if (yeniAd === "") {
    alert("Lütfen bir tatlı adı yaz.");
    return;
  }

  // push ile dizinin sonuna yeni tatlıyı ekliyoruz.
  tatlilar.push(yeniAd);

  // Girdi kutusunu temizleyip listeyi tekrar yazdırıyoruz.
  yeniTatli.value = "";
  listeyiYaz();
}

// Düğmeye tıklama olayını bağlıyoruz.
ekleDugmesi.onclick = tatliEkle;

// Sayfa açılınca liste görünsün diye fonksiyonu bir kere çağırıyoruz.
listeyiYaz();
