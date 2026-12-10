$ErrorActionPreference = 'SilentlyContinue'
$count = 0
Get-ChildItem -LiteralPath $PSScriptRoot -Recurse -File |
    Where-Object {
        $_.FullName -notmatch '\\node_modules\\' -and
        $_.FullName -notmatch '\\\.next\\' -and
        $_.FullName -notmatch '\\\.git\\'
    } | ForEach-Object {
    $null = [System.IO.File]::ReadAllBytes($_.FullName)
    $count++
}
Write-Host "hydration done: $count files"
