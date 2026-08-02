<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { todosApi, type Todo } from "./api";

type Filter = "all" | "active" | "done";

const todos = ref<Todo[]>([]);
const title = ref("");
const filter = ref<Filter>("all");
const loading = ref(true);
const error = ref<string | null>(null);
const submitting = ref(false);

async function loadTodos() {
  loading.value = true;
  error.value = null;
  try {
    todos.value = await todosApi.list();
  } catch (err) {
    error.value =
      err instanceof Error
        ? err.message
        : "เชื่อมต่อ API ไม่ได้ ตรวจสอบว่า backend รันอยู่หรือไม่";
  } finally {
    loading.value = false;
  }
}

onMounted(loadTodos);

async function handleAdd() {
  const trimmed = title.value.trim();
  if (!trimmed || submitting.value) return;
  submitting.value = true;
  error.value = null;
  try {
    const created = await todosApi.create(trimmed);
    todos.value = [created, ...todos.value];
    title.value = "";
  } catch (err) {
    error.value = err instanceof Error ? err.message : "เพิ่มรายการไม่สำเร็จ";
  } finally {
    submitting.value = false;
  }
}

async function handleToggle(id: number) {
  const prev = todos.value;
  todos.value = todos.value.map((t) =>
    t.id === id ? { ...t, is_done: !t.is_done } : t
  );
  try {
    await todosApi.toggle(id);
  } catch (err) {
    todos.value = prev;
    error.value = err instanceof Error ? err.message : "อัปเดตสถานะไม่สำเร็จ";
  }
}

async function handleDelete(id: number) {
  const prev = todos.value;
  todos.value = todos.value.filter((t) => t.id !== id);
  try {
    await todosApi.remove(id);
  } catch (err) {
    todos.value = prev;
    error.value = err instanceof Error ? err.message : "ลบรายการไม่สำเร็จ";
  }
}

const visibleTodos = computed(() => {
  if (filter.value === "active") return todos.value.filter((t) => !t.is_done);
  if (filter.value === "done") return todos.value.filter((t) => t.is_done);
  return todos.value;
});

const doneCount = computed(() => todos.value.filter((t) => t.is_done).length);

const filters: [Filter, string][] = [
  ["all", "ทั้งหมด"],
  ["active", "ยังไม่เสร็จ"],
  ["done", "เสร็จแล้ว"],
];
</script>

<template>
  <div class="page">
    <main class="notebook">
      <div class="notebook__spiral" aria-hidden="true">
        <span v-for="i in 14" :key="i" />
      </div>

      <div class="notebook__sheet">
        <header class="notebook__header">
          <p class="eyebrow">รายการที่ต้องทำวันนี้</p>
          <h1>Todo List</h1>
          <p class="tally">
            เสร็จแล้ว <strong>{{ doneCount }}</strong> / {{ todos.length }} รายการ
          </p>
        </header>

        <form class="add-row" @submit.prevent="handleAdd">
          <input
            v-model="title"
            type="text"
            placeholder="เขียนสิ่งที่ต้องทำแล้วกด Enter…"
            aria-label="เพิ่มรายการใหม่"
            maxlength="255"
          />
          <button type="submit" :disabled="submitting || !title.trim()">เพิ่ม</button>
        </form>

        <nav class="filters" aria-label="กรองรายการ">
          <button
            v-for="[key, label] in filters"
            :key="key"
            type="button"
            :class="filter === key ? 'filter is-active' : 'filter'"
            @click="filter = key"
          >
            {{ label }}
          </button>
        </nav>

        <p v-if="error" class="error" role="alert">{{ error }}</p>

        <p v-if="loading" class="empty">กำลังโหลดรายการ…</p>
        <p v-else-if="visibleTodos.length === 0" class="empty">
          {{
            filter === "done"
              ? "ยังไม่มีรายการที่ทำเสร็จ"
              : filter === "active"
              ? "ไม่มีรายการที่ค้างอยู่ 🎉"
              : "ยังไม่มีรายการ เริ่มเขียนบรรทัดแรกได้เลย"
          }}
        </p>
        <ul v-else class="lines">
          <li
            v-for="todo in visibleTodos"
            :key="todo.id"
            :class="todo.is_done ? 'line is-done' : 'line'"
          >
            <button
              type="button"
              class="checkbox"
              :aria-pressed="todo.is_done"
              :aria-label="
                todo.is_done ? 'ทำเครื่องหมายว่ายังไม่เสร็จ' : 'ทำเครื่องหมายว่าเสร็จแล้ว'
              "
              @click="handleToggle(todo.id)"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10.5l3.2 3.2L16 5" />
              </svg>
            </button>
            <span class="line__text">{{ todo.title }}</span>
            <button
              type="button"
              class="delete"
              aria-label="ลบรายการนี้"
              @click="handleDelete(todo.id)"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
            </button>
          </li>
        </ul>
      </div>
    </main>
  </div>
</template>

<style scoped src="./App.css"></style>
