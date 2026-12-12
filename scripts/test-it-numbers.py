from pathlib import Path
import runpy,json
runner=runpy.run_path('scripts/check-learning-engine.py')['run']
runner.__globals__['MOCK']=runner.__globals__['MOCK'].replace('addEventListener() {}','addEventListener(k,f) {this[k]=f;}').replace('SpeechSynthesisUtterance: function () {}','SpeechSynthesisUtterance: function (text) {this.text=text;}')
runner.__globals__['MOCK']+='\nconst itFixture='+Path('lessons/italiano-da-zero.json').read_text()+';\n'
source=Path('classroom.js').read_text()
assert 'classroomNumbers.attach(course)' in source
runner.__globals__['MOCK']+="""
function fetch(){return {then(fn){const value=fn({ok:true,json:()=>itFixture});return {then(done){done(value);return {catch(){return {finally(){}}}}}}}}}
"""
print(runner("""
checkingAccount=false;state.setupComplete=true;state.language='it';page='classroom';classroom.open();render();render();
let spoken=[];view.querySelectorAll=()=>[];view.querySelector=()=>el();
window.speechSynthesis.speak=s=>{spoken.push([s.lang,s.text]);s.onstart();s.onend()};
function click(dataset){let b={...el(),dataset,hasAttribute(k){return k.replace(/-([a-z])/g,(_,v)=>v.toUpperCase()).slice(4).toLowerCase()===Object.keys(dataset)[0].toLowerCase()}};view.click({target:{closest(){return b}}})}
const words="uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove venti".split(" ");
const limits={"04":[1,5],"05":[6,10],"07":[11,15],"09":[16,20],"10":[1,20]};
let total=0;
for(const lesson of itFixture.lessons){
 const range=limits[lesson.id];
 for(const lang of ['en','zh']){
  state.meaningLocale=lang;classroom.open(lesson.id);render();
  const html=view.innerHTML;
  check(html.includes('number-panel')===!!range,'scope '+lesson.id);
  if(!range)continue;
  check(html.includes(lang==='en'?'Numbers':'数字小课堂'),'locale');
  check(html.indexOf('number-panel')<html.indexOf('lesson-grammar'),'order');
  const [a,b]=range;
  check(html.split('data-number="').length===b-a+2,'rows');
  const button={...el(),dataset:{numberGroup:'plain'},textContent:'play',isConnected:true,closest:()=>null,setAttribute(){}};
  spoken=[];classroomNumbers.play(lesson,button);for(let i=0;i<21;i++)tick(700);
  check(spoken.every(x=>x[0]==='it-IT')&&spoken.map(x=>x[1]).join()===words.slice(a-1,b).join(),'group');
  if(lesson.id==='05')check(html.includes('Quanto costa?')&&html.includes('un euro')&&!lesson.grammarText.includes('| Numero'),'price');
 }
 const qs=lesson.exercises.filter(x=>x.numberTask);
 check(qs.length===(lesson.id==='10'?3:range?2:0),'count');
 for(const q of lesson.exercises){
   total++;
   if(q.numberTask){
     const pool=words.slice(range[0]-1,range[1]);
     const labels=q.options.map(x=>q.listening?words[Number(x.it)-1]:x.it);
     check(new Set(labels).size===3&&labels.every(w=>pool.includes(w))&&labels[q.answer]===q.pronunciation,'range');
     const field=view.innerHTML.split('<fieldset')[lesson.exercises.indexOf(q)+1].split('</fieldset>')[0];
     check(!field.includes('undefined')&&q.options.every(x=>field.includes(x.it)),'choices');
     if(q.listening)check(!field.includes(q.listening),'leak');
     click({classroomQuestion:q.id,classroomChoice:String((q.answer+1)%3)});
     check(view.innerHTML.includes(q.feedback.zh),'feedback');
   }
   click({classroomQuestion:q.id,classroomChoice:String(q.answer)});
 }
 click({classroomComplete:''});
 print(lesson.id+' '+Object.keys(state.history).length);
}
check(total===56&&Object.keys(state.history).length===44,'total');
print("PASS: Italian questions, locales, audio calls and progress");
"""))
