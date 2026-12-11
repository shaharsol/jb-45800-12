function calcPower (num, power) {
    return num ** power
}

const num = +prompt('enter number')
const power = +prompt('enter power')

console.log(`${num} ^ ${power} = ${calcPower(num, power)}`)

