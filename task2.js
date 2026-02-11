function sumToN(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    return sum;
}

let result = sumToN(5);
console.log("Sum =", result);