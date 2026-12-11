const firstName = prompt('your first name')
const lastName = prompt('your last name')

const firstName2 = prompt('player2 first name')
const lastName2 = prompt('player2 last name')

// this is method A to display full name:
console.log(`${firstName} || ${lastName}`)

// this is method B to display full name:
console.log(`${lastName} ${firstName}`)

// if i use a const instead A and B
// i can enforce how a full name is displayed 
// throughout the app
const fullName = `${firstName} || ${lastName}`
const fullName2 = `${firstName2} && ${lastName2}`

console.log(fullName)
console.log(fullName)
console.log(fullName)

console.log(fullName2)