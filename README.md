# n8n Workflow Generator

AI 기반 n8n 워크플로우 생성기 - 자연어 설명을 통해 완전한 n8n 워크플로우 JSON을 자동으로 생성합니다.

## 🚀 특징

- **AI 기반 생성**: Context7을 활용하여 최신 n8n 문서와 베스트 프랙티스 기반으로 워크플로우 생성
- **자연어 처리**: 한국어로 워크플로우를 설명하면 자동으로 적절한 노드와 연결 구성
- **즉시 사용 가능**: 생성된 JSON을 n8n에서 바로 import하여 사용
- **커스텀 예제**: 자주 사용하는 워크플로우 패턴을 저장하고 재사용
- **실시간 미리보기**: 생성된 워크플로우의 노드 구조와 JSON을 실시간으로 확인

## 🛠️ 기술 스택

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI Integration**: Context7 MCP
- **Build Tool**: Vite

## 📦 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

### 3. 빌드
```bash
npm run build
```

### 4. 미리보기
```bash
npm run preview
```

## 🎯 사용 방법

1. **워크플로우 설명 입력**: 자연어로 원하는 워크플로우를 설명합니다
   - 예: "Gmail에서 이메일을 받으면 Slack으로 알림 보내기"
   
2. **워크플로우 생성**: "워크플로우 생성" 버튼을 클릭합니다

3. **결과 확인**: 생성된 워크플로우의 노드 구조와 JSON을 확인합니다

4. **다운로드**: JSON 파일을 다운로드하여 n8n에서 import합니다

## 📋 예제 워크플로우

- Gmail에서 이메일을 받으면 Slack으로 알림 보내기
- 매일 아침 9시에 날씨 정보를 가져와서 Discord로 전송
- Google Sheets의 데이터를 읽어서 PostgreSQL 데이터베이스에 저장
- Webhook을 받으면 OpenAI API로 텍스트 분석 후 결과를 Notion에 저장
- RSS 피드를 확인해서 새 글이 있으면 Telegram으로 알림

## 🔧 Context7 연동

이 프로젝트는 Context7 MCP를 통해 최신 n8n 문서와 베스트 프랙티스를 활용합니다:

1. **MCP 연동**: Context7를 통해 n8n 문서에 접근
2. **실시간 업데이트**: 최신 n8n 노드 정보와 구성 방법 반영
3. **베스트 프랙티스**: 검증된 워크플로우 패턴 적용

워크플로우 생성 시 프롬프트 끝에 `use context7`를 추가하여 Context7 기능을 활용합니다.

## 📁 프로젝트 구조

```
n8n-workflow-generator/
├── src/
│   ├── components/
│   │   └── N8nWorkflowGenerator.jsx  # 메인 컴포넌트
│   ├── utils/
│   │   └── workflowGenerator.js      # 워크플로우 생성 유틸리티
│   ├── App.jsx                       # 앱 루트 컴포넌트
│   ├── main.jsx                      # 앱 진입점
│   └── index.css                     # 전역 스타일
├── public/                           # 정적 파일
├── package.json                      # 프로젝트 설정
├── vite.config.js                    # Vite 설정
├── tailwind.config.js                # Tailwind 설정
└── README.md                         # 프로젝트 문서
```

## 🎨 UI/UX 특징

- **반응형 디자인**: 모든 디바이스에서 최적화된 사용자 경험
- **다크 모드 지원**: JSON 미리보기에서 다크 테마 적용
- **인터랙티브 요소**: 호버 효과와 부드러운 애니메이션
- **접근성**: 키보드 네비게이션과 스크린 리더 지원

## 🚀 배포

### Vercel 배포
```bash
npm run build
# Vercel CLI 또는 GitHub 연동을 통해 배포
```

### Netlify 배포
```bash
npm run build
# dist 폴더를 Netlify에 업로드
```

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

MIT License - 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 👥 제작자

**Lion and the Lab**
- Context7과 AI를 활용한 워크플로우 자동화 솔루션

## 🙏 감사의 말

- [n8n](https://n8n.io/) - 오픈소스 워크플로우 자동화 플랫폼
- [Context7](https://context7.ai/) - AI 기반 문서 검색 및 활용 플랫폼
- [React](https://reactjs.org/) - 사용자 인터페이스 구축 라이브러리
- [Tailwind CSS](https://tailwindcss.com/) - 유틸리티 우선 CSS 프레임워크
