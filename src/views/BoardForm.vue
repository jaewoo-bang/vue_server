<template>
  <div class="container">
    <form @submit.prevent="save">
      <div class="mb-3 text-start">
        <label for="no" class="form-label">No.</label>
        <input
          type="text"
          id="no"
          name="no"
          class="form-control"
          v-model="form.no"
          readonly
        />
      </div>

      <div class="mb-3 text-start">
        <label for="title" class="form-label">제목</label>
        <input
          type="text"
          id="title"
          name="title"
          class="form-control"
          v-model="form.title"
          required
        />
      </div>

      <div class="mb-3 text-start">
        <label for="writer" class="form-label">작성자</label>
        <input
          type="text"
          id="writer"
          name="writer"
          class="form-control"
          v-model="form.writer"
          required
        />
      </div>

      <div class="mb-3 text-start">
        <label for="content" class="form-label">내용</label>
        <textarea
          id="content"
          name="content"
          class="form-control"
          rows="5"
          v-model="form.content"
          required
        ></textarea>
      </div>

      <div class="mb-3 text-start">
        <label for="created_date" class="form-label">작성일자</label>
        <input
          type="date"
          id="created_date"
          name="created_date"
          class="form-control"
          v-model="form.created_date"
          required
        />
      </div>

      <div class="mb-3 text-start">
        <button type="submit" class="btn btn-primary">저장</button>
      </div>
    </form>
  </div>
</template>

<script>
import axios from "axios";
export default {
  data() {
    return {
      form: {
        title: "",
        writer: "",
        content: "",
        created_date: new Date().toISOString().slice(0, 10), // YYYY-MM-DD
      },
    };
  },
  methods: {
    async save() {
      try {
        const res = await axios({
          method: "post",
          url: "/api/boardForm",
          data: this.form,
        });
        console.log("저장 성공:", res.data);
        alert("저장되었습니다.");
      } catch (err) {
        console.error("저장 실패:", err.response?.data || err.message);
        alert("저장실패");
      }
    },
  },
};
</script>
<style scoped>
.container {
  background-color: white;
  width: 100%;
}
.btn {
  background-color: green;
}
</style>
