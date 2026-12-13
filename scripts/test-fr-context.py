import runpy
print(runpy.run_path('scripts/check-learning-engine.py')['run']("""
checkingAccount=false; state.setupComplete=true;
const pool=learningPool();
let labels=0;
for(const c of frenchLessonCards){
 const empty=c.sentence==='Anna : ___';
 if(empty)labels++;
 for(const locale of ['zh','en']){
  const translation=locale==='zh'?c.exampleZh:c.exampleEn;
  check(frenchTextCue(c,locale).html.includes(escapeHtml(translation)),c.id+' bilingual copy retained');
 }
 const unit=makeLearningUnit([c],'zh',0);
 unit.phase='first';unit.review=true;
 unit.current=learningQuestion('cloze',c,pool,'zh');
 renderLearningUnit(unit);
 check(view.innerHTML.includes(escapeHtml(c.exampleZh)),c.id+' Chinese review cue');
 check(!view.innerHTML.includes('unit-hint')&&!view.innerHTML.includes('Anna : ___'),'no hidden key');
 if(empty)check(!view.innerHTML.includes('___'),'whole phrase');
 unit.current.mode='listenCloze';unit.current.played=true;renderLearningUnit(unit);
 check(!view.innerHTML.includes('Anna : ___')&&view.innerHTML.includes('data-unit-play'),'replay');
}
check(labels===15,'label count'); print('PASS 52 French classroom review cards, 15 whole expression prompts, Chinese review with bilingual copy retained');
"""))

