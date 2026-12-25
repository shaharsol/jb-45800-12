const KEY='color'

function colorSelected() {
    const color = document.getElementById('color').value
    document.body.style.backgroundColor = color
    localStorage.setItem(KEY, color)
}

const color = localStorage.getItem(KEY)
document.body.style.backgroundColor = color


