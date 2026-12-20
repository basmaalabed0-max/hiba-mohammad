const $ = (id) => document.getElementById(id);
const toast = (message) => { const el=$("toast"); el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2400); };
document.querySelectorAll("[data-scroll]").forEach(btn=>btn.addEventListener("click",()=>document.querySelector(btn.dataset.scroll).scrollIntoView({behavior:"smooth"})));
$("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));

// Puzzle: drag words into the answer area; tap a word to add/remove it on touch screens.
const wordsArea=$("puzzleWords"), slots=$("puzzleSlots");
let chosen=[];
function renderSlots(){slots.innerHTML=""; if(!chosen.length){slots.innerHTML="<span>اسحب الكلمات هنا بالترتيب</span>";return;} chosen.forEach((word,i)=>{const b=document.createElement("button");b.textContent=word;b.title="اضغط لإزالة الكلمة";b.addEventListener("click",()=>{chosen.splice(i,1);renderSlots()});slots.appendChild(b)});}
wordsArea.querySelectorAll("button").forEach(btn=>{
  btn.addEventListener("click",()=>{const w=btn.dataset.word;if(chosen.includes(w))return;chosen.push(w);renderSlots()});
  btn.addEventListener("dragstart",e=>e.dataTransfer.setData("text/plain",btn.dataset.word));
});
slots.addEventListener("dragover",e=>e.preventDefault());
slots.addEventListener("drop",e=>{e.preventDefault();const w=e.dataTransfer.getData("text/plain");if(w&&!chosen.includes(w)){chosen.push(w);renderSlots()}});
$("checkPuzzle").addEventListener("click",()=>{const answer=["كل","حكاية","ولها","بداية"];const ok=chosen.join("|")===answer.join("|");$("puzzleFeedback").textContent=ok?"برافو عليك! كل حكاية وليها بداية… ♥":"قربت! جرّب ترتّب الكلمات تاني.";});
let spin=0, spinning=false;
$("spinWheel").addEventListener("click",()=>{if(spinning)return;spinning=true;spin+=1440+Math.floor(Math.random()*360);$("wheel").style.transform=`rotate(${spin}deg)`;$("wheelResult").textContent="العجلة بتختارلك مفاجأة…";setTimeout(()=>{const prizes=["ذكرى حلوة ♥","أمنية لبكرة ✨","ضحكة من القلب","مفاجأة مخصوص ليك"];const result=prizes[Math.floor(Math.random()*prizes.length)];$("wheelResult").textContent=result;spinning=false;},3050)});
const wishes=["يا رب تفضلوا دايمًا سند وضهر لبعض. ♥","يا رب كل يوم جاي يكون أحلى من اللي قبله.","يا رب بيتكم يتملي ضحك وراحة وذكريات حلوة.","يا رب تفضل بينكم المودة والونس طول العمر."];
let wishIndex=0;
$("wishBox").addEventListener("click",()=>{$("wishResult").textContent=wishes[wishIndex%wishes.length];wishIndex++;$("wishBox").querySelector("b").textContent="افتح أمنية تانية";});
