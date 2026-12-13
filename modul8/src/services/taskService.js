import { api } from './api'

export const taskService = {
  list: userId => api.get('/tasks', { params: userId ? { userId } : {} }).then(({ data }) => data.data),
  detail: id => api.get('/tasks/' + id).then(({ data }) => data.data),
  create: payload => api.post('/tasks', payload).then(({ data }) => data.data),
  update: (id, payload) => api.patch('/tasks/' + id, payload).then(({ data }) => data.data),
  remove: id => api.delete('/tasks/' + id)
}
