import { defineStore } from 'pinia'

export const useUserStore = defineStore('users', {
   state: () => {
    return{
        users :[],
        count : 1
    }
   },
   actions:{
      async fetchUser()
        {
            const response = await fetch('https://dummyjson.com/users')
            const data = await response.json()
            console.log("data",data);
            this.users = data.users
            console.log("usererr",this.users)
        },
        updateUser(id,editForm)
        {
            console.log("editform from jssss",editForm);
            const user = this.users.find(p => p.id === id)
            if(user)
            {
                Object.assign(user,editForm)
            }
        },
        
        deleteUser(id)
        {
            this.users = this.users.filter(p => p.id !== id)
        },
        addUser(newUser)
        {   
            // console.log("dsddsd",newUser.id);
            // newUser.id = Date.now() // temporary unique ID
            // newUser.image = 'https://robohash.org/' + newUser.id
            this.users.unshift(newUser)
        }
   }
})