window.Flipbook = (function(){
  let state = { pages: [], index: 0, root: null };

  function render(){
    const {root, pages, index} = state;
    root.innerHTML = '';
    const left = pages[index];
    const right = pages[index+1];
    if(left){ root.appendChild(makePage(left, false)); }
    if(right){ const p = makePage(right, true); root.appendChild(p); }
  }

  function makePage(page, isRight){
    const el = document.createElement('div');
    el.className = 'page' + (isRight?' is-right':'');
    el.innerHTML = `
      <div class="img" style="background-image:url('${page.image}')"></div>
      <div class="txt"><strong>${page.title||''}</strong><br>${page.text||''}</div>
    `;
    el.addEventListener('click', ()=> isRight ? next() : prev());
    return el;
  }

  function next(){
    if(state.index + 2 >= state.pages.length) return;
    state.index += 2; animate('next');
  }
  function prev(){
    if(state.index - 2 < 0) return;
    state.index -= 2; animate('prev');
  }

  function animate(dir){
    // simple re-render with flip class
    render();
    const pages = state.root.querySelectorAll('.page');
    if(dir==='next'){
      pages[0] && pages[0].classList.add('flip-out');
      pages[1] && pages[1].classList.add('flip-in');
    }else{
      pages[0] && pages[0].classList.add('flip-in');
      pages[1] && pages[1].classList.add('flip-out');
    }
  }

  function init(root, book){
    state.root = root;
    state.pages = book.pages || [];
    state.index = 0;
    render();
  }

  return { init, next, prev };
})();
