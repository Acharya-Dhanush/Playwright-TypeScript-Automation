function divide(a: number, b: number) {
    if (b === 0) {
        throw new Error("can not be divide by zero")
    }
    return a / b;

}
try {
    let result = divide(10, 0);
    console.log(result);
} catch (error) {
    console.log("Error is handeled");
}