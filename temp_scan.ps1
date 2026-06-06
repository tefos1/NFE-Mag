$results = @()
1..9 | ForEach-Object {
    $p = "d:\مجلة التربية غير المنهجية\project3_$_.html"
    if (Test-Path $p) {
        $html = Get-Content $p -Encoding utf8 -Raw
        
        # Extract title
        $title = ""
        if ($html -match '<title>(.*?)</title>') { $title = $Matches[1] }
        
        # Extract metadata items
        $meta_items = @()
        $pattern = 'class="meta-item"[^>]*>.*?<span>(.*?)</span>'
        $matches_all = [regex]::Matches($html, $pattern)
        foreach ($m in $matches_all) {
            # Strip HTML tags
            $clean = $m.Groups[1].Value -replace '<[^>]+>', ''
            $meta_items += $clean.Trim()
        }
        
        $meta_str = $meta_items -join " | "
        $results += "project3_$_.html ($title) -> $meta_str"
    }
}
$results | Out-File "d:\مجلة التربية غير المنهجية\scan_results.txt" -Encoding utf8
Write-Output "Scan completed. Output saved to scan_results.txt"
