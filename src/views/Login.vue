<script lang="ts">
import { defineComponent, ref } from "vue";
import api from "@/common/plugins/api";

export default defineComponent({
    beforeMount() {
        document.body.classList.remove('sidebar-mini');
        document.body.classList.add('login-page');
    },
    beforeUnmount() {
        document.body.classList.remove('login-page');
        document.body.classList.add('sidebar-mini');
    },
    setup() {
        const email = ref("");
        const password = ref("");
        const errorMessage = ref("");
        const loading = ref(false);

        const handleLogin = async () => {
            loading.value = true;
            errorMessage.value = "";

            await api.post("/auth/login", {
                email: email.value,
                password: password.value,
            }).then((res: any) => {
                console.log("res", JSON.stringify(res));
                if (res.status !== 200) {
                    throw new Error("Invalid credentials");
                }
                const data = res.data;
                localStorage.setItem("token", data.access_token);
                window.location.href = "/";
            }).catch((err) => {
                console.log("err", JSON.stringify(err));
                errorMessage.value = err.error || "Login failed";
            }).finally(() => {
                loading.value = false;
            });
        };

        return { email, password, errorMessage, loading, handleLogin };
    },
});
</script>
<template>
    <div class="login-box">
        <div class="login-logo">
            <a href="/"><b>TASK</b> Management</a>
        </div>
        <!-- /.login-logo -->
        <div class="card">
            <div class="card-body login-card-body">
                <p class="login-box-msg">Sign in to start your session</p>

                <form @submit.prevent="handleLogin">
                    <div class="input-group mb-3">
                        <input type="email" class="form-control" placeholder="Email" v-model="email">
                        <div class="input-group-append">
                            <div class="input-group-text">
                                <span class="fas fa-envelope"></span>
                            </div>
                        </div>
                    </div>
                    <div class="input-group mb-3">
                        <input type="password" class="form-control" placeholder="Password" v-model="password">
                        <div class="input-group-append">
                            <div class="input-group-text">
                                <span class="fas fa-lock"></span>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-8">
                            <div class="icheck-primary">
                                <input type="checkbox" id="remember" class="mr-2">
                                <label for="remember">
                                    Remember Me
                                </label>
                            </div>
                        </div>
                        <!-- /.col -->
                        <div class="col-4">
                            <button type="submit" class="btn btn-primary btn-block">Sign In</button>
                        </div>
                        <!-- /.col -->
                    </div>
                </form>

                <p v-if="errorMessage" class="text-danger mb-1">{{ errorMessage }}</p>

            </div>
            <!-- /.login-card-body -->
        </div>
    </div>
</template>
