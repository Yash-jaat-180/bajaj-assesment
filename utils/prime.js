const isPrime = (num) => {
    if (num < 2) return false;

    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) return false;
    }

    return true;
};

const getPrimeNumbers = (arr) => {
    return arr.filter(isPrime);
};

module.exports = getPrimeNumbers;
