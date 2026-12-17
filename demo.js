const scenes={
  morning:['Stop scrolling.','Keep your plans.','Keys in hand, still scrolling? Ebbly gives you a moment to close the feed after the time you set.'],
  work:['Take a break.','Get back to it.','Pick a five-minute interval. When you reach it, close the feed or wait for the countdown to keep scrolling.'],
  bedtime:['One more video','or bedtime?','Pick your bedtime hours. Ebbly can make the wait a little longer before you go back to the feed.']
};
const byId=id=>document.getElementById(id);
const requested=new URLSearchParams(location.search).get('scene');
let scene=Object.hasOwn(scenes,requested)?requested:'morning';
let stage='start';
function renderDemo(){
  const done=stage==='done';
  const night=scene==='bedtime' && stage==='start';
  const [first,second,body]=scenes[scene];
  byId('first').textContent=done?'App closed.':first;
  byId('second').textContent=done?{morning:'Time to go.',work:'Back to work.',bedtime:'Good night.'}[scene]:second;
  byId('body').textContent=done?'That’s a recorded choice. Insights shows how often you left the app closed and how often you continued.':body;
  byId('demo').textContent=done?'Replay demo ↻':night?'Preview bedtime →':'Try “Not Now” →';
  byId('screen').src='/assets/screens/'+(done?'left-closed':night?'sleep':'breathe')+'.webp';
  byId('screen').alt=done?'Ebbly confirms the app was left closed':night?'Bedtime Mode settings':'Ebbly pause example with a countdown and Not Now';
  byId('tap').hidden=night||done;
  document.querySelectorAll('[data-scene]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.scene===scene)));
}
function advance(){
  stage=stage==='done'?'start':scene==='bedtime'&&stage==='start'?'pause':'done';
  renderDemo();
  if(byId('tap').hidden && document.activeElement===byId('tap')) byId('demo').focus();
}
byId('demo').onclick=byId('tap').onclick=advance;
document.querySelectorAll('[data-scene]').forEach(btn=>btn.onclick=()=>{scene=btn.dataset.scene;stage='start';renderDemo()});
renderDemo();
