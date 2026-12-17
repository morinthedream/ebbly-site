const panel=document.querySelector('[data-tool]');
const result=panel.querySelector('output');
const field=name=>panel.querySelector('[name="'+name+'"]');
const number=value=>value.toLocaleString('en',{maximumFractionDigits:1});
const duration=m=>Math.floor(m/60)+'h '+m%60+'m';
const clock=m=>new Date(((m+1440)%1440)*60000).toISOString().slice(11,16);
const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
function update(){
  const tool=panel.dataset.tool;
  if(tool==='calculator'||tool==='goal'){
    const daily=Number(field('daily').value);
    const reduce=field('reduce');
    reduce.max=daily;
    const cut=Number(reduce.value);
    panel.querySelector('#daily').textContent=duration(daily);
    panel.querySelector('#cut').textContent=duration(cut);
    result.textContent=tool==='goal'?
      'Your target is '+duration(daily-cut)+' a day. That’s '+duration(cut*7)+' less each week. Try it for seven days, then compare your actual average with this target.':
      duration(daily*7)+' per week, '+number(daily*365/60)+' hours per year, or '+number(daily*365/1440)+' full days. Cutting back by '+duration(cut)+' a day would free up '+number(cut*365/60)+' hours a year.';
  }
  if(tool==='bedtime'){
    if(!field('bed').value||!field('wake').value){result.textContent='Choose both times.';return}
    const bed=minutes(field('bed').value),wake=minutes(field('wake').value);
    const span=(wake-bed+1440)%1440;
    result.textContent=span?'Put your phone away at '+clock(bed-Number(field('lead').value))+'. Bedtime '+clock(bed)+' · Wake up '+clock(wake)+' · Planned time in bed '+duration(span)+'.':'Choose different times for bedtime and waking up.';
  }
}
panel.addEventListener('input',update);
update();
if(panel.dataset.tool==='ideas'){
  const ideas=[['Look out of the window and find three moving things.','Refill your water glass.','Write down the next thing you want to do.'],['Step outside and leave the phone on your desk.','Send a voice note to someone you miss, then lock the phone.','Put on one song and tidy one surface.'],['Walk around the block without opening a feed.','Read a few pages of a book.','Make tea and sit down while it brews.']];
  let index=0;
  function suggest(){result.textContent=ideas[field('length').value][index++%3]}
  panel.querySelector('button').onclick=suggest;
  field('length').onchange=suggest;
  suggest();
}
if(panel.dataset.tool==='challenge'){
  const boxes=[...panel.querySelectorAll('input')];
  const key='ebbly-week-v1';
  try{const saved=JSON.parse(localStorage.getItem(key)||'[]');boxes.forEach((b,i)=>b.checked=!!saved[i])}catch{}
  function tally(){
    result.textContent=boxes.filter(b=>b.checked).length+' of 7 days complete.';
    try{localStorage.setItem(key,JSON.stringify(boxes.map(b=>b.checked)))}catch{result.textContent+=' Progress is available for this visit only.'}
  }
  panel.onchange=tally;
  panel.querySelector('button').onclick=()=>{boxes.forEach(b=>b.checked=false);tally()};
  tally();
}
if(panel.dataset.tool==='quiz'){
  const questions=[
    ['When do you lose track of time?','Before getting up','Between tasks','After lights out','Whenever a notification arrives'],
    ['What did you mean to do?','Leave on time','Start a task','Get ready for sleep','Reply to one message'],
    ['Where is your phone then?','Next to my alarm','On my desk','Under the covers','In my hand'],
    ['What do you often tell yourself?','I have time before I leave','I’ll start after this','One last video','Someone might need me'],
    ['What would you like to try first?','A quieter morning','A break with an end','A bedtime boundary','Fewer automatic checks']
  ];
  const plans=[
    ['Morning scroll','Put your keys by your phone tonight. Tomorrow, leave the feed closed until you have picked up your keys.','morning'],
    ['Break overrun','Before your next break, write down the first task to return to. Try a five-minute interval for one feed.','work'],
    ['Late-night scrolling','Choose a place to charge your phone away from bed. Set longer pauses during your bedtime hours.','bedtime'],
    ['Automatic checking','Mute one nonessential notification today. After replying, lock the phone before opening another app.','work']
  ];
  const answers=[];
  function draw(){
    const step=answers.length;
    panel.replaceChildren();
    function add(tag,text,action){
      const el=document.createElement(tag);el.textContent=text;panel.append(el);
      if(action)el.onclick=action;
      return el;
    }
    if(step===questions.length){
      const counts=plans.map((_,i)=>answers.filter(a=>a===i).length);
      const winner=[...answers].reverse().find(a=>counts[a]===Math.max(...counts));
      const [heading,body,scene]=plans[winner];
      add('h2',heading);add('p',body);
      add('a','Try this scenario in Ebbly →').href='/?scene='+scene;
      add('button','Start over',()=>{answers.length=0;draw()});
    }else{
      add('small','Question '+(step+1)+' of 5');
      add('h2',questions[step][0]);
      questions[step].slice(1).forEach((label,i)=>add('button',label,()=>{answers.push(i);draw()}));
      if(step)add('button','Back',()=>{answers.pop();draw()});
    }
    const heading=panel.querySelector('h2');heading.tabIndex=-1;
    if(step)heading.focus({preventScroll:true});
  }
  draw();
}
if(panel.dataset.tool==='local'){
  const format=new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:1});
  function localTotals(){
    const daily=Number(field('daily').value);
    field('reduce').max=daily;
    const cut=Number(field('reduce').value);
    for(const [name,value] of Object.entries({daily,cut,total:daily*365/60,save:cut*365/60})){
      document.getElementById(name).textContent=format.format(value);
    }
  }
  panel.oninput=localTotals;
  localTotals();
}
