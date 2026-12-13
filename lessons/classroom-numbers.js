const classroomNumbers = (() => {
  const french = ["","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf","vingt"];
  const italian = ["","uno","due","tre","quattro","cinque","sei","sette","otto","nove","dieci","undici","dodici","tredici","quattordici","quindici","sedici","diciassette","diciotto","diciannove","venti"];
  const ranges = {it:{"04":[1,5],"05":[6,10],"07":[11,15],"09":[16,20],"10":[1,20]},fr: {"03":[1,5],"04":[6,10],"06":[11,15],"09":[16,20],"10":[1,20]}};
  function shuffled(list) {
    const out=list.slice();
    for(let i=out.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [out[i],out[j]]=[out[j],out[i]];
    }
    return out;
  }
  function prepare(lesson,language) {
    const range=ranges[language]?.[lesson.id];
    const names=language==="it"?italian:french;
    if(language==="fr" && lesson.id==="05"){lesson.numberLanguage=language;return;}
    if(!range)return;
    const [start,end]=range;
    const list=Array.from({length:end-start+1},(_,i)=>start+i);
    lesson.numberList=list;
    lesson.numberLanguage=language;
    const review=lesson.id==="10";
    const targets=review?shuffled(list).slice(0,3):[start+2,start+3];
    lesson.exercises=lesson.exercises.filter(x=>!x.numberTask);
    targets.forEach((n,i)=>{
      const listen=i%2===0;
      const others=list.filter(v=>v!==n);
      const values=review?shuffled([n,...shuffled(others).slice(0,2)]):
        (i?[others[1],others[3],n]:[others[0],n,others[2]]);
      if(!review)values.push(...values.splice(0,Number(lesson.id)%3));
      const word=names[n];
      lesson.exercises.push({
        numberTask:true,id:"num"+i,
        question:listen?{en:"Listen and choose the number.",zh:"听发音，选出对应的数字。"}:
          {en:"How do you spell "+n+(language==="it"?" in Italian?":" in French?"),zh:"数字 "+n+(language==="it"?" 的意大利语拼写是哪一个？":" 的法语拼写是哪一个？")},
        options:values.map(v=>({[language]:listen?String(v):names[v]})),
        answer:values.indexOf(n),pronunciation:word,
        ...(listen?{listening:word}:{}),
        feedback:{en:n+" is written "+word+(language==="it"?" in Italian.":" in French."),zh:"数字 "+n+(language==="it"?" 用意大利语写作 ":" 用法语写作 ")+word+"。"}
      });
    });
  }
  function attach(course){course.lessons.forEach(l=>prepare(l,course.language))}
  attach(frenchCourse);
  // Teach different everyday forms side by side, rather than counting up hours.
  const timeExamples = [
    ["01:00", "Il est une heure."],
    ["02:10", "Il est deux heures dix."],
    ["12:30", "Il est midi et demi."],
    ["10:15", "Il est dix heures et quart."],
    ["08:45", "Il est neuf heures moins le quart."],
    ["18:20", "Il est dix-huit heures vingt."],
    ["04:30", "Il est quatre heures et demie."],
    ["00:05", "Il est minuit cinq."]
  ];
  function timePanel(t) {
    const play = t("播放","Play");
    return `<section class="card fr-panel number-panel time-panel">
      <h2>${t("报时小课堂","Telling the time")}</h2>
      <p><span lang="fr">Quelle heure est-il ?</span> ${t("现在几点？用","What time is it? Use")} <strong lang="fr">Il est</strong>${t(" 开头。"," to start your answer.")}</p>
      <ul class="lesson-lines">${timeExamples.map(([clock, phrase]) => `<li class="time-row">
        <time class="time-clock" datetime="${clock}">${clock}</time>
        <span class="time-phrase" lang="fr">${phrase}</span>
        <button type="button" class="lesson-play time-play" data-classroom-say="${phrase}" aria-label="${play} · ${clock}"><span aria-hidden="true">▶</span></button>
      </li>`).join("")}</ul>
      <p class="muted time-tip"><span lang="fr">et quart</span> ${t("是「一刻」，","is a quarter past,")} <span lang="fr">moins le quart</span> ${t("是「差一刻」。","is a quarter to.")} ${t("半点说","For half past, say")} <span lang="fr">et demie</span>${t("，但中午十二点半说",", but at noon say")} <span lang="fr">midi et demi</span>${t("。",".")}</p>
    </section>`;
  }
  function panel(l,t){
    if (l.id === "05" && l.numberLanguage === "fr") return timePanel(t);
    if(!l.numberList)return "";
    const isIt=l.numberLanguage==="it";
    const names=isIt?italian:french;
    const say=(text,label)=>`<button type="button" class="lesson-play" data-classroom-say="${text}" aria-label="${label} · ${text}">▶ ${label}</button>`;
    return `<section class="card fr-panel number-panel">
      <div class="lesson-reading-header"><h2>${t("数字小课堂","Numbers")}</h2>
      <button type="button" class="lesson-play" data-number-group="plain" aria-pressed="false">${t("▶ 连续播放","▶ Play all")}</button></div>
      <ol class="lesson-lines">${l.numberList.map(n=>`<li class="number-row" data-number="${n}"><strong>${n}</strong><div><span lang="${l.numberLanguage}">${names[n]}</span></div><div>${say(names[n],t("发音","Play"))}</div></li>`).join("")}</ol>
      ${isIt && l.id==="05"?`<details class="unit-hint"><summary>${t("价格复习","Review prices")}</summary>${[1,2,3,5,10].map(n=>`<p>€${n} · <span lang="it">${n===1?"un":names[n]} euro</span> ${say((n===1?"un":names[n])+" euro",t("发音","Play"))}</p>`).join("")}<p>${t("一欧元说 un euro。","Say un euro for one euro.")}</p></details>`:""}
      ${isIt && l.numberList.includes(1)?`<p class="muted">${t("数数时说 uno。名词前常用 un 或 una，例如 un libro（一本书）、una mela（一个苹果）。","Count with uno. Before a noun, use forms such as un libro (a book) or una mela (an apple).")}</p>${say("un libro",t("发音","Play"))} ${say("una mela",t("发音","Play"))}`:l.numberList.includes(1)?`<p class="muted">${t("1 的阴性形式是 une，如 une heure（一点钟）。","Use une with feminine nouns, as in une heure (one o’clock).")} ${say("une",t("发音","Play"))}</p>`:""}
    </section>`;
  }
  let playing=null;
  function stop(){
    if(!playing)return;
    const {button,label,row}=playing;
    playing=null;
    button.textContent=label;
    button.setAttribute("aria-pressed","false");
    row?.classList.remove("reading-number");
    window.speechSynthesis?.cancel();
  }
  function play(l,button){
    const names=l.numberLanguage==="it"?italian:french;
    const same=playing?.button===button;
    stop();
    if(same)return;
    const run=playing={button,label:button.textContent};
    button.setAttribute("aria-pressed","true");
    button.textContent=state.meaningLocale==="en"?"■ Stop":"■ 停止";
    function next(i){
      if(playing!==run)return;
      if(!button.isConnected||i>=l.numberList.length){stop();return}
      const n=l.numberList[i];
      run.row?.classList.remove("reading-number");
      run.row=button.closest(".number-panel")?.querySelector('[data-number="'+n+'"]');
      run.row?.classList.add("reading-number");
      speakText(names[n],l.numberLanguage,button,0.9,{
        onPlayed:()=>setTimeout(()=>next(i+1),650),onFailure:()=>{if(playing===run)stop()}
      });
    }
    next(0);
  }
  return {panel,play,stop,prepare,attach};
})();
