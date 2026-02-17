// 1. Initialize data from LocalStorage
let items = JSON.parse(localStorage.getItem('myContacts')) || [];
let indexToDelete = null;
let indexToEdit = null;

// 2. DISPLAY FUNCTION (Read)
function displayItems() {
    const itemList = document.getElementById('itemList');
    itemList.innerHTML = '';
    
    items.forEach((item, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.firstName}</td>
            <td>${item.middleName || '-'}</td>
            <td>${item.lastName}</td>
            <td>${item.email}</td>
            <td>${item.address}</td>
            <td>${item.phone}</td>
            <td>
                <button class="edit" onclick="editItem(${index})">Edit</button>
                <button class="delete" onclick="deleteItem(${index})">Delete</button>
            </td>
        `;
        itemList.appendChild(tr);
    });
    localStorage.setItem('myContacts', JSON.stringify(items));
}

// 3. UI ERROR FEEDBACK (Replaces Alerts)
function showError(message) {
    const banner = document.getElementById('errorBanner');
    banner.textContent = message;
    banner.style.display = 'block';

    // Automatically hide after 3 seconds
    setTimeout(() => {
        banner.style.display = 'none';
    }, 3000);
}

// 4. ADD FUNCTION (Create + Validation)
function addItem() {
    const firstName = document.getElementById('firstNameInput').value.trim();
    const middleName = document.getElementById('middleNameInput').value.trim();
    const lastName = document.getElementById('lastNameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const address = document.getElementById('addressInput').value.trim();
    const phone = document.getElementById('phoneInput').value.trim();

    // A. Basic empty field validation
    if (!firstName || !lastName || !email || !phone) {
        showError("Please fill in all required fields");
        return;
    }

    // B. Phone Numeric Check
    if (!/^\d+$/.test(phone)) {
        showError("Error: Phone number must contain numbers only!");
        return;
    }

    // C. Phone Length Check
    if (phone.length !== 11) {
        showError("Error: Phone number must be exactly 11 digits.");
        return;
    }

    // D. Email Validation (Ensures '@' is present)
    if (!email.includes("@")) {
        showError("Error: Please enter a valid email address containing '@'.");
        return;
    }

    // SUCCESS: Push and Reset
    items.push({ 
        firstName, 
        middleName, 
        lastName, 
        email, 
        address, 
        phone 
    });
    
    // Clear inputs
    document.querySelectorAll('#input-container input').forEach(input => input.value = '');
    displayItems();
}

// 5. DELETE MODAL LOGIC
function deleteItem(index) {
    indexToDelete = index;
    document.getElementById('deleteModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('deleteModal').style.display = 'none';
    indexToDelete = null;
}

document.getElementById('confirmDeleteBtn').onclick = function() {
    if (indexToDelete !== null) {
        items.splice(indexToDelete, 1);
        displayItems();
        closeModal();
    }
};

// 6. EDIT MODAL LOGIC
function editItem(index) {
    indexToEdit = index;
    const item = items[index];

    document.getElementById('editFirstName').value = item.firstName;
    document.getElementById('editMiddleName').value = item.middleName || '';
    document.getElementById('editLastName').value = item.lastName;
    document.getElementById('editEmail').value = item.email;
    document.getElementById('editAddress').value = item.address;
    document.getElementById('editPhone').value = item.phone;

    document.getElementById('editModal').style.display = 'flex';
}

function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
    indexToEdit = null;
}

document.getElementById('saveEditBtn').onclick = function() {
    if (indexToEdit !== null) {
        const email = document.getElementById('editEmail').value.trim();
        const phone = document.getElementById('editPhone').value.trim();

        // Validation during edit (Requires '@' only)
        if (!email.includes("@")) {
            showError("Error: Email must include '@'.");
            return;
        }
        if (!/^\d+$/.test(phone) || phone.length !== 11) {
            showError("Error: Phone must be 11 digits!");
            return;
        }

        items[indexToEdit] = {
            firstName: document.getElementById('editFirstName').value.trim(),
            middleName: document.getElementById('editMiddleName').value.trim(),
            lastName: document.getElementById('editLastName').value.trim(),
            email: email,
            address: document.getElementById('editAddress').value.trim(),
            phone: phone
        };

        displayItems();
        closeEditModal();
    }
};

// 7. CALCULATOR LOGIC
function toggleCalc() {
    const calc = document.getElementById('calcModal');
    calc.style.display = (calc.style.display === 'block') ? 'none' : 'block';
}

function appendToCalc(value) {
    document.getElementById('calcDisplay').value += value;
}

function clearCalc() {
    document.getElementById('calcDisplay').value = '';
}

function backspaceCalc() {
    let current = document.getElementById('calcDisplay').value;
    document.getElementById('calcDisplay').value = current.slice(0, -1);
}

function calculateResult() {
    const display = document.getElementById('calcDisplay');
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
        setTimeout(clearCalc, 1000);
    }
}

// 8. GLOBAL CLICK EVENTS
window.onclick = function(event) {
    const deleteModal = document.getElementById('deleteModal');
    const editModal = document.getElementById('editModal');
    
    if (event.target === deleteModal) closeModal();
    if (event.target === editModal) closeEditModal();
};

// Initial Load
displayItems();