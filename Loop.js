// Part 1: Stack Overflow
let counter = 0;

function countStack() {
  counter++;
  countStack();
}

function testStack() {
  counter = 0;

  try {
    countStack();
  } catch (error) {
    console.log("Stack size:", counter);
    console.log(error);

    document.getElementById("stackResult").textContent =
      "Maximum stack size was around: " + counter;
  }
}

// Part 3: Deferred Execution
let primeContainer = document.getElementById("primeList");

function isPrime(num) {
  if (num < 2) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

function showPrimes(n) {
  primeContainer.innerHTML = "";

  let currentNumber = 2;

  function checkNextNumber() {
    if (currentNumber > n) {
      alert("The calculation is finished.");
      return;
    }

    if (isPrime(currentNumber)) {
      let p = document.createElement("p");
      p.textContent = currentNumber;
      primeContainer.appendChild(p);
    }

    currentNumber++;

    setTimeout(checkNextNumber, 0);
  }

  checkNextNumber();
}