let allProducts = [];

fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
        console.log("Successfully fetched API products");
        allProducts = data;
        showProducts();
    })
    .catch(error =>{
        const container = document.getElementById('data-container');

        container.innerHTML = `
        <h1 class="md:text-9xl">Error fetching API !</h1>`;

        console.error("Error Loading Products:", error);
    });


function showProducts() {
        const container = document.getElementById('data-container');

        container.innerHTML = '';

        allProducts.forEach(product => {
            container.innerHTML += `
                <div class="product-class">
                    <div class="inline-flex mb-4 text-[rgb(245, 245, 220)]">
                        <button class="bg-[rgb(165,42,42)]
                        hover:bg-[rgb(100,28,28)]
                        font-bold py-2 px-4 
                        border border-b-4 border-[rgb(100,28,28)] 
                        rounded-l" 
                        onclick="editItem(${product.id})">Edit</button>
                        
                        <button class="bg-[rgb(165,42,42)]
                        hover:bg-[rgb(100,28,28)] 
                        font-bold py-2 px-4 
                        border border-b-4 border-[rgb(100,28,28)] 
                        rounded-r" 
                        onclick="deleteItem(${product.id})">Delete</button>
                    </div>
                    
                    <img src="${product.image}" alt="${product.title}" class="images">
                    
                    <h4 class="font-semibold
                    ">${product.title}</h4>
                    
                    <button id="view-btn" class="bg-[rgb(165,42,42)]
                        hover:bg-[rgb(100,28,28)]
                        font-bold py-2 px-4 
                        border border-b-4 border-[rgb(100,28,28)] 
                        rounded" 
                        onclick="viewItem(${product.id})">View</button>
                </div>
            `;
        });
    }


function viewItem(id) {
    fetch(`https://fakestoreapi.com/products/${id}`, {
        method: 'GET'
    })
    .then(response => response.json())
    .then(data => {
        console.log(`Product ${data.id} fetched`);

        const modalBody = document.getElementById('modal-body');
        
        modalBody.innerHTML = `
            <span style="font-size: 0.8rem;">Category: ${data.category}</span>
            <h2>${data.title}</h2>
            <img src="${data.image}" class="modal-detail-img">
            <p><strong>Description:</strong> ${data.description}</p>
            <h3>Price: $${data.price}</h3>
            <button id="editButton" class="btns" onclick="editItem(${id})">Edit</button>
        `;

        const modalOverlay = document.getElementById('product-modal');
        modalOverlay.className = 'modal-visible';
    })
    .catch(error => console.error('Failed to fetch: ', error));
}

function closePopup() {
    const modalOverlay = document.getElementById('product-modal');
    modalOverlay.className = 'modal-hidden'
}

function deleteItem(id) {

    const toDeDeleted = allProducts.find(item => item.id === id);

    fetch(`https://fakestoreapi.com/products/${toDeDeleted.id}`, {
        method: 'DELETE'
    }).then(response => {
        if (response.ok) {
            alert(`Are you sure you want to delete Product ${toDeDeleted.id}: ${toDeDeleted.title}`);
            console.log(`Product ${toDeDeleted.id} deleted`);
            allProducts = allProducts.filter(item => item.id !== id);
            showProducts();
        } else {
            console.log(`Could'nt delete product ${toDeDeleted.id} : ${toDeDeleted.title}`);
        }
    })
}

// POP UP THE MODAL VIEW AND EDIT THE ITEM THERE, PUT METHOD IT

function editItem(id) {
    const toEdit = allProducts.find(item => item.id === id);
    const index = allProducts.findIndex(item => item.id === toEdit.id);

    const modalBody  = document.getElementById('modal-body');
    modalBody.innerHTML = renderForm('edit', toEdit);

    const modalOverlay = document.getElementById('product-modal');
    modalOverlay.className = 'modal-visible';

    // Pops up the form with existing values added
    const form = document.querySelector('form');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const category = document.getElementById('options').value;
        const title = document.getElementById('title').value;
        const image = document.getElementById('picture').value;
        const description = document.getElementById('description').value;
        const price = document.getElementById('price').value;

        const editedProduct = {
            id: id,
            category: category,
            title: title,
            image: image,
            description: description,
            price: price
        };

     fetch(`https://fakestoreapi.com/products/${toEdit.id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(editedProduct)
        })
        .then(response => response.json())
        .then(data => {
            console.log('Updated: ', data);
            allProducts[index] = data;
            showProducts();
            alert(`Item: ${index} updated`);
        })
        .catch(error => console.error('Failed update: ', error));
    });
}

// POP UP THE MODAL VIEW THEN PUT THE ITEM USING POST METHOD
function addItem() {
    const modalBody  = document.getElementById('modal-body');
    modalBody.innerHTML = renderForm('add');

    const modalOverlay = document.getElementById('product-modal');
    modalOverlay.className = 'modal-visible';   

    const form = document.querySelector('form');

    form.addEventListener('submit', function(event) {

        event.preventDefault();

        const category = document.getElementById('options').value;
        const title = document.getElementById('title').value;
        const image = document.getElementById('picture').value;
        const description = document.getElementById('description').value;
        const price = document.getElementById('price').value;

        const newProduct = {
            category: category,
            title: title,
            image: image,
            description: description,
            price: price
        };

        fetch(`https://fakestoreapi.com/products/`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(newProduct)
        })
        .then(response => response.json())
        .then(data => {
            console.log('Created: ', data);
            allProducts.push(data);
            showProducts();
            closePopup();
        })
        .catch(error => console.error('Failed add: ', error));
    });
}


// THE FORM FOR INPUTING OR EDITING DATA DEPENDING ON THE MODE
function renderForm(mode, product) {
    return `
        <form>
            <select id="options">
                <option disabled>Select a category</option>
                <option value="men's clothing" ${mode === 'edit' && product.category === 'men\'s clothing' ? 'selected' : ''}>men's clothing</option>
                
                <option value="women's clothing" ${mode === 'edit' && product.category === 'women\'s clothing' ? 'selected' : ''}>women's clothing</option>
                
                <option value="jewelery" ${mode === 'edit' && product.category === 'jewelery' ? 'selected' : ''}>jewelery</option>

                <option value="electronics" ${mode === 'edit' && product.category === 'electronics' ? 'selected' : ''}>electronics</option>

                <option value="other" ${mode === 'edit' && product.category === 'other' ? 'selected' : ''}>other</option>
            </select>
            <br>
            
            <label for="title">Title:</label><br><input class="form-input" id="title" type="text" value="${mode === 'edit' ? product.title : ''}"><br>
            
            <label for="picture">Picture:</label><br><input class="form-input" id="picture" type="text" value="${mode === 'edit' ? product.image : ''}"><br>
            
            <label for="description">Description:</label><br><input class="form-input" id="description" type="text" value="${mode === 'edit' ? product.description : ''}"><br>
            
            <label for="price">Price:</label><br><input class="form-input" id="price" type="number" step="any" value="${mode === 'edit' ? product.price : ''}">
            <br><br>
            
            <input type="submit" value="Submit" class="form-submit">
        </form>
        `;
}