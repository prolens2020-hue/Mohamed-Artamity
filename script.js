window.addEventListener("load",()=>{document.querySelector(".loader")?.classList.add("done");});
document.getElementById("year").textContent=new Date().getFullYear();
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".navigation");
toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{document.querySelector(".filter.active")?.classList.remove("active");button.classList.add("active");const filter=button.dataset.filter;document.querySelectorAll(".gallery-item").forEach(item=>item.classList.toggle("hidden",filter!=="all"&&item.dataset.category!==filter));}));
