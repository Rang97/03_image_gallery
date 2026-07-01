# 이미지 갤러리 앱

Pixabay API를 이용해 이미지를 검색하고 보여주는 프로젝트입니다.

## 프로젝트 소개

이 앱은 사용자가 키워드를 입력하면 Pixabay에서 이미지를 검색해 카드 형태로 표시하는 이미지 갤러리입니다.

## 주요 기능

- 키워드 기반 이미지 검색
- Pixabay API 연동
- 반응형 이미지 카드 UI
- Vite 기반 빠른 개발 환경

## 기술 스택

- React
- Vite
- Tailwind CSS
- Pixabay API

## 로컬 실행 방법

1. 의존성 설치

   ```bash
   npm install
   ```

2. 환경 변수 설정
   루트 디렉터리에 `.env.local` 파일을 만들고 아래 내용을 추가합니다.

   ```env
   VITE_API_key=your_pixabay_api_key
   ```

3. 개발 서버 실행

   ```bash
   npm run dev
   ```

4. 브라우저에서 아래 주소로 접속합니다.
   ```text
   http://localhost:5173
   ```

## 빌드

프로덕션 빌드를 생성하려면 아래 명령을 실행합니다.

```bash
npm run build
```

빌드 결과물은 `dist` 폴더에 생성됩니다.

## 배포 방법 (Vercel 기준)

1. GitHub 저장소에 코드를 업로드합니다.
2. Vercel에 접속해 새 프로젝트를 생성합니다.
3. 저장소를 연결합니다.
4. 빌드 설정은 아래와 같이 입력합니다.
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. 환경 변수에 아래 값을 추가합니다.
   - `VITE_API_key`
6. Deploy 버튼을 눌러 배포합니다.

## 참고 사항

- Pixabay API 키가 필요합니다.
- 배포 플랫폼에서 환경 변수를 반드시 설정해야 합니다.
- API 키가 없으면 이미지 데이터를 불러올 수 없습니다.
