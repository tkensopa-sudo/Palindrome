
function isPalindrome(word) {
  let lowerCase = word.toLowerCase();

  let reverdWord = "";

  for (let i = lowerCase.length - 1; i >= 0; i--) {
    reverdWord = reverdWord + lowerCase[i]; 
    // reverdWord += lowerCase[i] เหมือนกัน
    } return lowerCase === reverdWord;
  } 
  console.log(isPalindrome("racecar"));
  console.log(isPalindrome("Madam"));
  console.log(isPalindrome("moonlight"));
  console.log(isPalindrome("aviary"));