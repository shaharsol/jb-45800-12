function sayHi() {
    console.log('hi')
    // if i dont return a value from the function
    // it will ALWAYS return an `undefined`
    // which is a special value in JS
}

// function can be used to group logic under english language
// literals, and then my code is more readable to humans
// because it resembles the English language more
sayHi()
sayHi()
sayHi()
sayHi()

const theReturnedValue = sayHi()
console.log(`the function returned: ${theReturnedValue}`)

// this is a function invokation:
// the invokation value is the function returned value
console.log(sayHi())

// this is NOT a function invokation
// if this is not the invokation the value is the function itself
console.log(sayHi)

// 1:
if (3 > 1) {
    // do something
}

// 2: 
num = 11
while (num < 10) {
    // do something
}

// 3:
for (let i=0; i < 10; i++) {

}

// 4:
sayHi()

// 5:
alert('hello world')

// 6:
console.log('hello world')

console.log(console.log('sdhjfshfjksfhd')) // console.log(undefined)




