const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const themeToggle = document.querySelector('.theme-toggle');
const copyPhoneButton = document.querySelector('[data-copy-phone]');

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

themeToggle?.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
});

copyPhoneButton?.addEventListener('click', async () => {
  const phone = copyPhoneButton.getAttribute('data-copy-phone') || '0975457725';
  try {
    await navigator.clipboard.writeText(phone);
    const oldText = copyPhoneButton.textContent;
    copyPhoneButton.textContent = 'Đã sao chép SĐT';
    setTimeout(() => { copyPhoneButton.textContent = oldText; }, 1600);
  } catch {
    alert(`Số điện thoại: ${phone}`);
  }
});
