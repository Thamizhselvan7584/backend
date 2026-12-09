const checkEvenOdd = (num) => {
  for (let a = 0; a < num.length; a++) {
    if (num[a] % 2 === 0) {
      console.log(`this Even number ${num[a]}`);
    } else {
      console.log(`this Odd number ${num[a]}`);
    }
  }
};

export default checkEvenOdd;