let page=1,total=21;
const img=document.getElementById('page');
const counter=document.getElementById('counter');
function show(){
 const n=String(page).padStart(4,'0');
 img.src=`images/Ringkasan RDTR_page-${n}.jpg`;
 counter.textContent=`${page} / ${total}`;
}
document.getElementById('next').onclick=()=>{if(page<total){page++;show();}};
document.getElementById('prev').onclick=()=>{if(page>1){page--;show();}};
document.addEventListener('keydown',e=>{
 if(e.key==="ArrowRight")document.getElementById('next').click();
 if(e.key==="ArrowLeft")document.getElementById('prev').click();
});
