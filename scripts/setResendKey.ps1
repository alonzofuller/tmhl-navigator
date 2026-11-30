# Shows a box to paste the Resend API key, then stores it on the live Convex backend.
# The key is never printed.
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$form = New-Object Windows.Forms.Form
$form.Text = "TMHL Navigator - Resend API key"
$form.Size = New-Object Drawing.Size(520, 210)
$form.StartPosition = "CenterScreen"
$form.TopMost = $true
$form.FormBorderStyle = "FixedDialog"
$form.MaximizeBox = $false

$label = New-Object Windows.Forms.Label
$label.Text = "Paste your Resend API key (starts with re_) and click Save."
$label.Location = New-Object Drawing.Point(16, 18)
$label.Size = New-Object Drawing.Size(480, 22)
$form.Controls.Add($label)

$box = New-Object Windows.Forms.TextBox
$box.Location = New-Object Drawing.Point(16, 48)
$box.Size = New-Object Drawing.Size(470, 24)
$box.UseSystemPasswordChar = $true
$form.Controls.Add($box)

$save = New-Object Windows.Forms.Button
$save.Text = "Save"
$save.Location = New-Object Drawing.Point(300, 110)
$save.DialogResult = [Windows.Forms.DialogResult]::OK
$form.Controls.Add($save)
$form.AcceptButton = $save

$cancel = New-Object Windows.Forms.Button
$cancel.Text = "Cancel"
$cancel.Location = New-Object Drawing.Point(395, 110)
$cancel.DialogResult = [Windows.Forms.DialogResult]::Cancel
$form.Controls.Add($cancel)
$form.CancelButton = $cancel

if ($form.ShowDialog() -ne [Windows.Forms.DialogResult]::OK) { "Cancelled"; exit 1 }
$key = $box.Text.Trim()
if ($key -notmatch '^re_[A-Za-z0-9_\-]+$') { "That does not look like a Resend key (it should start with re_). Nothing was saved."; exit 1 }

Set-Location (Split-Path $PSScriptRoot -Parent)
npx convex env set --prod AUTH_RESEND_KEY $key 2>&1 | Out-Null
if ($LASTEXITCODE -eq 0) { "Key saved to the live backend." } else { "Saving failed." ; exit 1 }
