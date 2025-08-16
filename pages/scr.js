const btnAddContact = document.querySelector("#btnAddContact");
const addContact = document.querySelector("#addContact");
const tableBody = document.querySelector("#contacts");
const contactForm = document.querySelector("#contactForm");
const contextMenu = document.querySelector("#contextMenu");
const btnDeleteRecord = document.querySelector("#deleteRecord");
const btnEditRecord = document.querySelector("#editRecord");
const btnSaveEditForm = document.querySelector("#saveEdit");
const btnCancelEditForm = document.querySelector("#cancelEdit");
let selectedId = null;

function loadContacts() {
    fetch('/api/contacts')
        .then( response => response.json() )
        .then( data => {
            tableBody.innerHTML = '';
            data.forEach( contact => {
                const row = document.createElement('tr');
                row.dataset.id = contact.id;
                row.innerHTML = `
                    <td>${contact.name}</td>
                    <td>${contact.phone}</td>
                    <td>${contact.company}</td>
                    <td>${contact.position}</td>
                    <td>${contact.email}</td>
                    <td>${contact.address}</td>
                    <td>${contact.date}</td>
                    <td class="outputButtons"></td>`;
                row.addEventListener('contextmenu', showContextMenu);
                tableBody.appendChild(row);
            });
        })
};
loadContacts();

// on click AddContact button
btnAddContact.addEventListener("click", ()=>{
    addContact.classList.toggle("show");
});

// on click Save in the AddContact field
contactForm.addEventListener('submit', (event)=>{
    event.preventDefault();
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const company = document.getElementById('company').value;
    const position = document.getElementById('position').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const date = document.getElementById('date').value;
    fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, company, position, email, address, date })
    }).then( ()=>{
        loadContacts();
        event.target.reset();
        addContact.classList.remove("show");
    });
});

// on click Cancel in the AddContact field
contactForm.addEventListener('reset', (event)=>{
    event.target.reset();
    addContact.classList.remove("show");
});

function showContextMenu(event) {
    event.preventDefault();
    selectedId = event.currentTarget.dataset.id;
    contextMenu.style.left = `${event.pageX}px`;
    contextMenu.style.top = `${event.pageY}px`;
    contextMenu.style.display = 'block';
};

// close the ContextMenu by click beyond
document.addEventListener('click', () => contextMenu.style.display = 'none');

// click deleteRecord in the ContextMenu
btnDeleteRecord.addEventListener('click', () => {
    if ( confirm('Delete this entry?') ) {
        fetch( `/api/contacts/${selectedId}`, {method: 'DELETE'} )
            .then(() => loadContacts());
    }
});

// click editRecord in the ContextMenu
btnEditRecord.addEventListener('click', ()=>{
    const row = document.querySelector(`tr[data-id="${selectedId}"]`);
    document.getElementById('editName').value = row.cells[0].innerText;
    document.getElementById('editPhone').value = row.cells[1].innerText;
    document.getElementById('editCompany').value = row.cells[2].innerText;
    document.getElementById('editPosition').value = row.cells[3].innerText;
    document.getElementById('editEmail').value = row.cells[4].innerText;
    document.getElementById('editAddress').value = row.cells[5].innerText;
    document.getElementById('editDate').value = row.cells[6].innerText;
    document.getElementById('editForm').style.display = 'grid';
});

// on press Save button in the Edit Form
btnSaveEditForm.addEventListener('click', ()=>{
    const name = document.getElementById('editName').value;
    const phone = document.getElementById('editPhone').value;
    const company = document.getElementById('editCompany').value;
    const position = document.getElementById('editPosition').value;
    const email = document.getElementById('editEmail').value;
    const address = document.getElementById('editAddress').value;
    const date = document.getElementById('editDate').value;
    fetch(`/api/contacts/${selectedId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, company, position, email, address, date })
    }).then(() => {
        loadContacts();
        document.getElementById('editForm').style.display = 'none';
    });
});

// on press Cancel button in the Edit Form
btnCancelEditForm.addEventListener('click', () => {
    document.getElementById('editForm').style.display = 'none';
});
