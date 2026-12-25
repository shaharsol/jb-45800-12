const KEY='address'

function save() {
    const address = {
        city: document.getElementById('city').value,
        street: document.getElementById('street').value,
        houseNumber: document.getElementById('house-number').value,
        zip: document.getElementById('zip').value
    }
    console.log(address)
    console.log(JSON.stringify(address))
    localStorage.setItem(KEY, JSON.stringify(address))
}

function load() {
    const address = JSON.parse(localStorage.getItem(KEY))
    document.getElementById('city').value = address.city
    document.getElementById('street').value = address.street
    document.getElementById('house-number').value = address.houseNumber
    document.getElementById('zip').value = address.zip
}