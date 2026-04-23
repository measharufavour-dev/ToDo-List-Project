const btn = document.querySelector("#btn");
const lists = document.querySelector(".lists");
const input = document.querySelector("#input");

const todos = [];
btn.addEventListener("click", function () {
  todos.push(input.value);
  // console.log(todos);
  showTodos();
});

function showTodos() {
  lists.innerHTML = todos
    .map(
      (todo, index) => ` <ol> <li> <h1> ${todo}   </h1>
     <button class="del-btn" data-index=${index}>Delete</button>
    </li></ol>
   `,
    )
    .join("");
  input.value = "";
}

// deleting data

lists.addEventListener("click", function (e) {
  if (e.target.classList.contains("del-btn")) {
    const index = e.target.dataset.index;
    todos.splice(index, 1);
    showTodos();
  }
});
//  for the inputs
// input.addEventListener("keypress", function (e) {
//   if (e.key === "Enter") {
//     showTodos();
//   }
// });
