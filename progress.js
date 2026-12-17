// Illustrative daily breakdown of the 60/93 shown in the app screenshot.
const decisions = [[7,5],[9,4],[8,6],[12,3],[9,5],[6,5],[9,5]];
const picker = document.querySelector('.day-picker');
const locale = document.documentElement.lang;
const dateLabel = (index, options) => new Date(2026,10,28+index).toLocaleDateString(locale,options);
const shortDate = index => dateLabel(index,{day:'numeric',month:'short'});
const line = document.getElementById('line');
function draw(tag,attrs,content=''){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [name,value] of Object.entries(attrs))node.setAttribute(name,value);
  node.textContent=content;
  line.append(node);
  return node;
}
const coords=decisions.map(([count],i)=>[11+37*i,103-count*7]);
const path=coords.map(([x,y],i)=>{
  if(!i)return 'M'+x+' '+y;
  const [lastX,lastY]=coords[i-1];
  return 'C'+(lastX+16)+' '+lastY+' '+(x-16)+' '+y+' '+x+' '+y;
}).join(' ');
draw('path',{d:path,stroke:'#174d6b','stroke-width':3,fill:'none'});
const dots=coords.map(([x,y],i)=>{
  const day=dateLabel(i,{weekday:'short'});
  const button=document.createElement('button');
  button.textContent=day;
  button.setAttribute('aria-label',day+' '+shortDate(i));
  picker.append(button);
  draw('text',{x,y:122,'text-anchor':'middle','font-size':12,fill:'#34576a'},day.slice(0,2));
  return draw('circle',{cx:x,cy:y,r:4,fill:'#174d6b'});
});
function showDecisions(index){
  const [closed,continued]=decisions[index]||decisions.reduce(([a,b],[c,d])=>[a+c,b+d],[0,0]);
  const percent=100*closed/(closed+continued);
  document.getElementById('closed').textContent=closed;
  document.getElementById('continued').textContent=continued;
  document.getElementById('rate').textContent=Math.round(percent)+'%';
  document.getElementById('period').textContent=index<0?shortDate(0)+' – '+shortDate(6):shortDate(index);
  document.getElementById('phone-count').textContent=closed+' of '+(closed+continued)+' left closed';
  document.getElementById('choices').style.setProperty('--share',percent+'%');
  dots.forEach((dot,i)=>{
    dot.setAttribute('r',i===index?7:4);
    dot.setAttribute('fill',i===index?'#d66331':'#174d6b');
  });
  [...picker.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index+1)));
}
[...picker.children].forEach((btn,i)=>btn.onclick=()=>showDecisions(i-1));
showDecisions(-1);
const detail=document.getElementById('detail');
for(const device of document.querySelectorAll('button.device')){
  device.onclick=()=>{
    const img=detail.querySelector('img');
    img.src=device.firstElementChild.src;
    img.alt=device.firstElementChild.alt;
    detail.showModal();
  };
}
detail.onclick=e=>{if(e.target===detail)detail.close()};
