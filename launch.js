// Set live after the product page is available. Use the provider token from App Store Connect for campaign attribution.
const store = {live:true, provider:'', id:'6836308021'};
function storeLink(source) {
  const url = new URL('https://apps.apple.com/app/id'+store.id);
  if(store.provider){
    url.search = new URLSearchParams({pt:store.provider,ct:source,mt:'8'});
  }
  return url.href;
}
if(store.live){
  for(const link of document.querySelectorAll('[data-install]')){
    const source = link.dataset.install || location.pathname.split('/').filter(Boolean).pop() || 'home';
    link.href=storeLink(source);
    link.textContent=link.dataset.label || 'Download on the App Store';
    link.addEventListener('click',event=>{
      if(!matchMedia('(pointer:fine) and (min-width:800px)').matches) return;
      const dialog=document.querySelector('#install');
      if(!dialog) return;
      event.preventDefault();
      dialog.querySelector('a').href=link.href;
      dialog.showModal();
    });
  }
}
