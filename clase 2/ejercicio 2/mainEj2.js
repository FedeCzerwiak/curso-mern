const newTask = document.getElementById("NuevaTarea");
const manipulateTask = document.getElementById("Lista");
var childCount = null;

//Espero un Enter
newTask.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        //Variable para agregar numero delante de la tarea
        childCount = childCount + 1;
        //Creo el elemento
        var h = document.createElement("h2");
        //Creo nodo de text
        var text = document.createTextNode(childCount + ". " + newTask.value);
        //appendChild del nodo al elemento
        h.appendChild(text);
        var element = document.getElementById("Lista");
        //appendChild del elemento al elemento ya existente
        element.appendChild(h);
        //Elimino cualquier valor en el input
        newTask.value = '';
        //Funcionalidad
        h.addEventListener('click', function(){
            h.style.textDecoration = "line-through";
        })
        h.addEventListener('dblclick', function(){
            element.removeChild(h);
        })
    }
});



   

