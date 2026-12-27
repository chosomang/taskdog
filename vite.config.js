import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages 배포 경로 설정:
  // 아래 '/taskdog/' 부분을 본인의 GitHub 저장소 이름으로 수정하세요.
  // 예) 저장소 주소가 https://github.com/myname/my-dog 이라면 base: '/my-dog/'
  // (커스텀 도메인이나 username.github.io 저장소라면 base: '/' 로 변경)
  base: '/taskdog/',
});
