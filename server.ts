// import express, { Express, Request, Response } from "express";

// const app: Express = express();

// interface Todo {
//   id: number;
//   title: string;
//   data: string;
//   startDate: string;
//   endDate: string;
// }

// let todos: Todo[] = [];

// app.get("/", (req: Request, res: Response) => {
//   res.status(200).json({ message: "Gotten all todos successfully", todos });
// });

// app.post("/Create-todo", (req: Request, res: Response) => {
//   const { id, title, data, startDate, endDate } = req.body;

//   if (id && title && data && startDate && endDate) {
//     todos.push({ id: todos.length + 1, title, data, startDate, endDate });
//     res.status(200).json({
//       Message: "Created successfully",
//       todos: { title, data, startDate, endDate },
//     });
//   } else {
//     let theMessage = "Fill all inputs";
//     if (!title) theMessage: "Title is reuired";
//     if (!data) theMessage: "Data is reuired";
//     if (!startDate) theMessage: "startDate is reuired";
//     if (!endDate) theMessage: "EndState is reuired";
//     res.status(400).json({ message: theMessage });
//   }
// });

// app.get("/:id", (req: Request, res: Response) => {
//   const { id } = req.params;
//   const getOneTodo = todos.find((e: any) => e.id === id);

//   if (!getOneTodo) {
//     res.status(404).json({ message: "No todo on this path" });
//   } else {
//     res
//       .status(200)
//       .json({ message: "Gotten the specific todo", data: getOneTodo });
//   }
// });

// app.patch("/:id", (req: Request, res: Response) => {
//   const { id } = req.params;

//   const getOneTodo = todos.find((e: any) => e.id === id);

//   if (getOneTodo) {
//     const { title, data, startDate, endDate }: Partial<Todo> = req.body;
//     if (title) getOneTodo.title = title;
//     if (data) getOneTodo.data = data;
//     if (startDate) getOneTodo.startDate = startDate;
//     if (endDate) getOneTodo.endDate = endDate;
//     res.status(200).json({ message: "Todo successfully updated" });
//   } else {
//     res.status(400).json({ message: "Todo not found" });
//   }
// });

// app.delete("/:id", (req: Request, res: Response) => {
//   const { id } = req.params;

//   const initialLength = todos.length;
//   todos = todos.filter((e: any) => e.id === id);

//   if (todos.length < initialLength)
//     res.status(200).json({ message: "Todo successfully deleted" });
//   else res.status(404).json({ message: "Todo not found" });
// });

// app.delete("/", (req: Request, res: Response) => {
//   const { id } = req.params;
//  res.status(200).json({ message: "Todo successfully deleted" });
// });



import express, { Application, Request, Response } from "express";
import mongoose, { model, Schema } from "mongoose";


const app: Application = express();

const port = 2050;

app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/usersdb")
  .then(() => {
    console.log("working db");
  })
  .catch((err: any) => {
    console.log("an error occurred", err.message);
  });


 interface Todo {
   title: string;
   data: string;
   startDate: string;
   endDate: string;
 }

 const todoSchema = new mongoose.Schema<Todo>({
   title: { type: String, required: true },
   data: { type: String, required: true },
   startDate: { type: String, required: true },
   endDate: { type: String, required: true },
 });

 const TodoModel = mongoose.model<Todo>("Todo", todoSchema);

 // Get all todos
app.get("/", async (req: Request, res: Response) => {
  const todos = await TodoModel.find();
  res.status(200).json({ message: "Gotten all todos successfully", todos });
});

// Create a todo
app.post("/create-todo", async (req: Request, res: Response) => {
  const { title, data, startDate, endDate } = req.body;

  if (!title || !data || !startDate || !endDate) {
    return res.status(400).json({ message: "Fill all inputs" });
  }

  const newTodo = new TodoModel({ title, data, startDate, endDate });
  await newTodo.save();

  res.status(201).json({ message: "Created successfully", todo: newTodo });
});

// Get one todo by ID
app.get("/:id", async (req: Request, res: Response) => {
  const todo = await TodoModel.findById(req.params.id);
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  res.status(200).json({ message: "Gotten the specific todo", data: todo });
});

// Update a todo
app.patch("/:id", async (req: Request, res: Response) => {
  const updatedTodo = await TodoModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!updatedTodo) return res.status(404).json({ message: "Todo not found" });
  res.status(200).json({ message: "Todo successfully updated", data: updatedTodo });
});

// Delete one todo
app.delete("/:id", async (req: Request, res: Response) => {
  const deletedTodo = await TodoModel.findByIdAndDelete(req.params.id);
  if (!deletedTodo) return res.status(404).json({ message: "Todo not found" });
  res.status(200).json({ message: "Todo successfully deleted" });
});

// Delete all todos
app.delete("/", async (req: Request, res: Response) => {
  await TodoModel.deleteMany({});
  res.status(200).json({ message: "All todos successfully deleted" });
});


app.listen(3000, () => {
  console.log(" Server is running on port 2050");
});
