import { schema, rules, CustomMessages } from '@ioc:Adonis/Core/Validator'
import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'

export default class CreateTodoValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    title: schema.string({ trim: true }, [rules.maxLength(255)]),
  })

  public messages: CustomMessages = {
    'title.required': 'title is required',
    'title.maxLength': 'title must be 255 characters or fewer',
  }
}
