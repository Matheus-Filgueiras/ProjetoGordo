// Menu hamburguer
const burger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
if (burger && menu){
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('show');
    burger.classList.toggle('active');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Atualiza ano no rodapé
const yearSpan = document.getElementById('year');
if (yearSpan){ yearSpan.textContent = new Date().getFullYear(); }

// Inicializa animações AOS
document.addEventListener('DOMContentLoaded', function() {
  // Simula AOS se não estiver disponível
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-quad',
      once: true,
      offset: 100
    });
  } else {
    // Fallback para caso AOS não carregue
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }
});

// Simulações simples de formulário (sem backend)
const contactForm = document.getElementById('contactForm');
if (contactForm){
  const status = document.getElementById('formStatus');
  const sendBtn = document.getElementById('sendBtn');
  sendBtn.addEventListener('click', () => {
    // Validação rápida
    const nome = document.getElementById('c_nome').value.trim();
    const email = document.getElementById('c_email').value.trim();
    const assunto = document.getElementById('c_assunto').value.trim();
    const msg = document.getElementById('c_msg').value.trim();
    if (!nome || !email || !assunto || !msg){
      status.textContent = 'Preencha todos os campos.';
      status.style.color = '#ef5350';
      return;
    }
    status.textContent = 'Mensagem enviada! (demonstração)';
    status.style.color = '#1eb980';
    contactForm.reset();
  });
}

const loginBtn = document.getElementById('loginBtn');
if (loginBtn){
  loginBtn.addEventListener('click', () => {
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();
    if (email && senha.length >= 6){
      alert('Login efetuado (demonstração).');
    } else {
      alert('Preencha e-mail e senha (mín. 6 caracteres).');
    }
  });
}

const signupBtn = document.getElementById('signupBtn');
if (signupBtn){
  signupBtn.addEventListener('click', () => {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email2').value.trim();
    const senha = document.getElementById('senha2').value.trim();
    if (nome && email && senha.length >= 6){
      alert('Cadastro efetuado (demonstração).');
    } else {
      alert('Preencha todos os campos (senha mín. 6 caracteres).');
    }
  });
}