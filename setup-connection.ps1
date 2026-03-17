# Get Connection String from MongoDB Compass
# This script helps you extract the connection string from your Compass connection

Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "   MongoDB Connection String Helper" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Based on your screenshots, you're connected to:" -ForegroundColor Green
Write-Host "  Cluster: cluster0.wnrszpyq.mongodb.net" -ForegroundColor Yellow
Write-Host "  Region: AWS Mumbai (ap-south-1)" -ForegroundColor Yellow
Write-Host "  Tier: M0 (FREE)" -ForegroundColor Yellow
Write-Host ""

Write-Host "To get your connection string from MongoDB Compass:" -ForegroundColor Cyan
Write-Host "1. Open MongoDB Compass" -ForegroundColor White
Write-Host "2. Look for 'cluster0.wnrszpyq.mongodb.net' in connections" -ForegroundColor White
Write-Host "3. Click the three dots (•••) next to it" -ForegroundColor White
Write-Host "4. Select 'Copy Connection String'" -ForegroundColor White
Write-Host "5. Paste it below when prompted" -ForegroundColor White
Write-Host ""

$connectionString = Read-Host "Paste your connection string here"

if ($connectionString -match "mongodb\+srv://") {
    Write-Host ""
    Write-Host "✅ Valid connection string format!" -ForegroundColor Green
    Write-Host ""
    
    # Extract parts
    if ($connectionString -match "mongodb\+srv://([^:]+):([^@]+)@(.+)") {
        $username = $matches[1]
        $password = $matches[2]
        $cluster = $matches[3]
        
        Write-Host "Detected credentials:" -ForegroundColor Cyan
        Write-Host "  Username: $username" -ForegroundColor Yellow
        Write-Host "  Password: $('*' * $password.Length)" -ForegroundColor Yellow
        Write-Host "  Cluster: $cluster" -ForegroundColor Yellow
        Write-Host ""
        
        # Create .env content
        $envContent = @"
# MongoDB Connection
MONGODB_URI=mongodb+srv://${username}:${password}@cluster0.wnrszpyq.mongodb.net/real-estate?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=realEstate_Mumbai_Cluster_Secret_2026

# Server Config
PORT=5000
NODE_ENV=development
"@
        
        # Save to .env
        $envPath = Join-Path $PSScriptRoot ".env"
        $envContent | Out-File -FilePath $envPath -Encoding UTF8
        
        Write-Host "✅ .env file created successfully!" -ForegroundColor Green
        Write-Host "   Location: $envPath" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Cyan
        Write-Host "1. Run: npm start" -ForegroundColor White
        Write-Host "2. You should see: '✅ MongoDB Connected'" -ForegroundColor White
        Write-Host ""
        
    } else {
        Write-Host "❌ Could not extract credentials" -ForegroundColor Red
        Write-Host "Please create .env manually using .env.example" -ForegroundColor Yellow
    }
    
} else {
    Write-Host "❌ Invalid connection string format" -ForegroundColor Red
    Write-Host "Expected format: mongodb+srv://username:password@cluster..." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please try again or create .env manually" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
