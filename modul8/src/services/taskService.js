import { api } from './api'

const taskEndpoint = '/catatan-tugas'

export const taskService = {
  list: userId => api.get('/tasks', { params: userId ? { userId } : {} }).then(({ data }) => data.data),
  detail: id => api.get(`${taskEndpoint}/${id}`).then(({ data }) => data.data),
  create: payload => api.post(taskEndpoint, payload).then(({ data }) => data.data),
  update: (id, payload) => api.put(`${taskEndpoint}/${id}`, payload).then(({ data }) => data.data),
  remove: id => api.delete(`${taskEndpoint}/${id}`)
}
