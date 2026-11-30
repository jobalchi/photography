# Jobalchi Photography

Jekyll로 만든 사진 포트폴리오입니다. `foto`의 손글씨체와 `photography-portfolio`의 사진 그리드를 참고했습니다.

## 로컬에서 실행하기

이 Mac에 `rbenv`로 설치된 Ruby 3.3.6과 Bundler 2.5.22를 사용합니다. 현재 프로젝트의 gem은 `vendor/bundle`에 준비되어 있습니다.

```sh
cd ~/Downloads/photography
rbenv exec bundle exec jekyll serve --livereload
```

브라우저에서 [로컬 갤러리](http://127.0.0.1:4000/photography/)를 엽니다.

새 체크아웃에서 처음 실행할 때는, 같은 Ruby와 Bundler가 준비된 상태에서 다음 명령으로 의존성을 프로젝트 폴더 안에 설치합니다.

```sh
rbenv exec bundle config set --local path vendor/bundle
rbenv exec bundle config set --local disable_shared_gems true
rbenv exec bundle install
```

정적 빌드는 `rbenv exec bundle exec jekyll build`로 실행합니다. 결과물은 `_site/`에 생성됩니다.

## 사진과 소개 수정하기

- `assets/images/`에 사진을 넣고 `_data/portfolio.yml`의 표지와 갤러리 항목을 수정합니다. `image`는 확대 이미지, `thumbnail`은 목록 이미지입니다. `width`와 `height`에는 목록 이미지의 실제 픽셀 크기를 적습니다.
- 예시 사진을 모두 교체한 뒤 `_data/portfolio.yml`의 `demo`를 `false`로 바꿉니다.
- 사이트 이름과 프로필 링크는 `_config.yml`, 표지 문구와 소개는 `index.html`에서 편집합니다.

## GitHub Pages

`origin`은 `jobalchi/photography`로 연결되어 있습니다. `main`을 올린 뒤 리포지토리의 **Settings → Pages**에서 **Deploy from a branch**를 선택하고 `main`의 `/ (root)`를 지정하면 [프로젝트 페이지](https://jobalchi.github.io/photography/)에 배포됩니다. [GitHub Pages 설정 문서](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 출처

- 손글씨체는 **Waiting for the Sunrise**입니다. [Google Fonts 원본](https://github.com/google/fonts/tree/main/ofl/waitingforthesunrise) · [SIL Open Font License](assets/fonts/OFL.txt)
- 예시 사진은 참고 템플릿에 연결된 Unsplash 이미지입니다. [Unsplash 라이선스](https://unsplash.com/license)
- 참고 템플릿은 [foto](https://github.com/waynezhang/foto)와 [Photography Portfolio](https://github.com/JoaoFranco03/photography-portfolio)입니다.
