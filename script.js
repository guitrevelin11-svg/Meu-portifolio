const radios = document.querySelectorAll('input[name="slide"]');
const imagens = document.querySelectorAll('.img');
const opcoes = document.getElementById('opcoes');
const btnSim = document.getElementById('btnSim');
const btnNao = document.getElementById('btnNao');

let intervalo;
let bloqueado = false;

function atualizarGaleria() {
  imagens.forEach(img => {
    img.classList.remove('tremendo');
    img.style.pointerEvents = 'auto';
  });

  clearInterval(intervalo);

  radios.forEach((radio, index) => {
    if (radio.checked && imagens[index]) {

      if (radio.id === 'img7') {
        opcoes.style.display = 'block';
        bloqueado = true;

        imagens.forEach(img => {
          img.style.pointerEvents = 'none';
        });

        return;
      }

      intervalo = setInterval(() => {
        imagens[index].classList.remove('tremendo');
        void imagens[index].offsetWidth;
        imagens[index].classList.add('tremendo');
      }, 2500);
    }
  });
}

function resetarGaleria() {
  bloqueado = false;
  opcoes.style.display = 'none';
  radios[0].checked = true;

  imagens.forEach(img => {
    img.style.pointerEvents = 'auto';
  });

  atualizarGaleria();
}

radios.forEach(radio => {
  radio.addEventListener('change', atualizarGaleria);
});

btnSim.addEventListener('click', () => {
  window.location.href = "sim.html";
});


const overlayNao = document.getElementById('overlayNao');
const fecharOverlay = document.getElementById('fecharOverlay');

btnNao.addEventListener('click', () => {
  overlayNao.style.display = 'flex';
});

fecharOverlay.addEventListener('click', () => {
  overlayNao.style.display = 'none';
});

atualizarGaleria();

const somComer = new Audio('som/myinstants.mp3');

document.querySelectorAll('.img').forEach(img => {
  img.addEventListener('click', () => {
    somComer.currentTime = 0;
    somComer.play();
  });
});