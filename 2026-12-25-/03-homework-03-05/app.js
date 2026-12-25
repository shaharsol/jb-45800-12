function containsSpecialChars(str) {
    for (const char of str) {
        if ('~!@#$%^&*()_+|}{:"?'.includes(char)) {
            return true
        }
    }
    return false
}


function removeRow(rowId) {
    if (confirm('are you sure you want to remove this row?')) {
        const animals = getAnimalsFromLocalStorage()
        animals.splice(rowId, 1)
        localStorage.setItem(ANIMALS_KEY, JSON.stringify(animals))
        syncAnimalsToDOM(animals)

        // document.getElementById(rowId).remove()
    }
}

function addAnimal(event) {
    event.preventDefault()

    const type = document.getElementById('type').value
    const name = document.getElementById('name').value
    const age = document.getElementById('age').value
    const pic = document.getElementById('pic').value

    // console.log(`fav color is ${color}`)


    // add new animal to localStorage
    addAnimalToLocalStorage({
        type,
        name,
        age,
        pic
    })

    const animals = getAnimalsFromLocalStorage()
    syncAnimalsToDOM(animals)

    document.getElementById('new-animal-form').reset()

}

const ANIMALS_KEY = 'animals'

function addAnimalToLocalStorage(animal) {
    const animals = getAnimalsFromLocalStorage()
    animals.push(animal)
    localStorage.setItem(ANIMALS_KEY, JSON.stringify(animals)) 
}

function getAnimalsFromLocalStorage() {
    const animals = JSON.parse(localStorage.getItem(ANIMALS_KEY)) || []
    return animals
}

function syncAnimalsToDOM(animals) {
    let html = '';
    let i = 0;
    for (const animal of animals) {
        html += `
            <tr id="${i}">
                <td>${animal.type}</td>
                <td>${animal.name}</td>
                <td>${animal.age}</td>
                <td><img src="${animal.pic}" /></td>
                <td><button class="delete" onclick="removeRow(${i})">delete</button></td>
            </tr>
        `
        i++
    }
    const animalsTable = document.getElementById('animals-table')
    animalsTable.innerHTML = html
}

const animals = getAnimalsFromLocalStorage()
syncAnimalsToDOM(animals)

