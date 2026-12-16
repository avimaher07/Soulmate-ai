const modal = document.getElementById('noticeModal');
const openModal = () => { modal.classList.add('show'); modal.setAttribute('aria-hidden','false'); };
const closeModal = () => { modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); };
['createBtn','bottomCreate','loginBtn','signupBtn'].forEach(id => {
  document.getElementById(id).addEventListener('click', openModal);
});
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('modalOk').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('menuToggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
  document.querySelector('.nav-links').classList.remove('open');
}));
