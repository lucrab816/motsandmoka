from pathlib import Path
import runpy
runner=runpy.run_path('scripts/check-learning-engine.py')['run']
runner.__globals__['MOCK']=runner.__globals__['MOCK'].replace('addEventListener() {}','addEventListener(k,f) {this[k]=f;}').replace('SpeechSynthesisUtterance: function () {}','SpeechSynthesisUtterance: function (text) {this.text=text;}')
print(runner("""
checkingAccount=false;state.setupComplete=true;state.language='fr';page='classroom';classroom.open('01');
const l=frenchCourse.lessons[0], ids=l.vocabulary.map(w=>w.cardId);
check(new Set(builtIn.map(c=>c.id)).size===builtIn.length,'IDs');
check(ids.every(id=>builtInById.get(id)?.pos),'POS');
let spoken=[], tracks=[];
view.querySelectorAll=()=>[];
class Audio {
 constructor(src){this.src=src;this.paused=true;tracks.push(this)}
 addEventListener(){}
 pause(){this.paused=true}
 play(){this.paused=false;return Promise.resolve()}
}
window.speechSynthesis.speak=s=>{spoken.push([s.lang,s.text]);s.onstart();s.onend()};
function click(dataset){let b={...el(),dataset,hasAttribute(k){return k.replace(/-([a-z])/g,(_,v)=>v.toUpperCase()).slice(4).toLowerCase()===Object.keys(dataset)[0].toLowerCase()}};view.click({target:{closest(){return b}}})}
const words="un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt".split(" ");
const limits={"03":[1,5],"04":[6,10],"05":[1,10],"06":[11,15],"09":[16,20],"10":[1,20]};
const testButton=(kind)=>({...el(),dataset:{numberGroup:kind},textContent:"play",isConnected:true,closest:()=>null,setAttribute(){}});
for(const lesson of frenchCourse.lessons){
 const range=limits[lesson.id];
 for(const lang of ["en","zh"]){
  state.meaningLocale=lang;classroom.open(lesson.id);render();
  const html=view.innerHTML;
  check(html.includes('number-panel')===!!range,'scope');
  if(!range)continue;
  check(html.includes(lang==='en'?'Numbers':'数字小课堂'),'locale');
  check(html.indexOf('number-panel')>html.indexOf('fr-panel')&&html.indexOf('number-panel')<html.indexOf('fr-grammar'),'order');
  const [a,b]=range;
  check(html.split('data-number="').length===b-a+2,'rows');
  const button=testButton('plain');spoken=[];
  classroomNumbers.play(lesson,button);
  for(let i=0;i<21;i++)tick(700);
  check(spoken.every(x=>x[0]==='fr-FR')&&spoken.map(x=>x[1]).join()===words.slice(a-1,b).join(),'group');
  spoken=[];classroomNumbers.play(lesson,button);classroomNumbers.play(lesson,button);tick(900);check(spoken.length===1,'stop');
  if(lesson.id==='05'){
    spoken=[];classroomNumbers.play(lesson,testButton('time'));for(let i=0;i<11;i++)tick(700);
    check(spoken[0][1]==='Il est une heure.'&&spoken[9][1]==='Il est dix heures.','time');
  }
 }
 if(!range)continue;
 const pool=words.slice(range[0]-1,range[1]);
 const seen=new Set();
 for(let i=0;i<(lesson.id==='10'?200:1);i++){
  classroom.open(lesson.id);
  const qs=lesson.exercises.filter(x=>x.numberTask);
  check(qs.length===(lesson.id==='10'?3:lesson.id==='05'?0:2),'count');
  check(new Set(qs.map(q=>q.pronunciation)).size===qs.length,'unique');
  for(const q of qs){
   const labels=q.options.map(x=>q.listening?words[Number(x.fr)-1]:x.fr);
   check(labels.length===3&&new Set(labels).size===3&&labels.every(w=>pool.includes(w))&&labels[q.answer]===q.pronunciation,'range');
   seen.add(q.pronunciation);
  }
 }
 if(lesson.id==='10')check(seen.size===20,'coverage');
}
print("PASS: layout, locales, playback, stop, hours, random sampling and limits");
"""))
