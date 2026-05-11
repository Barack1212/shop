const API_URL = 'http://localhost:3000/items';

let items = [];

async function loadItems() {
    try {
        const response = await fetch(API_URL);
        items = await response.json();
        displayItems();
    } catch (error) {
        console.error('Error loading items:', error);
    }
}

function displayItems() {
    const itemsList = document.getElementById('itemsList');
    itemsList.innerHTML = '';
    
    items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'item';
        itemDiv.innerHTML = `
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-description">${item.description}</div>
                <div class="item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="item-actions">
                <button class="edit-btn" onclick="editItem('${item._id}')">Edit</button>
                <button class="delete-btn" onclick="deleteItem('${item._id}')">Delete</button>
            </div>
            <div id="edit-form-${item._id}" style="display: none;"></div>
        `;
        itemsList.appendChild(itemDiv);
    });
}

async function addItem(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const description = document.getElementById('description').value;
    const price = parseFloat(document.getElementById('price').value);
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, description, price })
        });
        
        if (response.ok) {
            document.getElementById('itemForm').reset();
            loadItems();
        }
    } catch (error) {
        console.error('Error adding item:', error);
    }
}

function editItem(id) {
    const item = items.find(i => i._id === id);
    const editFormDiv = document.getElementById(`edit-form-${id}`);
    
    editFormDiv.innerHTML = `
        <div class="edit-form">
            <input type="text" id="edit-name-${id}" value="${item.name}" required>
            <input type="text" id="edit-description-${id}" value="${item.description}" required>
            <input type="number" id="edit-price-${id}" value="${item.price}" step="0.01" required>
            <button class="save-btn" onclick="saveItem('${id}')">Save</button>
            <button class="cancel-btn" onclick="cancelEdit('${id}')">Cancel</button>
        </div>
    `;
    editFormDiv.style.display = 'block';
}

async function saveItem(id) {
    const name = document.getElementById(`edit-name-${id}`).value;
    const description = document.getElementById(`edit-description-${id}`).value;
    const price = parseFloat(document.getElementById(`edit-price-${id}`).value);
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, description, price })
        });
        
        if (response.ok) {
            loadItems();
        }
    } catch (error) {
        console.error('Error updating item:', error);
    }
}

function cancelEdit(id) {
    const editFormDiv = document.getElementById(`edit-form-${id}`);
    editFormDiv.style.display = 'none';
}

async function deleteItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                loadItems();
            }
        } catch (error) {
            console.error('Error deleting item:', error);
        }
    }
}

document.getElementById('itemForm').addEventListener('submit', addItem);

loadItems();
