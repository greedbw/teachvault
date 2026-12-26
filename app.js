const resources = [
 {id:1,title:"Standard 5 Mathematics End of Term 2",subject:"Mathematics",level:"Primary",grade:"Standard 5",type:"Examination",year:"2026",term:"Term 2",format:"PDF",uploader:"Community contributor",date:"18 Dec 2026",downloads:128},
 {id:2,title:"Standard 6 English Language Test",subject:"English",level:"Primary",grade:"Standard 6",type:"Test",year:"2025",term:"Term 1",format:"DOCX",uploader:"Community contributor",date:"12 Dec 2026",downloads:86},
 {id:3,title:"Form 2 Integrated Science Memorandum",subject:"Science",level:"Junior Secondary",grade:"Form 2",type:"Memorandum",year:"2025",term:"Term 3",format:"PDF",uploader:"Community contributor",date:"09 Dec 2026",downloads:74},
 {id:4,title:"Standard 4 Setswana Puo Worksheet",subject:"Setswana",level:"Primary",grade:"Standard 4",type:"Worksheet",year:"2024",term:"Term 2",format:"PDF",uploader:"Community contributor",date:"02 Dec 2026",downloads:63},
 {id:5,title:"Form 5 Mathematics Mock Examination",subject:"Mathematics",level:"Senior Secondary",grade:"Form 5",type:"Examination",year:"2025",term:"Term 3",format:"PDF",uploader:"Community contributor",date:"27 Nov 2026",downloads:112},
 {id:6,title:"Standard 7 Social Studies Revision Paper",subject:"Social Studies",level:"Primary",grade:"Standard 7",type:"Test",year:"2023",term:"Term 2",format:"JPG",uploader:"Community contributor",date:"21 Nov 2026",downloads:51}
];
let selectedResource=null;
const $=id=>document.getElementById(id);
const grid=$("resourceGrid"), uploadDialog=$("uploadDialog"), loginDialog=$("loginDialog"), detailDialog=$("detailDialog");
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2800)}
function fileIcon(format){return format==="DOCX"?"📝":format==="JPG"?"🖼️":"📄"}
function render(){
 const q=$("searchInput").value.toLowerCase().trim(),level=$("levelFilter").value,subject=$("subjectFilter").value,type=$("typeFilter").value,year=$("yearFilter").value;
 const filtered=resources.filter(r=>(!q||[r.title,r.subject,r.grade,r.type].join(" ").toLowerCase().includes(q))&&(!level||r.level===level)&&(!subject||r.subject===subject)&&(!type||r.type===type)&&(!year||r.year===year));
 $("resultCount").textContent=`${filtered.length} resource${filtered.length===1?"":"s"}`;
 $("emptyState").classList.toggle("hidden",filtered.length!==0);
 grid.innerHTML=filtered.map(r=>`<article class="resource-card" tabindex="0" role="button" aria-label="View ${r.title}" data-id="${r.id}">
  <div class="card-top"><div class="file-icon ${r.format==="DOCX"?"word":r.format==="JPG"?"image":""}">${fileIcon(r.format)}</div><span class="tag ${r.type==="Test"?"test":r.type==="Memorandum"?"memo":""}">${r.type}</span></div>
  <h3>${escapeHtml(r.title)}</h3><div class="card-sub">${r.subject} · ${r.grade}</div>
  <div class="meta-row"><span class="meta-pill">${r.year}</span><span class="meta-pill">${r.term}</span><span class="meta-pill">${r.format}</span></div>
  <div class="card-bottom"><span>Added ${r.date}</span><strong>View resource →</strong></div>
 </article>`).join("");
 grid.querySelectorAll(".resource-card").forEach(card=>{card.addEventListener("click",()=>showDetail(Number(card.dataset.id)));card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showDetail(Number(card.dataset.id))}})});
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showDetail(id){selectedResource=resources.find(r=>r.id===id);if(!selectedResource)return;$("detailTitle").textContent=selectedResource.title;$("detailBody").innerHTML=`<div class="detail-meta"><span>${selectedResource.subject}</span><span>${selectedResource.grade}</span><span>${selectedResource.year}</span><span>${selectedResource.format}</span></div><p class="detail-description">A community-shared ${selectedResource.type.toLowerCase()} resource for ${selectedResource.grade}. Uploaded by ${selectedResource.uploader}. This is sample listing data; the original document is not attached in this preview.</p>`;detailDialog.showModal()}
function openUpload(){uploadDialog.showModal()}
["searchInput","levelFilter","subjectFilter","typeFilter","yearFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",render));
$("clearFilters").onclick=()=>{["searchInput","levelFilter","subjectFilter","typeFilter","yearFilter"].forEach(id=>$(id).value="");render()};
["uploadTopBtn","heroUploadBtn","uploadLibraryBtn","contributeBtn"].forEach(id=>$(id).onclick=openUpload));
$("loginBtn").onclick=()=>loginDialog.showModal();
$("closeUpload").onclick=$("cancelUpload").onclick=()=>uploadDialog.close();
$("closeLogin").onclick=()=>loginDialog.close();
$("closeDetail").onclick=()=>detailDialog.close();
$("demoLogin").onclick=()=>{loginDialog.close();toast("Sign-in will be available when accounts are connected.")};
$("uploadForm").onsubmit=e=>{e.preventDefault();uploadDialog.close();toast("Upload form validated. Sign-in and publishing will be enabled in the next milestone.");};
$("downloadBtn").onclick=()=>toast("Sample resource only — real downloads are coming with file storage.");
$("reportBtn").onclick=()=>{detailDialog.close();toast("Reporting will be connected with community moderation.")};
render();
