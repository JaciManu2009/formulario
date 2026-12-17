
const emailInput = document.querySelector("#emailInput");
const resultMessage = document.querySelector("#resultMessage");
const emailForm = document.querySelector("#emailForm");

const validaEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

// Verifica enquanto digita
emailInput.addEventListener("input", function () {

    const email = emailInput.value;

    if (email === "") {
        resultMessage.textContent = "";
    } 
    else if (validaEmail(email)) {
        resultMessage.textContent = "E-mail válido!";
        resultMessage.style.color = "green";
    } 
    else {
        resultMessage.textContent = "E-mail inválido!";
        resultMessage.style.color = "red";
    }

});

// Verifica ao enviar
emailForm.addEventListener("submit", function (event) {

    if (!validaEmail(emailInput.value)) {
        event.preventDefault();

        resultMessage.textContent = "E-mail inválido!";
        resultMessage.style.color = "red";
    }

});
