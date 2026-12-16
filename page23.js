
let username = document.getElementById("username");

let message = document.getElementById("message");

let submitButton = document.getElementById("submitButton");


username.addEventListener("keyup", function() {

    let value = username.value;

    if (value.length < 5) {

        message.innerHTML = "Username must be at least 5 characters.";

        message.classList.add("text-red-500");
        message.classList.remove("text-green-500");

        submitButton.disabled = true;

    }

    else if (!/^[A-Za-z0-9]+$/.test(value)) {

        message.innerHTML = "Username can only contain letters and numbers.";

        message.classList.add("text-red-500");
        message.classList.remove("text-green-500");

        submitButton.disabled = true;

    }

    else {

        message.innerHTML = "Username is valid!";

        message.classList.add("text-green-500");
        message.classList.remove("text-red-500");

        submitButton.disabled = false;

    }

});
