function changeBGcolor() {

    const colors = ['red', 'green', 'blue', 'yellow', 'white', 'purple']

    const myInput = document.getElementById('my-input')

    const offset = Math.floor(Math.random() * 6) 
    
    myInput.style = `background-color: ${colors[offset]}`


}