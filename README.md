# LCK Teams

LCK 팀과 선수 정보를 시즌별로 살펴보고, 선수 커리어와 대회 결과 및 우승 사진을 확인할 수 있는 팬 프로젝트입니다. 계정 기능은 Firebase Authentication과 Firestore를 사용합니다.

## 주요 기능

- 2018–2027 시즌별 LCK 팀 로스터 탐색 및 팀·선수 검색
- 선수 커리어 타임라인, 대회 우승·준우승 기록과 선수 사인 표시
- LCK 및 국제 대회 결승 결과와 우승 사진 아카이브
- 2027 스토브리그 이적 정보
- 이메일 회원가입·로그인, 사용자 프로필과 Riot 계정 정보 관리
- Firestore 우선 로스터·스토브리그 조회와 Firestore 미등록·오류 시 로컬 JSON 대체 표시

## 기술 구성

- React, TypeScript, Vite
- Firebase Authentication, Cloud Firestore
- React Router, Zod

## 시작하기

필요한 환경: Node.js와 npm이 설치된 환경

프로젝트 루트에서 프런트엔드 의존성을 설치하고 개발 서버를 실행합니다.

```bash
cd frontend
npm install
npm run dev
```

Vite가 출력하는 로컬 주소를 브라우저에서 엽니다.

## 빌드와 코드 검사

`frontend` 폴더에서 실행합니다.

```bash
npm run build
npm run lint
npm run preview
```

`build`는 TypeScript 프로젝트 검사 후 정적 파일을 `frontend/dist`에 생성합니다. `preview`는 빌드 결과를 로컬에서 확인할 때 사용합니다.

## Firebase 설정

웹 앱 Firebase 설정은 `frontend/src/firebase.ts`에 있습니다. 현재 저장소는 기존 Firebase 프로젝트 설정을 사용하도록 작성되어 있으므로, 다른 Firebase 프로젝트에 연결하려면 해당 파일의 `firebaseConfig`를 웹 앱 설정으로 교체하세요.

Firebase Console에서 다음을 확인해야 합니다.

1. Authentication에서 이메일/비밀번호 로그인 방식을 활성화합니다.
2. Firestore Database를 생성합니다.
3. `firestore.rules`와 `firestore.indexes.json`을 확인하고 배포합니다.

Firestore 규칙은 시즌 로스터와 스토브리그 자료를 공개 읽기 전용으로 제공합니다. 이 자료의 등록·수정은 배포 스크립트의 Google Cloud ADC 권한으로만 수행하며, 브라우저 클라이언트의 쓰기는 거절합니다. 앱은 Firestore의 시즌·팀·선수 데이터가 준비되면 해당 데이터를 우선 사용하고, 문서가 없거나 연결에 실패하면 저장소에 포함된 로컬 JSON을 표시합니다.

사용자 프로필은 `users/{uid}` 한 문서에 저장합니다. Firestore 규칙은 로그인한 사용자가 UID가 일치하는 본인 문서만 조회·수정·삭제하도록 제한하며, 다른 사용자의 프로필이나 전체 사용자 목록은 읽을 수 없습니다. 현재 화면에는 프로필 삭제 기능이 없습니다. 프로필 필드는 UID, 인증 이메일, 생년월일, 라이엇 계정, 압축된 사진, 생성·수정 시각으로 제한됩니다. 사진은 JPEG·PNG·WEBP 형식의 데이터 URL 최대 500KB만 허용합니다.

규칙을 수정한 뒤에는 `firestore.rules`를 Firebase 프로젝트에 배포해야 실제 서비스에 반영됩니다. 변경 후 비로그인 읽기, 본인 프로필 읽기·수정, 다른 UID 문서 읽기·수정 거절, 공개 로스터 쓰기 거절을 확인하세요.

### 로스터 데이터 Firestore 등록

시즌 로스터 JSON은 `frontend/data/lck-rosters-YYYY.json`, 스토브리그 데이터는 `frontend/data/lck-offseason-YYYY.json`에 있습니다. 등록 스크립트는 `.firebaserc`의 기본 Firebase 프로젝트를 사용하며 Google Cloud CLI의 Application Default Credentials가 필요합니다.

```bash
gcloud auth application-default login
cd frontend
npm run seed:rosters
```

특정 연도 데이터만 등록하려면 연도를 지정합니다.

```bash
npm run seed:rosters -- 2027
```

## 프로젝트 구조

```text
.
├─ firebase.json                 # Firestore 배포 설정
├─ firestore.rules               # Firestore 접근 규칙
├─ firestore.indexes.json        # Firestore 인덱스 설정
└─ frontend/
   ├─ data/                      # 시즌 로스터 및 스토브리그 JSON
   ├─ public/
   │  ├─ archive/                # 대회 우승 사진
   │  ├─ playersign/             # 선수 사인 이미지
   │  └─ teams/                  # 팀 로고
   ├─ scripts/                   # Firestore 데이터 등록 스크립트
   └─ src/
      ├─ components/             # 화면과 기능별 React 컴포넌트
      ├─ data/                   # 대회 결과, 선수 정보, 링크, 디자인 패턴
      ├─ styles/                 # 화면별 CSS
      ├─ App.tsx                 # 화면 구성 및 상위 상태
      ├─ firebase.ts             # Firebase 연결
      └─ types.ts                # TypeScript 데이터 타입
```

## 데이터와 이미지 수정

- 로스터 수정: `frontend/data/lck-rosters-YYYY.json`
- 대회 우승·준우승 및 사진 경로 수정: `frontend/src/data/leagueResults.ts`
- 팀 기본 정보: `frontend/src/data/lck.ts`
- 팀 로고, 대회 사진, 선수 사인: `frontend/public/teams`, `frontend/public/archive`, `frontend/public/playersign`
- 이미지 경로는 `public` 폴더 기준 상대 경로를 사용합니다. 예: `archive/2024t1-worlds.webp`

## 배포 참고

Vite의 `base` 경로는 GitHub Actions 빌드에서 `/beginner-term-project/`, 로컬 개발에서는 `/`로 설정됩니다. 다른 호스팅 경로를 사용한다면 `frontend/vite.config.ts`의 `base` 값을 호스팅 주소에 맞게 조정하세요.
