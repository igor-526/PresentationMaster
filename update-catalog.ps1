$ErrorActionPreference = 'Stop'
$index = Join-Path $PSScriptRoot 'output/index.html'
$root = Split-Path -Parent $index
$data = foreach ($dir in Get-ChildItem -LiteralPath $root -Directory | Sort-Object Name) {
    if ($dir.Name -cnotmatch '^(eng|cn)_') { continue }
    $meta = Join-Path $dir.FullName 'meta.json'
    $page = Join-Path $dir.FullName 'index.html'
    $valid = Test-Path -LiteralPath $page -PathType Leaf
    try {
        $info = Get-Content -LiteralPath $meta -Raw -Encoding UTF8 | ConvertFrom-Json
    } catch {
        $info = $null
    }
    [ordered]@{
        folder = $dir.Name
        valid = $valid
        name = $info.name
        description = $info.description
        created_at = $info.created_at
        names = @(Get-ChildItem -LiteralPath $dir.FullName -Recurse -File | Select-Object -ExpandProperty Name | Sort-Object -Unique)
    }
}
$json = (ConvertTo-Json -InputObject @($data) -Depth 4 -Compress).Replace('<','\u003c')
$html = [IO.File]::ReadAllText($index)
$pattern = [regex]'(?s)(?<=<script id="catalog" type="application/json">).*?(?=</script>)'
if ($pattern.Matches($html).Count -ne 1) { throw 'Missing or duplicate catalog block' }
$updated = $pattern.Replace($html, [Text.RegularExpressions.MatchEvaluator]{ param($match) $json })
if ($updated -cne $html) { [IO.File]::WriteAllText($index, $updated) }
