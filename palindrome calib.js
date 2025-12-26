/*//p-7 Writing Analytics Tool
let input = document.getElementById("input")
let btn = document.getElementById("btn")
let disText = document.getElementById("display-text")

btn.onclick = cleanregex

function cleanregex(){
    let para = input.value
    let str = para.replace(/[^a-z0-9A-z\s]/g, "")
    let cleanstr = str.trim().toLowerCase()
   
    wordcount(cleanstr)
}

function wordcount(cleanstr){
    let wordArray = cleanstr.split(" ")
    disText.innerHTML = "Word count: " + wordArray.length

    characterCount(wordArray)
}

function characterCount(wordArray){
    let count = 0
    //let characters = wordArray.map(character => character.split(""))
    //console.log(characters.length)
    // i know i can use other methods but i am not in the mood 😆
    for(let char of wordArray){
        let newarray = char.split("")
        let character = newarray.length
        count = count + character 
    }
    let newp = document.createElement("p")
    newp.innerHTML = "Character  Count: " + count
    disText.appendChild(newp)
  
    repeatchar(wordArray)
}

function repeatchar(wordArray){
    let letterCounts = {} 
    console.log("works")
    let allLetters = wordArray.join("").split("")
    console.log(allLetters)
    for(let alp of allLetters){  
        if(letterCounts[alp]){ // => [alp] means: use the value inside alp as the key name
            letterCounts[alp] = letterCounts[alp] + 1 //letterCounts["h"]  = undefined
        } else{
            letterCounts[alp] = 1 
        }console.log("Final scoreboard:", letterCounts)
    }
//letterCounts[alp] uses bracket notation, it looks up a property using the value of the variable alp (so if alp is "h", letterCounts[alp] is
//letterCounts["h"]). That lets you dynamically create/update keys like { h: 1 } when counting letters. 
    let highestCount = 0     
    let mostFrequentLetter = ""
    
    for(let letter in letterCounts){
        if(letterCounts[letter] > highestCount){
            highestCount = letterCounts[letter]
            mostFrequentLetter = letter
        } 
    }
    let newp = document.createElement("p")
    newp.innerHTML = `Most frequent: ${mostFrequentLetter} (appears ${highestCount} times)`
    disText.appendChild(newp)
}*/ 

//p-8 Search Highlight System

let input = document.getElementById("input")
let btn = document.getElementById("btn")
let highlight = document.getElementById("highlight")
let paragraphs = document.querySelectorAll('#getit p')
// this gives me an array of p
//let para1 = document.getElementById("para1")

btn.addEventListener("click" , searchwords)

let num = 0

function searchwords(){
    
    removeHighlights()

    //console.log(paragraphs)//Painful version
    //let str = input.value.trim
    //let regex = new RegExp(`\\b${str}\\b`, "gi")
    //for(let para of paragraphs){
    //    if(str === ""){
    //        highlight.innerHTML =`<strong style="color:red;"> Please enter search word! </strong>`
    //       return
    //  }
    //   let count = para.textContent.match(regex)
    //    let newHtml = para.innerHTML.replace(regex, `<span style="background-color: brown; "class="highlight">$&</span>`)
    //     para.innerHTML = newHtml
    // 
    //    if(count === null){
    //       console.log("move on")
    //  } else{
    //       console.log(count.length)
    //      for(let counts of count){
    //          num = num + counts.length
    //     } console.log(num)       
    //   } 
    // } num = 0 
    // wordCount(count)
//}

//unction wordCount(count){
    //console.log(count)

    let str = input.value.trim()
    if(str === ""){
        highlight.innerHTML = `<strong style="color:red;">Please enter search word!</strong>`
        return
    }
    let regex = new RegExp(`\\b${str}\\b`, "gi")
    let totalMatches = 0
    
    for(let para of paragraphs){
        let matches = para.textContent.match(regex)
        
        if(matches !== null){
            totalMatches += matches.length
            let newHtml = para.innerHTML.replace(regex, `<span style="background-color: brown;" class="highlight">$&</span>`)
            para.innerHTML = newHtml
        }
    }
    // Display results
    highlight.innerHTML = `Found ${totalMatches} occurrence${totalMatches !== 1 ? 's' : ''} of "${str}"`
}

function removeHighlights(){
    let highlights = document.querySelectorAll('.highlight')
    highlights.forEach(span => {
        span.outerHTML = span.textContent  // Replace span with just its text
    })
}// i will do edge cases later which will never come 



















