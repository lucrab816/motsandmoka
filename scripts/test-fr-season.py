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
classroom.open();render();check(view.innerHTML.split('data-classroom-lesson=').length===11,'catalog');
let count=0;
for(const lesson of frenchCourse.lessons){
 classroom.open(lesson.id);view.querySelector=()=>null;render();
 check(!/内部制作|undefined|作答后展示|音频输入/.test(view.innerHTML),'format '+lesson.id);
 for(const r of lesson.readings){
 click({classroomDialogue:r.id});check(tracks.at(-1).src===r.audio,'audio');click({classroomDialogue:r.id});check(tracks.at(-1).paused,'pause');
 }
 view.querySelector=()=>el();
 for(const q of lesson.exercises){
 if(q.listening){check(!view.innerHTML.split('<fieldset')[lesson.exercises.indexOf(q)+1].split('</fieldset>')[0].includes(escapeHtml(q.listening)),'leak');click({classroomListen:q.id})}
 click({classroomQuestion:q.id,classroomChoice:String((q.answer+1)%3)});
 check(view.innerHTML.includes('Try again')&&view.innerHTML.includes(escapeHtml(q.feedback.zh)),'feedback');
 click({classroomQuestion:q.id,classroomChoice:String(q.answer)});
 check(!view.innerHTML.includes('Try again'),'correct');count++;
 }
 click({classroomComplete:''});check(view.innerHTML.includes('Bravo !'),'complete '+lesson.id);
 print(lesson.id+' '+Object.keys(state.history).length);
}
print(count+' questions '+tracks.length+' tracks');
check(Object.keys(state.history).length===52,'history');
"""))
