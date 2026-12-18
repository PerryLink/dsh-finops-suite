#!/usr/bin/env pwsh
# Install the optional fin-close fifth member on top of the 4 npm suite members.
#
# 5-piece = dsh-finops-suite (dsh-einvoice, dsh-bankrec, dsh-ap-three-way,
# dsh-travel-recon from npm) + dsh-fin-statement from a pinned GitHub commit.
# dsh-fin-statement is NOT an npm dependency of dsh-finops-suite and is NOT
# installed by the suite itself.
#
# Usage: ./install-fin-close.ps1 -Profile <profile> [-DryRun]
# $env:DSH_BIN overrides the dsh executable (default: dsh).

[CmdletBinding()]
param(
  [string]$Profile = '',
  [switch]$DryRun,
  [string]$DshBin = $(if ($env:DSH_BIN) { $env:DSH_BIN } else { 'dsh' })
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$PinFile = Join-Path $Root 'fin-close.json'
$PackageFile = Join-Path $Root 'package.json'

function Show-Usage {
  @'
Usage: ./install-fin-close.ps1 -Profile <profile> [-DryRun]

Installs the 5-piece finance set:
  1. dsh-finops-suite@<package version>  (4 npm members)
  2. github:PerryLink/dsh-fin-statement#<commit>  (pinned GitHub commit)

Options:
  -Profile <profile>   DSH profile to install into (required)
  -DryRun              print the two commands without running them
  -Help                show this help

Environment:
  DSH_BIN              dsh executable (default: dsh)
'@ | Write-Host
}

if (-not $Profile) {
  Show-Usage
  exit 2
}
if (-not (Test-Path -LiteralPath $PinFile) -or -not (Test-Path -LiteralPath $PackageFile)) {
  Write-Error "fin-close.json or package.json missing beside this script"
  exit 1
}

$pkg = Get-Content -LiteralPath $PackageFile -Raw -Encoding UTF8 | ConvertFrom-Json
$pin = Get-Content -LiteralPath $PinFile -Raw -Encoding UTF8 | ConvertFrom-Json
if ($pin.schema -ne 'dsh-finops-suite/fin-close/v1') {
  Write-Error "unsupported fin-close schema: $($pin.schema)"
  exit 1
}
if ($pkg.name -ne 'dsh-finops-suite' -or -not $pkg.version) {
  Write-Error 'unexpected suite package.json'
  exit 1
}
if ($pin.addon.id -ne 'dsh-fin-statement' -or -not $pin.addon.version) {
  Write-Error 'unexpected fin-close addon pin'
  exit 1
}
$spec = [string]$pin.addon.spec
if ($spec -notmatch '^github:PerryLink/dsh-fin-statement#[0-9a-f]{40}$') {
  Write-Error 'fin-close spec must pin a 40-character GitHub commit'
  exit 1
}

$suiteSpec = "$($pkg.name)@$($pkg.version)"
if (-not $DryRun) {
  $resolved = Get-Command $DshBin -ErrorAction SilentlyContinue
  if (-not $resolved) {
    Write-Error "dsh executable not found: $DshBin"
    exit 1
  }
}

Write-Host "Fin-close composition: $suiteSpec (4 npm members) + $($pin.addon.id)@$($pin.addon.version) (GitHub commit, not npm)"
Write-Host "  suite: $suiteSpec"
Write-Host "  addon: $spec"

function Invoke-Step {
  param([string]$Label, [string]$PackageSpec)
  Write-Host "+ $DshBin plugin --profile $Profile add $PackageSpec"
  if ($DryRun) { return }
  & $DshBin plugin --profile $Profile add $PackageSpec
  if ($LASTEXITCODE -ne 0) {
    throw "command failed with exit code $LASTEXITCODE"
  }
}

Invoke-Step -Label 'suite' -PackageSpec $suiteSpec
Invoke-Step -Label 'addon' -PackageSpec $spec

if ($DryRun) {
  Write-Host 'dry run: no commands were executed'
} else {
  Write-Host "fin-close installed into profile '$Profile'"
  Write-Host "verify: dsh --profile '$Profile' --dump-config | Select-String -Pattern 'dsh-finops-suite|dsh-fin-statement'"
}
