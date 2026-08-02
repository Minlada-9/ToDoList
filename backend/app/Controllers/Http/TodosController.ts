import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Todo from 'App/Models/Todo'
import CreateTodoValidator from 'App/Validators/CreateTodoValidator'
import UpdateTodoValidator from 'App/Validators/UpdateTodoValidator'

export default class TodosController {
  // GET /api/todos - Read all todos
  public async index({ response }: HttpContextContract) {
    const todos = await Todo.query().orderBy('created_at', 'desc')
    return response.ok(todos)
  }

  // GET /api/todos/:id - Read one todo
  public async show({ params, response }: HttpContextContract) {
    const todo = await Todo.find(params.id)
    if (!todo) {
      return response.notFound({ message: 'Todo not found' })
    }
    return response.ok(todo)
  }

  // POST /api/todos - Create a todo
  public async store({ request, response }: HttpContextContract) {
    const { title } = await request.validate(CreateTodoValidator)
    const todo = await Todo.create({ title })
    return response.created(todo)
  }

  // PUT /api/todos/:id - Update a todo (title and/or is_done)
  public async update({ params, request, response }: HttpContextContract) {
    const todo = await Todo.find(params.id)
    if (!todo) {
      return response.notFound({ message: 'Todo not found' })
    }

    const payload = await request.validate(UpdateTodoValidator)
    if (typeof payload.title === 'string' && payload.title.trim()) {
      todo.title = payload.title.trim()
    }
    if (typeof payload.is_done === 'boolean') {
      todo.isDone = payload.is_done
    }
    await todo.save()
    return response.ok(todo)
  }

  // PATCH /api/todos/:id/toggle - Convenience endpoint to flip is_done
  public async toggle({ params, response }: HttpContextContract) {
    const todo = await Todo.find(params.id)
    if (!todo) {
      return response.notFound({ message: 'Todo not found' })
    }
    todo.isDone = !todo.isDone
    await todo.save()
    return response.ok(todo)
  }

  // DELETE /api/todos/:id - Delete a todo
  public async destroy({ params, response }: HttpContextContract) {
    const todo = await Todo.find(params.id)
    if (!todo) {
      return response.notFound({ message: 'Todo not found' })
    }
    await todo.delete()
    return response.noContent()
  }
}
