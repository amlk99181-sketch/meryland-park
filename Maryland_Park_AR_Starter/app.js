const animals = [
 {id:"dog",name:"لولو الكلب",emoji:"🐶",title:"الكلب لولو",story:"أهلاً! أنا لولو، كلب اجتماعي وبحب ألعب وأجري. عندي حاسة شم قوية جدًا، وبقدر أتعرف على روائح كتير من مسافات بعيدة. بتحب نلعب سوا؟",voice:"أهلاً يا صاحبي! أنا لولو، كلب اجتماعي وبحب ألعب وأجري. عندي حاسة شم قوية جدًا، وبقدر أتعرف على روائح كتير من مسافات بعيدة. يلا نلعب سوا!"},
 {id:"cat",name:"مشمش القطة",emoji:"🐱",title:"القطة مشمش",story:"مياااو! أنا مشمش. بحب الهدوء والنوم في الأماكن الدافية، وبعرف أحافظ على توازني وأنا بتسلق. وكمان صوت خرخرتي ممكن يكون علامة إني مبسوطة!",voice:"مياااو! أنا مشمش. بحب الهدوء والنوم في الأماكن الدافية، وبعرف أحافظ على توازني وأنا بتسلق. وصوت خرخرتي بيظهر لما أكون مبسوطة!"},
 {id:"rabbit",name:"بندق الأرنب",emoji:"🐰",title:"الأرنب بندق",story:"هاي! أنا بندق الأرنب. شوفت وداني الطويلة؟ بتساعدني أسمع الأصوات من حواليا. بحب أقفز وأقضم الخضار، وسريع جدًا لما أجري!",voice:"هاي! أنا بندق الأرنب. وداني الطويلة بتساعدني أسمع الأصوات من حواليا. بحب أقفز وأقضم الخضار، وسريع جدًا لما أجري!"},
 {id:"parrot",name:"كوكي البغبغان",emoji:"🦜",title:"البغبغان كوكي",story:"أهلاً بيك! أنا كوكي البغبغان. عندي ريش ملون وبحب أتفاعل مع الناس. بعض البغبغانات تقدر تقلد أصوات وكلمات بتسمعها كتير!",voice:"أهلاً بيك! أنا كوكي البغبغان. عندي ريش ملون وبحب أتفاعل مع الناس. بعض البغبغانات تقدر تقلد أصوات وكلمات بتسمعها كتير!"},
 {id:"turtle",name:"تمتم السلحفاة",emoji:"🐢",title:"السلحفاة تمتم",story:"أهلاً! أنا تمتم السلحفاة. بمشي على مهلي، ودرعي الصلب بيساعد يحميني. في أنواع من السلاحف بتعيش سنين طويلة جدًا!",voice:"أهلاً! أنا تمتم السلحفاة. بمشي على مهلي، ودرعي الصلب بيساعد يحميني. وفي أنواع من السلاحف بتعيش سنين طويلة جدًا!"},
 {id:"hamster",name:"فلفل الهامستر",emoji:"🐹",title:"الهامستر فلفل",story:"يا هلا! أنا فلفل الهامستر. أنا صغير ونشيط، وبحب أجري في العجلة وأخزن الأكل في خدودي. غالبًا بنشط أكتر بالليل!",voice:"يا هلا! أنا فلفل الهامستر. أنا صغير ونشيط، وبحب أجري في العجلة وأخزن الأكل في خدودي. وغالبًا بنشط أكتر بالليل!"}
];
let selected=animals[0];
const grid=document.getElementById("animalGrid"), viewer=document.getElementById("animalViewer");
function selectAnimal(a){
 selected=a; viewer.src=`assets/${a.id}.glb`;
 document.getElementById("animalName").textContent=a.title;
 document.getElementById("animalStory").textContent=a.story;
 document.querySelectorAll(".animal-choice").forEach(b=>b.classList.toggle("active",b.dataset.id===a.id));
 if(window.speechSynthesis) speechSynthesis.cancel();
}
animals.forEach((a,i)=>{const b=document.createElement("button");b.className="animal-choice"+(i===0?" active":"");b.dataset.id=a.id;b.innerHTML=`<span class="emoji">${a.emoji}</span><strong>${a.name}</strong>`;b.addEventListener("click",()=>selectAnimal(a));grid.appendChild(b)});
selectAnimal(selected);
document.getElementById("voiceButton").addEventListener("click",()=>{
 if(!("speechSynthesis" in window)){alert("خاصية الصوت مش مدعومة في المتصفح ده.");return;}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(selected.voice);u.lang="ar-EG";u.rate=.92;u.pitch=1.08;speechSynthesis.speak(u);
});
document.getElementById("arButton").addEventListener("click",async()=>{
 if(!viewer.canActivateAR){document.getElementById("arHint").textContent="الواقع المعزز مش مدعوم على الجهاز أو المتصفح الحالي. افتحي اللينك من Safari على iPhone أو Chrome على Android، وتأكدي إن الموقع HTTPS.";return;}
 try{await viewer.activateAR();}catch(e){document.getElementById("arHint").textContent="ماقدرناش نفتح AR. جربي من متصفح الموبايل واسمحي بالكاميرا.";}
});
