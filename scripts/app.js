window.toast = function(msg){
  let t = document.getElementById('toast');
  if(!t){
    t = document.createElement('div');
    t.id = 'toast';
    t.style.position = 'fixed';
    t.style.left = '50%';
    t.style.bottom = '24px';
    t.style.transform = 'translateX(-50%)';
    t.style.background = '#222';
    t.style.color = '#fff';
    t.style.padding = '10px 14px';
    t.style.borderRadius = '999px';
    t.style.boxShadow = '0 8px 20px rgba(0,0,0,.2)';
    t.style.fontSize = '13px';
    t.style.zIndex = '9999';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = '1';
  setTimeout(()=> t.style.opacity = '0', 1500);
}

window.App = {
  storage: {
    key: 'ikd_books',
    all(){
      try{ return JSON.parse(localStorage.getItem(this.key) || '[]'); }catch(e){ return []; }
    },
    save(doc){
      const list = this.all();
      const idx = list.findIndex(d=>d.id===doc.id);
      if(idx>=0) list[idx] = doc; else list.push(doc);
      localStorage.setItem(this.key, JSON.stringify(list));
    },
    find(id){ return this.all().find(d=> d.id===id); }
  },
  images: {
    covers: [ 'assets/rocket.svg', 'assets/cloud.svg', 'assets/star.svg' ],
    pickCover(i=0){ const arr = this.covers; return arr[i % arr.length]; }
  }
};
