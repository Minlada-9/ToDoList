import { DateTime } from 'luxon'
import { BaseModel, column } from '@ioc:Adonis/Lucid/Orm'

export default class Todo extends BaseModel {
  public static table = 'todos'

  @column({ isPrimary: true })
  public id: number

  @column()
  public title: string

  @column({ serializeAs: 'is_done' })
  public isDone: boolean

  @column.dateTime({ autoCreate: true, serializeAs: 'created_at' })
  public createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, serializeAs: 'updated_at' })
  public updatedAt: DateTime
}
