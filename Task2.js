const display = document.getElementById("display");

/* Add Values */
function appendValue(value){

    display.value += value;

}

/* Clear Screen */
function clearDisplay(){

    display.value = "";

}

/* Delete Last Character */
function deleteLast(){

    display.value = display.value.slice(0,-1);

}

/* Calculate Result */
function calculate(){

    try{

        display.value = eval(display.value);

    }
    catch{

        display.value = "Error";

    }

}

/* Keyboard Support */

document.addEventListener("keydown", function(event){

    const key = event.key;

    if(
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%"
    ){

        appendValue(key);

    }

    else if(key === "Enter"){

        calculate();

    }

    else if(key === "Backspace"){

        deleteLast();

    }

    else if(key === "Escape"){

        clearDisplay();

    }

});