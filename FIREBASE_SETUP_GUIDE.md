# Firebase Authentication & Database Security Setup (FEA Uttarakhand)

Your Admin Portal (`admin.html`), Notice Board (`notices.html` / `notices.js`), and Member Audit (`script.js`) use **Firebase Authentication** with short, easy-to-type Admin IDs and zero hardcoded passwords.

## Step 1: Enable Email/Password Sign-In
1. Open [Firebase Console](https://console.firebase.google.com/) and select project **`fea-voting2026`**.
2. Go to **Build -> Authentication -> Sign-in method**.
3. Enable **Email/Password** and click **Save**.

## Step 2: Create Your 6 Short Admin Accounts
Go to **Authentication -> Users -> Add user** and create these 6 accounts with your private passwords:
1. `bod@fea.in` — **Board of Directors (BOD)** (type `bod` to log in — full access across all wings)
2. `cc@fea.in` — **Core Committee** (type `cc` to log in — full access across all wings)
3. `ed@fea.in` — **Editorial Directorate** (type `ed` to log in)
4. `gd@fea.in` — **Creative Directorate** (type `gd` to log in)
5. `sd@fea.in` — **Audio & Sound Directorate** (type `sd` to log in)
6. `vx@fea.in` — **VFX, CGI & Motion Directorate** (type `vx` to log in)

## Step 3: Realtime Database Rules
Go to **Build -> Realtime Database -> Rules**, paste the following JSON, and click **Publish**:

```json
{
  "rules": {
    "fea_2026_cat_votes": {
      ".read": true,
      ".write": true
    },
    "fea_2026_verified_members": {
      ".read": true,
      ".write": "auth != null"
    },
    "fea_2026_notices": {
      ".read": true,
      ".write": "auth != null"
    }
  }
}
```
