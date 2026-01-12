function addTask() {
      const taskText = document.getElementById("taskInput").value;
      if (taskText === "") return;

      const li = document.createElement("li");

      const text = document.createElement("span");
      text.innerText = taskText;

      const status = document.createElement("span");
      status.innerText = "Pending";
      status.className = "pending";

      const toggleBtn = document.createElement("button");
      toggleBtn.innerText = "Complete";

      toggleBtn.onclick = function () {
        if (status.innerText === "Pending") {
          status.innerText = "Completed";
          status.className = "completed";
          toggleBtn.innerText = "Undo";
        } else {
          status.innerText = "Pending";
          status.className = "pending";
          toggleBtn.innerText = "Complete";
        }
      };

      li.appendChild(text);
      li.appendChild(status);
      li.appendChild(toggleBtn);

      document.getElementById("taskList").appendChild(li);
      document.getElementById("taskInput").value = "";
    }