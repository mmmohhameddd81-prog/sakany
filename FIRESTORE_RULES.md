# Recommended Cloud Firestore Security Rules — SAKANY

These rules are **recommendations only**. They are not deployed automatically by this project.
Review them against your existing rules, save a copy of your current rules first, then paste
them into **Firebase Console → Firestore Database → Rules → Publish**.

```text
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    function isSignedIn() {
      return request.auth != null;
    }

    function isOwner(userId) {
      return isSignedIn() && request.auth.uid == userId;
    }

    // Public catalogue: anyone may read listings, nobody may write from the client.
    // Add/edit listings through the Firebase Console or a trusted Admin SDK backend.
    match /properties/{propertyId} {
      allow read: if true;
      allow create, update, delete: if false;
    }

    // Profile documents use the Auth UID as their ID.
    match /users/{userId} {
      allow read: if isOwner(userId);
      allow create: if isOwner(userId)
        && request.resource.data.keys().hasOnly(['fullName', 'email', 'createdAt'])
        && request.resource.data.fullName is string
        && request.resource.data.email is string;
      allow update: if isOwner(userId)
        && request.resource.data.keys().hasOnly(['fullName', 'email', 'createdAt'])
        && request.resource.data.email == resource.data.email;
      allow delete: if false;
    }

    // Favorites: favorites/{uid}/items/{propertyId}
    match /favorites/{userId}/items/{itemId} {
      allow read: if isOwner(userId);
      allow create: if isOwner(userId)
        && request.resource.data.propertyId == itemId;
      allow delete: if isOwner(userId);
      allow update: if false;
    }

    // Inquiries: only the signed-in sender can read their own inquiries.
    match /inquiries/{inquiryId} {
      allow read: if isSignedIn() && resource.data.userId == request.auth.uid;
      allow create: if isSignedIn()
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.keys().hasAll(['userId', 'propertyId', 'message', 'status', 'createdAt'])
        && request.resource.data.message is string
        && request.resource.data.message.size() <= 2000
        && request.resource.data.status == 'new';
      allow update, delete: if false;
    }

    // Contact form messages from signed-in users.
    match /messages/{messageId} {
      allow read: if isSignedIn() && resource.data.userId == request.auth.uid;
      allow create: if isSignedIn()
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.message is string
        && request.resource.data.message.size() <= 2000;
      allow update, delete: if false;
    }
  }
}
```

## Why these rules

| Collection | Rule | Reason |
|---|---|---|
| `properties` | Public read, no client writes | Users must browse listings; only you should manage them. |
| `users/{uid}` | Owner read/create/update | Users can only touch their own profile; email cannot be changed from the client. |
| `favorites/{uid}/items/{id}` | Owner read/create/delete | Favorites are private and scoped to the signed-in UID. |
| `inquiries` | Authenticated create with matching `userId`, owner read | Prevents anonymous or spoofed inquiries and hides other users' messages. |
| `messages` | Authenticated create with matching `userId` | Contact form cannot be abused by anonymous clients. |

There is deliberately **no** `allow read, write: if true` rule anywhere.

## Applying the rules

1. Open [Firebase Console](https://console.firebase.google.com/) and select `sakany-16384`.
2. Go to **Firestore Database → Rules**.
3. Save/export your current rules as a backup.
4. Paste the rules above and click **Publish**.
5. In **Rules Playground**, verify:
   - unauthenticated `get` on `properties/{id}` → allowed;
   - unauthenticated `get` on `users/anyUid` → denied;
   - signed-in user writing `favorites/theirUid/items/propertyId` → allowed;
   - signed-in user writing `favorites/someoneElseUid/items/propertyId` → denied;
   - signed-in user creating an inquiry with someone else's `userId` → denied.

## Data shape used by the app

- `properties/{id}` — `title`, `description`, `city`, `address`, `price`, `type`, `bedrooms`,
  `bathrooms`, `furnished`, `available`, `images`, `amenities`, `createdAt`.
  Optional Arabic variants: `titleAr`, `descriptionAr`, `cityAr`, `addressAr`, `amenitiesAr`.
  Missing fields are handled gracefully in the UI.
- `users/{uid}` — `fullName`, `email`, `createdAt`. Passwords are never stored here.
- `favorites/{uid}/items/{propertyId}` — `propertyId`, `createdAt`.
- `inquiries/{id}` — `userId`, `propertyId`, `propertyTitle`, `name`, `email`, `phone`,
  `message`, `status`, `createdAt`.
- `messages/{id}` — `userId`, `name`, `email`, `subject`, `message`, `status`, `createdAt`.
