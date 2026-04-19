function largestNumberOfAnArray(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}



function hasPalindromeOrNot(str) {
  let reversedString = str.split("").reverse().join("");
  if (reversedString == str) {
    return true;
  }
  return false;
}



function sumOfArrayElements(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}


function countVowels(str) {
  const vowels = "aeiou";
  let totalVowel = 0;
  const lowerStr = str.toLowerCase();

  for (let char of lowerStr) {
    if (vowels.includes(char)) totalVowel++;
  }
  return totalVowel;
}


function evenOrOdd(arr) {
  const oddNumbers = arr.filter((n) => n % 2 === 0);
  return oddNumbers;
}



function minimumNumberOfAnArray(arr) {
  let minimum = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < minimum) {
      minimum = arr[i];
    }
  }
  return minimum;
}


function removeDuplicates(num) {
  return [...new Set(num)];
}


function generateMultiplicationTable(num) {
  for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
  }
}



function reversedString(str) {
  return str.split("").reverse().join("");
}


function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    let output = "";
    if (i % 3 === 0) output += "Fizz";
    if (i % 5 === 0) output += "Buzz";
    console.log(output || i); 
  }
}
