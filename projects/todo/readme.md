create:

index.ts
import dependencies
keep tsconfig.json

database: mongo_url/todo

modules:

- todo ===> addTodo - getTodo - deleteTodo - updateTodo

models:

todo.model.ts

todo_task
completed: boolean

on create:

await todoModel.create({
todo_task: todo_task,
completed:false,
})

on update.. take completed as variable

await todoModel.updateOne({
todo_task: todo_task,
completed:completed,
})
