<script lang="ts">
import { onMounted } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";

export default {
    setup() {
        const store = useStore();
        const router = useRouter();

        // Mengambil route MainLayout (layout utama untuk semua route childrennya)
        const layoutRoute = router.options.routes.find(r => r.name === "MainLayout");
        // Menus = turunan dari MainLayout (route children yang showInSidebar adalah true)
        const menus = (layoutRoute?.children?.filter(r => r.meta?.showInSidebar) || []) as any[];

        // TODO: single search showing
        onMounted(() => {
            // Re-initialize AdminLTE sidebar search after Vue renders
            // @ts-ignore
            $('[data-widget="sidebar-search"]').SidebarSearch();
        });

        return {
            store,
            menus
        };
    }
}
</script>

<template>
    <aside class="main-sidebar sidebar-dark-primary elevation-4">
        <!-- Brand Logo -->
        <a href="index3.html" class="brand-link">
            <img src="/adminLTE/dist/img/AdminLTELogo.png" alt="{{ store.state.app.name }}"
                class="brand-image img-circle elevation-3" style="opacity: 0.8" />
            <span class="brand-text font-weight-light">{{
                store.state.app.name
                }}</span>
        </a>

        <!-- Sidebar -->
        <div class="sidebar">

            <!-- SidebarSearch Form -->
            <div class="form-inline">
                <div class="input-group" data-widget="sidebar-search">
                    <input class="form-control form-control-sidebar" type="search" placeholder="Search"
                        aria-label="Search" />
                    <div class="input-group-append">
                        <button class="btn btn-sidebar">
                            <i class="fas fa-search fa-fw"></i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Sidebar Menu -->
            <nav class="mt-2">
                <ul class="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu"
                    data-accordion="false">
                    <!-- Main menu -->
                    <li v-for="route in menus" :key="route.path" class="nav-item"
                        :class="{ 'menu-open': route.path === $route.path }">
                        <RouterLink :to="route.path" class="nav-link">
                            <i :class="['nav-icon', route.meta?.icon || 'fas fa-circle']"></i>
                            <p>
                                {{ route.meta?.title || route.name }}
                                <i v-if="route.items && route.items.length" class="right fas fa-angle-left"></i>
                            </p>
                        </RouterLink>

                        <!-- Submenu -->
                        <ul v-if="route.items && route.items.length" class="nav nav-treeview">
                            <li v-for="child in route.items" :key="child.path" class="nav-item"
                                :class="{ 'active': child.path === $route.path }">
                                <RouterLink :to="child.path" class="nav-link">
                                    <i class="far fa-circle nav-icon"></i>
                                    <p>
                                        {{ child.name }}
                                        <i v-if="child.items && child.items.length" class="right fas fa-angle-left"></i>
                                    </p>
                                </RouterLink>

                                <!-- Sub submenu -->
                                <ul v-if="child.items && child.items.length" class="nav nav-treeview">
                                    <li v-for="grandchild in child.items" :key="grandchild.path" class="nav-item"
                                        :class="{ 'active': grandchild.path === $route.path }">
                                        <RouterLink :to="grandchild.path" class="nav-link">
                                            <i class="far far fa-dot-circle nav-icon"></i>
                                            <p>{{ grandchild.name }}</p>
                                        </RouterLink>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </li>

                </ul>

            </nav>
            <!-- /.sidebar-menu -->
        </div>
        <!-- /.sidebar -->
    </aside>
</template>