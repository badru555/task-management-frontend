<template>
    <div class="wrapper">
        <!-- Navbar -->
        <Navbar />
        <!-- /.navbar -->

        <!-- Main Sidebar Container -->
        <Sidebar />

        <!-- Content Wrapper. Contains page content -->
        <div class="content-wrapper">
            <router-view />
        </div>
        <!-- /.content-wrapper -->

        <footer class="main-footer">
            <div class="float-right d-none d-sm-block">
                <b>Version</b> {{ store.state.app.version }}
            </div>
            <strong>Copyright &copy; 2025 <a :href="store.state.app.company_website">{{ store.state.app.company
                    }}</a>.</strong> All rights
            reserved.
        </footer>

        <!-- Control Sidebar -->
        <aside class="control-sidebar control-sidebar-dark">
            <!-- Control sidebar content goes here -->
        </aside>
        <!-- /.control-sidebar -->
    </div>
</template>

<script setup lang="ts">
import Navbar from './inc/Navbar.vue';
import Sidebar from './inc/Sidebar.vue';
import { useStore } from 'vuex';

const store = useStore();
</script>