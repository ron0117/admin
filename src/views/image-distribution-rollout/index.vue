<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { fetchImageDistributionRollout, saveImageDistributionRollout } from '@/service/api';

defineOptions({ name: 'ImageDistributionRollout' });

const loading = ref(false);
const saving = ref(false);
const permanentEnabled = ref(false);
const userIdsText = ref('');
const userCount = computed(() => userIdsText.value.split(/[\s,，;；]+/).map(item => item.trim()).filter(Boolean).length);

async function load() {
  loading.value = true;
  const { data } = await fetchImageDistributionRollout();
  loading.value = false;
  if (!data) return;
  permanentEnabled.value = data.permanentEnabled;
  userIdsText.value = data.userIds.join('\n');
}

async function save() {
  const userIds = [...new Set(userIdsText.value.split(/[\s,，;；]+/).map(item => item.trim()).filter(Boolean))];
  saving.value = true;
  const { error } = await saveImageDistributionRollout({ permanentEnabled: permanentEnabled.value, userIds });
  saving.value = false;
  if (!error) {
    userIdsText.value = userIds.join('\n');
    window.$message?.success('图片分发灰度配置已保存');
  }
}

onMounted(load);
</script>

<template>
  <div class="p-20px" v-loading="loading">
    <ElCard>
      <template #header><div class="text-18px font-500">图片分发灰度上线</div></template>
      <ElAlert title="按用户灰度优先于环境变量；每张图片创建时会固化分发模式，切换开关不会影响进行中的重试任务。" type="info" :closable="false" class="mb-20px" />
      <ElForm label-width="150px" class="max-w-900px">
        <ElFormItem label="永久启用 Direct COS">
          <ElSwitch v-model="permanentEnabled" active-text="全量启用" inactive-text="仅灰度用户" />
        </ElFormItem>
        <ElFormItem label="灰度用户 ID">
          <ElInput v-model="userIdsText" type="textarea" :rows="12" placeholder="每行一个用户 UUID，也支持逗号/空格分隔" />
          <div class="text-13px text-gray-500 mt-8px">当前名单 {{ userCount }} 人。永久启用打开后名单仍会保留，关闭永久开关即可回到名单灰度。</div>
        </ElFormItem>
        <ElFormItem><ElButton type="primary" :loading="saving" @click="save">保存配置</ElButton></ElFormItem>
      </ElForm>
    </ElCard>
  </div>
</template>
