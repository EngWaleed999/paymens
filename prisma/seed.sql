-- Sample products for local development.
-- Run with: pnpm db:seed
INSERT INTO "products" ("id", "sku", "name", "description", "price", "currency", "stock", "imageUrl", "isActive", "updatedAt")

VALUES
  (gen_random_uuid(), 'SKU-MOUSE-001', 'Wireless Mouse', 'Ergonomic 2.4 GHz wireless mouse with USB receiver.', 24.99, 'SAR', 120, NULL, true, now()),
  (gen_random_uuid(), 'SKU-KEYBOARD-001', 'Mechanical Keyboard', 'Tenkeyless mechanical keyboard with brown switches.', 89.50, 'SAR', 45, NULL, true, now()),
  (gen_random_uuid(), 'SKU-HUB-001', 'USB-C Hub', '7-in-1 USB-C hub: HDMI, USB 3.0, SD card reader and PD charging.', 39.00, 'SAR', 80, NULL, true, now()),
  (gen_random_uuid(), 'SKU-MONITOR-001', '27-inch Monitor', '27-inch QHD IPS monitor, 75 Hz, HDMI and DisplayPort.', 279.00, 'SAR', 15, NULL, true, now()),
  (gen_random_uuid(), 'SKU-STAND-001', 'Laptop Stand', 'Adjustable aluminium laptop stand.', 34.90, 'SAR', 60, NULL, true, now())
ON CONFLICT ("sku") DO NOTHING;
