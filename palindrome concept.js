/*// Project 1: Regex Text Cleaner
let input = document.getElementById("input")
let btn = document.getElementById("input-btn")
//let mentiondisplay = document.getElementById("mentions")
//let hashtagdisplay = document.getElementById("hashtags")
let textdisplay = document.getElementById("text-display")

btn.addEventListener("click", goregex)*/
// i wanted to kee both the function at same place so when i click it
// check both function but now it is wotking linearly
/*function goregex(){
    let regex = /#\w+/g
    let textinput = input.value
    let match = textinput.match(regex)
    console.log(match)
    gomentions()
}
function gomentions(){
    let regex = /@\w+/g
    let textinput = input.value
    let match = textinput.match(regex)
    console.log(match)
    // its working 
}*/

/*function goregex(){

    let regex = /(#|@)\w+/g;
    let textinput = input.value;
    let matches = textinput.match(regex)|| [] ;

    textdisplay.innerHTML = "" // Clear previous results

    for(let row of matches){
        console.log(row)
        let newP = document.createElement("p")
        newP.textContent = row 
        textdisplay.appendChild(newP)
    }
    if(matches.length === 0) {
    textdisplay.textContent = "No @mentions or #hashtags found"
    return
}
    return
}*/

/*//Project 2: Array Transformation
let input = document.getElementById("input")
let btn = document.getElementById("go-btn")
let displaytext = document.getElementById("display-text")

btn.onclick = getreverse

function getreverse(){
    console.log("works")
    let gotinput = input.value
    let inputArray = gotinput.split("")  
    let reverse = inputArray.toReversed().join(" ")
    //displaytext.innerHTML = ""
    console.log(inputArray)
    console.log(reverse)
}// carefull it is reversing the whole array i want it one word at a time
*/
/*let final = ""
function getreverse(){
    let inputused = input.value
    let inputArray = inputused.split(" ")
    console.log(inputArray)

    for(row of inputArray){
        let reverse = row.split("").reverse().join("")
        final = final + " " + reverse
        displaytext.textContent = final
    }//loops are not just for numbers.
}*/

/*let final = []
let sentence = ""

    for(let row of inputArray){
        let reverse = row.split("").reverse().join("")
        final.push(reverse)
        for(let word of final){
            console.log(word)
            sentence = sentence + " " + word
            
        }console.log(sentence)
        displaytext.textContent = final
    }// i am trying to reterive array without quotations 
    // but its a pain
    
function getreverse(){
    let inputused = input.value
    let inputArray = inputused.split(" ").map(word => 
        word.split("").reverse().join("")
    ).join(" ")
    console.log(inputArray)
    displaytext.textContent = inputArray
}
*/

/*//Project 3: Method Chaining Practice
let btn = document.getElementById("btn")
let input = document.getElementById("input")
let dipText = document.getElementById("display-text")

btn.addEventListener("click", check)

let array = [];

function checks(){
    console.log("works") 
    let password = input.value 
    let array = password.split("")
    if(array.length >= 8){
        console.log(array)
        let haslowercase = /[a-z]/.test(array)
        console.log("Has lowercase?", haslowercase)
        let hasuppercase =/[A-z]/.test(array)
        console.log("Has uppercase?", hasuppercase)
        let hasdigit =/[0-9]/.test(array)
        console.log("Has digit?",hasdigit)
        let hascharachters =/[!@#$%^&*]/.test(array)
        console.log("Has specisl?",hascharachters)

        if(haslowercase && hasuppercase && hasdigit && hascharachters){
            console.log("strongest")
        }// this works fine but looks ugly

    } else{
        console.log("not strong enough")
    }

    
}

function check(){
    let password= input.value
    let checks = [
        /[a-z]/, /[A-Z]/,/[0-9]/,/[!@#$%^&*]/
    ]
    let isStrong = checks.every(regex => regex.test(password))
    console.log(" is strong ",isStrong)
    dipText.innerHTML = "password is: "+  password 
} */
   
/*//Project 4: Pure Function Implementation
let price = document.getElementById("price")
let discount = document.getElementById("discount")
let tax = document.getElementById("tax")
let btn = document.getElementById("cal-btn")
let distext = document.getElementById("dis-text")


btn.addEventListener("click", function(){

 
    let t = Number(tax.value)

    if(price.value === ""){
        return "Please enter price GREATER THAN 0 " 
    } 
    let p = Number(price.value)
    
    if (p <= 0) {
        return "Price must be > 0"
    }
    if(discount.value === ""){
        return "discount is required"
    } 
    let d = Number (discount.value)
    if(d <= 0 ){
        return "discount must be > 0"
    }
        cal(p,d,t)
}) //🥹 be carefull js quirk Number("")=>
// 😭 becomes 0 → triggers "must be > 0" (misleading!)

//function cal(getprice, getdiscount, gettax) {
   // console.log("Parameters received:", getprice, getdiscount, gettax)
    // What do you see? undefied
//}

//function cal(){
   // getprice = Number(price.value)
   // getdiscount =Number (discount.value)
  //  gettax = Number(tax.value)
   // console.log("works")
    //let total = getprice - (getprice* getdiscount/100) + (gettax/100)
   /// console.log(total)}

function cal(p,d,t){
    let total =  p - (p * d/100) + (p * t/100)
    console.log(total)
    display(total)
}

function display(total){
    distext.innerHTML = "Your Total: $" + total
}*/

/*// Project 5: Check if email is valid
let input = document.getElementById("input-email")
let btn = document.getElementById("check-btn")
let displaytext = document.getElementById("dis-text")

btn.onclick = getvalue

function getvalue(){
    
    let email = input.value
    let clearEmail = email.trim().toLowerCase()
    console.log(clearEmail)

let result = "test@gmail.com".match(/@/)
console.log(result) // ["@"]
console.log(result[0]) // "@"

    if(validEmail(clearEmail)){
         displaytext.textContent = "Valid: " + clearEmail
    } else{
        displaytext.textContent = "Invalid email"
    }
}
function validEmail(clearEmail){
    console.log("works")
    let regex = 
        /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/
    let valid = clearEmail.match(regex)
    return valid
}// The confusion comes from: Some methods work on strings, 
// some on arrays, and they return different types.😭😶‍🌫️😵‍💫
//it just hella frustrating 😡 at times */

/*// p-6: Palindrome Checker
let btn = document.getElementById("check-btn")
let input = document.getElementById("input")
let disText = document.getElementById("dis-text")

btn.addEventListener("click", removePunctuation)

function removePunctuation(){

    

    let str = input.value

    if(str === ""){
        alert("Please enter something")
    } 
    let noPunctuation = str.replace(/[^a-zA-Z0-9]/g,  "")
    disText.textContent =  "Orignal: "+ str
    //what is underscore for? 
// so after removing ^ its saying replace everything which is
// either an alphabet or number 
// where as with ^ is saying the opposite replace anything 
// which is not alphabet or a number
    console.log(noPunctuation)
    cleaninput(noPunctuation)
}

function cleaninput(noPunctuation){
    let cleantext = noPunctuation.trim().toLowerCase()
    console.log(cleantext)

    let  newP = document.createElement("p")
    newP.innerHTML = "Lowercase: "  + cleantext
    disText.appendChild(newP)

    getReverse(cleantext)

}

function getReverse(cleantext){
    let reversed = cleantext.split("").reverse().join("")
    let  newp = document.createElement("p")
    newp.innerHTML = "Reverse: "  + reversed
    disText.appendChild(newp)

    if(reversed === cleantext){
        console.log("works")
        let  newh = document.createElement("h4")
        newh.innerHTML =  reversed + " <= is a Palindrome" 
        disText.appendChild(newh)
    } else {
        let  newh = document.createElement("h4")
        newh.innerHTML =  reversed + " <= is a not Palindrome" 
        disText.appendChild(newh)
    }

}// yeah i did it
// secondly edge cases are really annoying */

//p-7 Writing Analytics Tool




