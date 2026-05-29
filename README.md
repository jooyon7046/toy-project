# toy-project

바닐라 HTML/CSS/JavaScript로 만든 간단한 웹 토이 프로젝트 모음입니다. 별도의 빌드 과정 없이 브라우저에서 바로 실행할 수 있습니다.

## 구성

| 파일 | 설명 |
| --- | --- |
| `todo.html` | 사용자별 TODO 앱 (로그인 후 `localStorage`에 할 일 저장) |
| `app.js` | TODO 앱 로직 |
| `styles.css` | TODO 앱 스타일 |
| `snake.html` | 스네이크 게임 (단일 파일) |
| `tetris.html` | 테트리스 게임 (단일 파일) |

## 실행 방법

별도의 설치나 서버가 필요 없습니다. 원하는 HTML 파일을 브라우저에서 열기만 하면 됩니다.

```bash
# 예시: TODO 앱 열기
start todo.html      # Windows
open todo.html       # macOS
```

또는 로컬 정적 서버로 실행할 수도 있습니다.

```bash
python -m http.server 8000
# 브라우저에서 http://localhost:8000/todo.html 접속
```

## 기술 스택

- HTML
- CSS
- JavaScript (Vanilla)
