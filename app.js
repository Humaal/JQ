$(document).ready(function(){

    // Add Task
    $("#add-btn").click(function(){

        let task = $("#task-input").val();

        if(task !== ""){
            $("#task-list").append(`
                <li>
                    <div class="left">
                        <input type="checkbox" class="check">
                        <span class="task-text">${task}</span>
                    </div>
                    <span class="delete">✖</span>
                </li>
            `);

            $("#task-input").val("");
        }
    });

    // Delete Task
    $(document).on("click",".delete",function(){
        $(this).closest("li").remove();
    });

    // Toggle Complete
    $(document).on("change",".check",function(){
        $(this).closest("li").toggleClass("completed");
    });

});