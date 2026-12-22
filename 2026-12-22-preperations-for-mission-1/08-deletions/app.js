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
        document.getElementById(rowId).remove()
    }
}

function addUser(event) {
    // this tells the browser, not to act
    // in the default way, in this case, the browser
    // will submit the form to the server, and we want
    // to prevent it.
    event.preventDefault()

    const firstName = document.getElementById('first-name').value
    if (containsSpecialChars(firstName)) {
        alert('first name must not contain special chars')
        return
    }

    const lastName = document.getElementById('last-name').value
    if (containsSpecialChars(lastName)) {
        alert('last name must not contain special chars')
        return
    }
    const email = document.getElementById('email').value
    const color = document.getElementById('favorite-color').value
    const pic = document.getElementById('pic').value

    // console.log(`fav color is ${color}`)

    const usersTable = document.getElementById('users-table')

    usersTable.innerHTML += `
        <tr id="tr_${email}" style="background-color: ${color}">
            <td>${firstName}</td>
            <td>${lastName}</td>
            <td>${email}</td>
            <td><img src="${pic}" /></td>
            <td><button class="delete" onclick="removeRow('tr_${email}')">delete</button></td>
        </tr>
    `

    document.getElementById('new-user-form').reset()

}