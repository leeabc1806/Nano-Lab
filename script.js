document.addEventListener('DOMContentLoaded', () => {
  console.log('Portfolio website loaded');

  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.style.display === 'flex';
      nav.style.display = open ? 'none' : 'flex';
      if (!open) nav.style.flexDirection = 'column';
    });
  }

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting));
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // Filters
  const filters = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.card');
  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    cards.forEach(card => {
      const match = f === 'all' || card.dataset.category === f;
      card.style.display = match ? '' : 'none';
    });
  }));

  // Comments (localStorage stub)
  const loadComments = (postId) => JSON.parse(localStorage.getItem('comments:' + postId) || '[]');
  const saveComments = (postId, list) => localStorage.setItem('comments:' + postId, JSON.stringify(list));

  document.querySelectorAll('.comments').forEach(container => {
    const postId = container.dataset.postId;
    const render = () => {
      const list = loadComments(postId);
      container.innerHTML = list.map(c => `<div class="comment"><b>${c.name}</b> — ${c.text}</div>`).join('');
    };
    render();
  });

  document.querySelectorAll('.comment-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const postId = form.dataset.postId;
      const name = form.querySelector('[name=name]').value.trim();
      const text = form.querySelector('[name=comment]').value.trim();
      if (!name || !text) return;
      const list = JSON.parse(localStorage.getItem('comments:' + postId) || '[]');
      list.push({ name, text, t: Date.now() });
      localStorage.setItem('comments:' + postId, JSON.stringify(list));
      form.reset();
      const container = document.querySelector(`.comments[data-post-id="${postId}"]`);
      if (container) {
        container.innerHTML = list.map(c => `<div class="comment"><b>${c.name}</b> — ${c.text}</div>`).join('');
      }
    });
  });

  // Contact form stub (replace with your email API)
  const contact = document.getElementById('contact-form');
  if (contact) {
    contact.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = document.getElementById('contact-status');
      status.textContent = 'Sending...';
      const data = Object.fromEntries(new FormData(contact).entries());
      try {
        // TODO: Replace with a real endpoint (EmailJS, Formspree, or custom).
        // await fetch('/api/send-email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        await new Promise(r => setTimeout(r, 600));
        status.textContent = '메시지가 전송되었습니다(데모). 이메일 API를 연결하면 실제로 수신할 수 있습니다.';
        contact.reset();
      } catch (err) {
        status.textContent = '전송에 실패했습니다. 잠시 후 다시 시도하세요.';
      }
    });
  }
});



