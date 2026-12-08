
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const saveBtn = document.getElementById("saveBtn");
const searchInput = document.getElementById("searchInput");
const notesContainer = document.getElementById("notesContainer");

// Load notes from browser Local Storage
let notes = JSON.parse(localStorage.getItem("myNotes")) || [];

let editingId = null;

// Save notes to Local Storage
function saveToStorage() {
    localStorage.setItem("myNotes", JSON.stringify(notes));
}

// Display notes on the page
function displayNotes(noteList = notes) {
    notesContainer.innerHTML = "";

    if (noteList.length === 0) {
        notesContainer.innerHTML =
            '<p class="empty-message">No notes found. Add your first note!</p>';
        return;
    }

    noteList.forEach(function(note) {
        const noteCard = document.createElement("div");
        noteCard.className = "note-card";

        const title = document.createElement("h3");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const actions = document.createElement("div");
        actions.className = "note-actions";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.addEventListener("click", function() {
            editNote(note.id);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", function() {
            deleteNote(note.id);
        });

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        noteCard.appendChild(title);
        noteCard.appendChild(content);
        noteCard.appendChild(actions);

        notesContainer.appendChild(noteCard);
    });
}

// Add or update a note
function addNote() {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (title === "" || content === "") {
        alert("Please enter both title and note content.");
        return;
    }

    if (editingId !== null) {
        const note = notes.find(function(item) {
            return item.id === editingId;
        });

        if (note) {
            note.title = title;
            note.content = content;
        }

        editingId = null;
        saveBtn.textContent = "Add Note";
    } else {
        const newNote = {
            id: Date.now(),
            title: title,
            content: content
        };

        notes.unshift(newNote);
    }

    saveToStorage();

    noteTitle.value = "";
    noteContent.value = "";

    displayNotes();
}

// Edit a note
function editNote(id) {
    const note = notes.find(function(item) {
        return item.id === id;
    });

    if (note) {
        noteTitle.value = note.title;
        noteContent.value = note.content;

        editingId = id;
        saveBtn.textContent = "Update Note";

        noteTitle.focus();
    }
}

// Delete a note
function deleteNote(id) {
    const confirmDelete = confirm("Are you sure you want to delete this note?");

    if (confirmDelete) {
        notes = notes.filter(function(note) {
            return note.id !== id;
        });

        if (editingId === id) {
            editingId = null;
            noteTitle.value = "";
            noteContent.value = "";
            saveBtn.textContent = "Add Note";
        }

        saveToStorage();
        displayNotes();
    }
}

// Search notes by title or content
function searchNotes() {
    const searchText = searchInput.value.toLowerCase();

    const filteredNotes = notes.filter(function(note) {
        return note.title.toLowerCase().includes(searchText) ||
               note.content.toLowerCase().includes(searchText);
    });

    displayNotes(filteredNotes);
}

// Button events
saveBtn.addEventListener("click", addNote);
searchInput.addEventListener("input", searchNotes);

// Show saved notes when the app opens
displayNotes();
