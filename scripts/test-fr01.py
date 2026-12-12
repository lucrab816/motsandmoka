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
for(const locale of ['zh','en']){
state.meaningLocale=locale;render();
for(const item of [l.objective,l.scene,l.grammar,l.speaking[0],...l.vocabulary,...l.exercises.map(q=>q.question),...l.exercises.filter(q=>q.listening).flatMap(q=>q.options)]){
  check(['en','zh'].every(lang=>view.innerHTML.includes(escapeHtml(item[lang]))),'bilingual in '+locale);
}
check(view.innerHTML.split('<h2').length===9 && view.innerHTML.split('data-classroom-dialogue=').length===3,'modules');
check(view.innerHTML.split('<details class=').length===4 && !view.innerHTML.includes('details open'),'collapsed');
check(!view.innerHTML.includes('内部制作'),'internal');
for(const q of l.exercises.filter(x=>x.listening)){
let field=view.innerHTML.split('<fieldset')[Number(q.id[1])].split('</fieldset>')[0];
check(!field.includes(escapeHtml(q.listening)),'leak');
click({classroomListen:q.id})}
}
for(const [i,id] of ['entrance','upstairs'].entries()){click({classroomDialogue:id});
check(tracks[i].src==='assets/french_lesson_01_dialogue_'+ 'ab'[i]+'.mp3' && !tracks[i].paused && (!i||tracks[0].paused),'track');
click({classroomDialogue:id});check(tracks[i].paused,'pause');click({classroomDialogue:id});
check( l.readings[i].lines.length===[7,4][i],id);}
for(const w of l.demo.concat(['bonjour']))click({classroomSay:w});
check(tracks[1].paused&&spoken.length===11&&spoken.every(x=>x[0]==='fr-FR'),'tts');
view.querySelector=()=>el();
click({classroomComplete:''});check(!state.history[ids[0]],'blocked');
for(const q of l.exercises){
click({classroomQuestion:q.id,classroomChoice:String((q.answer+1)%3)});
check(view.innerHTML.includes('Try again')&&['en','zh'].every(lang=>view.innerHTML.includes(escapeHtml(q.feedback[lang]))),'wrong');
if(q.listening)check(view.innerHTML.split('<fieldset')[Number(q.id[1])].includes(escapeHtml(q.listening)),'after');
click({classroomQuestion:q.id,classroomChoice:String(q.answer)});
check(!view.innerHTML.includes('Try again'),'correct')}
click({classroomComplete:''});check(view.innerHTML.includes('Bravo !'),'completion');
let hist=JSON.stringify(state.history);classroom.open('01');click({classroomComplete:''});
check(hist===JSON.stringify(state.history)&&Object.keys(state.history).length===6,'repeat');
check(selections().pendingConsolidation.length===6,'pending');
openLearningUnit(selections().pendingConsolidation,false,true);
check(activeLearningUnit().ids.length===6&&activeLearningUnit().current,'review');
function answer(correct) {
  const unit = activeLearningUnit(), q = unit.current;
  check(!q.unavailable, "valid question");
  check(q.options.length === 4 && new Set(q.options.map(learningTextKey)).size === 4, "four unique answers");
  if (listeningModes.has(q.mode) && !q.played) {
    check(!view.innerHTML.includes("data-unit-choice") && !view.innerHTML.includes("word-meta"), "no listening answer leak");
    playLearningQuestion(el());
  }
  const i = q.options.findIndex(option => (option === q.answer) === correct);
  submitLearningChoice(q.serial, i);
}

for(let step=0;step<40 && activeLearningUnit().phase!=='complete';step++){
 const u=activeLearningUnit();
 if(u.feedback){if(u.feedback.autoAt)tick(600);else advanceLearningUnit()}
 else answer(true);
}
check(activeLearningUnit().phase==='complete','review complete');
print('PASS: IDs, locales, seven modules, collapsed markup, speech calls, feedback, completion, replay and review');
"""))
