const form = document.querySelector('#movieForm');
const button = document.querySelector('#generate');
const statusBox = document.querySelector('#status');
let latestSeries = null;

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const idea = document.querySelector('#idea').value.trim();
  if (!idea) return;
  button.disabled = true;
  button.textContent = 'Creating your 10 episodes…';
  statusBox.className = 'status';
  statusBox.textContent = 'Writing the full story, maintaining character continuity, and preparing the finale. This can take a little while.';
  document.querySelector('#results').classList.add('hidden');
  try {
    const response = await fetch('/api/generate', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: document.querySelector('#title').value.trim(),
        genre: document.querySelector('#genre').value,
        idea,
        audience: document.querySelector('#audience').value,
        episodeMinutes: document.querySelector('#minutes').value
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Generation failed.');
    latestSeries = data;
    renderSeries(data);
    statusBox.textContent = 'Your complete 10-episode series is ready. Episode 10 is the final ending.';
  } catch (error) {
    statusBox.className = 'status error';
    statusBox.textContent = error.message;
  } finally {
    button.disabled = false;
    button.innerHTML = '<span>✦</span> Generate my 10-episode movie <span>→</span>';
  }
});

function renderSeries(data) {
  document.querySelector('#seriesTitle').textContent = data.seriesTitle || 'Your Movie Series';
  document.querySelector('#logline').textContent = data.logline || '';
  const chars = document.querySelector('#characters');
  chars.innerHTML = '';
  (data.characters || []).forEach(c => {
    const el = document.createElement('div'); el.className = 'character';
    const name = document.createElement('b'); name.textContent = c.name;
    const desc = document.createElement('span'); desc.textContent = c.description;
    el.append(name, desc); chars.append(el);
  });
  const list = document.querySelector('#episodes'); list.innerHTML = '';
  data.episodes.forEach((ep, index) => {
    const details = document.createElement('details'); details.className = 'episode';
    if (index === 0) details.open = true;
    const summary = document.createElement('summary');
    const num = document.createElement('span'); num.className = 'num'; num.textContent = `EP ${String(ep.number).padStart(2,'0')}`;
    const title = document.createElement('span'); title.className = 'ep-title'; title.textContent = ep.title;
    const arrow = document.createElement('span'); arrow.textContent = '＋';
    summary.append(num, title, arrow);
    const content = document.createElement('div'); content.className = 'ep-content';
    addText(content, 'Episode summary', ep.summary);
    addText(content, 'Full script', ep.script);
    (ep.scenes || []).forEach(scene => {
      const block = document.createElement('div'); block.className = 'scene';
      const heading = document.createElement('b'); heading.textContent = `SCENE ${scene.scene}`; block.append(heading);
      [['Visual prompt',scene.visualPrompt],['Camera',scene.camera],['Dialogue',scene.dialogue],['Sound',scene.sound]].forEach(([label,value]) => {
        const p = document.createElement('p'); const strong = document.createElement('strong'); strong.textContent = `${label}: `; p.append(strong, document.createTextNode(value || '')); block.append(p);
      });
      content.append(block);
    });
    addText(content, index === 9 ? 'FINAL ENDING' : 'Episode ending', ep.endingHook);
    details.append(summary, content); list.append(details);
  });
  document.querySelector('#results').classList.remove('hidden');
  document.querySelector('#results').scrollIntoView({ behavior: 'smooth' });
}
function addText(parent, heading, value) {
  const h = document.createElement('h4'); h.textContent = heading;
  const p = document.createElement('p'); p.textContent = value || '';
  parent.append(h,p);
}
document.querySelector('#download').addEventListener('click', () => {
  if (!latestSeries) return;
  const blob = new Blob([JSON.stringify(latestSeries, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `${(latestSeries.seriesTitle || 'movie-series').replace(/[^a-z0-9-_]+/gi,'-').toLowerCase()}-10-episodes.json`;
  a.click(); URL.revokeObjectURL(url);
});
