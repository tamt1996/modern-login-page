const password = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const form = document.querySelector(".login-form");

togglePassword.addEventListener("click", function(){

    if(password.type === "password"){

        password.type = "text";

        togglePassword.innerText = "🙈";

    }else{

        password.type = "password";

        togglePassword.innerText = "👁️";

    }

});

form.addEventListener("submit", function(e){

    e.preventDefault();

    const button = document.querySelector("button");

    button.innerText = "Loading...";

    button.style.opacity = "0.7";

    setTimeout(function(){

        button.innerText = "Success ✓";

        button.style.background = "linear-gradient(to right, #00b09b, #96c93d)";

        button.style.opacity = "1";

    }, 1500);

});