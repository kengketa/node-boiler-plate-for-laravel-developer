import User from '#models/user'
import {BaseSeeder} from '@adonisjs/lucid/seeders'

export default class UserSeeder extends BaseSeeder {
  async run() {
    const users = [
      {fullName: 'Admin User', email: 'admin@example.com', password: 'password'},
      {fullName: 'Test User', email: 'test@example.com', password: 'password'},
    ]

    for (const data of users) {
      await User.firstOrCreate({email: data.email}, data)
    }
  }
}
