import { defineStore } from "pinia";
import { ref } from "vue";

interface AuthState{
    user?: string | null;
    accessToken?: string | null;
}

export const useAuthStore = defineStore('auth',{
    state:() => ({
        user: null,
        accesToken: null
    } as AuthState),

    actions:{
        setUser(user:string | null){
            this.user = user;
        },

        setAccesToken(token:string | null){
            this.accessToken = token;
        },

        clearAuthData(){
            this.user = null;
            this.accessToken = null;
        }
    }
});


