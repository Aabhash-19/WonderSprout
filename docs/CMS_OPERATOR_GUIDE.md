# WonderSprout CMS Operator Guide

This guide explains how WonderSprout staff (Editors and Admins) update routine website facts through Sanity Studio (`/studio`) without changing any application code.

## Accessing Sanity Studio

1. Ensure `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` are configured in your deployment environment.
2. Navigate to `/studio` on your staging or production site and sign in with your individual Sanity author account (do not share accounts across staff).
3. Use the **Admin** role for managing studio users and site settings; use the **Editor** role for routine content updates.

## Common Editorial Tasks

### 1. Update Session Timings or Availability
1. Open **Session Slot** in the Studio sidebar.
2. Select a time window (for example `9:30 AM - 11:30 AM`).
3. Update:
   - **Confirmed Operating Days** (e.g., Monday to Friday or specific days)
   - **Eligible Programmes** (link the appropriate age-band documents)
   - **Availability Status** (`Available`, `Limited`, `Waitlist`, `Pending Confirmation`, or `Not Currently Offered`) and **Display Status Label**
   - **Effective From / Effective Until** dates if seasonal or temporary
4. Click **Publish**.

### 2. Replace a Facility Visualisation with Real Studio Photography
1. Open **Facility Space** and choose the room (e.g., `Sensory Exploration Room`).
2. Upload the approved photograph to **Space Image** and write descriptive **Contextual Alt Text**.
3. Change **Asset Type** from `Design Render / Visualisation` to `Real Studio Photo`.
4. Update **Caption / Visualisation Label** (e.g., `"WonderSprout Jamnagar Studio"`).
5. Clear or update **Optional Disclaimer / Caution Note** if applicable, and click **Publish**.

### 3. Add or Archive Parent Workshops & Events
1. Open **Parent Session / Event** and click **Create** (or select an existing notice).
2. Enter **Title**, **Slug**, **Start Date & Time**, **End Date & Time**, **Intended Audience**, **Summary**, and **Status**.
3. Events with an **End Date & Time** in the past or **Status** set to `Archived` are automatically omitted from `/for-parents`.

### 4. Publish or Unpublish a Parent Testimonial
1. Open **Parent Testimonial**.
2. A testimonial will **only** appear publicly if:
   - **Written Parent Attribution Permission Verified** is enabled (`true`), AND
   - **Publication Status** is set to `published`.
3. To remove a testimonial immediately, switch **Publication Status** to `draft` or unpublish the document.

### 5. Confirm Contact Channels & Studio Address
1. Open **Site Settings & Contacts** (singleton at the top of the sidebar).
2. Enter verified **Studio Phone**, **Verified WhatsApp Business Number**, **Verified Studio Email**, **Verified Google Maps URL**, and **Verified Social Links**.
3. Once the final postal wording and pin are confirmed, update **Studio Address** and toggle **Final Address Confirmed by Owner** to on.
4. Click **Publish**.
