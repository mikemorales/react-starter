import axios, { AxiosInstance } from 'axios'
import { router } from '@inertiajs/react'

export class BaseService {
  protected baseUrl: string
  protected http: AxiosInstance

  constructor(resource: string) {
    this.baseUrl = `/api/${resource}`
    this.http = axios.create({
      timeout: 50000,
      headers: {
        'Content-Type': 'application/json;charset=UTF-8',
        'X-Requested-With': 'XMLHttpRequest',
        'Authorization': `Bearer ${this.getToken()}`
      },
      baseURL: '/'
    })

    // Solo manejamos el caso de no autenticado
    this.http.interceptors.response.use(
      response => response,
      error => {
        if (error.response?.status === 401) {
          router.visit('/login')
        }
        return Promise.reject(error)
      }
    )
  }

  protected getToken(): string | null {
    const cookies = document.cookie.split(';')
    const tokenCookie = cookies.find(cookie => cookie.trim().startsWith('_sess_auth='))
    return tokenCookie ? decodeURIComponent(tokenCookie.split('=')[1]) : null
  }

  saveOne(data: any, options: { isFormData?: boolean, onProgress?: (progress: number) => void } = {}) {
    const { isFormData = false, onProgress } = options

    if (isFormData) {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: onProgress ? (e: any) => {
          const progress = Math.round((e.loaded * 100) / e.total)
          onProgress(progress)
        } : undefined
      }
      return this.http.post(this.baseUrl, data, config)
    }

    return this.http.post(this.baseUrl, data)
  }

  updateOne(id: number, data: any, options: { isFormData?: boolean, onProgress?: (progress: number) => void } = {}) {
    const { isFormData = false, onProgress } = options

    if (isFormData) {
      // Siempre asegurarse de que _method sea PATCH si es FormData
      if (data instanceof FormData && !data.has('_method')) {
        data.append('_method', 'PATCH')
      }
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'enctype': 'multipart/form-data'
        },
        onUploadProgress: onProgress ? (e: any) => {
          const progress = Math.round((e.loaded * 100) / e.total)
          onProgress(progress)
        } : undefined
      }
      return this.http.post(`${this.baseUrl}/${id}`, data, config)
    }

    return this.http.patch(`${this.baseUrl}/${id}`, data)
  }

  getOne(id: number) {
    return this.http.get(`${this.baseUrl}/${id}`)
  }

  deleteOne(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`)
  }

  getMany(params = {}) {
    return this.http.get(`${this.baseUrl}`, {params})
}
}