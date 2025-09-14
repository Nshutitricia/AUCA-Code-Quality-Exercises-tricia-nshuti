// Reverse Vowels In A String

function reverseVowels(str) {
  const vowels = "aeiouAEIOU"
  const allVowels = str.split("").filter((char)=> vowels.includes(char)).reverse()
  return str.split("").map((char)=> vowels.includes(char) ? allVowels.shift() : char).join("")
}
