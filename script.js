// Phone number yahan likhein, jaise "+919876543210"
const PHONE = "+919810925832";
const root=document.documentElement, t=document.getElementById("theme");
const label=()=>t.textContent=root.classList.contains("dark")?"Light mode":"Dark mode";
t.onclick=()=>{root.classList.toggle("dark");try{localStorage.theme=root.classList.contains("dark")?"dark":"light"}catch(e){}label()};label();
const box=document.getElementById("phone");
if(box&&PHONE)box.innerHTML=`<h3>Phone</h3><p><a class="btn" href="tel:${PHONE}">Call ${PHONE}</a> <a class="btn alt" href="https://wa.me/${PHONE.replace(/\D/g,"")}">WhatsApp</a></p>`;
const f=document.getElementById("f");
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
location.href="mailto:bharat.agl@gmail.com?subject="+encodeURIComponent("Enquiry: "+d.get("s"))+"&body="+encodeURIComponent(`Name: ${d.get("n")}\nPhone: ${d.get("p")}\n\n${d.get("m")}`)};