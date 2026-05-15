(function () {
  'use strict';

  const list = document.getElementById('todo-list');
  const input = document.getElementById('todo-input');
  const toggle = document.getElementById('toggle-input');

  list.addEventListener('click', function (event) {
    const target = event.target;
    if (target.classList.contains('check')) {
      const item = target.parentElement;
      item.style.transition = 'opacity 0.5s';
      item.style.opacity = '0';
      setTimeout(function () { item.remove(); }, 500);
      return;
    }
    const li = target.closest('li');
    if (li && list.contains(li)) {
      li.classList.toggle('completed');
    }
  });

  input.addEventListener('keypress', function (event) {
    if (event.key !== 'Enter') return;
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.className = 'check';
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = '&#10003;';
    li.appendChild(span);
    li.appendChild(document.createTextNode(' ' + text));
    list.appendChild(li);
  });

  toggle.addEventListener('click', function () {
    input.hidden = !input.hidden;
  });
})();
