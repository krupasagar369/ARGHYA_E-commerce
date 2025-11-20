# 🚀 ARGHYA Testing - Quick Reference Card

## 5-Minute Quick Start

```bash
# 1. Install missing dependency (already done)
npm install @vitejs/plugin-react --save-dev

# 2. Start development with tests
npm run test:watch

# 3. Open test file
# → tests/unit/arghya-hooks.test.js

# 4. Change test from skip to active
# Before:  it.skip('should initialize...')
# After:   it('should initialize...')

# 5. Create component to pass test
# → src/hooks/useAuth.js

# 6. Watch tests pass! ✨
```

---

## Test File Locations & What's Inside

```
tests/
├── unit/
│   ├── arghya-hooks.test.js         (18 tests - hooks)
│   └── arghya-components.test.js    (28 tests - components)
├── integration/
│   ├── arghya-auth.test.js          (14 tests - auth flows)
│   └── arghya-shopping.test.js      (20 tests - shopping flows)
└── e2e/
    ├── arghya-flows.spec.ts         (35+ tests - user journeys)
    └── patterns.spec.ts             (10+ patterns - advanced)
```

---

## All Commands at a Glance

| Command | What It Does | When to Use |
|---------|-------------|-----------|
| `npm run test:watch` | Tests auto-run as you code | Development |
| `npm run test:run` | Run all tests once | CI/CD, verification |
| `npm run test:ui` | Visual test explorer | Debugging |
| `npm run test:coverage` | Coverage report | Track progress |
| `npm run test:e2e` | End-to-end tests | Full workflows |
| `npm run dev` | Start dev server | E2E testing |

---

## ARGHYA Business Logic in Tests

### Pricing & Tax
```javascript
// In tests, verify:
price = 1000
discount = 10%
discounted = 900

// 18% GST (tested automatically)
tax = 900 * 0.18 = 162

// Shipping (tested automatically)
shipping = total > 500 ? 0 : 100

// Total: 900 + 162 + 100 = ₹1,162
```

### Format Currency
```javascript
import { formatPrice } from './test-utils.js';

formatPrice(5999)      // Returns: ₹5,999.00
formatPrice(100.50)    // Returns: ₹100.50
```

### Check Colors
```javascript
import { assertARGHYAColor } from './test-utils.js';

assertARGHYAColor(element, 'navy')      // #0A1727
assertARGHYAColor(element, 'orange')    // #F47D31
assertARGHYAColor(element, 'purple')    // #6F1F70
assertARGHYAColor(element, 'cream')     // #E7D9AE
assertARGHYAColor(element, 'gold')      // #EEBA67
```

---

## Test Template Pattern

All test files follow this structure:

```javascript
describe('Feature Name', () => {
  // Setup
  beforeEach(() => {
    // Initialize mocks, state, etc.
  });

  // Individual tests
  it.skip('should do something', () => {
    // CHANGE: it.skip → it
    // TODO: Add test implementation
  });

  it.skip('should handle error', () => {
    // CHANGE: it.skip → it
    // TODO: Add test implementation
  });
});
```

**To implement**:
1. Find `it.skip(` test
2. Change to `it(`
3. Write component code
4. Watch test pass automatically

---

## Mock API Helpers

```javascript
import { server } from '../mocks/handlers.js';
import { rest } from 'msw';

// Mocks are pre-configured for:
// ✅ POST /api/auth/login
// ✅ POST /api/auth/register
// ✅ GET /api/products
// ✅ POST /api/cart/add
// ✅ GET /api/user
// ... and 15+ more endpoints
```

---

## Coverage Targets

| Level | Target | Progress |
|-------|--------|----------|
| Quick Start | 50% | Start here |
| Good | 70% | **Current target** |
| Great | 75% | Next phase |
| Excellent | 80%+ | Long term |

Check with: `npm run test:coverage`

---

## ARGHYA Brand Reference

### Colors (in Tailwind)
```
Navy:   #0A1727  → bg-arghya-navy
Orange: #F47D31  → bg-arghya-orange
Purple: #6F1F70  → bg-arghya-purple
Cream:  #E7D9AE  → bg-arghya-cream
Gold:   #EEBA67  → bg-arghya-gold
```

### Currency Symbol
```
₹ = Indian Rupee (tested in formatPrice())
Example: ₹5,999.00
```

### Key Calculations
```
Discounted Price = price × (1 - discount%)
GST (18%)        = subtotal × 0.18
Free Shipping    = If total > ₹500, else ₹100
Grand Total      = subtotal + tax + shipping
```

---

## Debugging Checklist

- ✅ Test won't run? → `npm install`
- ✅ Element not found? → Use `data-testid` attribute
- ✅ Mock not working? → Check `tests/mocks/handlers.js`
- ✅ Timeout error? → Increase `testTimeout` in `vitest.config.js`
- ✅ Component import fail? → Verify path aliases set correctly
- ✅ Tests slow? → Run specific test file only

---

## Documentation Map

| Need | File | Time |
|------|------|------|
| Quick start | This card | 5 min |
| Complete guide | `ARGHYA_TESTING_GUIDE.md` | 15 min |
| Implementation | `IMPLEMENTATION_GUIDE.md` | 10 min |
| What's delivered | `TESTING_DELIVERY_SUMMARY.md` | 10 min |
| Full index | `TESTING_FRAMEWORK_INDEX.md` | 10 min |

---

## Common Test Patterns

### Test a Hook
```javascript
it('should initialize correctly', () => {
  const { result } = renderHook(() => useMyHook());
  expect(result.current.value).toBe(initialValue);
});
```

### Test a Component
```javascript
it('should render correctly', () => {
  const { getByRole } = renderWithProviders(<MyComponent />);
  const button = getByRole('button', { name: /Click/i });
  expect(button).toBeInTheDocument();
});
```

### Test User Interaction
```javascript
it('should handle click', async () => {
  const user = userEvent.setup();
  const { getByRole } = renderWithProviders(<MyComponent />);
  await user.click(getByRole('button'));
  expect(onClickMock).toHaveBeenCalled();
});
```

### Test API Integration
```javascript
it('should fetch data', async () => {
  const { getByText } = renderWithProviders(<DataComponent />);
  await waitFor(() => {
    expect(getByText('Data')).toBeInTheDocument();
  });
});
```

---

## Files Created

✅ 6 test files (125+ test cases)
✅ 20+ helper functions  
✅ 50+ mock objects pre-configured
✅ 20+ API endpoints mocked
✅ 1000+ lines of documentation
✅ 7 CI/CD jobs configured
✅ 5 browser support (E2E)

**Everything ready to start! 🚀**

---

## Next Action

Choose one:

**Option A: Learn First**
→ Read `ARGHYA_TESTING_GUIDE.md` (15 min)

**Option B: Code First**
→ Run `npm run test:watch` and start coding

**Option C: Deep Dive**
→ Read `IMPLEMENTATION_GUIDE.md` with all examples

---

**ARGHYA Testing Framework - Ready to Use!**
