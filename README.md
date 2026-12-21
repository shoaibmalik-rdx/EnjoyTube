# 🎬 EnjoyTube
> A YouTube-inspired video streaming Platform built with React.js, featuring dynamic video browsing and video playback.

EnjoyTube is a frontend-focused video streaming Platform inspired by the core experience of YouTube.

I am developing this project to improve my React.js skills, gain hands-on experience, and explore how real-world web applications are built. My main goal is to practice React concepts and implement different functionalities to make the application more interactive and user-friendly.

---

## 🎯 Why I Built StreamTube
- While building projects, it's very easy to focus only on making the UI look good.
- I wanted this project to focus more on what happens behind the UI.
- For example:
- How does a search suggestion system work?
- How can repeated search requests be avoided?
- How can API results be cached?
- How can infinite scrolling be implemented?
- How should video details and channel details be fetched?
- How can comments be loaded progressively?
- How should global state be managed?
- How should a page behave while API data is still loading?
- Those questions became the real project.

---

## ✨ Core Features

- **Header:** Search input with interactive search functionality.
- **Sidebar:** Sidebar layout for the video browsing interface.
- **Video Fetching:** Fetching video data dynamically using YouTube Data API.
- **Video Container:** Displaying fetched videos in an organized layout.
- **Reusable Video Cards:** Reusable React components for displaying video thumbnails and information.
- **Watch Page:** Dedicated page for viewing selected videos.
- **Search Result Page:** Search Result Page implement with search api.
- **Comment** Video Comment Section Logic.
- **Infinite Scrolling** Implement Infinite Scrolling in Home Page Videos and Comments.
- **Search Functionality:** Interactive search with suggestions and dynamic search results.

---

## 🔍 Search Functionality

When the user starts typing in the search box, EnjoyTube fetches search suggestions dynamically.

The search system includes:

- Debounced API requests.
- Search suggestion caching.
- Redux-based cache management.
- Dynamic search suggestions.
- Clear search functionality.
- Click-outside detection
- URL-based search results

### 🔄 Search Flow

```text
User types in search box
          ↓
Input stored in Redux
          ↓
      Debouncing
          ↓
   Check Redux Cache
          ↓
      Cache found?
       /       \
     Yes        No
      ↓          ↓
  Use Cache   API Request
      ↓          ↓
      ↓      Store in Cache
       \        /
        ↓      ↓
    Display Suggestions
          ↓
    User selects query
          ↓
    Display Search Results
```

---

## ☁️ Search Result Caching

EnjoyTube uses Redux to store previously fetched search suggestions in a dedicated Redux slice.

Whenever a user enters a search query, the application first checks whether the suggestions for that query are already available in the Redux cache.

### Cache Structure


```js
searchSlice
     ↓
{
    "react": [...],
    "javascript": [...],
    "redux": [...]
}
```

### How Caching Works

- When a new query is entered, the application checks the Redux cache.
- If cached suggestions are available, they are reused.
- If the query is not available in the cache, an API request is made.
- The fetched suggestions are stored in Redux for future use.
- Repeated searches can reuse previously cached suggestions.

**Why is caching important?**

When the same query is entered again, the application doesn't need to make another API request if the cached data is available.

This helps reduce unnecessary network requests and makes repeated searches faster.

---

## 🧰 Tech Stack

- React
- JavaScript
- React Router DOM
- Tailwind CSS
- Tailwind CSS
- Redux Toolkit
- React Redux