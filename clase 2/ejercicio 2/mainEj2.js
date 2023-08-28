const newTask = document.getElementById("NuevaTarea");
const manipulateTask = document.getElementById("Lista");
var childCount = null;

newTask.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        childCount = childCount + 1;
        var tag = document.createElement("h2");
        var text = document.createTextNode(childCount + "." + newTask.value);
        tag.appendChild(text);
        var element = document.getElementById("Lista");
        element.appendChild(tag);
    }
});



   

