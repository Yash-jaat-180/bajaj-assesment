const gcd = (a, b) => {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return Math.abs(a);
};

const lcm = (a, b) => {
    return Math.abs(a * b) / gcd(a, b);
};

const getLCM = (arr) => {
    if (arr.length === 0) return 0;

    let result = arr[0];

    for (let i = 1; i < arr.length; i++) {
        result = lcm(result, arr[i]);
    }

    return result;
};

module.exports = getLCM;
