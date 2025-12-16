import js from '@eslint/js'    //필수 패키지 import: ESLint 기본 설정, 전역 변수, React Hooks 및 React Refresh 플러그인을 가져옵니다
import globals from 'globals' 
import reactHooks from 'eslint-plugin-react-hooks' //reactHooks: React Hooks 사용 시 규칙을 검사하는 ESLint 플러그인입니다. Hooks의 올바른 사용법을 강제하여 코드 품질을 유지합니다
import reactRefresh from 'eslint-plugin-react-refresh' //React Fast Refresh(HMR) 관련 ESLint 규칙을 제공하는 플러그인입니다. Vite와 같은 개발 환경에서 컴포넌트의 핫 리로딩이 제대로 작동하도록 검사합니다
import { defineConfig, globalIgnores } from 'eslint/config'  //defineConfig: ESLint 설정을 정의하는 헬퍼 함수로, 타입 안정성과 자동완성을 제공합니다
//globalIgnores(['dist']): dist 폴더를 전역적으로 무시하여 린트 검사에서 제외합니다
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],    //'no-unused-vars': 선언되었지만 코드에서 사용되지 않는 변수를 감지하는 규칙을 에러 레벨
      //특정 패턴과 일치하는 변수명은 검사에서 제외합니다 [4]. 이 경우 대문자(A-Z)나 언더스코어(_)로 시작하는 변수는 사용하지 않아도 에러를 발생시키지 않습니다
    },
  },
])
