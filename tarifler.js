let tatlilar = ["San Sebastian Cheesecake", "Brownie", "Sütlaç", "Sufle"];
let tatliListesi = document.getElementById("tatliListesi");
let yeniTatli = document.getElementById("yeniTatli");
let ekleDugmesi = document.getElementById("ekleDugmesi");

function listeyiYaz() {
  tatliListesi.innerHTML = "";

  for (let i = 0; i < tatlilar.length; i++) {
    tatliListesi.innerHTML += "<li>" + tatlilar[i] + "</li>";
  }
}


function tatliEkle() {
  let yeniAd = yeniTatli.value.trim();

  if (yeniAd === "") {
    alert("Lütfen bir tatlı adı yaz.");
    return;
  }

  tatlilar.push(yeniAd);

  yeniTatli.value = "";
  listeyiYaz();
}

ekleDugmesi.onclick = tatliEkle;
listeyiYaz();
