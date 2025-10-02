import { createStore } from 'vuex'

const store = createStore({
    state: {
        app: {
            name: 'Task Management',
            version: '1.0.0',
            company_website: 'https://www.taskmanagement.com',
            company: 'PT. Task Management'
        }
    }
})

export default store