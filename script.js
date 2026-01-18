const btn = document.getElementById("kisa");
const input = document.getElementById("original-link");
const shortLinkText = document.getElementById("short-link");
const kisaltilanlarDiv = document.getElementById("kisaltilanlar");

let kisaltilanlar = JSON.parse(localStorage.getItem("kisaltilanlar")) || [];
function shortLink(url) {
  return fetch(`https://is.gd/create.php?format=json&url=${encodeURIComponent(url)}`)
    .then(res => res.json())
    .then(data => data.shorturl);
}
btn.addEventListener("click", () => {
  const url = input.value;

  shortLink(url)
    .then((shortLink) => {
      if (shortLink) {
        kisaltilanlar.push({ originalLink: url, shortLink: shortLink });
        localStorage.setItem("kisaltilanlar", JSON.stringify(kisaltilanlar));
        showKisaltilanlar();
        input.value = "";
      } else {
        alert("Link kısaltma işlemi başarısız oldu. Lütfen geçerli bir link giriniz.");
      }
    })
    .catch((err) => {
      console.log("Hata oluştu:", err);
      alert("Link kısaltma işlemi başarısız oldu. Lütfen geçerli bir link giriniz.");
    });
});


function showKisaltilanlar (){
    kisaltilanlarDiv.innerHTML = "";
    kisaltilanlar.forEach((link, index) => {
    const linkDiv = document.createElement("div");
    linkDiv.classList.add("kisaltilan-link"); 
    linkDiv.innerHTML = `
      <p class="link-text"><a href="${link.shortLink}" target="_blank">${link.shortLink}</a></p>
      <i class="fas fa-copy icon" title="Kopyala" onclick="copyLink(${index})"></i>
      <i class="fas fa-trash-alt icon" title="Sil" onclick="deleteLink(${index})"></i>
    `;

    kisaltilanlarDiv.appendChild(linkDiv);
  });
  kisaltilanlarDiv.style.opacity = 1;
}

function copyLink(index){
   const shortLink = kisaltilanlar[index].shortLink; 
   navigator.clipboard
   .writeText(shortLink)
   .then(() => {
    alert("Link kopyalandı:" + shortLink);

   })
   .catch((err) => {
    console.log("Kopyalama hatası:", err);

   })
   }

function deleteLink(index){
    kisaltilanlar.splice(index, 1);
    localStorage.setItem('kisaltilanlar',JSON.stringify (kisaltilanlar));
    showKisaltilanlar();
   }

document.addEventListener("DOMContentLoaded", () => {
  showKisaltilanlar();
});
