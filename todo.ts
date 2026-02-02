import readline from "readline";

// Define Todo type
type Todo = {
  id: number;
  text: string;
}

// Store todos in memory (array)
let todos: Todo[] = [];

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin, // listens to what we do
  output: process.stdout, //shows messages on the screen
});

// Add a new todo
const addTodo = (): void => {
  rl.question("Enter task: ", (text: string) => {
    if (text.trim() === "") {
      console.log("Task cannot be empty!\n");
    } else {
      const newTodo: Todo = {
        id: Date.now(),
        text: text.trim(),
      };

      todos.push(newTodo);
      console.log("✓ Task added successfully!\n");
    }
    showMenu();
  });
};

// List all todos
const listTodos = (): void => {
  console.clear();
  console.log("\n=== Todo List App ===");
  console.log("Commands: add, list, remove, clear, exit\n");

  if (todos.length === 0) {
    console.log("No todos yet!\n");
  } else {
    console.log("Your Todos:");
    todos.forEach((todo: Todo) => {
      console.log(`${todo.id}. ${todo.text}`);
    });
    console.log("");
  }

  process.stdout.write("> ");
  rl.question("", (command: string) => {
    handleCommand(command);
  });
};

// Remove a todo
const removeTodo = (): void => {
  rl.question("Enter task ID to remove: ", (input: string) => {
    const id: number = parseInt(input);

    // Use filter to create new array without the todo
    const updatedTodos: Todo[] = todos.filter((todo: Todo) => todo.id !== id);

    if (updatedTodos.length === todos.length) {
      console.log("Task not found!\n");
    } else {
      todos = updatedTodos;
      console.log("Task removed successfully!\n");
    }

    showMenu();
  });
};


//clear all command todo

const clearTodos = (): void => { //I created a new function called clearTodos
rl.question("are you sure you want to delete? (y\n): ", // here it asks the user for confirmation before deleting so we dont lose data
    (answer: string) => {
        if (answer.trim().toLowerCase() === "y"){ // anything other than y cancels the opertaion, trim = avoid if user types spaces, toLowerCase = so the command works of upper or lowercase input
            todos = []; // I stored todos in array this clears the array
            console.log("todos cleared\n");
        } else { //i'm using else so the user gets feedback when the operation is cancelled
            console.log("clear cancelled\n");
        }
        showMenu();
    });
};

// Handle command logic
const handleCommand = (command: string): void => {
  switch (command.trim().toLowerCase()) {
    case "add":
      addTodo();
      break;
    case "list":
      listTodos();
      break;
    case "remove":
      removeTodo();
      break;
    case "clear": //then I added the clear command to the main command handler so the program knows what to do when the user types clear
        clearTodos();
        break;
    case "exit":
      console.log("Goodbye!");
      rl.close();
      break;
    default:
      console.log("Unknown command\n");
      showMenu();
  }
};

// Show menu and handle commands
const showMenu = (): void => {
  //console.clear(); maybe i could delete this instead of settimeout
  console.log("\n=== Todo List App ===");
  console.log("Commands: add, list, remove, clear, exit\n");
  process.stdout.write("> ");
  rl.question("", (command: string) => {
    handleCommand(command);
  });
};

// Start the app
console.log("\n=== Todo List App ===");
console.log("Commands: add, list, remove, clear, exit\n");
showMenu();