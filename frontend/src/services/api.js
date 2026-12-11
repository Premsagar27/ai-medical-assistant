import axios from 'axios'

const api=axios.create({
    baseURL:'http://localhost:8080/api',// so intesd of writing ervrytime this line i am writing the base url here so that next time i can send the remaining needed url only it attached to its prefix automatically
    headers:{
        'Content-Type':'application/json',
    },
})

// Automatically attach JWT token to requests
api.interceptors.request.use((config)=>{
    const token=localStorage.getItem('token')

    if(token){
        config.headers.Authorization=`Bearer ${token}`
    }
    return config
})

export default api