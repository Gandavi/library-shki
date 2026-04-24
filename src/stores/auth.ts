import { defineStore } from "pinia";
import { ref } from "vue";
import { IUser, ILoginResponse } from '@/types/User';
/* import { IUser, ILoginResponse } from '@/types/User'; оригинал*/

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as IUser | null,
    accessToken: null as string | null
  }),

  actions: {
    async login(email: string, password: string): Promise<void> {
      const response = await fetch('/api/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) throw new Error('Invalid credentials');
      

      const data: ILoginResponse = await response.json();
      this.user = data.user;
      this.accessToken = data.accessToken;
    }
  }
});