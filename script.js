function addMovie() {
    var inputTitle = document.getElementById("inputTitle").value;
    var inputYear = document.getElementById("inputYear").value;
    var inputActors = document.getElementById("inputActors").value;
    var li = document.createElement("li");
    li.innerHTML = "<input type='checkbox'> " + inputTitle + ", " + inputYear + ", " + inputActors;
    // li.innerHTML = "<input type='checkbox'> Casino Royal, 2006, Daniel Craig, Eva Green</li>"
    var lista = document.getElementById("movies");
    lista.appendChild(li)
}

function deleteMovies() {
    var lista = document.getElementById("movies");
    var checkedBoxes = document.querySelectorAll("#movies > li > input[type='checkbox']:checked");

    for (var i = 0; i < checkedBoxes.length; i++) {
        lista.removeChild(checkedBoxes[i].parentNode);
    }
}
