
function swap1() {

    let x = document.getElementById("E").innerHTML;

    document.getElementById("E").innerHTML =
    document.getElementById("S").innerHTML;

    document.getElementById("S").innerHTML = x;

}


function swap2() {

    let x = document.getElementById("E").innerHTML;

    document.getElementById("E").innerHTML =
    document.getElementById("N").innerHTML;

    document.getElementById("N").innerHTML = x;

}


function swap3() {

    let x = document.getElementById("S").innerHTML;

    document.getElementById("S").innerHTML =
    document.getElementById("W").innerHTML;

    document.getElementById("W").innerHTML = x;

}


function restart() {

    document.getElementById("E").innerHTML = "";
    document.getElementById("S").innerHTML = "";
    document.getElementById("N").innerHTML = "";
    document.getElementById("W").innerHTML = "";

    document.getElementById("inputE").disabled = false;
    document.getElementById("inputS").disabled = false;
    document.getElementById("inputN").disabled = false;
    document.getElementById("inputW").disabled = false;

    document.getElementById("updateButton").disabled = false;

}


function updateDirections() {

    document.getElementById("E").innerHTML =
    document.getElementById("inputE").value;

    document.getElementById("S").innerHTML =
    document.getElementById("inputS").value;

    document.getElementById("N").innerHTML =
    document.getElementById("inputN").value;

    document.getElementById("W").innerHTML =
    document.getElementById("inputW").value;


    document.getElementById("inputE").disabled = true;
    document.getElementById("inputS").disabled = true;
    document.getElementById("inputN").disabled = true;
    document.getElementById("inputW").disabled = true;

    document.getElementById("updateButton").disabled = true;

}
