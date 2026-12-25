function isPalindrome(word) {
    if (!word || word.length === 1) return true
      
  for (let i =0; i < word.length; i++) {
        const check = word[0] === word.charAt(word.length-1)
        let substring = word.slice(1, -1)
        if (check === true ) return isPalindrome(substring)

        return false
    
    }
  
    
}
//Checking with empty. Expected: true
isPalindrome()
//Checking with car. Expected: false
isPalindrome('car')
//Checking with racecar. Expected: true
isPalindrome('racecar')
//Checking with a. Expected: true
isPalindrome('a')