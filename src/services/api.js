import axios from 'axios'

//กำหนด URL หลักของ Backend ครั้งเดียว
const api = axios.create({
    baseURL: 'https://express-course-3u1y.onrender.com'
})

//แนบ Token อัตโนมัติทุกครั้งที่เรียก API
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = token
    }
    return config
})

export default api