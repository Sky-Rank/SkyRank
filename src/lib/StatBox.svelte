<script>
  let { data } = $props();
</script>

<div class="box">
  <div class="item" id="metric">
    <h4>{data.metric}</h4>
  </div>
  <div class="item" id="title">
    <h4>{data.title}</h4>
  </div>
</div>

<style>
  .box {
    display: flex;
    align-items: center;
    background-color: #111a2e;
    height: 75px;
    width: 300px;
    border-radius: 5px;
    margin: 25px;
  }
  .item {
    display: flex;
    justify-content: center;
    width: 100%;
  }
  #metric {
    width: 60%;
  }
  #title {
    width: 100%;
  }
</style>
