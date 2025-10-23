

// Project 001: Cash Out Charge Calculator
// - Calculates 1.75% cash out charge for a given amount
// - Accepts only positive numbers
// - Returns "Invalid" if input is a string or negative

function calculateCharge(amount) {
    if (typeof (amount) !== String && amount >= 0) {
        const cashOutCharge = (1.75 / 100) * amount
        return cashOutCharge
    } else {
        return "Invalid!"
    }


}
// ========== Check: Uncomment the line below to test ==========

// console.log(calculateCharge(4000))






// Project 002: Email Validator
// - Checks if an email is valid
// - Must include "@" and ".com"
// - Returns false for numbers, spaces, or invalid starting characters (., -, +, _ and more)

function checkValidEmail(email) {

    email = String(email)

    if (/^[0-9]+$/.test(email)) {
        return 'Invalid!'
    }

    const inValidCharc = ['.', '-', '_', '@', ',', '#', '#', '$', '%', '^', '*', '(', ')', '+', '=', '[', ']', '{', '}', '|', '/', '?', '<', '>', '~',]

    for (const charc of inValidCharc) {
        if (email.startsWith(charc)) {
            return false
        }
    }

    if (!email.includes('@') || !email.includes('.com')) {
        return false
    } else if (email.includes(' ')) {
        return false
    }

    return true
}

// ========== Check: Uncomment the line below to test ==========
// console.log(checkValidEmail('ibrahimhossain3@yahoo.com'))




// Project 003: Vote Calculator
// - Determines the winner from an array of names
// - Name appearing most times wins; if tied, returns "Draw"
// - Returns "Invalid" if input is not an array


function checkVoteWinner(names) {
    const count = {}

    if(!Array.isArray(names)){
        return "Invalid!"
    }

    for (let name of names) {
        count[name] = (count[name] || 0) + 1

    }

    let winner = ""
    let maxCount = 0

    for(let name in count){
        if(count[name] > maxCount){
            maxCount = count[name]
            winner = name
        }
    }

    return `${winner} is the winner with ${maxCount} votes!`;


}

// ========== Check: Uncomment the code below to test ==========


// const participants = [
//     "Ibrahim", "Shakib", "Mahmud", "Ibrahim", "Rafi", "Sojib", "Rafi", "Badhon", "Tarik", "Badhon", "toufik", "Badhon"
// ];

// console.log(checkVoteWinner(participants))










// Project 004: Best Friend Checker
// - Determines if two people are best friends
// - Takes two objects with properties: name, roll, bestFriend
// - Returns "Best Friend" if each one's bestFriend matches the other's roll
// - Returns "Not Best Friend" if they don't match
// - Returns "Invalid" if inputs are not objects



function isBestFrined(obj1, obj2){
    
    if(typeof obj1 !== "object" || typeof obj2 !== "object"){
        return "Invalid!"
    }


    if(obj1.besrFriend === obj2.Roll && obj2.besrFriend === obj1.Roll){
        return "Best Freind"
    }else{
        return "Not Best Friend"
    }

}


const obj1 = {
    name: 'Ibrahim',
    Roll: 8,
    besrFriend: 11
}

const obj2 = {
    name: 'Arafat',
    Roll: 11,
    besrFriend: 8
}

// ========== Check: Uncomment the line below to test ==========

// console.log(isBestFrined(obj1, obj2))





// Project 005: Video Watch Time Calculator
// - Calculates total watch time from an array of seconds
// - Returns hours, minutes, and seconds
// - Returns "Invalid" if input is not an array



function calculateWatchTime(arr){

    if(!Array.isArray(arr) ){
        return "Invalid!"
    }

    let sumOfWatchTime = 0;

    for(let num of arr){
        sumOfWatchTime = sumOfWatchTime + num
    } 

    const hours = Math.floor(sumOfWatchTime / 3600)
    const extraSeconds = sumOfWatchTime % 3600
    const minute = Math.floor(extraSeconds / 60)
    const seconds = extraSeconds % 60

    const result = hours +" Hours, " + minute + " Minutes, " + seconds + " Seconds."

    return result
}


// ========== Check: Uncomment the code below to test ==========

const watchTimes = [120, 80, 560, 670, 560, 1200, 4000, 5000]

console.log(calculateWatchTime(watchTimes))



// ==================== Developer Information ====================
// Name       : MD Ibrahim Hossain
// Experience : 2 Years JavaScript working Experience in 2025
// Skills     : JavaScript, TypeScript, Node.js, React.js, Next.js, MERN Stack, Wordpress
// Email      : ibrahimhossain3@gmail.com
// GitHub     : github.com/BFIbrahim
// Notes      : All code is written with best practices and clear commenting
// ================================================================
