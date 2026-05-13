function findThreeLettersWord(arr) {
  return arr.find(word => word.length === 3);
}
let words = ['Green', 'Red', 'Blue'];
console.log(findThreeLettersWord(words));