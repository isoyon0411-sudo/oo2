# 영양교육 지도안·루브릭 코치 (수업 도우미)

선생님을 위한 영양교육 지도안 점검·루브릭 초안 웹앱과 Gemini 안내 챗봇입니다.

## Vercel 배포 방법

1. 이 프로젝트 파일들을 GitHub 저장소에 업로드합니다.
2. [Vercel](https://vercel.com) 대시보드에서 **Add New > Project**를 선택하고 GitHub 저장소를 연결합니다.
3. **Environment Variables**에 아래 환경변수를 등록한 뒤 **Deploy**를 실행합니다.

| 변수명 | 설명 | 예시 값 |
| --- | --- | --- |
| `GEMINI_API_KEY` | Google Gemini API 키 | (본인의 API 키 입력) |
| `GEMINI_MODEL` | 사용할 Gemini 모델 ID | `gemini-4-hydrogen` |

## 로컬 실행

```bash
npm install
npm run dev
```
