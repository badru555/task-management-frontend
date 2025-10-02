<template>
    <section class="content-header">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-sm-6">
                    <h1 v-if="title">{{ title }}</h1>
                </div>
                <div class="col-sm-6">
                    <!-- <ol class="breadcrumb float-sm-right">
                        <li class="breadcrumb-item"><a href="#">Home</a></li>
                        <li class="breadcrumb-item active">Blank Page</li>
                    </ol> -->
                </div>
            </div>
        </div><!-- /.container-fluid -->
    </section>
</template>

<script>
import store from '../store';

export default {
    props: {
        title: {
            type: String,
            default: null,
        },
    },
    beforeMount() {
        let title = store.state.app.name;
        title = this.title ? `${this.title} | ${title}` : title;
        document.title = title;
    },
}
</script>