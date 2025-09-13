(() => {
    const canvas = document.getElementById('triangleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = 0, H = 0;
    function resize() {
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = W;
        canvas.height = H;
    }
    window.addEventListener('resize', resize, { passive: true });
    resize();

    const CONFIG = {
        triangleCount: 25,
        minSize: 150,
        maxSize: 350,
        speed: 0.04,
        colors: [
            'rgba(255, 182, 193, 0.3)',
            'rgba(173, 216, 230, 0.3)',
            'rgba(152, 251, 152, 0.3)',
            'rgba(255, 228, 181, 0.3)',
            'rgba(221, 160, 221, 0.3)'
        ],
        strokeColor: 'rgba(100,100,100,0.3)',
        strokeWidth: 3
    };

    class Triangle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * W;
            this.y = Math.random() * H;
            this.size = CONFIG.minSize + Math.random() * (CONFIG.maxSize - CONFIG.minSize);
            this.speedX = (Math.random() - 0.5) * CONFIG.speed;
            this.speedY = (Math.random() - 0.5) * CONFIG.speed;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.002;
            this.filled = Math.random() > 0.5;
            this.color = this.filled ? CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)] : 'transparent';
        }

        step(dt) {
            this.x += this.speedX * dt;
            this.y += this.speedY * dt;
            this.rotation += this.rotationSpeed * dt;

            if (this.x < -this.size) this.x = W + this.size;
            if (this.x > W + this.size) this.x = -this.size;
            if (this.y < -this.size) this.y = H + this.size;
            if (this.y > H + this.size) this.y = -this.size;
        }

        draw(ctx) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.beginPath();
            ctx.moveTo(0, -this.size / 2);
            ctx.lineTo(-this.size / 2, this.size / 2);
            ctx.lineTo(this.size / 2, this.size / 2);
            ctx.closePath();

            if (this.filled) {
                ctx.fillStyle = this.color;
                ctx.fill();
            }

            ctx.lineWidth = CONFIG.strokeWidth;
            ctx.strokeStyle = CONFIG.strokeColor;
            ctx.stroke();
            ctx.restore();
        }
    }

    const triangles = [];
    for (let i = 0; i < CONFIG.triangleCount; i++) {
        triangles.push(new Triangle());
    }

    let last = performance.now();
    function frame(now) {
        const dt = now - last;
        last = now;

        ctx.clearRect(0, 0, W, H);

        triangles.forEach(tri => {
            tri.step(dt);
            tri.draw(ctx);
        });

        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
})();

let currentUser = null;
let reports = [
    {
        id: "Bug-101",
        summary: "This is an example",
        project: "QA_Start_Up",
        issueType: "Bug",
        priority: "Major",
        affectVersion: "v0.1",
        fixVersion: "v0.2",
        reporter: "TestAdmin",
        assignee: "TestAdmin",
        severity: "Major",
        status: "New",
        dueDate: "2025-09-20",
        creationDate: "2025-09-10"
    },
    {
        id: "Bug-102",
        summary: "This is an example",
        project: "Testing_Project",
        issueType: "Bug",
        priority: "Major",
        affectVersion: "v0.2",
        fixVersion: "v0.3",
        reporter: "TestAdmin",
        assignee: "TestAdmin",
        severity: "Medium",
        status: "In Progress",
        dueDate: "2025-09-25",
        creationDate: "2025-09-11"
    }
];

let users = ["TestAdmin", "Ivan", "Olena"];

const tabBtns = document.querySelectorAll(".tab-btn");
const windows = document.querySelectorAll(".window");

function switchTab(tabId) {
    tabBtns.forEach(btn => btn.classList.remove("active"));
    windows.forEach(window => window.classList.remove("active"));

    const targetBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    const targetWindow = document.getElementById(tabId);

    if (targetBtn) targetBtn.classList.add("active");
    if (targetWindow) targetWindow.classList.add("active");
}

tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        switchTab(btn.dataset.tab);
    });
});

const innerBtns = document.querySelectorAll(".inner-btn");
const innerContents = document.querySelectorAll(".inner-content");

innerBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        innerBtns.forEach(b => b.classList.remove("active"));
        innerContents.forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.inner).classList.add("active");
    });
});

document.querySelectorAll("#bugTable th").forEach((header, index) => {
    header.addEventListener("click", () => {
        const table = header.closest("table");
        const tbody = table.querySelector("tbody");
        const rows = Array.from(tbody.querySelectorAll("tr"));
        const asc = !header.asc;
        header.asc = asc;

        rows.sort((a, b) => {
            let aText = a.cells[index].textContent.trim();
            let bText = b.cells[index].textContent.trim();
            return asc ? aText.localeCompare(bText) : bText.localeCompare(aText);
        });

        rows.forEach(row => tbody.appendChild(row));
    });
});

function refreshTable() {
    updateTable();
    alert("Table updated");
}

function updateTable() {
    const tbody = document.querySelector("#bugTable tbody");
    if (!tbody) return;

    tbody.innerHTML = "";

    reports.forEach(report => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${report.id}</td>
            <td>${report.summary}</td>
            <td>${report.project}</td>
            <td>${report.issueType}</td>
            <td>${report.priority}</td>
            <td>${report.affectVersion}</td>
            <td>${report.fixVersion}</td>
            <td>${report.reporter}</td>
            <td>${report.assignee}</td>
            <td>${report.severity}</td>
            <td>${report.status}</td>
            <td>${report.dueDate}</td>
            <td>${report.creationDate}</td>
        `;
        tbody.appendChild(row);
    });

    const allReportsElem = document.getElementById("allReports");
    const shownReportsElem = document.getElementById("shownReports");

    if (allReportsElem) allReportsElem.textContent = reports.length;
    if (shownReportsElem) shownReportsElem.textContent = reports.length;
}

function openInnerReport() {
    const select = document.getElementById("reportSelectInner");
    if (select && select.value) {
        const report = reports.find(r => r.id === select.value);
        if (report) {
            alert(`Opened report ID: ${select.value}\nStatus: ${report.status}`);
            switchTab("editReportWindow");
            const mainReportSelect = document.getElementById("reportSelect");
            if (mainReportSelect) mainReportSelect.value = select.value;
        }
    } else {
        alert("Report Id is not selected");
    }
}

function exportTable() {
    const reportCount = reports.length;

    if (reportCount === 0) {
        alert("There are no reports for exporting");
        return;
    }

    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const fileName = `ReportsInfo_${day}.${month}.${year}_${hours}.${minutes}.${seconds}.csv`;

    let csv = [];
    const headers = Array.from(document.querySelectorAll("#bugTable th")).map(th => th.textContent);
    csv.push(headers.join(","));

    reports.forEach(report => {
        const row = [
            report.id,
            report.summary,
            report.project,
            report.issueType,
            report.priority,
            report.affectVersion,
            report.fixVersion,
            report.reporter,
            report.assignee,
            report.severity,
            report.status,
            report.dueDate,
            report.creationDate
        ];
        csv.push(row.join(","));
    });

    const csvFile = new Blob([csv.join("\n")], { type: "text/csv" });
    const link = document.createElement("a");
    link.download = fileName;
    link.href = window.URL.createObjectURL(csvFile);
    link.click();

    if (reportCount === 1) {
        alert("Report has been exported successfully\nDirectory path: C:\\Reports_Export");
    } else {
        alert("Reports have been exported successfully\nDirectory path: C:\\Reports_Export");
    }
}

function findReports() {
    const useFilter = document.getElementById("withFilter").checked;

    if (!useFilter) {
        updateTable();
        alert("All reports shown");
        return;
    }

    let filteredReports = [...reports];

    if (document.getElementById("reportIdCheck") && document.getElementById("reportIdCheck").checked && document.getElementById("reportIdCombo") && document.getElementById("reportIdCombo").value) {
        const id = document.getElementById("reportIdCombo").value;
        filteredReports = filteredReports.filter(report => report.id === id);
    }

    if (document.getElementById("severityCheck") && document.getElementById("severityCheck").checked && document.getElementById("severityCombo") && document.getElementById("severityCombo").value) {
        const severity = document.getElementById("severityCombo").value;
        filteredReports = filteredReports.filter(report => report.severity === severity);
    }

    if (document.getElementById("statusCheck") && document.getElementById("statusCheck").checked && document.getElementById("statusCombo") && document.getElementById("statusCombo").value) {
        const status = document.getElementById("statusCombo").value;
        filteredReports = filteredReports.filter(report => report.status === status);
    }

    if (document.getElementById("reporterCheck") && document.getElementById("reporterCheck").checked && document.getElementById("reporterCombo") && document.getElementById("reporterCombo").value) {
        const reporter = document.getElementById("reporterCombo").value;
        filteredReports = filteredReports.filter(report => report.reporter === reporter);
    }

    if (document.getElementById("assigneeCheck") && document.getElementById("assigneeCheck").checked && document.getElementById("assigneeCombo") && document.getElementById("assigneeCombo").value) {
        const assignee = document.getElementById("assigneeCombo").value;
        filteredReports = filteredReports.filter(report => report.assignee === assignee);
    }

    if (document.getElementById("issueTypeCheck") && document.getElementById("issueTypeCheck").checked && document.getElementById("issueTypeCombo") && document.getElementById("issueTypeCombo").value) {
        const issueType = document.getElementById("issueTypeCombo").value;
        filteredReports = filteredReports.filter(report => report.issueType === issueType);
    }

    if (document.getElementById("projectCheck") && document.getElementById("projectCheck").checked && document.getElementById("projectCombo") && document.getElementById("projectCombo").value) {
        const project = document.getElementById("projectCombo").value;
        filteredReports = filteredReports.filter(report => report.project === project);
    }

    if (document.getElementById("priorityCheck") && document.getElementById("priorityCheck").checked && document.getElementById("priorityCombo") && document.getElementById("priorityCombo").value) {
        const priority = document.getElementById("priorityCombo").value;
        filteredReports = filteredReports.filter(report => report.priority === priority);
    }

    const tbody = document.querySelector("#bugTable tbody");
    if (!tbody) return;

    tbody.innerHTML = "";

    filteredReports.forEach(report => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${report.id}</td>
            <td>${report.summary}</td>
            <td>${report.project}</td>
            <td>${report.issueType}</td>
            <td>${report.priority}</td>
            <td>${report.affectVersion}</td>
            <td>${report.fixVersion}</td>
            <td>${report.reporter}</td>
            <td>${report.assignee}</td>
            <td>${report.severity}</td>
            <td>${report.status}</td>
            <td>${report.dueDate}</td>
            <td>${report.creationDate}</td>
        `;
        tbody.appendChild(row);
    });

    const shownReportsElem = document.getElementById("shownReports");
    if (shownReportsElem) shownReportsElem.textContent = filteredReports.length;

    alert(`Found reports: ${filteredReports.length}`);
}

function sendReport() {
    const maxId = Math.max(...reports.map(r => parseInt(r.id.split('-')[1])));
    const newId = `Bug-${maxId + 1}`;

    const newReport = {
        id: newId,
        summary: document.getElementById("reportDescription") ? document.getElementById("reportDescription").value : "New report",
        project: document.getElementById("reportProject") ? document.getElementById("reportProject").value : "Unknown",
        issueType: document.getElementById("reportNameType") ? document.getElementById("reportNameType").value : "Bug",
        priority: document.getElementById("reportPriority") ? document.getElementById("reportPriority").value : "Medium",
        affectVersion: document.getElementById("reportAllCatVersion") ? document.getElementById("reportAllCatVersion").value : "v1.0",
        fixVersion: document.getElementById("reportFileVersion") ? document.getElementById("reportFileVersion").value : "v1.1",
        reporter: document.getElementById("reportReporter") ? document.getElementById("reportReporter").value : currentUser,
        assignee: document.getElementById("reportAnalyser") ? document.getElementById("reportAnalyser").value : currentUser,
        severity: document.getElementById("reportPriority") ? document.getElementById("reportPriority").value : "Medium",
        status: document.getElementById("reportStatus") ? document.getElementById("reportStatus").value : "New",
        dueDate: document.getElementById("reportDueDate") ? document.getElementById("reportDueDate").value : new Date().toISOString().split('T')[0],
        creationDate: new Date().toISOString().split('T')[0]
    };

    reports.push(newReport);
    updateTable();

    const formElements = document.querySelectorAll("#createReportWindow input, #createReportWindow textarea, #createReportWindow select");
    formElements.forEach(element => {
        if (element.id !== "reportReporter") {
            element.value = "";
        }
    });

    alert(`Report ${newId} successfully created`);
    switchTab("mainWindow");
}

function login() {
    const usernameInput = document.getElementById("loginUsername");
    const passwordInput = document.getElementById("loginPassword");

    if (!usernameInput || !passwordInput) return;

    const username = usernameInput.value;
    const password = passwordInput.value;

    if (username === "" || password === "") {
        alert("Please enter Username and Password");
        return;
    }

    if (users.includes(username) && password === username) {
        currentUser = username;
        const currentUserElem = document.getElementById("currentUser");
        if (currentUserElem) currentUserElem.textContent = username;

        const reportReporterElem = document.getElementById("reportReporter");
        if (reportReporterElem) reportReporterElem.value = username;

        switchTab("mainWindow");
    } else {
        alert("Invalid Username or Password");
    }
}

function signOut() {
    currentUser = null;
    const usernameInput = document.getElementById("loginUsername");
    const passwordInput = document.getElementById("loginPassword");

    if (usernameInput) usernameInput.value = "";
    if (passwordInput) passwordInput.value = "";

    switchTab("loginWindow");
}

function exitApp() {
    if (confirm("Are you sure you want to exit?")) {
        window.close();
    }
}

function createAccount() {
    const usernameInput = document.getElementById("newUserName");
    const passwordInput = document.getElementById("newPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");

    if (!usernameInput || !passwordInput || !confirmPasswordInput) return;

    const username = usernameInput.value;
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (!username || !password) {
        alert("Please fill all fields");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords don't match");
        return;
    }

    if (users.includes(username)) {
        alert("User with this name already exists");
        return;
    }

    users.push(username);

    updateUserSelects();

    alert(`Account ${username} successfully created`);
    switchTab("loginWindow");
}

const userSelect = document.getElementById("userSelect");
const removeBtn = document.getElementById("removeUserBtn");

if (userSelect) {
    userSelect.addEventListener("change", () => {
        if (removeBtn) removeBtn.disabled = !userSelect.value;
    });
}

if (removeBtn) {
    removeBtn.addEventListener("click", () => {
        if (!userSelect || !userSelect.value) return;

        if (userSelect.value === currentUser) {
            alert("Cannot delete current user");
            return;
        }

        if (confirm(`Delete account ${userSelect.value}?`)) {
            const index = users.indexOf(userSelect.value);
            if (index !== -1) {
                users.splice(index, 1);
                updateUserSelects();
                alert(`Account ${userSelect.value} deleted`);
                userSelect.value = "";
                removeBtn.disabled = true;
            }
        }
    });
}

function updateUserSelects() {
    const userSelects = document.querySelectorAll("select[id$='Combo'], #userSelect, #reportReporter, #reportAnalyser");

    userSelects.forEach(select => {
        const currentValue = select.value;
        select.innerHTML = '<option value="">--Select--</option>';

        users.forEach(user => {
            const option = document.createElement("option");
            option.value = user;
            option.textContent = user;
            select.appendChild(option);
        });

        if (users.includes(currentValue)) {
            select.value = currentValue;
        }
    });
}

const withFilterElem = document.getElementById("withFilter");
if (withFilterElem) {
    withFilterElem.addEventListener("change", function () {
        const checkboxes = document.querySelectorAll("#find input[type=checkbox]");
        const selects = document.querySelectorAll("#find select");
        const clearFilterBtn = document.getElementById("clearFilterBtn");

        if (this.checked) {
            checkboxes.forEach(cb => cb.disabled = false);
            selects.forEach(select => select.disabled = false);
            if (clearFilterBtn) clearFilterBtn.disabled = false;
        }
    });
}

const withoutFilterElem = document.getElementById("withoutFilter");
if (withoutFilterElem) {
    withoutFilterElem.addEventListener("change", function () {
        if (this.checked) {
            const checkboxes = document.querySelectorAll("#find input[type=checkbox]");
            const selects = document.querySelectorAll("#find select");
            const clearFilterBtn = document.getElementById("clearFilterBtn");

            checkboxes.forEach(cb => {
                cb.checked = false;
                cb.disabled = true;
            });
            selects.forEach(select => {
                select.value = "";
                select.disabled = true;
            });
            if (clearFilterBtn) clearFilterBtn.disabled = true;

            updateTable();
        }
    });
}

const clearFilterBtn = document.getElementById("clearFilterBtn");
if (clearFilterBtn) {
    clearFilterBtn.addEventListener("click", function () {
        const checkboxes = document.querySelectorAll("#find input[type=checkbox]");
        const selects = document.querySelectorAll("#find select");

        checkboxes.forEach(cb => cb.checked = false);
        selects.forEach(select => select.value = "");

        updateTable();
    });
}

const openBtn = document.getElementById("openReportBtn");
const reportSelect = document.getElementById("reportSelect");
if (openBtn && reportSelect) {
    openBtn.addEventListener("click", () => {
        if (reportSelect.value) {
            const report = reports.find(r => r.id === reportSelect.value);
            if (report) {
                alert(`Opened report with ID: ${reportSelect.value} for editing`);
                switchTab("mainWindow");
            }
        } else {
            alert("Report Id is not selected");
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const withoutFilter = document.getElementById("withoutFilter");
    if (withoutFilter) {
        withoutFilter.checked = true;
        const event = new Event('change');
        withoutFilter.dispatchEvent(event);
    }

    updateTable();
    updateUserSelects();

    populateFilterDropdowns();
});

function populateFilterDropdowns() {
    const idDropdown = document.getElementById("reportIdCombo");
    if (idDropdown) {
        const ids = [...new Set(reports.map(r => r.id))];
        ids.forEach(id => {
            const option = document.createElement("option");
            option.value = id;
            option.textContent = id;
            idDropdown.appendChild(option);
        });
    }

    const severityDropdown = document.getElementById("severityCombo");
    if (severityDropdown) {
        const severities = [...new Set(reports.map(r => r.severity))];
        severities.forEach(severity => {
            const option = document.createElement("option");
            option.value = severity;
            option.textContent = severity;
            severityDropdown.appendChild(option);
        });
    }

    const statusDropdown = document.getElementById("statusCombo");
    if (statusDropdown) {
        const statuses = [...new Set(reports.map(r => r.status))];
        statuses.forEach(status => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            statusDropdown.appendChild(option);
        });
    }

    const issueTypeDropdown = document.getElementById("issueTypeCombo");
    if (issueTypeDropdown) {
        const issueTypes = [...new Set(reports.map(r => r.issueType))];
        issueTypes.forEach(issueType => {
            const option = document.createElement("option");
            option.value = issueType;
            option.textContent = issueType;
            issueTypeDropdown.appendChild(option);
        });
    }

    const projectDropdown = document.getElementById("projectCombo");
    if (projectDropdown) {
        const projects = [...new Set(reports.map(r => r.project))];
        projects.forEach(project => {
            const option = document.createElement("option");
            option.value = project;
            option.textContent = project;
            projectDropdown.appendChild(option);
        });
    }

    const priorityDropdown = document.getElementById("priorityCombo");
    if (priorityDropdown) {
        const priorities = [...new Set(reports.map(r => r.priority))];
        priorities.forEach(priority => {
            const option = document.createElement("option");
            option.value = priority;
            option.textContent = priority;
            priorityDropdown.appendChild(option);
        });
    }
}

const exportTabContent = document.getElementById("export");
const exportWindowContent = document.getElementById("exportContent");
if (exportTabContent && exportWindowContent) {
    exportWindowContent.innerHTML = exportTabContent.innerHTML;
}

const findTabContent = document.getElementById("find");
const findWindowContent = document.getElementById("findContent");
if (findTabContent && findWindowContent) {
    findWindowContent.innerHTML = findTabContent.innerHTML;
}