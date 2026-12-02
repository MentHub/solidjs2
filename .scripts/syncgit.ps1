param(
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]]$branches
)

if (-not $branches -or $branches.Count -eq 0) {
    Write-Host "Please provide at least one branch"
    exit 1
}

function Abort-Merge {
    Write-Host "⚠️ Merge conflict detected. Aborting merge..." -ForegroundColor Red
    git merge --abort 2>$null
}

git checkout develop

foreach ($branch in $branches) {
    git checkout $branch
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to checkout $branch"
        continue
    }
    git merge develop --no-edit
    if ($LASTEXITCODE -ne 0) {
        Abort-Merge
        Write-Host "❌ Merge failed on $branch. Stopping batch." -ForegroundColor Red
        continue
    }
    git push
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Push failed for $branch"
        continue
    }
}

git checkout develop