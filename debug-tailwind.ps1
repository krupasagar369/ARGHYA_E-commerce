# Tailwind CSS v4 + Next.js App Router - Debug Script (PowerShell)
# Usage: .\debug-tailwind.ps1

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  Tailwind CSS v4 + Next.js Debug & Verification Script    ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

$ISSUES = 0

# ============================================================================
# PHASE 1: Configuration Files
# ============================================================================
Write-Host "[PHASE 1] Checking Configuration Files" -ForegroundColor Blue
Write-Host "════════════════════════════════════════════════════════════"

# Check tailwind.config.js
if (Test-Path "tailwind.config.js") {
    Write-Host "✓ tailwind.config.js exists" -ForegroundColor Green
    
    $tailwindContent = Get-Content "tailwind.config.js" -Raw
    if ($tailwindContent -match "./src/app") {
        Write-Host "✓ Content paths include App Router (./src/app)" -ForegroundColor Green
    } else {
        Write-Host "✗ Content paths missing App Router paths" -ForegroundColor Red
        $ISSUES++
    }
    
    if ($tailwindContent -match "brand-navy|brand-orange") {
        Write-Host "✓ Brand colors defined" -ForegroundColor Green
    } else {
        Write-Host "✗ Brand colors not found in config" -ForegroundColor Red
        $ISSUES++
    }
} else {
    Write-Host "✗ tailwind.config.js not found" -ForegroundColor Red
    $ISSUES++
}

Write-Host ""

# Check postcss.config.js
if (Test-Path "postcss.config.js") {
    Write-Host "✓ postcss.config.js exists" -ForegroundColor Green
    
    $postcssContent = Get-Content "postcss.config.js" -Raw
    if ($postcssContent -match "@tailwindcss/postcss") {
        Write-Host "✓ @tailwindcss/postcss plugin configured" -ForegroundColor Green
    } else {
        Write-Host "✗ @tailwindcss/postcss not configured" -ForegroundColor Red
        $ISSUES++
    }
} else {
    Write-Host "✗ postcss.config.js not found" -ForegroundColor Red
    $ISSUES++
}

Write-Host ""

# ============================================================================
# PHASE 2: CSS Imports and Layers
# ============================================================================
Write-Host "[PHASE 2] Checking CSS Files" -ForegroundColor Blue
Write-Host "════════════════════════════════════════════════════════════"

if (Test-Path "src/app/globals.css") {
    Write-Host "✓ globals.css exists" -ForegroundColor Green
    
    $cssContent = Get-Content "src/app/globals.css" -Raw
    
    if ($cssContent -match "@layer base") {
        Write-Host "✓ @layer base configured" -ForegroundColor Green
    } else {
        Write-Host "✗ @layer base not found" -ForegroundColor Red
        $ISSUES++
    }
    
    if ($cssContent -match "@layer components") {
        Write-Host "✓ @layer components configured" -ForegroundColor Green
    } else {
        Write-Host "✗ @layer components not found" -ForegroundColor Red
        $ISSUES++
    }
    
    if ($cssContent -match "@layer utilities") {
        Write-Host "✓ @layer utilities configured" -ForegroundColor Green
    } else {
        Write-Host "✗ @layer utilities not found" -ForegroundColor Red
        $ISSUES++
    }
    
    if ($cssContent -match "fonts.googleapis") {
        Write-Host "✓ Google Fonts imported" -ForegroundColor Green
    } else {
        Write-Host "⚠ Google Fonts not imported (optional)" -ForegroundColor Yellow
    }
} else {
    Write-Host "✗ globals.css not found" -ForegroundColor Red
    $ISSUES++
}

Write-Host ""

# ============================================================================
# PHASE 3: Layout Configuration
# ============================================================================
Write-Host "[PHASE 3] Checking App Layout" -ForegroundColor Blue
Write-Host "════════════════════════════════════════════════════════════"

if (Test-Path "src/app/layout.tsx") {
    Write-Host "✓ layout.tsx exists" -ForegroundColor Green
    
    $layoutContent = Get-Content "src/app/layout.tsx" -Raw
    if ($layoutContent -match "globals.css") {
        Write-Host "✓ globals.css imported in layout" -ForegroundColor Green
    } else {
        Write-Host "✗ globals.css not imported in layout" -ForegroundColor Red
        $ISSUES++
    }
} else {
    Write-Host "✗ layout.tsx not found" -ForegroundColor Red
    $ISSUES++
}

Write-Host ""

# ============================================================================
# PHASE 4: Dependencies
# ============================================================================
Write-Host "[PHASE 4] Checking Dependencies" -ForegroundColor Blue
Write-Host "════════════════════════════════════════════════════════════"

if (Test-Path "package.json") {
    $packageContent = Get-Content "package.json" -Raw
    
    if ($packageContent -match '"tailwindcss"') {
        Write-Host "✓ Tailwind CSS installed" -ForegroundColor Green
    } else {
        Write-Host "✗ Tailwind CSS not found in package.json" -ForegroundColor Red
        $ISSUES++
    }
    
    if ($packageContent -match '"postcss"') {
        Write-Host "✓ PostCSS installed" -ForegroundColor Green
    } else {
        Write-Host "✗ PostCSS not found in package.json" -ForegroundColor Red
        $ISSUES++
    }
    
    if ($packageContent -match '"@tailwindcss/postcss"') {
        Write-Host "✓ @tailwindcss/postcss installed" -ForegroundColor Green
    } else {
        Write-Host "✗ @tailwindcss/postcss not found" -ForegroundColor Red
        $ISSUES++
    }
    
    if ($packageContent -match '"next"') {
        Write-Host "✓ Next.js installed" -ForegroundColor Green
    } else {
        Write-Host "✗ Next.js not found" -ForegroundColor Red
        $ISSUES++
    }
} else {
    Write-Host "✗ package.json not found" -ForegroundColor Red
    $ISSUES++
}

Write-Host ""

# ============================================================================
# PHASE 5: Homepage & Components
# ============================================================================
Write-Host "[PHASE 5] Checking Components" -ForegroundColor Blue
Write-Host "════════════════════════════════════════════════════════════"

$homepageExists = $false
$homepagePath = ""

if (Test-Path "src/app/page.tsx") {
    $homepageExists = $true
    $homepagePath = "src/app/page.tsx"
} elseif (Test-Path "src/app/page.jsx") {
    $homepageExists = $true
    $homepagePath = "src/app/page.jsx"
}

if ($homepageExists) {
    Write-Host "✓ Homepage ($homepagePath) exists" -ForegroundColor Green
    
    $homepageContent = Get-Content $homepagePath -Raw
    
    if ($homepageContent -match "className=") {
        Write-Host "✓ JSX classes found" -ForegroundColor Green
    } else {
        Write-Host "⚠ No className attributes in homepage" -ForegroundColor Yellow
    }
    
    if ($homepageContent -match "max-w-") {
        Write-Host "✓ Responsive containers found" -ForegroundColor Green
    } else {
        Write-Host "⚠ No responsive max-width classes found" -ForegroundColor Yellow
    }
} else {
    Write-Host "✗ Homepage not found (src/app/page.tsx or page.jsx)" -ForegroundColor Red
    $ISSUES++
}

Write-Host ""

# ============================================================================
# PHASE 6: Build System Check
# ============================================================================
Write-Host "[PHASE 6] Build System Check" -ForegroundColor Blue
Write-Host "════════════════════════════════════════════════════════════"

if (Get-Command npm -ErrorAction SilentlyContinue) {
    Write-Host "✓ npm is installed" -ForegroundColor Green
    $npmVersion = npm -v
    Write-Host "  Version: $npmVersion"
} else {
    Write-Host "✗ npm not found" -ForegroundColor Red
    $ISSUES++
}

if (Test-Path "node_modules") {
    Write-Host "✓ node_modules exists" -ForegroundColor Green
} else {
    Write-Host "⚠ node_modules not found (run 'npm install')" -ForegroundColor Yellow
}

if (Test-Path ".next" -PathType Container) {
    Write-Host "✓ .next build cache exists" -ForegroundColor Green
} else {
    Write-Host "⚠ .next not found (run 'npm run build')" -ForegroundColor Yellow
}

Write-Host ""

# ============================================================================
# PHASE 7: Summary & Recommendations
# ============================================================================
Write-Host "════════════════════════════════════════════════════════════"

if ($ISSUES -eq 0) {
    Write-Host "✓ ALL CHECKS PASSED" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your Tailwind CSS configuration is correct!"
    Write-Host ""
    Write-Host "Next steps:"
    Write-Host "  1. Run: npm run dev"
    Write-Host "  2. Open: http://localhost:3000"
    Write-Host "  3. Check: Browser DevTools → Elements → Styles"
} else {
    Write-Host "✗ $ISSUES ISSUE(S) FOUND" -ForegroundColor Red
    Write-Host ""
    Write-Host "Recommended fixes:"
    Write-Host "  1. Review configuration files"
    Write-Host "  2. Check file paths and syntax"
    Write-Host "  3. Run: npm install"
    Write-Host "  4. Run: Remove-Item -Path '.next' -Recurse -Force; npm run dev"
    Write-Host "  5. Check browser console for errors"
}

Write-Host ""
Write-Host "════════════════════════════════════════════════════════════"
Write-Host "Debugging tips:"
Write-Host "  • Hard refresh browser: Ctrl+Shift+R (Windows) / Cmd+Shift+R (Mac)"
Write-Host "  • Clear cache: npm cache clean --force"
Write-Host "  • Rebuild: Remove-Item -Path '.next', 'node_modules' -Recurse; npm install"
Write-Host "  • Check DevTools: Right-click → Inspect → Elements tab"
Write-Host "  • View generated CSS: .next/static/css/ folder"
Write-Host ""
