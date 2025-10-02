import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "../layouts/MainLayout.vue";
import LoginView from "../views/Login.vue";
import TaskList from "../views/TaskList.vue";
import TaskCreate from "../views/TaskCreate.vue";
const routes = [
  {
    path: "/",
    name: "MainLayout",
    component: MainLayout,
    children: [
      {
        path: "/",
        name: "Task List",
        component: TaskList,
        meta: { icon: "fas fa-tasks", showInSidebar: true },
      },
      {
        path: "/tasks/create",
        name: "Task Create",
        component: TaskCreate,
      },
      {
        path: "/tasks/create/:id",
        name: "Task Update",
        component: TaskCreate,
      },
    ],
  },
  {
    path: "/login",
    name: "Login",
    component: LoginView,
  },
];


const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _from, next) => {
  const token = localStorage.getItem("token");
  if (to.name !== "Login" && !token) next({ name: "Login" });
  else next();
});

export default router;
