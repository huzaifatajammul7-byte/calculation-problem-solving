let users = JSON.parse(localStorage.getItem("users")) || [];
let items = JSON.parse(localStorage.getItem("items")) || [];
let grandTotal = 0;

// REGISTER
function registerUser() {
    let name = document.getElementById("userName").value;
    let email = document.getElementById("userEmail").value;
    let pass = document.getElementById("userPassword").value;

    if (!name || !email || !pass) {
        document.getElementById("helperText").innerText = "Fill all fields";
        return;
    }

    users.push({ name, email, pass });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered");
    window.location.href = "login.html";
}

// LOGIN
function loginUser() {
    let email = document.getElementById("userEmail").value;
    let pass = document.getElementById("userPassword").value;

    let user = users.find(u => u.email === email && u.pass === pass);

    if (!user) {
        alert("Invalid login");
        return;
    }

    localStorage.setItem("loginUser", JSON.stringify(user));
    window.location.href = "dashboard.html";
}

// CHECK LOGIN
function checkLogin() {
    if (!localStorage.getItem("loginUser")) {
        window.location.href = "login.html";
    }
}

// LOGOUT
function logoutUser() {
    localStorage.removeItem("loginUser");
    window.location.href = "login.html";
}

// LOAD ITEMS
function loadItems() {
    let table = document.getElementById("tableBody");
    if (!table) return;

    table.innerHTML = "";
    grandTotal = 0;

    items.forEach((it, i) => {
        let total = it.qty * it.price;
        grandTotal += total;

        table.innerHTML += `
<tr>
<td>${it.item}</td>
<td>${it.qty}</td>
<td>${it.price}</td>
<td>${total}</td>
<td><button onclick="deleteItem(${i})">Del</button></td>
</tr>
`;
    });

    document.getElementById("grandTotal").innerText = grandTotal;
}

// ADD ITEM
function addItem() {
    let item = document.getElementById("itemName").value;
    let qty = +document.getElementById("quantity").value;
    let price = +document.getElementById("price").value;

    items.push({ item, qty, price });
    localStorage.setItem("items", JSON.stringify(items));

    loadItems();
}

// DELETE
function deleteItem(i) {
    items.splice(i, 1);
    localStorage.setItem("items", JSON.stringify(items));
    loadItems();
}

// RESET
function resetTable() {
    items = [];
    localStorage.removeItem("items");
    loadItems();
}

// PRINT
function printBill() {
    window.print();
}

// SAVE
function saveBill() {
    let text = "Bill\n\n";
    items.forEach(i => {
        text += `${i.item} ${i.qty} ${i.price}\n`;
    });
    text += "Total: " + grandTotal;

    let blob = new Blob([text], { type: "text/plain" });
    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "bill.txt";
    a.click();
}