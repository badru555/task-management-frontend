<template>
    <content-header :title="title" />
    <content>
        <div class="container-fluid">
            <div class="row">
                <div class="col-md-12">
                    <div class="card">
                        <form v-if="!loading" @submit="handleSubmit">
                            <div class="card-body">
                                <div class="row">
                                    <div class="col-6">
                                        <div class="form-group">
                                            <label for="title">Title</label>
                                            <input type="text" class="form-control" id="title" name="title"
                                                placeholder="Enter task title" v-model="task.title" required>
                                        </div>
                                        <div class="form-group">
                                            <label for="description">Description</label>
                                            <textarea class="form-control" id="description" name="description"
                                                placeholder="Enter task description" v-model="task.description"
                                                rows="3"></textarea>
                                        </div>
                                        <div class="form-group">
                                            <label for="status">Status</label>
                                            <select class="form-control" id="status" name="status" v-model="task.status"
                                                required>
                                                <option value="todo">To Do</option>
                                                <option value="in_progress">In Progress</option>
                                                <option value="done">Done</option>
                                                <option value="blocked">Blocked</option>
                                            </select>
                                        </div>
                                        <div class="form-group">
                                            <label for="priority">Priority</label>
                                            <select class="form-control" id="priority" name="priority"
                                                v-model="task.priority" required>
                                                <option value="low">Low</option>
                                                <option value="medium">Medium</option>
                                                <option value="high">High</option>
                                                <option value="urgent">Urgent</option>
                                            </select>
                                        </div>
                                        <div class="form-group">
                                            <label for="assigned_user_id">Assign To (User ID)</label>
                                            <input type="number" class="form-control" id="assigned_user_id"
                                                name="assigned_user_id" placeholder="Enter user ID"
                                                v-model="task.assigned_user_id">
                                        </div>
                                        <div class="form-group">
                                            <label for="due_date">Due Date</label>
                                            <input type="date" class="form-control" id="due_date" name="due_date"
                                                v-model="task.due_date">
                                        </div>
                                    </div>
                                    <div class="col-6">
                                        <!-- <div class="form-group">
                                            <label for="img">Foto Aset</label>
                                            <input type="file" class="form-control" id="img" name="img"
                                                accept="image/*">
                                        </div>
                                        <div class="form-group">
                                            <div v-if="asset.img">
                                                <div>
                                                    <img :src="asset.img_url" alt="Asset Image"
                                                        class="img-fluid img-thumbnail" />
                                                </div>
                                            </div>
                                        </div> -->
                                    </div>
                                </div>
                            </div>
                            <!-- /.card-body -->

                            <div class="card-footer">
                                <button type="submit" class="btn btn-primary">Submit</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </content>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import api from "@/common/plugins/api";
import { sweetAlert } from "@/common/composables/sweetAlert";

export default defineComponent({
    setup() {
        const router = useRouter();
        const route = useRoute();

        const isEdit = ref(false);
        const loading = ref(true);

        const title = ref("Create Task");

        // initialize employee with empty values (important for v-model)
        const task = ref<any>({
            status: 'todo',
            priority: 'medium',
        });

        const getTask = async (id: string | number) => {
            const { data } = await api.get(`/tasks/${id}`);
            task.value = data;
        };

        onMounted(async () => {
            try {
                if (route.params.id) {
                    isEdit.value = true;
                    title.value = "Edit Task";
                    getTask(route.params.id as string);
                }
            } catch (error) {
                console.error("Failed to fetch data:", error);
            } finally {
                loading.value = false;
            }
        });
        const handleSubmit = async (event: Event) => {
            event.preventDefault();
            const form = event.target as HTMLFormElement;
            const formData = new FormData(form);
            const payload = Object.fromEntries((formData as any).entries());
            const endpoint = isEdit.value
                ? `/tasks/${route.params.id}`
                : "/tasks";

            try {
                const response = isEdit.value ?
                    await api.patch(endpoint, payload) :
                    await api.post(endpoint, payload);
                // router.push("/");
                console.log(JSON.stringify(response));
                sweetAlert('success', 'Task successfully saved.');
            } catch (error: any) {
                sweetAlert('error', 'Task failed to save.');
                console.error("Error:", error.error || error.message);
            }
        };

        return {
            handleSubmit,
            isEdit,
            task,
            loading,
            title,
        };
    },
});


</script>