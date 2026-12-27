(()=>{"use strict";
const $=s=>document.querySelector(s);const cfg=window.ADAK_CONFIG||{};
const sample=[
{id:"gate-cs",title:"GATE Computer Science",category:"gate",kind:"paid",price:"Paid course",duration:"Structured program",lang:"Bengali / Hindi",desc:"Build strong fundamentals across the GATE CS syllabus with concept lessons and practice.",subjects:["Engineering Mathematics","Discrete Mathematics","Digital Logic","COA","Programming & Data Structures","Algorithms","TOC","Compiler Design","Operating Systems","DBMS","Computer Networks","General Aptitude"]},
{id:"class11-cs",title:"Class 11–12 Computer Science",category:"school",kind:"paid",price:"Paid course",duration:"Academic course",lang:"Bengali / Hindi",desc:"Understand programming and computer science concepts step by step, aligned to your selected board.",subjects:["Programming Fundamentals","Python","Data Structures","Computer Systems","Database Concepts"]},
{id:"class11-ca",title:"Class 11–12 Computer Applications",category:"school",kind:"paid",price:"Paid course",duration:"Academic course",lang:"Bengali / Hindi",desc:"Learn computer applications, practical skills and core concepts with guided lessons.",subjects:["Computer Fundamentals","Office Tools","Programming","Internet & Web","Practical Work"]},
{id:"class11-math",title:"Class 11–12 Mathematics",category:"school",kind:"paid",price:"Paid course",duration:"Academic course",lang:"Bengali / Hindi",desc:"Develop mathematical understanding through clear explanations and regular practice.",subjects:["Algebra","Trigonometry","Coordinate Geometry","Calculus","Statistics & Probability"]},
{id:"gate-free",title:"GATE CS — Free Foundation Lessons",category:"gate",kind:"free",price:"Free",duration:"YouTube learning",lang:"Bengali / Hindi",desc:"Selected free foundation lessons and introductory concepts.",subjects:["Getting started","Core concepts"]}
];
const freeLessons=[{title:"Computer Science Foundations",desc:"Start with core computer science concepts.",url:"https://youtube.com/@adakeducation",tag:"GATE CS"},{title:"Python Programming Basics",desc:"Explore introductory Python lessons.",url:"https://youtube.com/@adakeducation",tag:"Programming"},{title:"Mathematics Practice",desc:"Build confidence with problem-solving.",url:"https://youtube.com/@adakeducation",tag:"Mathematics"}];
let filter="all";
try {
  const stored = JSON.parse(localStorage.getItem('adak_education_data_v1') || '{}');
  if (Array.isArray(stored.courses) && stored.courses.length) {
    const published = stored.courses.filter(c => c.is_published);
    if (published.length) {
      sample.splice(0, sample.length, ...published.map(c => ({
        id:c.id, title:c.title, category:c.title.toLowerCase().includes('gate')?'gate':'school',
        kind:c.course_type==='free'?'free':'paid', price:c.course_type==='free'?'Free':'Paid course',
        duration:'Course program', lang:(c.language||['Bengali','Hindi']).join(' / '),
        desc:c.description||'', subjects:c.syllabus||[]
      })));
    }
  }
} catch(e) {}
function toast(m){const t=$("#toast");if(t){t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3000)}}
function render(){const q=($("#courseSearch")?.value||"").toLowerCase();const list=sample.filter(c=>(filter==="all"||(filter==="paid"?c.kind==="paid":filter==="free"?c.kind==="free":c.category===filter))&&(c.title+c.desc).toLowerCase().includes(q));const grid=$("#courseGrid");if(!grid)return;grid.innerHTML=list.map(c=>`<article class="course-card"><div class="course-card-top"><span class="course-category">${c.category==="gate"?"GATE PREPARATION":"SCHOOL EDUCATION"}</span><span class="kind ${c.kind}">${c.kind==="free"?"FREE":"PAID COURSE"}</span></div><div class="course-symbol">${c.category==="gate"?"⌘":c.title.includes("Mathematics")?"∑":"▣"}</div><h3>${c.title}</h3><p>${c.desc}</p><div class="course-meta"><span>◉ ${c.lang}</span><span>◷ ${c.duration}</span></div><div class="course-bottom"><b>${c.price}</b><a class="text-link" href="courses.html">View details ↗</a></div></article>`).join("");}
function renderFree(){const g=$("#freeGrid");if(g)g.innerHTML=freeLessons.map((l,i)=>`<article class="free-card"><div class="free-card-icon">${["▶","⌘","∑"][i]}</div><span>${l.tag}</span><h3>${l.title}</h3><p>${l.desc}</p><a href="${l.url}" target="_blank" rel="noopener">Watch on YouTube ↗</a></article>`).join("");}
$("#courseFilters")?.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()});
$("#courseSearch")?.addEventListener("input",render);$("#year")&&($("#year").textContent=new Date().getFullYear());
$("#youtubeChannel")&&($("#youtubeChannel").href=cfg.YOUTUBE_CHANNEL_URL||"https://www.youtube.com/");
$("#mobileToggle")?.addEventListener("click",()=>$("#mainNav")?.classList.toggle("nav-open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav")?.classList.remove("nav-open")));
render();renderFree();window.addEventListener("adak:data-updated",()=>{try{const d=JSON.parse(localStorage.getItem("adak_education_data_v1")||"{}");if(Array.isArray(d.courses)&&d.courses.length){sample.splice(0,sample.length,...d.courses.filter(c=>c.is_published).map(c=>({id:c.id,title:c.title,category:(c.course_audience||"other")==="gate"?"gate":(c.course_audience||"other")==="school"?"school":"other",kind:c.course_type==="free"?"free":"paid",price:c.course_type==="free"?"Free":"Paid course",duration:"Course program",lang:(c.language||[]).join(" / "),desc:c.description||"",subjects:c.syllabus||[]})));}render();}catch(e){}});
})();
