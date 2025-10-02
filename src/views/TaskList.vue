<template>
    <content-header title="Task List" />
    <content>
        <div class="container-fluid">
            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <div class="d-flex justify-content-between align-items-center">
                                <h3 class="card-title mb-0">Task List</h3>
                                <span class="btn btn-sm btn-outline-primary btn-rounded ml-2" @click="createTask">
                                    <i class="fas fa-plus"></i> Create Task
                                </span>
                            </div>
                        </div>
                        <div class="card-body">
                            <table id="task-list" class="table table-bordered table-striped">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Description</th>
                                        <th>Assigned User</th>
                                        <th>Status</th>
                                        <th>Priority</th>
                                        <th>Created At</th>
                                        <th>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="task in taskList" :key="task.id">
                                        <td>{{ task.title }}</td>
                                        <td>{{ task.description }}</td>
                                        <td>{{ task.assigned_user?.name ?? '-' }}</td>
                                        <td>
                                            <span class="badge" :class="{
                                                'badge-success': task.status === 'todo',
                                                'badge-info': task.status === 'in_progress',
                                                'badge-primary': task.status === 'done',
                                                'badge-danger': task.status === 'blocked'
                                            }">{{ task.status }}</span>
                                        </td>
                                        <td>
                                            <span class="badge" :class="{
                                                'badge-success': task.priority === 'low',
                                                'badge-warning': task.priority === 'medium',
                                                'badge-primary': task.priority === 'urgent',
                                                'badge-info': task.priority === 'high'
                                            }">
                                                {{ task.priority }}
                                            </span>
                                        </td>
                                        <td>{{ formatDateTime(task.created_at) }}</td>
                                        <td>
                                            <div class="btn-group">
                                                <button class="btn btn-sm btn-outline-info"
                                                    @click="setAttachment(task.id)"><i
                                                        class="fas fa-paperclip"></i></button>
                                                <button class="btn btn-sm btn-outline-primary"
                                                    @click="editTask(task.id)"><i class="fas fa-edit"></i></button>
                                                <button class="btn btn-sm btn-outline-danger"
                                                    @click="deleteTask(task.id)"><i class="fas fa-trash"></i></button>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </content>

    <div class="modal fade" id="form-task-attachment">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h4 class="modal-title">Attachment</h4>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <form>
                    <div class="modal-body">
                        <div v-if="uploadProgress > 0" class="mb-2">
                            <div class="progress">
                                <div class="progress-bar" role="progressbar" :style="{ width: uploadProgress + '%' }"
                                    :aria-valuenow="uploadProgress" aria-valuemin="0" aria-valuemax="100">
                                    {{ uploadProgress }}%
                                </div>
                            </div>
                        </div>
                        <Attachment v-if="showAttachment" :accept="'image/*,application/pdf'" :maxFiles="5"
                            :maxFileSize="5 * 1024 * 1024" @update:files="onFilesUpdate" @error="onAttachmentError" />
                    </div>
                    <div class="modal-footer justify-content-between">
                        <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-primary" :disabled="!selectedFiles.length"
                            @click="uploadAttachment">Upload to server</button>
                    </div>
                </form>
            </div>
            <!-- /.modal-content -->
        </div>
        <!-- /.modal-dialog -->
    </div>
</template>
<script setup lang="ts">
import { ref, onMounted, nextTick } from "vue";
import api from "@/common/plugins/api";
import { loadScript, loadStyle } from "@/common/composables/useAssetsLoader";
import { formatDateTime } from "@/common/helpers/datetime";
import { useRouter } from "vue-router";
import { sweetAlert } from "@/common/composables/sweetAlert";
import Attachment from "@/components/Attachment.vue";

const taskList = ref<any[]>([]);
let dataTable: any = null;
const router = useRouter();

const selectedFiles = ref<File[]>([]);
const attachmentTaskId = ref<string>('');
const showAttachment = ref(false);
const uploadProgress = ref(0);

function onFilesUpdate(files: File[]) {
    selectedFiles.value = files;
}

function onAttachmentError(msg: string) {
    sweetAlert('error', 'Attachment failed to upload: ' + msg);
}

const loadDataTableAssets = async () => {
    await loadStyle("/adminLTE/plugins/datatables-bs4/css/dataTables.bootstrap4.min.css");
    await loadStyle("/adminLTE/plugins/datatables-responsive/css/responsive.bootstrap4.min.css");
    await loadStyle("/adminLTE/plugins/datatables-buttons/css/buttons.bootstrap4.min.css");

    await loadScript("/adminLTE/plugins/datatables/jquery.dataTables.min.js");
    await loadScript("/adminLTE/plugins/datatables-bs4/js/dataTables.bootstrap4.min.js");
    await loadScript("/adminLTE/plugins/datatables-responsive/js/dataTables.responsive.min.js");
    await loadScript("/adminLTE/plugins/datatables-responsive/js/responsive.bootstrap4.min.js");
    await loadScript("/adminLTE/plugins/datatables-buttons/js/dataTables.buttons.min.js");
    await loadScript("/adminLTE/plugins/datatables-buttons/js/buttons.bootstrap4.min.js");
    await loadScript("/adminLTE/plugins/datatables-buttons/js/buttons.html5.min.js");
};

const getTaskList = async () => {
    try {
        const response = await api.get("/tasks");
        taskList.value = response.data;

        await nextTick();

        if (dataTable) {
            dataTable.destroy();
        }

        const $table = (window as any).$(`#task-list`);
        dataTable = $table.DataTable({
            responsive: true,
            lengthChange: false,
            autoWidth: false,
            buttons: ["csv"],
        });

        dataTable.buttons().container().appendTo("#task-list_wrapper .col-md-6:eq(0)");
    } catch (error) {
        console.error(error);
    }
};

const deleteTask = async (id: string) => {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }
    try {
        await api.delete(`/tasks/${id}`);
        taskList.value = taskList.value.filter(
            (task: any) => task.id !== id
        );
    } catch (error) {
        console.error(error);
    }
};

const setAttachment = async (id: string) => {
    attachmentTaskId.value = id;
    selectedFiles.value = [];
    showAttachment.value = false;
    nextTick(() => showAttachment.value = true);
    (window as any).$('#form-task-attachment').modal('show');
};

const uploadAttachment = async () => {
    uploadProgress.value = 0;
    const fd = new FormData();
    selectedFiles.value.forEach((f) => fd.append('files[]', f));
    try {
        const resp = await api.post(`/tasks/${attachmentTaskId.value}/attachments`, fd, {
            headers: { 'Content-Type': 'multipart/form-data' },
            onUploadProgress(progressEvent) {
                if (progressEvent.total) {
                    uploadProgress.value = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                }
            }
        });
        console.log(JSON.stringify(resp));
        sweetAlert('success', 'Attachment successfully uploaded.');
        console.log('Upload success', resp.data);
    } catch (err) {
        sweetAlert('error', 'Attachment failed to upload.');
        console.error('Upload failed', err);
    }
    attachmentTaskId.value = '';
    (window as any).$('#form-task-attachment').modal('hide');
}

const editTask = async (id: string) => {
    router.push(`/tasks/create/${id}`);
};

const createTask = async () => {
    router.push("/tasks/create");
};

onMounted(async () => {
    await loadDataTableAssets();
    await getTaskList();
});
</script>