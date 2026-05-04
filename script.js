const STORAGE_KEY = 'memo-app-memos';

const memoForm = document.getElementById('memo-form');
const memoInput = document.getElementById('memo-input');
const memoList = document.getElementById('memo-list');

let memos = loadMemos();

function loadMemos() {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveMemos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
}

function addMemo(text) {
  memos.unshift({
    id: Date.now() + Math.random(),
    text,
  });

  saveMemos();
  renderMemos();
}

function deleteMemo(id) {
  memos = memos.filter((memo) => memo.id !== id);
  saveMemos();
  renderMemos();
}

function renderMemos() {
  memoList.innerHTML = '';

  if (memos.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'No memos yet.';
    memoList.appendChild(empty);
    return;
  }

  for (const memo of memos) {
    const item = document.createElement('li');
    item.className = 'memo-item';

    const text = document.createElement('span');
    text.className = 'memo-text';
    text.textContent = memo.text;

    const delButton = document.createElement('button');
    delButton.className = 'delete-btn';
    delButton.type = 'button';
    delButton.textContent = 'Delete';
    delButton.addEventListener('click', () => deleteMemo(memo.id));

    item.append(text, delButton);
    memoList.appendChild(item);
  }
}

memoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = memoInput.value.trim();

  if (!text) {
    memoInput.focus();
    return;
  }

  addMemo(text);
  memoInput.value = '';
  memoInput.focus();
});

renderMemos();
