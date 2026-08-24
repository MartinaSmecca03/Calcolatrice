const display = document.querySelector(".display");
const backspace = document.querySelector(".backspace");
const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        if(value === "C"){
            display.value = "";
        }

        else if (value === "=") {

            if(display.value===""){
                display.value="Errore";
                return;
            }

            try {
                display.value = eval(display.value);
            } catch {
                display.value = "Errore";
            }
        }

        else{
            display.value += value;
        }
    });
});

// cancella ultimo carattere
backspace.addEventListener("click", () => {
    display.value = display.value.slice(0, -1);
});