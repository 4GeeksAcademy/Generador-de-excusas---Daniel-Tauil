
window.onload = function () {

  let who = ['Estaba enfermo', 'No pude terminar', 'No tuve tiempo', 'Perdi las llaves de casa'];
  let action = ['El perro se la comio', 'Estuve muy ocupado', 'Me dio gripe'];
  let what = ['Tuve que cuidar a mis hermanos', 'No entendi la tarea', 'Habia mucho trafico']
  let when = ['La tarea era demasiado dificil', 'Perdi mi tarea'];

  function random(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  let excuse = random(who) + " " +
               random(action) + " " +
               random(what) + " " +
               random(when) + ".";

  document.getElementById("excuse").innerHTML = excuse;
};

