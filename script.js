const sampleMasters = [
  {id:1,name:"Akmal Karimov",category:"Elektrik",emoji:"⚡",rating:"4.9",about:"Uy va ofis elektr ishlari. Tajriba: 8 yil.",price:"Kelishiladi",phone:"+998901112233"},
  {id:2,name:"Jasur Abdullayev",category:"Santexnik",emoji:"🚿",rating:"4.8",about:"Quvur, kran, unitaz va suv tizimlarini ta’mirlash.",price:"Kelishiladi",phone:"+998902223344"},
  {id:3,name:"Rustam Aliyev",category:"Remont",emoji:"🛠️",rating:"5.0",about:"Kvartira remonti, kafel va suvoq ishlari.",price:"Kelishiladi",phone:"+998903334455"},
  {id:4,name:"Sherzod Ismoilov",category:"Maishiy texnika",emoji:"🧊",rating:"4.7",about:"Kir yuvish mashinasi va muzlatkich ta’miri.",price:"Kelishiladi",phone:"+998904445566"},
  {id:5,name:"Bekzod Tursunov",category:"Mebel",emoji:"🪑",rating:"4.9",about:"Mebel yig‘ish, ta’mirlash va buyurtma asosida ish.",price:"Kelishiladi",phone:"+998905556677"},
  {id:6,name:"Dilshod Sobirov",category:"Elektrik",emoji:"💡",rating:"4.8",about:"Yoritish, rozetka va elektr simlarini o‘rnatish.",price:"Kelishiladi",phone:"+998906667788"}
];

const grid = document.getElementById("masterGrid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
let activeCategory = "Barchasi";
let query = "";

function getMasters(){
  const saved = JSON.parse(localStorage.getItem("usta24_masters") || "[]");
  return [...saved, ...sampleMasters];
}
function renderMasters(){
  const filtered = getMasters().filter(master => {
    const categoryMatch = activeCategory === "Barchasi" || master.category === activeCategory;
    const text = `${master.name} ${master.category} ${master.about}`.toLowerCase();
    return categoryMatch && text.includes(query.toLowerCase());
  });
  resultCount.textContent = `${filtered.length} ta usta`;
  grid.innerHTML = filtered.map(master => `
    <article class="master-card">
      <div class="master-top">
        <div class="avatar">${master.emoji || "👨‍🔧"}</div>
        <div><div class="master-name">${escapeHTML(master.name)}</div><div class="master-category">${escapeHTML(master.category)}</div></div>
        <div class="rating">★ ${master.rating || "Yangi"}</div>
      </div>
      <p class="master-about">${escapeHTML(master.about || "Xizmat haqida ma’lumot.")}</p>
      <div class="master-bottom">
        <div class="price">${escapeHTML(master.price || "Kelishiladi")}<small>Narx</small></div>
        <a class="call-link" href="tel:${escapeHTML(master.phone)}">☎ Qo‘ng‘iroq</a>
      </div>
    </article>`).join("");
  emptyState.classList.toggle("hidden", filtered.length !== 0);
}
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderMasters();
  });
});
document.getElementById("searchBtn").addEventListener("click", () => {
  query = searchInput.value.trim();
  renderMasters();
  document.getElementById("masters").scrollIntoView({behavior:"smooth"});
});
searchInput.addEventListener("keydown", event => {
  if(event.key === "Enter") document.getElementById("searchBtn").click();
});

const modal = document.getElementById("masterModal");
const openModal = () => { modal.classList.remove("hidden"); document.body.style.overflow = "hidden"; };
const closeModal = () => { modal.classList.add("hidden"); document.body.style.overflow = ""; };
document.getElementById("addMasterTop").addEventListener("click", openModal);
document.getElementById("addMasterBanner").addEventListener("click", openModal);
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if(event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if(event.key === "Escape") closeModal(); });

document.getElementById("masterForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const category = data.get("category");
  const master = {
    id: Date.now(),
    name: data.get("name").trim(),
    category: category === "Boshqa" ? "Boshqa" : category,
    phone: data.get("phone").trim(),
    about: data.get("about").trim() || "Yangi mutaxassis.",
    price: "Kelishiladi",
    emoji: category === "Elektrik" ? "⚡" : category === "Santexnik" ? "🚿" : "👨‍🔧",
    rating: "Yangi"
  };
  const saved = JSON.parse(localStorage.getItem("usta24_masters") || "[]");
  saved.unshift(master);
  localStorage.setItem("usta24_masters", JSON.stringify(saved));
  const message = document.getElementById("formMessage");
  message.textContent = "Rahmat! Ma’lumotlaringiz ushbu brauzerda saqlandi. Haqiqiy saytda administrator tasdiqlashi kerak bo‘ladi.";
  message.classList.remove("hidden");
  event.currentTarget.reset();
  renderMasters();
});
renderMasters();
