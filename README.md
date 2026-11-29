# Full-Stack POS System

A modern, responsive Point of Sale (POS) web application built for retail shops, electronics/clothing stores, and small businesses to manage sales, live inventory, customer checkouts, receipts, and store settings in real time.

## Key Features

- **Sales & Checkout Flow:** Search and filter products, manage cart items, select walk-in or registered customers, apply discounts and taxes, support local and card payment methods (`Zaad`, `eDahab`, `Sahal`, `Cash`, `Card`), calculate exact change, and complete sales smoothly.
- **Dynamic Receipt Generation:** Automatically generates clean, printable receipts with dynamic store details, invoice numbers, itemized totals, discounts, tax breakdowns, paid amounts, change, and custom receipt footers.
- **Real-Time Settings Sync:** Pulls store configuration (`Store Name`, `Phone`, `Address`, `Currency`, `Tax`, and `Receipt Footer`) from `/api/settings` and broadcasts live updates across modules.
- **Stock & Inventory Management:** Tracks total items, unit counts, `Low Stock`, `Critical`, and `Out of Stock` statuses, automatically deducts stock upon sale completion, and supports `Stock In`, `Stock Out`, and stock history tracking.
- **Dark-Mode UI:** Designed with a clean dark interface for high contrast and comfortable everyday counter and back-office use.

## Tech Stack

- **Frontend:** React, TypeScript, Tailwind CSS
- **Backend & ORM:** Node.js, Express, Prisma
- **Database:** PostgreSQL
- **Deployment:** Vercel (Frontend) & Render (Backend)

## Live Demo & Links

- **Live App:** https://pos-system-orcin-ten.vercel.app
- **GitHub Repository:** https://github.com/hodanismacil/Pos-SYSTEM

## Author

**Hodan Ismacil Ali**  
Frontend & Full-Stack Web Developer  
GitHub: [@hodanismacil](https://github.com/hodanismacil)
