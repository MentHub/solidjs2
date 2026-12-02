git fetch --prune
git for-each-ref --format '%(refname:short) %(upstream:track)' refs/heads |
Where-Object { $_ -match '\[gone\]' } |
ForEach-Object {
    $branchName = $_.Split()[0]
    git branch -D $branchName
}