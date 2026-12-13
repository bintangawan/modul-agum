import { api } from './api'

export const userService = {
  list: () => api.get('/users').then(({ data }) => data.data),
  detail: id => api.get('/users/' + id).then(({ data }) => data.data),
  create: payload => api.post('/users', payload).then(({ data }) => data.data),
  tasks: id => api.get('/users/' + id + '/tasks').then(({ data }) => data.data)
}
