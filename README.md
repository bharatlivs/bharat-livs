# BHARAT Livs - Indian Grocery Shopping Application

A modern, high-performance grocery shopping application built for **BHARAT Livs** Sweden, supporting **three physical supermarket branches** in a single unified Progressive Web Application (PWA).

---

## 🌟 Highlights

- **3 Configurable Branches**: Full support for 3 independent branches with configurable names, addresses, phone numbers, delivery zones, and opening hours.
- **Cross-Branch Cart Isolation**: Strict business rule where a cart belongs to one branch at a time. The app prompts and warns customers before switching branches with active items.
- **Authentic Indian Grocery Catalog**: 60 realistic demo products across 12 distinct aisles (Rice & Flour, Dal & Lentils, Spices & Masala, Snacks & Namkeen, Tea/Drinks, Desi Ghee & Oils, Pickles, Frozen Meals, Fresh Veggies, Dairy & Paneer, Pooja, and Ayurveda Care).
- **SEK Pricing & Swedish Locale**: Prices in Swedish Krona (`kr`), Swedish phone number format (`+46`), Swedish delivery address validation, and Swish/Klarna/Card payment options.
- **Admin Dashboard (`/admin`)**:
  - **Analytics**: Real-time revenue in SEK, active order count, catalog size, and low-stock alerts.
  - **Products**: Add, edit price/weight/brand/description, toggle availability, and delete products.
  - **Inventory**: Branch-by-branch stock controller to adjust inventory quantities per location.
  - **Orders**: Live queue to update order statuses (*Confirmed* ➔ *Preparing* ➔ *Out for Delivery* ➔ *Delivered*).
  - **Branch Config**: Update branch names, street addresses, postal codes, contact numbers, delivery fees, and free delivery thresholds.
- **PWA Ready**: Offline caching, install prompt support for iOS & Android, application manifest, and service worker.

---

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Lucide Icons
- **State Management**: Zustand (persisted with `localStorage` for demo phase)
- **PWA**: `vite-plugin-pwa`
- **Routing**: React Router v6

---

## 🚀 Getting Started

### Development Server
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

---

## 🏢 Branch Configuration

Branch details can be configured either via the **Admin Dashboard** (`/admin` ➔ *Branches & Delivery*) or in `src/config/branches.ts`:

```typescript
export const DEFAULT_BRANCHES: Branch[] = [
  {
    id: 'branch-1',
    code: 'BL-01',
    name: 'BHARAT Livs - Branch 1',
    address: 'Configure Address',
    postalCode: '111 22',
    city: 'Stockholm',
    phone: '+46 8 000 00 01',
    deliveryFeeSek: 49,
    freeDeliveryThresholdSek: 500,
    ...
  },
  // Branch 2 & Branch 3 ...
];
```

---

## 🔒 Security

- `service.account` is strictly excluded in `.gitignore` and never included in any client bundle or Git repository.
- No Google Cloud credentials are exposed or utilized in frontend client code.
