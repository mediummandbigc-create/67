// Fetch games.json and render a list. Clicking a game loads its iframe.
(async function(){
  const listEl = document.getElementById('gamesList');
  const frame = document.getElementById('gameFrame');
  const info = document.getElementById('gameInfo');

  async function loadGames(){
    try{
      const res = await fetch('/data/games.json');
      if(!res.ok) throw new Error('Failed to load games.json: '+res.status);
      const games = await res.json();
      renderList(games);
    }catch(err){
      listEl.innerHTML = `<div style="padding:12px;color:#f88">Error loading games: ${err.message}</div>`;
      console.error(err);
    }
  }

  function renderList(games){
    listEl.innerHTML = '';
    games.forEach(g => {
      const card = document.createElement('div');
      card.className = 'game-card';
      card.innerHTML = `<h3>${escapeHtml(g.title)}</h3><p>${escapeHtml(g.description || '')}</p>`;
      card.addEventListener('click', ()=> loadGame(g));
      listEl.appendChild(card);
    });
    // auto-load first game if present
    if(games.length) loadGame(games[0]);
  }

  function loadGame(g){
    info.textContent = g.title + (g.description ? ' — '+g.description : '');
    // Set iframe src
    frame.src = g.src;
    // sandbox: support both `sandbox` (new) and `allow` (legacy in our JSON meaning sandbox)
    const sandboxVal = g.sandbox ?? g.allow ?? 'allow-scripts allow-same-origin';
    frame.setAttribute('sandbox', sandboxVal);
    // allowFeatures: set the iframe "allow" attribute for feature policy (e.g., "autoplay; fullscreen")
    if(g.allowFeatures){
      frame.setAttribute('allow', g.allowFeatures);
    } else if(g.allowFeature){
      // historic typo support
      frame.setAttribute('allow', g.allowFeature);
    } else {
      frame.removeAttribute('allow');
    }
    // optional: scrolling
    if(g.scrolling)
      frame.setAttribute('scrolling', g.scrolling);
    else
      frame.removeAttribute('scrolling');
  }

  // simple html escaper
  function escapeHtml(s){
    return String(s).replace(/[&<>\"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  }

  await loadGames();
})();
