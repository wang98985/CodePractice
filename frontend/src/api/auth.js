import request from './request'

export const login = (data) => request.post('/auth/login/', data)
export const logout = () => request.post('/auth/logout/')
export const register = (data) => request.post('/auth/register/', data)
export const sendEmailCode = (email, purpose = 'register') =>
  request.post('/auth/send-email-code/', { email, purpose })
export const resetPassword = (data) => request.post('/auth/reset-password/', data)
export const refreshApi = () => request.post('/auth/refresh/')
export const fetchMe = (config) => request.get('/auth/me/', config)
export const updateMe = (data) => request.patch('/auth/me/', data)
