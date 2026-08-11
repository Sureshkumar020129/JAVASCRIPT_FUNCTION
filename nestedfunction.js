function outerFunction() {
    let outerVariable = "outer function";
    console.log(outerVariable);

    function innerFunction() {
        let innerVariable = "inner function";
        console.log(innerVariable);
    }
    innerFunction();
}
outerFunction();