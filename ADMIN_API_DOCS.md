# Backend API - Admin Features

## Place Management

### Create Place
**Endpoint:** `POST /api/places`  
**Auth:** Admin only  
**Description:** Create a new place/location

**Request Body:**
```json
{
  "name": "Durbar Hall",
  "description": "The magnificent ceremonial hall...",
  "imageUrl": "https://example.com/image.jpg",
  "coordinates": {
    "x": 100,
    "y": 200
  },
  "peakHours": {
    "weekday": [10, 11, 14, 15, 16],
    "weekend": [10, 11, 12, 13, 14, 15, 16, 17]
  },
  "isActive": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Place created successfully",
  "data": {
    "_id": "place_id",
    "name": "Durbar Hall",
    "description": "The magnificent ceremonial hall...",
    "imageUrl": "https://example.com/image.jpg",
    "coordinates": { "x": 100, "y": 200 },
    "isActive": true
  }
}
```

### Update Place
**Endpoint:** `PUT /api/places/:id`  
**Auth:** Admin only  
**Description:** Update an existing place

**Request Body:**
```json
{
  "name": "Updated Name",
  "description": "Updated description...",
  "coordinates": {
    "x": 150,
    "y": 250
  },
  "isActive": false
}
```

**Response:**
```json
{
  "success": true,
  "message": "Place updated successfully",
  "data": {
    "_id": "place_id",
    "name": "Updated Name",
    ...
  }
}
```

### Delete Place
**Endpoint:** `DELETE /api/places/:id`  
**Auth:** Admin only  
**Description:** Delete a place (also deletes associated content)

**Response:**
```json
{
  "success": true,
  "message": "Place deleted successfully"
}
```

---

## Content Management

### Create Content
**Endpoint:** `POST /api/content`  
**Auth:** Admin only  
**Description:** Create new content for a place

**Request Body:**
```json
{
  "placeId": "place_id_here",
  "style": "casual",
  "title": "Welcome to Durbar Hall",
  "text": "This magnificent hall was used for royal ceremonies...",
  "audioUrl": "https://example.com/audio.mp3",
  "readingTime": 90
}
```

**Response:**
```json
{
  "success": true,
  "message": "Content created successfully",
  "data": {
    "_id": "content_id",
    "placeId": "place_id",
    "style": "casual",
    "title": "Welcome to Durbar Hall",
    "text": "This magnificent hall...",
    "readingTime": 90
  }
}
```

### Update Content Text
**Endpoint:** `PUT /api/content/:id`  
**Auth:** Admin only  
**Description:** Update text content for a place (title, text, readingTime)

**Request Body:**
```json
{
  "title": "Updated Title",
  "text": "Updated content text...",
  "readingTime": 120
}
```

**Response:**
```json
{
  "success": true,
  "message": "Content updated successfully",
  "data": {
    "_id": "content_id",
    "placeId": "place_id",
    "style": "casual",
    "title": "Updated Title",
    "text": "Updated content text...",
    "readingTime": 120
  }
}
```

### Delete Content
**Endpoint:** `DELETE /api/content/:id`  
**Auth:** Admin only  
**Description:** Delete content

**Response:**
```json
{
  "success": true,
  "message": "Content deleted successfully"
}
```

---

## Photo Management

### Upload Photo
**Endpoint:** `POST /api/photos/:id/photos`  
**Auth:** Admin only  
**Description:** Upload a new photo for a place

**Form Data:**
- `photo`: Image file (JPEG, PNG, GIF, WebP - max 5MB)
- `caption`: Optional caption text

**Response:**
```json
{
  "success": true,
  "message": "Photo uploaded successfully",
  "data": {
    "_id": "photo_id",
    "url": "/uploads/places/place-1234567890.jpg",
    "caption": "Beautiful view",
    "uploadedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get All Photos
**Endpoint:** `GET /api/photos/:id/photos`  
**Auth:** Admin only  
**Description:** Get all photos for a place

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "photo_id",
      "url": "/uploads/places/place-1234567890.jpg",
      "caption": "Beautiful view",
      "uploadedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Update Photo Caption
**Endpoint:** `PUT /api/photos/:id/photos/:photoId`  
**Auth:** Admin only  
**Description:** Update caption for a photo

**Request Body:**
```json
{
  "caption": "Updated caption"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Photo updated successfully",
  "data": {
    "_id": "photo_id",
    "url": "/uploads/places/place-1234567890.jpg",
    "caption": "Updated caption",
    "uploadedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Delete Photo
**Endpoint:** `DELETE /api/photos/:id/photos/:photoId`  
**Auth:** Admin only  
**Description:** Delete a photo (removes file and database entry)

**Response:**
```json
{
  "success": true,
  "message": "Photo deleted successfully"
}
```

---

## Testing with Postman/cURL

### 1. Login as Admin
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@mysorepalace.com","password":"admin123"}'
```

Save the `token` from response.

### 2. Update Content
```bash
curl -X PUT http://localhost:5000/api/content/CONTENT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"New Title","text":"New content text"}'
```

### 3. Upload Photo
```bash
curl -X POST http://localhost:5000/api/photos/PLACE_ID/photos \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "photo=@/path/to/image.jpg" \
  -F "caption=Beautiful palace view"
```

### 4. Get Photos
```bash
curl -X GET http://localhost:5000/api/photos/PLACE_ID/photos \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 5. Delete Photo
```bash
curl -X DELETE http://localhost:5000/api/photos/PLACE_ID/photos/PHOTO_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Database Schema Updates

### Place Model
Added `photos` array:
```javascript
photos: [{
  url: String,              // Path to uploaded image
  caption: String,          // Optional caption
  uploadedAt: Date         // Upload timestamp
}]
```

---

## File Storage
- Uploaded photos stored in: `backend/uploads/places/`
- Accessible via: `http://localhost:5000/uploads/places/filename.jpg`
- Automatic file cleanup on photo deletion

---

## Security
- All routes protected with JWT authentication
- Admin role required for all operations
- File type validation (images only)
- File size limit: 5MB
- Automatic cleanup of orphaned files
