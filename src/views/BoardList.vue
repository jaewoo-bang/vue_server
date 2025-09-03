<template>
  <div class="container">
    <table class="table table-hover">
      <thead>
        <tr>
          <th>No.</th>
          <th>제목</th>
          <th>작성자</th>
          <th>작성일자</th>
          <th>댓글수</th>
        </tr>
      </thead>
      <tbody>
        <tr
          :key="list.no"
          v-for="list in boardList"
          @click="$router.push({ name: 'BoardInfo', params: { id: list.no } })"
          style="cursor: pointer"
        >
          <td>{{ list.no }}</td>
          <td>{{ list.title }}</td>
          <td>{{ list.writer }}</td>
          <td>{{ list.created_date.substring(0, 10) }}</td>
          <td>{{ list.comment_cnt }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import axios from "axios";
export default {
  data() {
    return {
      boardList: [],
    };
  },
  created() {
    axios({
      method: "get",
      url: "/api/boardList",
    }).then((result) => {
      console.log(result);
      this.boardList = result.data;
    });
  },
};
</script>
