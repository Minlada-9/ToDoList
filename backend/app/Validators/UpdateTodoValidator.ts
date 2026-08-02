import { schema, rules, CustomMessages } from '@ioc:Adonis/Core/Validator'
import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'

export default class UpdateTodoValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    title: schema.string.optional({ trim: true }, [rules.maxLength(255)]),
    is_done: schema.boolean.optional(),
  })

  public messages: CustomMessages = {
    'title.maxLength': 'title must be 255 characters or fewer',
  }
}
