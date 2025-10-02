/// <reference types="vite/client" />
declare module "vuex";
declare module "path";

declare var $: any;

declare module "*.vue" {
    import { DefineComponent } from "vue";
    const component: DefineComponent<{}, {}, any>;
    export default component;
}