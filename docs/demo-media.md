# Temporary Demo Media Assets (Dev Reference Only)

> [!CAUTION]
> **INTERNAL DEMO / PREVIEW USE ONLY.**  
> These external URLs were provided by the Founder purely for local/staging demo visualization while real kitchen photography is pending. **Do NOT ship these third-party URLs to public commercial production** — replace every one with owned GetBeastfied photography (uploaded to Supabase Storage or `public/images/`) before launch.

## 1. Hero & Banner Candidates (Wide / High-Res)

- **Hero Slide (`1920×1500`):**  
  `https://www.proteinhouse.com/wp-content/uploads/2026/11/FRONT-SLIDE_asset_1920x1500_004.jpg`
- **Store Header Banner (`2000×720`):**  
  `https://img.cdn4dd.com/cdn-cgi/image/fit=cover,width=2000,height=720,format=auto,quality=70/https://doordash-static.s3.amazonaws.com/media/store/header/95cfbeba-3a49-423d-931d-d40598b7b469.jpg`
- **Wide Strip Banners (`1200×228`):**
  - `https://img.cdn4dd.com/p/fit=cover,width=1200,height=228,format=auto,quality=50/media/photosV2/2109b0dc-9141-4f21-8484-745bb4031c8c-retina-large.jpg`
  - `https://img.cdn4dd.com/p/fit=cover,width=1200,height=228,format=auto,quality=50/media/photosV2/86289c9e-fe21-4125-8f9d-d3ae6013c3d7-retina-large.jpg`
  - `https://img.cdn4dd.com/p/fit=cover,width=1200,height=228,format=auto,quality=50/media/photosV2/1b7412f2-ad98-4339-9eab-0cf8ef8d1887-retina-large.jpg`

## 2. Meal Prep Vertical Cards (`400×600`)

- `https://www.proteinhouse.com/wp-content/uploads/2026/12/MEALPREP_asset_400x600_001.png`
- `https://www.proteinhouse.com/wp-content/uploads/2026/12/MEALPREP_asset_400x600_002.png`
- `https://www.proteinhouse.com/wp-content/uploads/2026/12/MEALPREP_asset_400x600_004.png`
- `https://www.proteinhouse.com/wp-content/uploads/2026/12/MEALPREP_asset_400x600_005-1.png`
- `https://www.proteinhouse.com/wp-content/uploads/2026/12/MEALPREP_asset_400x600_006-1.png`
- `https://www.proteinhouse.com/wp-content/uploads/2026/12/MEALPREP_asset_400x600_007-1.png`

## 3. Menu Card & Dish Photos (`menu_items.image_url` Demo Candidates)

- **Square High-Res (`1200×1200`):**
  - `https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=70/media/photosV2/7972e7c6-84ef-49c6-b7d4-98c728784b39-retina-large.jpg`
  - `https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=70/media/photosV2/4b48022a-dd9a-424e-9f75-12abc8b7cfea-retina-large.jpg`
  - `https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=70/media/photosV2/f2d19260-a727-4b0e-a51a-cc14b4a9d6e8-retina-large.jpg` *(also available as `300×300` and `150×150`)*:
    - `https://img.cdn4dd.com/p/fit=cover,width=300,height=300,format=auto,quality=70/media/photosV2/f2d19260-a727-4b0e-a51a-cc14b4a9d6e8-retina-large.jpg`
    - `https://img.cdn4dd.com/p/fit=cover,width=150,height=150,format=auto,quality=70/media/photosV2/f2d19260-a727-4b0e-a51a-cc14b4a9d6e8-retina-large.jpg`
- **Landscape `4:3` Card Photos (`800×600` & `400×300` — matches `aspect-4/3` on `/menu` cards):**
  - Dish A (`800×600`): `https://img.cdn4dd.com/p/fit=cover,width=800,height=600,format=auto,quality=50/media/photosV2/86289c9e-fe21-4125-8f9d-d3ae6013c3d7-retina-large.jpg`
  - Dish A (`400×300`): `https://img.cdn4dd.com/p/fit=cover,width=400,height=300,format=auto,quality=50/media/photosV2/86289c9e-fe21-4125-8f9d-d3ae6013c3d7-retina-large.jpg`
  - Dish B (`800×600`): `https://img.cdn4dd.com/p/fit=cover,width=800,height=600,format=auto,quality=50/media/photosV2/1b7412f2-ad98-4339-9eab-0cf8ef8d1887-retina-large.jpg`
  - Dish B (`400×300`): `https://img.cdn4dd.com/p/fit=cover,width=400,height=300,format=auto,quality=50/media/photosV2/1b7412f2-ad98-4339-9eab-0cf8ef8d1887-retina-large.jpg`

## 4. Dev Notes
- Verify all chosen URLs satisfy `menu_items.image_url LIKE 'https://%'` constraint in Postgres (`20261206054800_*.sql`).
- Keep temporary demo photos clearly flagged in `docs/reference/menu-review.md` / `/admin` until replaced with real GetBeastfied Kitchen photos.
