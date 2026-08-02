/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
*/

import Route from '@ioc:Adonis/Core/Route'

Route.get('/api/health', async ({ response }) => {
  return response.ok({ status: 'ok' })
})

Route.group(() => {
  Route.get('/todos', 'TodosController.index')
  Route.get('/todos/:id', 'TodosController.show')
  Route.post('/todos', 'TodosController.store')
  Route.put('/todos/:id', 'TodosController.update')
  Route.patch('/todos/:id/toggle', 'TodosController.toggle')
  Route.delete('/todos/:id', 'TodosController.destroy')
}).prefix('/api')
