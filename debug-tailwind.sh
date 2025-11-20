#!/bin/bash
# Tailwind CSS v4 + Next.js App Router - Complete Debugging Script
# Usage: chmod +x debug-tailwind.sh && ./debug-tailwind.sh

echo "╔════════════════════════════════════════════════════════════╗"
echo "║  Tailwind CSS v4 + Next.js Debug & Verification Script    ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Track results
ISSUES=0

# ============================================================================
# PHASE 1: Configuration Files
# ============================================================================
echo -e "${BLUE}[PHASE 1] Checking Configuration Files${NC}"
echo "════════════════════════════════════════════════════════════"

# Check tailwind.config.js
if [ -f "tailwind.config.js" ]; then
    echo -e "${GREEN}✓${NC} tailwind.config.js exists"
    
    # Check for content paths
    if grep -q "./src/app" tailwind.config.js; then
        echo -e "${GREEN}✓${NC} Content paths include App Router (./src/app)"
    else
        echo -e "${RED}✗${NC} Content paths missing App Router paths"
        ISSUES=$((ISSUES+1))
    fi
    
    # Check for color definitions
    if grep -q "brand-navy\|brand-orange" tailwind.config.js; then
        echo -e "${GREEN}✓${NC} Brand colors defined"
    else
        echo -e "${RED}✗${NC} Brand colors not found in config"
        ISSUES=$((ISSUES+1))
    fi
else
    echo -e "${RED}✗${NC} tailwind.config.js not found"
    ISSUES=$((ISSUES+1))
fi

echo ""

# Check postcss.config.js
if [ -f "postcss.config.js" ]; then
    echo -e "${GREEN}✓${NC} postcss.config.js exists"
    
    if grep -q "@tailwindcss/postcss" postcss.config.js; then
        echo -e "${GREEN}✓${NC} @tailwindcss/postcss plugin configured"
    else
        echo -e "${RED}✗${NC} @tailwindcss/postcss not configured"
        ISSUES=$((ISSUES+1))
    fi
else
    echo -e "${RED}✗${NC} postcss.config.js not found"
    ISSUES=$((ISSUES+1))
fi

echo ""

# ============================================================================
# PHASE 2: CSS Imports and Layers
# ============================================================================
echo -e "${BLUE}[PHASE 2] Checking CSS Files${NC}"
echo "════════════════════════════════════════════════════════════"

if [ -f "src/app/globals.css" ]; then
    echo -e "${GREEN}✓${NC} globals.css exists"
    
    if grep -q "@layer base" src/app/globals.css; then
        echo -e "${GREEN}✓${NC} @layer base configured"
    else
        echo -e "${RED}✗${NC} @layer base not found"
        ISSUES=$((ISSUES+1))
    fi
    
    if grep -q "@layer components" src/app/globals.css; then
        echo -e "${GREEN}✓${NC} @layer components configured"
    else
        echo -e "${RED}✗${NC} @layer components not found"
        ISSUES=$((ISSUES+1))
    fi
    
    if grep -q "@layer utilities" src/app/globals.css; then
        echo -e "${GREEN}✓${NC} @layer utilities configured"
    else
        echo -e "${RED}✗${NC} @layer utilities not found"
        ISSUES=$((ISSUES+1))
    fi
    
    if grep -q "Google Fonts\|fonts.googleapis" src/app/globals.css; then
        echo -e "${GREEN}✓${NC} Google Fonts imported"
    else
        echo -e "${YELLOW}⚠${NC} Google Fonts not imported (optional)"
    fi
else
    echo -e "${RED}✗${NC} globals.css not found"
    ISSUES=$((ISSUES+1))
fi

echo ""

# ============================================================================
# PHASE 3: Layout Configuration
# ============================================================================
echo -e "${BLUE}[PHASE 3] Checking App Layout${NC}"
echo "════════════════════════════════════════════════════════════"

if [ -f "src/app/layout.tsx" ]; then
    echo -e "${GREEN}✓${NC} layout.tsx exists"
    
    if grep -q "globals.css" src/app/layout.tsx; then
        echo -e "${GREEN}✓${NC} globals.css imported in layout"
    else
        echo -e "${RED}✗${NC} globals.css not imported in layout"
        ISSUES=$((ISSUES+1))
    fi
else
    echo -e "${RED}✗${NC} layout.tsx not found"
    ISSUES=$((ISSUES+1))
fi

echo ""

# ============================================================================
# PHASE 4: Dependencies
# ============================================================================
echo -e "${BLUE}[PHASE 4] Checking Dependencies${NC}"
echo "════════════════════════════════════════════════════════════"

if [ -f "package.json" ]; then
    if grep -q "tailwindcss" package.json; then
        TAILWIND_VERSION=$(grep '"tailwindcss"' package.json | head -1)
        echo -e "${GREEN}✓${NC} Tailwind CSS installed: $TAILWIND_VERSION"
    else
        echo -e "${RED}✗${NC} Tailwind CSS not found in package.json"
        ISSUES=$((ISSUES+1))
    fi
    
    if grep -q "postcss" package.json; then
        echo -e "${GREEN}✓${NC} PostCSS installed"
    else
        echo -e "${RED}✗${NC} PostCSS not found in package.json"
        ISSUES=$((ISSUES+1))
    fi
    
    if grep -q "@tailwindcss/postcss" package.json; then
        echo -e "${GREEN}✓${NC} @tailwindcss/postcss installed"
    else
        echo -e "${RED}✗${NC} @tailwindcss/postcss not found"
        ISSUES=$((ISSUES+1))
    fi
    
    if grep -q "next" package.json; then
        NEXT_VERSION=$(grep '"next"' package.json | head -1)
        echo -e "${GREEN}✓${NC} Next.js installed: $NEXT_VERSION"
    else
        echo -e "${RED}✗${NC} Next.js not found"
        ISSUES=$((ISSUES+1))
    fi
else
    echo -e "${RED}✗${NC} package.json not found"
    ISSUES=$((ISSUES+1))
fi

echo ""

# ============================================================================
# PHASE 5: Homepage & Components
# ============================================================================
echo -e "${BLUE}[PHASE 5] Checking Components${NC}"
echo "════════════════════════════════════════════════════════════"

if [ -f "src/app/page.tsx" ] || [ -f "src/app/page.jsx" ]; then
    echo -e "${GREEN}✓${NC} Homepage (page.tsx/jsx) exists"
    
    HOMEPAGE=$([ -f "src/app/page.tsx" ] && echo "src/app/page.tsx" || echo "src/app/page.jsx")
    
    if grep -q "className=" "$HOMEPAGE"; then
        echo -e "${GREEN}✓${NC} JSX classes found"
    else
        echo -e "${YELLOW}⚠${NC} No className attributes in homepage"
    fi
    
    if grep -q "max-w-" "$HOMEPAGE"; then
        echo -e "${GREEN}✓${NC} Responsive containers found"
    else
        echo -e "${YELLOW}⚠${NC} No responsive max-width classes found"
    fi
else
    echo -e "${RED}✗${NC} Homepage not found (src/app/page.tsx or page.jsx)"
    ISSUES=$((ISSUES+1))
fi

echo ""

# ============================================================================
# PHASE 6: Build System Check
# ============================================================================
echo -e "${BLUE}[PHASE 6] Build System Check${NC}"
echo "════════════════════════════════════════════════════════════"

if command -v npm &> /dev/null; then
    echo -e "${GREEN}✓${NC} npm is installed"
    NPM_VERSION=$(npm -v)
    echo "  Version: $NPM_VERSION"
else
    echo -e "${RED}✗${NC} npm not found"
    ISSUES=$((ISSUES+1))
fi

if [ -d "node_modules" ]; then
    echo -e "${GREEN}✓${NC} node_modules exists"
else
    echo -e "${YELLOW}⚠${NC} node_modules not found (run 'npm install')"
fi

if [ -f ".next" ] || [ -d ".next" ]; then
    echo -e "${GREEN}✓${NC} .next build cache exists"
else
    echo -e "${YELLOW}⚠${NC} .next not found (run 'npm run build')"
fi

echo ""

# ============================================================================
# PHASE 7: Summary & Recommendations
# ============================================================================
echo "════════════════════════════════════════════════════════════"

if [ $ISSUES -eq 0 ]; then
    echo -e "${GREEN}✓ ALL CHECKS PASSED${NC}"
    echo ""
    echo "Your Tailwind CSS configuration is correct!"
    echo ""
    echo "Next steps:"
    echo "  1. Run: npm run dev"
    echo "  2. Open: http://localhost:3000"
    echo "  3. Check: Browser DevTools → Elements → Styles"
else
    echo -e "${RED}✗ $ISSUES ISSUE(S) FOUND${NC}"
    echo ""
    echo "Recommended fixes:"
    echo "  1. Review configuration files"
    echo "  2. Check file paths and syntax"
    echo "  3. Run: npm install"
    echo "  4. Run: rm -r .next && npm run dev"
    echo "  5. Check browser console for errors"
fi

echo ""
echo "════════════════════════════════════════════════════════════"
echo "Debugging tips:"
echo "  • Hard refresh browser: Ctrl+Shift+R (Windows) / Cmd+Shift+R (Mac)"
echo "  • Clear cache: npm cache clean --force"
echo "  • Rebuild: rm -r .next node_modules && npm install"
echo "  • Check DevTools: Right-click → Inspect → Elements tab"
echo "  • View generated CSS: .next/static/css/ folder"
echo ""
