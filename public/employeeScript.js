// Load employees from database
function displayEmployees() {
    fetch('http://localhost:3301/employees', {
        method: 'GET', // Use GET for fetching data
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => response.json())
    .then(data => {
        const tbody = document.querySelector("#employeesTable tbody");
        tbody.innerHTML = ""; // Clear previous rows
        data.forEach(emp => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${emp.employee_id}</td>
                <td>${emp.first_name}</td>
                <td>${emp.last_name}</td>
                <td>${emp.email}</td>
                <td>${emp.phone_number}</td>
                <td>${emp.hire_date}</td>
                <td>${emp.job_title}</td>
                <td>${emp.department}</td>
                <td>${parseFloat(emp.salary).toFixed(2)}</td>
                <td>${emp.status}</td>
            `;
            tbody.appendChild(row);
        });
    })
    .catch(error => {
        console.error('Error loading employees:', error);
    });
}

// Call displayEmployees when the page
window.onload = displayEmployees;