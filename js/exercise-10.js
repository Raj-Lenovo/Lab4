function createSquarer() {
    let outputElement = document.getElementById("output");
    return function() {
        let num = parseFloat(document.getElementById("numberInput").value);
        if (isNaN(num)) {
            outputElement.innerHTML = `<h1>Please enter a valid number.</h1>`;
        } else {
            let result = num * num;
            outputElement.innerHTML = `<h1>Square of ${num} is ${result}</h1>`;
        }
    };
}
window.squareIt = createSquarer();