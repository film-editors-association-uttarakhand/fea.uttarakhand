# Firebase Authentication & Database Security Setup (FEA Uttarakhand)

Your Notice Board (`notices.js`) and Verification Audit (`script.js`) use **Firebase Authentication** with short, easy-to-type Admin IDs and zero hardcoded passwords.

## Step 1: Enable Email/Password Sign-In
1. Open [Firebase Console](https://console.firebase.google.com/) and select project **`fea-voting2026`**.
2. Go to **Build -> Authentication -> Sign-in method**.
3. Enable **Email/Password** and click **Save**.

## Step 2: Create Your 3 Short Admin Accounts
Go to **Authentication -> Users -> Add user** and create these 3 accounts with your private passwords:
1. `cc@fea.in` — Core Committee (admins can just type `cc` to log in)
2. `ed@fea.in` — Editorial Directorate (admins can just type `ed` to log in)
3. `gd@fea.in` — Graphic Designer (admins can just type `gd` to log in)

## Step 3: Realtime Database Rules
Go to **Build -> Realtime Database -> Rules**, paste the following JSON, and click **Publish**:

```json
{
  "rules": {
    "fea_2026_cat_votes": {
      ".read": true,
      ".write": true
    },
    "fea_2026_verifications": {
      ".read": true,
      ".write": true
    },
    "fea_2026_notices": {
      ".read": true,
      ".write": "auth != null"
    }
  }
}
```
