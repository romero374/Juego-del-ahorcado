const palabras = ["javascript","programa","ahorcado","computador","desarrollo","internet","variable","funcion"];
let palabra,separada,vidas,aciertos;

const palabraP = document.getElementById('palabra');
const intentosSpan = document.getElementById('intentos');
const letrasDiv = document.getElementById('letras');
const mensajeP = document.getElementById('mensaje');
const reiniciarBtn = document.getElementById('reiniciar');

function iniciar(){
  palabra = palabras[Math.floor(Math.random()*palabras.length)];
  separada = palabra.split('');
  vidas = 6;
  aciertos = new Set();
  mensajeP.textContent = '';
  renderizar();
  crearTeclado();
}
function renderizar(){
  palabraP.innerHTML = separada.map(l => aciertos.has(l) ? l : "_").join(' ');
  intentosSpan.textContent = vidas;
  if(!palabraP.textContent.includes('_')){
    mensajeP.textContent = "¡Ganaste! 🎉";
    deshabilitarTeclado();
  } else if(vidas<=0){
    mensajeP.textContent = `Perdiste. La palabra era: ${palabra}`;
    deshabilitarTeclado();
  }
}
function crearTeclado(){
  letrasDiv.innerHTML = '';
  for(let i=97;i<=122;i++){
    const letra = String.fromCharCode(i);
    const btn = document.createElement('button');
    btn.textContent = letra;
    btn.addEventListener('click', ()=> manejarLetra(letra,btn));
    letrasDiv.appendChild(btn);
  }
}
function manejarLetra(l,btn){
  btn.disabled = true;
  if(separada.includes(l)){
    aciertos.add(l);
  } else {
    vidas--;
  }
  renderizar();
}
function deshabilitarTeclado(){
  document.querySelectorAll('.letras button').forEach(b=>b.disabled=true);
}
reiniciarBtn.addEventListener('click', iniciar);
iniciar();
