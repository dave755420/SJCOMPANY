@echo off
chcp 65001 > nul
title seungi2 저장소로 업로드 중...
echo ======================================================================
echo    승지정밀산업롤 웹사이트 -> dave755420/seungi2 업로드
echo ======================================================================
echo.

cd /d "%~dp0"

echo [1/4] Git 초기화 중...
if exist ".git" (
    rd /s /q ".git" >nul 2>&1
)
git init -b main

echo.
echo [2/4] 원격 저장소(dave755420/seungi2.git) 연결 중...
git remote add origin https://github.com/dave755420/seungi2.git

echo.
echo [3/4] 파일 커밋 생성 중...
git add .
git commit -m "feat: Seungji Precision Roll official 3D landing page"

echo.
echo [4/4] 깃허브로 푸시(업로드) 진행 중...
git push -u origin main --force

echo.
if %ERRORLEVEL% equ 0 (
    echo ======================================================================
    echo   [성공] https://github.com/dave755420/seungi2 에 성공적으로 업로드되었습니다!
    echo ======================================================================
) else (
    echo ======================================================================
    echo   [알림] 푸시가 실패한 경우 터미널의 에러 메시지를 확인해 주세요.
    echo ======================================================================
)

echo.
pause
