function lengthOfLongestSubstring(s) {
    // Let us keep track of where we last saw each character
    let seen = new Map();
    let start = 0;
    let longest = 0;

    for (let i = 0; i < s.length; i++) {
        let currentChar = s[i];

       
        if (seen.has(currentChar) && seen.get(currentChar) >= start) {
           
            start = seen.get(currentChar) + 1;
        }

       
        seen.set(currentChar, i);

        // We check if this window is longer than what we've found
        let currentLength = i - start + 1;
        if (currentLength > longest) {
            longest = currentLength;o
        }
    }

    return longest;
}

// testing it out
console.log(lengthOfLongestSubstring("abcabcbb")); // should be 3 ("abc")
console.log(lengthOfLongestSubstring("bbbbb"));    // should be 1 ("b")
