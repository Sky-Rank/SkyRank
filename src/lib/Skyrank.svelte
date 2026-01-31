<script>
  let { size } = $props();
</script>

{#if size}
  <div class="logo">
    <div style="font-size: 32px;font-weight: 500;color: #4dbbff;">Sky</div>
    <div style="font-size: 32px;font-weight: 500;color: #e6ecf5;">Rank</div>
  </div>
{:else}
  <div class="logo">
    <div class="sky">Sky</div>
    <div class="rank">Rank</div>
  </div>
{/if}

<style>
  .logo {
    display: flex;
  }
  .sky {
    font-size: 72px;
    font-weight: 500;
    color: #4dbbff;
  }
  .rank {
    font-size: 72px;
    font-weight: 500;
    color: #e6ecf5;
  }
</style>
