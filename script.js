const $ = id => document.getElementById(id);
document.querySelectorAll("[data-scroll]").forEach(b=>b.addEventListener("click",()=>document.querySelector(b.dataset.scroll).scrollIntoView({behavior:"smooth"})));
$("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));

// معرض الصور: كل مربع يكشف صورته، والضغط على الصورة يفتحها بحجم أكبر.
document.querySelectorAll(".gallery-tile").forEach(tile=>tile.addEventListener("click",()=>{
  $("mediaLarge").src=tile.dataset.image;$("mediaView").classList.add("show");
}));
$("mediaClose").addEventListener("click",()=>$("mediaView").classList.remove("show"));
$("mediaView").addEventListener("click",e=>{if(e.target===$("mediaView"))$("mediaView").classList.remove("show")});

// الموسيقى تتوقف بعد عشرين ثانية، ويمكن إيقافها قبل ذلك.
let dreamTimer=null;
$("playDream").addEventListener("click",async()=>{
  const audio=$("dreamAudio"),button=$("playDream");
  if(!audio.paused){audio.pause();clearTimeout(dreamTimer);button.textContent="شغّلوا اللحظة ♡";$("dreamStatus").textContent="وقّفنا الموسيقى…";}
  else{
    try{audio.currentTime=0;await audio.play();button.textContent="إيقاف الموسيقى";$("dreamStatus").textContent="عيشوا اللحظة… 🤍";
      clearTimeout(dreamTimer);dreamTimer=setTimeout(()=>{audio.pause();button.textContent="شغّلوا اللحظة ♡";$("dreamStatus").textContent="كانت لحظة حلوة… 🤍";},20000);
    }catch(e){$("dreamStatus").textContent="اضغطوا مرة ثانية لتشغيل الموسيقى.";}
  }
});
$("dreamAudio").addEventListener("ended",()=>{clearTimeout(dreamTimer);$("playDream").textContent="شغّلوا اللحظة ♡";});

// أربع مفاجآت فقط، وكل نتيجة تُسحب من القائمة حتى لا تتكرر.
const prizes=[
 {name:"ذكرى",message:"ذكرى من حكايتكم مستنياكم تحت 🤍",target:"#memories"},
 {name:"أمنية",message:"أمنية من القلب مستنياكم تحت 🤍",target:".wish-section"},
 {name:"مفاجأة",message:"في هدية صغيرة مخصوص إلك… افتحها 🎁",target:"#giftBox"},
 {name:"ضحكة",message:"ضحكة حلوة مستنياكم تحت 🤍",target:".feature-card video"}
];
let remaining=[...prizes],spin=0,busy=false;
$("spinWheel").addEventListener("click",()=>{
 if(busy||!remaining.length)return;busy=true;
 const index=Math.floor(Math.random()*remaining.length),picked=remaining[index];
 spin+=1440+Math.floor(Math.random()*360);$("wheel").style.transform=`rotate(${spin}deg)`;
 $("wheelResult").textContent="العجلة بتختار… ✨";
 setTimeout(()=>{
  remaining.splice(index,1);
  $("wheelResult").innerHTML=`<strong>${picked.name}!</strong> — ${picked.message}`;
  if(picked.target==="#giftBox")$("giftBox").scrollIntoView({behavior:"smooth",block:"center"});
  else if(picked.target==="#memories"||picked.target===".wish-section")document.querySelector(picked.target).scrollIntoView({behavior:"smooth",block:"center"});
  else document.querySelector("#games .feature-card:nth-child(2)").scrollIntoView({behavior:"smooth",block:"center"});
  if(!remaining.length){$("spinWheel").disabled=true;$("spinWheel").textContent="انتهت المفاجآت";$("finishMessage").classList.add("show");}
  busy=false;
 },3050);
});

// فتح الهدية مرة واحدة.
$("giftBox").addEventListener("click",()=>{
 $("giftMessage").classList.add("show");$("giftBox").querySelector("b").textContent="انفتحت الهدية ♡";
 $("giftBox").disabled=true;
});
