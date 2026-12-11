/*

functions are a method of generalizing logic, without dependance on data
functions act like mini applications within our application

what is an application?
1. input
2. processing
3. output

function (`input goes here`) {
    `logic goes here`
    return `output goes here`
}

to use a function, we invoke it.
when we invoke a function, we use the () to provide input
the invokation itself then becomes the value that the function returns

*/

function getFullName (firstName, lastName) {
    const fullName = `${firstName} |*&^ ${lastName}`
    return fullName
}


const firstName = prompt('your first name')
const lastName = prompt('your last name')

const firstName2 = prompt('player2 first name')
const lastName2 = prompt('player2 last name')

const fullName = getFullName(firstName, lastName)
const fullName2 = getFullName(firstName2, lastName2)

console.log(fullName)
console.log(fullName2)