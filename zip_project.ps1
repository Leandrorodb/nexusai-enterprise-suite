$source = "c:\Users\Usuario\Desktop\projetos\nexusai-enterprise-suite-main\nexusai-enterprise-suite-main"
$destination = "c:\Users\Usuario\Desktop\projetos\NEXUS_SYSTEM_SOURCE_CODE.zip"
$temp = "c:\Users\Usuario\Desktop\projetos\temp_nexus_zip"

if (Test-Path $temp) { Remove-Item -Path $temp -Recurse -Force }
New-Item -ItemType Directory -Force -Path $temp | Out-Null

Write-Host "Copiando arquivos... isolando partes pesadas."
Copy-Item -Path $source\* -Destination $temp -Recurse -Exclude "node_modules", ".next", ".git"

Write-Host "Comprimindo em formato ZIP..."
Compress-Archive -Path "$temp\*" -DestinationPath $destination -Force
Remove-Item -Path $temp -Recurse -Force

Write-Host "SUCESSO: NEXUS_SYSTEM_SOURCE_CODE.zip CRIADO!"
