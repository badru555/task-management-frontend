<template>
    <div class="attachment">
        <label :class="['dropzone', { 'is-dragover': isDragOver }]" @dragover.prevent="onDragOver"
            @dragleave.prevent="onDragLeave" @drop.prevent="onDrop" @click="onClick" tabindex="0" @keyup.enter="onClick"
            aria-label="File upload dropzone">
            <input ref="fileInput" class="visually-hidden" type="file" :multiple="multiple" :accept="accept"
                @change="onFileChange" />
            <div class="dropzone-content">
                <slot name="icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" aria-hidden>
                        <path fill="currentColor"
                            d="M19.35 10.04A7 7 0 0 0 5 10h1.26A5 5 0 1 1 11 20h7a4 4 0 0 0 1.35-9.96z" />
                    </svg>
                </slot>
                <div class="text">
                    <strong>Drag & drop files here</strong>
                    <div class="hint">or click to browse (max {{ maxFiles }} files)</div>
                </div>
            </div>
        </label>

        <div v-if="files.length" class="files-list" role="list">
            <div v-for="(f, idx) in files" :key="f.id" class="file-item" role="listitem">
                <div class="preview">
                    <img v-if="f.preview && isImage(f.file)" :src="f.preview" :alt="f.file.name" />
                    <div v-else class="file-icon">{{ fileExtension(f.file.name) }}</div>
                </div>

                <div class="meta">
                    <div class="name">{{ f.file.name }}</div>
                    <div class="size">{{ humanFileSize(f.file.size) }}</div>
                </div>

                <div class="actions">
                    <button type="button" @click="removeFile(idx)" aria-label="Remove file">Remove</button>
                </div>
            </div>
        </div>

        <div v-if="errorMessage" class="error" role="alert">{{ errorMessage }}</div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onBeforeUnmount } from 'vue';

interface SelectedFile {
    id: string;
    file: File;
    preview?: string | null;
}

const props = defineProps({
    multiple: { type: Boolean, default: true },
    accept: { type: String, default: '' }, // e.g. "image/*,application/pdf"
    maxFiles: { type: Number, default: 10 },
    maxFileSize: { type: Number, default: 10 * 1024 * 1024 }, // 10 MB
    autoPreview: { type: Boolean, default: true },
});

const emit = defineEmits<{
    (e: 'update:files', files: File[]): void;
    (e: 'error', msg: string): void;
}>();

const fileInput = ref<HTMLInputElement | null>(null);
const isDragOver = ref(false);
const files = reactive<SelectedFile[]>([]);
const errorMessage = ref<string | null>(null);

function generateId() {
    return Math.random().toString(36).slice(2, 9);
}

function onClick() {
    fileInput.value?.click();
}

function onDragOver() {
    isDragOver.value = true;
}

function onDragLeave() {
    isDragOver.value = false;
}

function onDrop(event: DragEvent) {
    isDragOver.value = false;
    const dt = event.dataTransfer;
    if (!dt) return;
    const droppedFiles = Array.from(dt.files || []);
    handleNewFiles(droppedFiles);
}

function onFileChange(e: Event) {
    const input = e.target as HTMLInputElement;
    if (!input.files) return;
    const selected = Array.from(input.files);
    handleNewFiles(selected);
    // reset so same file can be selected again
    input.value = '';
}

function handleNewFiles(newFiles: File[]) {
    errorMessage.value = null;
    const allowedSlots = props.maxFiles - files.length;
    if (allowedSlots <= 0) {
        errorMessage.value = `Maximum ${props.maxFiles} files allowed.`;
        emit('error', errorMessage.value);
        return;
    }

    const toAdd = newFiles.slice(0, allowedSlots);
    for (const f of toAdd) {
        if (f.size > props.maxFileSize) {
            const msg = `${f.name} is too large (max ${humanFileSize(props.maxFileSize)}).`;
            errorMessage.value = msg;
            emit('error', msg);
            continue;
        }

        const sf: SelectedFile = { id: generateId(), file: f, preview: null };
        files.push(sf);

        if (props.autoPreview && isImage(f)) {
            createPreview(sf);
        }
    }

    emitFiles();
}

function createPreview(sf: SelectedFile) {
    const reader = new FileReader();
    reader.onload = () => {
        sf.preview = reader.result as string;
    };
    reader.readAsDataURL(sf.file);
}

function isImage(f: File | null | undefined) {
    if (!f) return false;
    return f.type.startsWith('image/');
}

function fileExtension(name: string) {
    const parts = name.split('.');
    return parts.length > 1 ? parts.pop()!.toUpperCase() : 'FILE';
}

function humanFileSize(size: number) {
    if (size < 1024) return `${size} B`;
    const i = Math.floor(Math.log(size) / Math.log(1024));
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    return `${(size / Math.pow(1024, i)).toFixed(2)} ${units[i]}`;
}

function removeFile(index: number) {
    files.splice(index, 1)[0];
    emitFiles();
}

function emitFiles() {
    emit('update:files', files.map(f => f.file));
}

onBeforeUnmount(() => {
    // cleanup any created object URLs if used
});
</script>

<style scoped>
.attachment {
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}

.visually-hidden {
    position: absolute !important;
    height: 1px;
    width: 1px;
    overflow: hidden;
    clip: rect(1px, 1px, 1px, 1px);
    white-space: nowrap;
}

.dropzone {
    border: 2px dashed #cbd5e1;
    border-radius: 8px;
    padding: 18px;
    display: flex;
    align-items: center;
    cursor: pointer;
    transition: border-color .15s, background-color .15s;
}

.dropzone.is-dragover {
    border-color: #3b82f6;
    background-color: #f1f5ff;
}

.dropzone-content {
    display: flex;
    gap: 12px;
    align-items: center;
}

.dropzone svg {
    opacity: .75;
}

.text {
    line-height: 1;
}

.hint {
    font-size: .85rem;
    color: #64748b;
}

.files-list {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.file-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px;
    border: 1px solid #e6eef8;
    border-radius: 6px;
}

.preview {
    width: 56px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f8fafc;
    border-radius: 6px;
    overflow: hidden;
}

.preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.file-icon {
    font-size: .9rem;
    color: #334155;
}

.meta {
    flex: 1;
    min-width: 0;
}

.name {
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.size {
    font-size: .85rem;
    color: #64748b;
}

.actions button {
    background: transparent;
    border: none;
    color: #ef4444;
    cursor: pointer;
}

.error {
    margin-top: 8px;
    color: #b91c1c;
    font-weight: 600;
}
</style>