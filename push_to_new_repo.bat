@echo off
chcp 65001 > nul
title 승지정밀산업롤 깃허브 새 프로젝트 업로드
echo ======================================================================
echo    [승지정밀산업롤] 깃허브 새 프로젝트(New Repository) 업로드 도구
echo ======================================================================
echo.

cd /d "%~dp0"

echo 1. 기존 git 캐시를 정리하고 main 브랜치로 새로 초기화합니다...
if exist ".git" (
    rd /s /q ".git" >nul 2>&1
)

git init -b main
git add .
git commit -m "feat: Initial commit for Seungji Precision Roll official 3D landing page"

echo.
echo ======================================================================
echo   [선택 1] 깃허브 웹(github.com)에서 새로 만든 저장소 URL이 있으신가요?
echo   (예: https://github.com/dave755420/seungji-roll.git)
echo ======================================================================
set /p REPO_URL=">> 새 깃허브 저장소 URL을 입력하세요 (엔터 시 기본값 dave755420/seungji-roll): "

if "%REPO_URL%"=="" (
    set REPO_URL=https://github.com/dave755420/seungji-roll.git
)

echo.
echo 연결할 저장소: %REPO_URL%
git remote add origin %REPO_URL%

echo.
echo [푸시 진행 중...] 깃허브로 업로드합니다...
git push -u origin main

echo.
if %ERRORLEVEL% equ 0 (
    echo ======================================================================
    echo   [성공] 새 깃허브 저장소(main 브랜치)로 성공적으로 업로드되었습니다!
    echo   저장소 확인: %REPO_URL%
    echo ======================================================================
) else (
    echo ======================================================================
    echo   [안내] 푸시에 실패한 경우:
    echo   1. GitHub(https://github.com/new)에서 저장소가 먼저 생성되어 있는지 확인해 주세요.
    echo   2. PC에서 GitHub 로그인이 완료되었는지 확인해 주세요.
    echo ======================================================================
)

echo.
pause
