// 1. Select elements from HTML
// const titleInput = document.getElementById('note-title');
// const textInput = document.getElementById('note-text');
// const addBtn = document.getElementById('add-btn');
// const notesContainer = document.getElementById('notes-container');

// // 2. Add Event Listener to the Button
// addBtn.addEventListener('click', function() {
    
//     // Get values from inputs
//     const title = titleInput.value;
//     const text = textInput.value;

//     // Validation: Check if fields are empty
//     if (title === "" || text === "") {
//         alert("Please enter both a title and some text!");
//         return; // Stop the function here
//     }

//     // 3. Create the Note Element
//     const noteDiv = document.createElement('div');
//     noteDiv.classList.add('note'); // Add CSS class

//     // Set the inner HTML of the note
//     noteDiv.innerHTML = `
//         <h3>${title}</h3>
//         <p>${text}</p>
//         <button class="delete-btn">Delete</button>
//     `;

//     // 4. Append the new note to the container
//     notesContainer.appendChild(noteDiv);

//     // 5. Clear the inputs
//     titleInput.value = "";
//     textInput.value = "";

//     // 6. Add Delete Functionality to the new button
//     const deleteBtn = noteDiv.querySelector('.delete-btn');
//     deleteBtn.addEventListener('click', function() {
//         noteDiv.remove();
//     });
// });

const authSection = document.getElementById('auth-section');
const appSection = document.getElementById('app-section');

const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const authMsg = document.getElementById('auth-message');

const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const logoutBtn = document.getElementById('logout-btn');
const welcomeMsg = document.getElementById('welcome-msg');

const titleInput = document.getElementById('note-title');
const textInput = document.getElementById('note-text');
const addBtn = document.getElementById('add-btn');
const notesContainer = document.getElementById('notes-container');

let currentUser = null;



registerBtn.addEventListener('click', () => {
    const user = usernameInput.value.trim();
    const pass = passwordInput.value.trim();

    if (!user || !pass) {
        showMessage("Please enter username and password", "red");
        return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.some(u => u.username === user);

    if (userExists) {
        showMessage("User already exists! Try logging in.", "red");
    } else {
       
        users.push({ username: user, password: pass });
        localStorage.setItem('users', JSON.stringify(users));
        showMessage("Registration successful! Please Login.", "green");
        usernameInput.value = "";
        passwordInput.value = "";
    }
});


loginBtn.addEventListener('click', () => {
    const user = usernameInput.value.trim();
    const pass = passwordInput.value.trim();

    let users = JSON.parse(localStorage.getItem('users')) || [];
    const validUser = users.find(u => u.username === user && u.password === pass);

    if (validUser) {
     
        currentUser = user;
        showApp();
    } else {
        showMessage("Invalid username or password", "red");
    }
});

logoutBtn.addEventListener('click', () => {
    currentUser = null;
    authSection.classList.remove('hidden');
    appSection.classList.add('hidden');
    usernameInput.value = "";
    passwordInput.value = "";
    notesContainer.innerHTML = ""; // Clear notes from screen
    showMessage("Logged out successfully.", "blue");
});


function showMessage(msg, color) {
    authMsg.style.color = color;
    authMsg.textContent = msg;
}


function showApp() {
    authSection.classList.add('hidden');
    appSection.classList.remove('hidden');
    welcomeMsg.textContent = ` ${currentUser}'s Notes`;
    loadNotes(); 
}



addBtn.addEventListener('click', () => {
    if (!currentUser) return; 

    const title = titleInput.value;
    const text = textInput.value;

    if (title === "" || text === "") {
        alert("Please fill in both fields");
        return;
    }

    const note = {
        id: Date.now(), 
        title: title,
        text: text
    };


    
    const storageKey = `notes_${currentUser}`;
    let userNotes = JSON.parse(localStorage.getItem(storageKey)) || [];
    userNotes.push(note);
    localStorage.setItem(storageKey, JSON.stringify(userNotes));

  
    renderNote(note);
    titleInput.value = "";
    textInput.value = "";
});


function renderNote(note) {
    const noteDiv = document.createElement('div');
    noteDiv.classList.add('note');
    noteDiv.setAttribute('data-id', note.id);

    noteDiv.innerHTML = `
        <h3>${note.title}</h3>
        <p>${note.text}</p>
        <button class="delete-btn">Delete</button>
    `;

   
    const deleteBtn = noteDiv.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        deleteNote(note.id, noteDiv);
    });

    notesContainer.appendChild(noteDiv);
}


function loadNotes() {
    notesContainer.innerHTML = ""; // Clear previous
    const storageKey = `notes_${currentUser}`;
    const userNotes = JSON.parse(localStorage.getItem(storageKey)) || [];
    
    userNotes.forEach(note => {
        renderNote(note);
    });
}


function deleteNote(noteId, noteElement) {
  
    noteElement.remove();

    const storageKey = `notes_${currentUser}`;
    let userNotes = JSON.parse(localStorage.getItem(storageKey)) || [];
    
    userNotes = userNotes.filter(note => note.id !== noteId);
    
    localStorage.setItem(storageKey, JSON.stringify(userNotes));
}
