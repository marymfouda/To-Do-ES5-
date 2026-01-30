
        var addBtn = document.getElementById('addBtn');
        var taskInput = document.getElementById('taskInput');
        var taskTable = document.getElementById('taskTable');

        addBtn.onclick = function() {
            var taskText = taskInput.value.trim();
            
            if (taskText === "") {
                alert("Please enter a task!");
                return;
            }

        var rows = taskTable.getElementsByTagName('tr');
        for (var i = 0; i < rows.length; i++) {
            var existingTaskName = rows[i].cells[1].innerText;
            
            if (existingTaskName.toLowerCase() === taskText.toLowerCase()) {
                if (rows[i].cells[1].className === 'done-task') {
                    rows[i].cells[1].className = ''; 
                    rows[i].cells[0].getElementsByTagName('input')[0].checked = false; // شيل علامة الصح
                    taskInput.value = ""; 
                    return; 
                } else {
            
                    alert("This task already exists");
                    taskInput.value = "";
                    return;
                }
            }
        }

    
        var row = document.createElement('tr');

        var colDone = document.createElement('td');
        var checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.onclick = function() {
            if (this.checked) {
                row.cells[1].className = 'done-task';
            } else {
                row.cells[1].className = ''; // remove done tasks
            }
        };
        colDone.appendChild(checkbox);

    
        var colTask = document.createElement('td');
        colTask.innerHTML = taskText;

        
        var colDelete = document.createElement('td');
        var deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = "🗑️"; 
        deleteBtn.className = 'delete-btn';
        deleteBtn.onclick = function() {
            if (confirm("Are you sure you want to delete this task?")) {
                taskTable.removeChild(row);
            }
        };
        colDelete.appendChild(deleteBtn);

        row.appendChild(colDone);
        row.appendChild(colTask);
        row.appendChild(colDelete);
        taskTable.appendChild(row);

        taskInput.value = "";
    }; 