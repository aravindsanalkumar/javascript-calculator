const display = document.getElementById('display');

console.log(display);

function appendToDisplay(input){
    display.value += input;
}


function clearDisplay(){
    display.value = '';
}

function calculate(){
    display.value = eval(display.value);
}