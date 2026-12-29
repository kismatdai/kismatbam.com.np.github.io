(() => {
const $=(s,scope=document)=>scope.querySelector(s),$$=(s,scope=document)=>[...scope.querySelectorAll(s)];
$("#year").textContent=new Date().getFullYear();
const nav=$("#navlinks"),toggle=$("#navToggle");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
$$("a",nav).forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduceMotion&&"IntersectionObserver"in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in");observer.unobserve(entry.target);}}),{threshold:.12});
 $$(".reveal").forEach(el=>observer.observe(el));
}else $$(".reveal").forEach(el=>el.classList.add("in"));
const hero=$("#heroImage");let scheduled=false;
if(!reduceMotion&&hero){window.addEventListener("scroll",()=>{if(!scheduled){requestAnimationFrame(()=>{hero.style.transform=`translate3d(0,${window.scrollY*.12}px,0) scale(1.07)`;scheduled=false;});scheduled=true;}},{passive:true});}
$$(".filter").forEach(button=>button.addEventListener("click",()=>{$$(".filter").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-pressed","false");});button.classList.add("active");button.setAttribute("aria-pressed","true");$$(".project").forEach(card=>card.hidden=button.dataset.filter!=="all"&&card.dataset.category!==button.dataset.filter);}));
const lightbox=$("#lightbox"),lightboxImage=$("#lightboxImage");
$$("[data-lightbox]").forEach(button=>button.addEventListener("click",()=>{const img=$("img",button);lightboxImage.src=img.src;lightboxImage.alt=img.alt;lightbox.classList.add("open");$("#closeLightbox").focus();}));
function closeLightbox(){lightbox.classList.remove("open");lightboxImage.src="";}
$("#closeLightbox").addEventListener("click",closeLightbox);lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox();});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox();});
const quotes=["“Great coffee is not an accident. It is the result of curiosity, patience and a thousand small decisions.”","“Every bean carries a story. The craft is learning how to bring that story into the cup.”","“The best way to understand coffee is to keep asking better questions.”"];let quoteIndex=0;
function renderQuote(){ $("#quoteText").textContent=quotes[quoteIndex]; }
$("#quoteNext")?.addEventListener("click",()=>{quoteIndex=(quoteIndex+1)%quotes.length;renderQuote();});
$("#quotePrev")?.addEventListener("click",()=>{quoteIndex=(quoteIndex+quotes.length-1)%quotes.length;renderQuote();});
if(SITE.cv)$$("[data-cv]").forEach(a=>{a.href=SITE.cv;a.download="";a.textContent="Download CV";});
if($("#feed"))SITE.posts.forEach(u=>{const f=document.createElement("iframe");f.src=u.split("?")[0].replace(/\/?$/,"/")+"embed";f.title="Instagram post";f.loading="lazy";$("#feed").append(f);});
const form=$("#contactForm");
if(form){const type=new URLSearchParams(location.search).get("type");if(type)$("#subject").value=type+" enquiry";
form.addEventListener("submit",async e=>{e.preventDefault();const d=new FormData(form),say=t=>$("#formStatus").textContent=t;
if(SITE.formEndpoint){try{const r=await fetch(SITE.formEndpoint,{method:"POST",body:d,headers:{Accept:"application/json"}});if(!r.ok)throw 0;form.reset();say("Enquiry sent.");}catch{say("The enquiry was not sent. Please try again or email "+SITE.email+".");}return;}
say("Opening your email app. Review the message and press send.");
location.href=`mailto:${SITE.email}?subject=${encodeURIComponent(d.get("subject")||"Website enquiry")}&body=${encodeURIComponent("Name: "+d.get("name")+"\nEmail: "+d.get("email")+"\n\n"+d.get("message"))}`;});}
})();
