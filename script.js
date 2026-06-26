const form = document.getElementById("leadForm");
const table = document.getElementById("leadTable");
const search = document.getElementById("search");

let leads = JSON.parse(localStorage.getItem("leads")) || [];
let editIndex = -1;

// Display Leads
function displayLeads(data = leads) {
    table.innerHTML = "";

    data.forEach((lead, index) => {
        table.innerHTML += `
        <tr>
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.source}</td>
            <td>${lead.status}</td>
            <td>${lead.notes}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editLead(${index})">
                    Edit
                </button>

                <button class="action-btn delete-btn" onclick="deleteLead(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });
}

// Save Data
function saveData() {
    localStorage.setItem("leads", JSON.stringify(leads));
}

// Add / Update Lead
form.addEventListener("submit", function(e) {

    e.preventDefault();

    const lead = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        source: document.getElementById("source").value,
        status: document.getElementById("status").value,
        notes: document.getElementById("notes").value
    };

    if (editIndex === -1) {
        leads.push(lead);
    } else {
        leads[editIndex] = lead;
        editIndex = -1;
    }

    saveData();
    displayLeads();
    form.reset();
});

// Delete Lead
function deleteLead(index) {

    if(confirm("Delete this lead?")){

        leads.splice(index,1);

        saveData();

        displayLeads();

    }

}

// Edit Lead
function editLead(index){

    const lead = leads[index];

    document.getElementById("name").value = lead.name;
    document.getElementById("email").value = lead.email;
    document.getElementById("source").value = lead.source;
    document.getElementById("status").value = lead.status;
    document.getElementById("notes").value = lead.notes;

    editIndex = index;

}

// Search Lead
search.addEventListener("keyup", function(){

    const text = this.value.toLowerCase();

    const filtered = leads.filter(lead =>
        lead.name.toLowerCase().includes(text)
    );

    displayLeads(filtered);

});

// Initial Load
displayLeads();