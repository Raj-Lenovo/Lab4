function square(base) {
    return function(num) {
        return base * num;
    };
}
let squareIt = square(5);
alert("The square of 5 = " + squareIt(5));