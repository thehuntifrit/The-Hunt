@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"

echo ========================================
echo  test (origin/main) -^> The-Hunt (live/main)
echo  本番反映ツール
echo ========================================
echo.

rem リモート設定を確認
git remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo [エラー] リモート "origin" が見つかりません。
    goto :end
)
git remote get-url live >nul 2>&1
if errorlevel 1 (
    echo [エラー] リモート "live" が見つかりません。
    goto :end
)

echo origin (test):
git remote get-url origin
echo live (The-Hunt):
git remote get-url live
echo.

rem 未コミットの変更があれば注意表示（反映元は origin/main）
git status --porcelain >nul 2>&1
for /f "delims=" %%i in ('git status --porcelain') do (
    echo [注意] ローカルに未コミットの変更があります。
    echo        このツールは GitHub の test ^(origin/main^) の内容を
    echo        そのまま The-Hunt ^(live/main^) へ反映します。
    echo.
    goto :fetch
)

:fetch
echo 最新情報を取得中... ^(test.git フォルダーは作成されません^)
git fetch origin main
if errorlevel 1 (
    echo [エラー] origin/main の取得に失敗しました。
    goto :end
)
git fetch live main
if errorlevel 1 (
    echo [エラー] live/main の取得に失敗しました。
    goto :end
)
echo.

rem 差分チェック
for /f "delims=" %%h in ('git rev-parse origin/main') do set ORIGIN_SHA=%%h
for /f "delims=" %%h in ('git rev-parse live/main') do set LIVE_SHA=%%h

if "%ORIGIN_SHA%"=="%LIVE_SHA%" (
    echo [完了] test ^(origin/main^) と The-Hunt ^(live/main^) はすでに同じ内容です。
    goto :end
)

echo --- 本番 ^(The-Hunt^) に追加されるコミット ---
git log --oneline live/main..origin/main
echo.

for /f "delims=" %%c in ('git rev-list --count origin/main..live/main') do set LIVE_AHEAD=%%c
if not "%LIVE_AHEAD%"=="0" (
    echo [警告] The-Hunt ^(live/main^) 側に test には無いコミットが %LIVE_AHEAD% 件あります！
    git log --oneline origin/main..live/main
    echo        安全のため、この状態では通常のプッシュが拒否される場合があります。
    echo.
)

choice /C YN /M "test (origin/main) の内容を The-Hunt (live/main) に反映しますか？"
if errorlevel 2 (
    echo キャンセルしました。
    goto :end
)

echo.
echo 本番 ^(The-Hunt^) へプッシュ中...
git push live origin/main:main
if errorlevel 1 (
    echo.
    echo [エラー] プッシュに失敗しました。
    echo          履歴が分岐している場合は、状況を確認してから手動で対応してください。
    goto :end
)

echo.
echo [完了] test から The-Hunt への反映が完了しました！
echo        GitHub Actions のデプロイ完了後、本番サイトに反映されます。

:end
echo.
pause
