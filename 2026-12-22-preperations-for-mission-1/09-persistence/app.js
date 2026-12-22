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
        const users = getUsersFromLocalStorage()
        const newVersionOfUsers = []
        for (const user of users) {
            if (user.email !== rowId) newVersionOfUsers.push(user)
        }
        localStorage.setItem(USERS_KEY, JSON.stringify(newVersionOfUsers))
        syncUsersToDOM(newVersionOfUsers)

        // document.getElementById(rowId).remove()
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

    // add new user to localStorage
    addUserToLocalStorage({
        firstName,
        lastName,
        email,
        color,
        pic
    })

    const users = getUsersFromLocalStorage()
    syncUsersToDOM(users)

    document.getElementById('new-user-form').reset()

}

const USERS_KEY = 'users'

function addUserToLocalStorage(user) {
    const users = getUsersFromLocalStorage()
    users.push(user)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function getUsersFromLocalStorage() {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || []
    return users
}

function syncUsersToDOM(users) {
    let html = '';
    // never ever do dom manipluation inside a loop
    // as it is very unefficient.
    // better cumulate a string in a variable
    // and push the entire huge string ONCE to the DOM
    // at the end of the loop
    for (const user of users) {
        html += `
            <tr id="${user.email}" style="background-color: ${user.color}">
                <td>${user.firstName}</td>
                <td>${user.lastName}</td>
                <td>${user.email}</td>
                <td><img src="${user.pic}" /></td>
                <td><button class="delete" onclick="removeRow('${user.email}')">delete</button></td>
            </tr>
        `
    }
    const usersTable = document.getElementById('users-table')
    usersTable.innerHTML = html
}

const users = getUsersFromLocalStorage()
syncUsersToDOM(users)

