import { createRouter, createWebHistory } from "vue-router";
import MainView from "../views/MainView.vue";
import BoardList from "../views/BoardList.vue";
import BoardInfo from "../views/BoardInfo.vue";
import BoardForm from "../views/BoardForm.vue";

const routes = [
  {
    path: "/",
    name: "MainView",
    component: MainView,
  },
  {
    path: "/list",
    name: "BoardList",
    component: BoardList,
  },
  {
    path: "/info",
    name: "BoardInfo",
    component: BoardInfo,
  },
  {
    path: "/form",
    name: "BoardForm",
    component: BoardForm,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
