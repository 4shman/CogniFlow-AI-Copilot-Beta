const $=s=>document.querySelector(s);
window.DICT={
 en:{title:"CogniFlow Assistant",name:"CogniFlow",ph:"Ask about Ashman's work…",mic:"Speak",tts:"Read aloud",send:"Send",listening:"Listening…",note:"Prototype. Replies are rule-based and run in your browser, with no external AI service.",
  s1:"Who is Ashman?",s2:"What are his skills?",s3:"Show his projects",s4:"How can I contact him?",
  a_welcome:"Hi, I'm CogniFlow. Ask me about Ashman's background, skills, projects or how to reach him. You can type, or press Speak.",
  a_about:"Nur Muhammad Ashman is an Informatics student in Makassar who combines UI/UX design, front-end development, game programming and a network administration background.",
  a_skills:"Design in Figma and Photoshop. Development in HTML, CSS, JavaScript, Python and Lua. Systems work in networking, Windows and Linux fundamentals.",
  a_projects:"Six projects are on the portfolio: a storefront, this assistant, a trading dashboard, an infrastructure monitor, an asset library and a farming game.",
  a_exp:"Recent roles: Zone Business Operations at GoTo, Graphic Designer at MitraComm, plus ongoing UI/UX and independent game development work.",
  a_contact:"The fastest way is email: nurmuhammadashman@gmail.com. The portfolio also has a CV download.",
  a_time:"It is {t} in Makassar right now.",
  a_help:"Try asking about skills, projects, experience, contact details, or the current time in Makassar.",
  a_fallback:"I only know about Ashman's work. Try asking about his skills, projects, experience or contact details."},
 id:{title:"CogniFlow Assistant",name:"CogniFlow",ph:"Tanyakan tentang karya Ashman…",mic:"Bicara",tts:"Bacakan",send:"Kirim",listening:"Mendengarkan…",note:"Prototipe. Jawaban berbasis aturan dan berjalan di browser, tanpa layanan AI eksternal.",
  s1:"Siapa Ashman?",s2:"Apa saja keahliannya?",s3:"Tampilkan proyeknya",s4:"Bagaimana cara menghubunginya?",
  a_welcome:"Halo, saya CogniFlow. Tanyakan latar belakang, keahlian, proyek, atau cara menghubungi Ashman. Kamu bisa mengetik, atau tekan Bicara.",
  a_about:"Nur Muhammad Ashman adalah mahasiswa Informatika di Makassar yang memadukan desain UI/UX, pengembangan front-end, pemrograman game, dan latar belakang administrasi jaringan.",
  a_skills:"Desain dengan Figma dan Photoshop. Pengembangan dengan HTML, CSS, JavaScript, Python, dan Lua. Di bidang sistem: jaringan serta dasar Windows dan Linux.",
  a_projects:"Ada enam proyek di portofolio: toko online, asisten ini, dashboard trading, monitor infrastruktur, pustaka aset, dan game bertani.",
  a_exp:"Peran terbaru: Zone Business Operations di GoTo, Graphic Designer di MitraComm, serta pekerjaan UI/UX dan game developer independen yang masih berjalan.",
  a_contact:"Cara tercepat lewat email: nurmuhammadashman@gmail.com. Di portofolio juga ada tombol unduh CV.",
  a_time:"Sekarang pukul {t} di Makassar.",
  a_help:"Coba tanyakan soal keahlian, proyek, pengalaman, kontak, atau jam di Makassar saat ini.",
  a_fallback:"Saya hanya tahu tentang karya Ashman. Coba tanyakan keahlian, proyek, pengalaman, atau kontaknya."}
};
const KB=[["skills",["skill","keahlian","tech","teknologi","stack"]],["projects",["project","proyek","portfolio","portofolio","karya"]],["exp",["experience","pengalaman","career","karier","kerja","gojek","goto"]],["contact",["contact","kontak","email","hubungi","hire","rekrut"]],["time",["time","jam","waktu"]],["help",["help","bantuan","tolong"]],["about",["who","siapa","about","tentang","introduce","perkenalkan","kamu","you"]]];
const intent=t=>{t=t.toLowerCase();for(const[k,w]of KB)if(w.some(x=>t.includes(x)))return k;return"fallback"};
const th=$("#thread");let speak=false,started=false;
const say=t=>{if(!speak||!("speechSynthesis" in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=I.lang==="id"?"id-ID":"en-US";speechSynthesis.speak(u)};
function add(text,who,type){
 const d=document.createElement("div");d.className="msg "+who;th.appendChild(d);
 if(!type){d.textContent=text}else{const w=text.split(" ");let i=0;const iv=setInterval(()=>{d.textContent=w.slice(0,++i).join(" ");th.scrollTop=th.scrollHeight;if(i>=w.length){clearInterval(iv);say(text)}},35)}
 th.scrollTop=th.scrollHeight;
}
function send(text){
 text=text.trim();if(!text)return;add(text,"me");$("#in").value="";
 const k=intent(text);let r=I.t("a_"+k);
 if(k==="time")r=r.replace("{t}",new Intl.DateTimeFormat(I.lang==="id"?"id-ID":"en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Makassar"}).format(new Date()));
 setTimeout(()=>add(r,"ai",true),400);
}
$("#f").onsubmit=e=>{e.preventDefault();send($("#in").value)};
$("#sugg").onclick=e=>{const b=e.target.closest("button");if(b)send(b.textContent)};
$("#tts").onclick=e=>{speak=!speak;e.currentTarget.setAttribute("aria-pressed",speak);if(!speak&&"speechSynthesis" in window)speechSynthesis.cancel()};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR)$("#mic").hidden=true;else $("#mic").onclick=()=>{const r=new SR();r.lang=I.lang==="id"?"id-ID":"en-US";r.onstart=()=>$("#status").textContent=I.t("listening");r.onend=()=>$("#status").textContent="";r.onresult=e=>send(e.results[0][0].transcript);r.start()};
window.onLang=()=>{
 $("#sugg").innerHTML=["s1","s2","s3","s4"].map(k=>`<button class="s">${I.t(k)}</button>`).join("");
 if(!started){started=true;add(I.t("a_welcome"),"ai")}
};
