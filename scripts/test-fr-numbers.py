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
const limits={"03":[1,5],"04":[6,10],"06":[11,15],"09":[16,20],"10":[1,20]};
const testButton=(kind)=>({...el(),dataset:{numberGroup:kind},textContent:"play",isConnected:true,closest:()=>null,setAttribute(){}});
for(const lesson of frenchCourse.lessons){
 const range=limits[lesson.id];
 for(const lang of ["en","zh"]){
  state.meaningLocale=lang;classroom.open(lesson.id);render();
  const html=view.innerHTML;
  const timeLesson=lesson.id==='05';
  check(html.includes('number-panel')===(!!range||timeLesson),'scope');
  if(timeLesson){
    const part=html.split('class="card fr-panel number-panel time-panel"')[1].split('</section>')[0];
    const expected=['01:00','02:10','12:30','10:15','08:45','18:20','04:30','00:05'];
    check(part.includes(lang==='en'?'Telling the time':'报时小课堂'),'time locale');
    check([...part.matchAll(/datetime="([^"]+)"/g)].map(x=>x[1]).join()===expected.join(),'mixed clock examples');
    check(!/data-number-group|data-hours-mode|data-number=/.test(part),'single playback only');
    const phrases=[...part.matchAll(/data-classroom-say="([^"]+)"/g)].map(x=>x[1]);
    check(phrases.length===expected.length&&phrases[2]==='Il est midi et demi.'&&phrases[6]==='Il est quatre heures et demie.','correct half-hour forms');
    spoken=[];click({classroomSay:phrases[3]});tick(2200);
    check(JSON.stringify(spoken)===JSON.stringify([['fr-FR','Il est dix heures et quart.']]),'one selected phrase, no auto advance');
    check(!lesson.exercises.some(x=>x.numberTask),'L05 exercises unchanged');
  }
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

 }
 if(!range)continue;
 const pool=words.slice(range[0]-1,range[1]);
 const seen=new Set();
 for(let i=0;i<(lesson.id==='10'?200:1);i++){
  classroom.open(lesson.id);
  const qs=lesson.exercises.filter(x=>x.numberTask);
  check(qs.length===(lesson.id==='10'?3:2),'count');
  check(new Set(qs.map(q=>q.pronunciation)).size===qs.length,'unique');
  for(const q of qs){
   const labels=q.options.map(x=>q.listening?words[Number(x.fr)-1]:x.fr);
   check(labels.length===3&&new Set(labels).size===3&&labels.every(w=>pool.includes(w))&&labels[q.answer]===q.pronunciation,'range');
   seen.add(q.pronunciation);
  }
 }
 if(lesson.id==='10')check(seen.size===20,'coverage');
}
state.classroomProgress[frenchCourse.id+'/04']={completedAt:1};
for(const lang of ['en','zh']){
 state.meaningLocale=lang;classroom.open();render();
 check(view.innerHTML.includes('fr-catalog')&&view.innerHTML.includes('lang="en">✓ Complete<')&&view.innerHTML.includes('lang="en">Start Lesson<'),'catalog English statuses in both locales');
}
print("PASS: catalogue, French time examples, single playback, and all other number lessons");
"""))
