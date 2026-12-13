import runpy
print(runpy.run_path('scripts/check-learning-engine.py')['run']("""
checkingAccount=false; state.setupComplete=true;
const pool=learningPool();
let labels=0;
for(const c of frenchLessonCards){
 const empty=c.sentence==='Anna : ___';
 if(empty)labels++;
 for(const locale of ['zh','en']){
  const u=makeLearningUnit([c],locale,0);
  u.phase='first';u.review=true;
  u.current=learningQuestion('cloze',c,pool,locale);
  renderLearningUnit(u);
  check(view.innerHTML.includes(escapeHtml(locale==='zh'?c.exampleZh:c.exampleEn)),c.id);
  check(!view.innerHTML.includes('unit-hint')&&!view.innerHTML.includes('Anna : ___'),'no hidden key');
  if(empty)check(!view.innerHTML.includes('___'),'whole phrase');
  u.current.mode='listenCloze';u.current.played=true;renderLearningUnit(u);
  check(!view.innerHTML.includes('Anna : ___')&&view.innerHTML.includes('data-unit-play'),'replay');
 }
}
check(labels===15,'label count'); print('PASS 52 cards, 15 empty prompts, both locales');
"""))
