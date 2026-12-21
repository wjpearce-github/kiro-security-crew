const list = document.getElementById('labs');
const form = document.getElementById('add-lab');

async function loadLabs() {
  const res = await fetch('/api/labs');
  const labs = await res.json();
  list.innerHTML = '';
  for (const lab of labs) {
    const item = document.createElement('li');
    item.className = lab.done ? 'done' : '';

    const title = document.createElement('span');
    title.textContent = lab.title;

    const track = document.createElement('small');
    track.textContent = lab.track;

    item.append(title, track);

    if (!lab.done) {
      const button = document.createElement('button');
      button.textContent = 'Mark done';
      button.addEventListener('click', async () => {
        await fetch(`/api/labs/${lab.id}/complete`, { method: 'POST' });
        loadLabs();
      });
      item.append(button);
    }

    list.append(item);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  await fetch('/api/labs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: document.getElementById('title').value,
      track: document.getElementById('track').value
    })
  });
  form.reset();
  loadLabs();
});

loadLabs();
