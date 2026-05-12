const card = document.getElementById('card');

// Lista com os IDs dos áudios que adicionamos no HTML
const sons = ['sfx1', 'sfx2', 'sfx3', 'sfx4', 'sfx5'];

// 1. Efeito de inclinação (MouseMove)
card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const rotateY = ((x / rect.width) - 0.5) * 30;
  const rotateX = ((y / rect.height) - 0.5) * -30;
  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  card.style.setProperty('--mx', (x / rect.width) * 100 + '%');
  card.style.setProperty('--my', (y / rect.height) * 100 + '%');
});

card.addEventListener('mouseleave', () => {
  card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
});

// 2. Tocar som aleatório ao clicar
card.addEventListener('click', () => {
  const sorteio = Math.floor(Math.random() * sons.length);
  const audioSelecionado = document.getElementById(sons[sorteio]);

  // Para qualquer som que esteja tocando antes de começar o novo
  sons.forEach(id => {
    const a = document.getElementById(id);
    if (a) {
      a.pause();
      a.currentTime = 0;
    }
  });

  // Toca o áudio sorteado
  if (audioSelecionado) {
    audioSelecionado.play();
  }
});
