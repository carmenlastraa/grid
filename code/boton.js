const parrafo1=document.getElementById("párrafo 1")
const parrafo2=document.getElementById("juan el mejor")
const parrafo3=document.getElementById("párrafo 3")
const hazAlgo = document.getElementById("elBoton");

hazAlgo.onclick = function () {
 document.body.style.backgroundColor = "#f2f925ff";
 parrafo1.style.color="rgb(23, 236, 172)";
}
const hazOtraCosa = document.getElementById("otroBoton");

hazOtraCosa.onclick = function () {
 document.body.style.backgroundColor = "#c65df6ff";
 parrafo2.style.color="rgb(23, 236, 207)";
}

const hazUnaTerceraCosa = document.getElementById("tercerBoton");

hazUnaTerceraCosa.onclick = function () {
 document.body.style.backgroundColor = "rgb(81, 240, 150)";
 parrafo3.style.color="rgb(236, 176, 23)";
}