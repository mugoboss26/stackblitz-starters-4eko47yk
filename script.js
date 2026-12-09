
// JT MUGO MEASUREMENT BOOK
// Version 1.0 - Customer Management

// 1. CONNECT TO THE HTML ELEMENTS

const addButton = document.getElementById("addCustomerBtn");
const saveButton = document.getElementById("saveCustomerBtn");
const cancelButton = document.getElementById("cancelBtn");

const customerForm = document.getElementById("customerForm");
const customerList = document.getElementById("customerList");
const customerCount = document.getElementById("customerCount");

const searchInput = document.getElementById("searchInput");

const nameInput = document.getElementById("customerName");
const phoneInput = document.getElementById("customerPhone");
const dateInput = document.getElementById("measurementDate");
const categoryInput = document.getElementById("garmentCategory");


// 2. LOAD PREVIOUSLY SAVED CUSTOMERS

let customers = [];

try {
  customers = JSON.parse(
    localStorage.getItem("jtmugo_customers")
  ) || [];

  if (!Array.isArray(customers)) {
    customers = [];
  }
} catch (error) {
  customers = [];
}


// 3. OPEN THE CUSTOMER FORM

addButton.addEventListener("click", function () {
  customerForm.style.display = "block";

  dateInput.value = new Date().toLocaleDateString("en-CA");

  customerForm.scrollIntoView({
    behavior: "smooth"
  });
});


// 4. CLOSE THE CUSTOMER FORM

cancelButton.addEventListener("click", function () {
  customerForm.style.display = "none";
});


// 5. SAVE A NEW CUSTOMER

saveButton.addEventListener("click", function () {

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const date = dateInput.value;
  const category = categoryInput.value;

  if (!name || !phone || !date || !category) {
    alert("Please complete all customer details.");
    return;
  }

  const newCustomer = {
    id: Date.now(),
    name: name,
    phone: phone,
    date: date,
    category: category
  };

  customers.push(newCustomer);

  localStorage.setItem(
    "jtmugo_customers",
    JSON.stringify(customers)
  );

  nameInput.value = "";
  phoneInput.value = "";
  dateInput.value = "";
  categoryInput.value = "";

  customerForm.style.display = "none";

  displayCustomers();

  alert("Customer saved successfully!");
});


// 6. DISPLAY CUSTOMER RECORDS

function displayCustomers(records = customers) {

  customerList.innerHTML = "";

  customerCount.textContent = customers.length;

  if (records.length === 0) {
    customerList.innerHTML =
      '<p class="empty">No customer records found.</p>';
    return;
  }

  records.forEach(function (customer) {

    const card = document.createElement("div");

    card.className = "customer-card";

    const name = document.createElement("h3");
    name.textContent = customer.name;

    const phone = document.createElement("p");
    phone.textContent = "Phone: " + customer.phone;

    const date = document.createElement("p");
    date.textContent = "Date: " + customer.date;

    const category = document.createElement("p");
    category.textContent = "Garment: " + customer.category;

    card.appendChild(name);
    card.appendChild(phone);
    card.appendChild(date);
    card.appendChild(category);

    customerList.appendChild(card);
  });
}


// 7. SEARCH CUSTOMER RECORDS

searchInput.addEventListener("input", function () {

  const searchTerm = searchInput.value
    .trim()
    .toLowerCase();

  const filteredCustomers = customers.filter(
    function (customer) {

      return (
        customer.name.toLowerCase().includes(searchTerm) ||
        customer.phone.toLowerCase().includes(searchTerm) ||
        customer.date.includes(searchTerm)
      );

    }
  );

  displayCustomers(filteredCustomers);
});


// 8. LOAD CUSTOMER RECORDS WHEN APPLICATION OPENS

displayCustomers();
