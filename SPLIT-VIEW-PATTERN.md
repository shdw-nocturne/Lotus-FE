# Indeed-Style Split View Pattern

This document explains the master-detail split view implementation for job listings.

## 📐 Layout Structure

```
┌─────────────────────────────────────────┐
│           Header (Sticky)               │
├──────────────┬──────────────────────────┤
│              │                          │
│  Job List    │    Job Details          │
│  (Left)      │    (Right)              │
│              │                          │
│  - Scrollable│    - Scrollable         │
│  - 400px     │    - Fills remaining    │
│              │                          │
└──────────────┴──────────────────────────┘
```

## 🗂️ Folder Structure

```
features/jobs/
├── components/
│   └── job-listing/
│       ├── index.ts              # Barrel export
│       ├── job-list-item.tsx     # Left side item
│       └── job-detail.tsx        # Right side detail
├── data/
│   └── mock-jobs.ts              # Sample data
├── types/
│   └── job.ts                    # TypeScript types
└── pages/
    └── jobs.tsx                  # Main page with split layout
```

## 🎯 Key Components

### 1. JobListItem (Left Side)
**File:** `job-list-item.tsx`

```typescript
interface JobListItemProps {
  job: Job;
  isSelected: boolean;  // Highlight selected item
  onClick: () => void;   // Handle selection
}
```

**Features:**
- Shows job summary (title, company, location, salary)
- Highlights when selected (`isSelected` prop)
- Hover effect for better UX
- Click to select

### 2. JobDetail (Right Side)
**File:** `job-detail.tsx`

```typescript
interface JobDetailProps {
  job: Job | null;  // Null when nothing selected
}
```

**Features:**
- Full job information
- Apply button
- Organized sections (description, requirements, responsibilities)
- Empty state when no job selected

### 3. Jobs Page (Main Container)
**File:** `jobs.tsx`

**State Management:**
```typescript
const [selectedJob, setSelectedJob] = useState<Job | null>(mockJobs[0]);
```

**Layout:**
```typescript
<div className="grid lg:grid-cols-[400px,1fr]">
  {/* Left: Job List */}
  {/* Right: Job Detail */}
</div>
```

## 💡 How It Works

### Selection Flow:
```
1. User clicks job in left list
   ↓
2. `onClick` fires → `setSelectedJob(job)`
   ↓
3. JobListItem receives `isSelected={true}` → highlighted
   ↓
4. JobDetail receives new job → displays details
```

### Visual Feedback:
```typescript
// In JobListItem
className={cn(
  "cursor-pointer hover:border-primary",
  isSelected && "border-primary bg-primary/5"  // ← Highlight
)}
```

## 📱 Responsive Behavior

### Desktop (≥1024px):
- Split view: 400px list + flexible detail panel
- Both panels visible simultaneously

### Mobile (<1024px):
- List view only shown
- Detail panel hidden (`hidden lg:block`)
- TODO: Add modal or full-screen view for details

## 🎨 Styling Details

### Grid Layout:
```typescript
// 400px fixed left column, remaining space for right
grid lg:grid-cols-[400px,1fr]
```

### Height Management:
```typescript
// Full viewport height minus header
h-[calc(100vh-4rem)]
```

### Overflow:
```typescript
// Left: scrollable list
overflow-y-auto

// Right: scrollable details
overflow-y-auto
```

### Visual Separation:
```typescript
// Left panel background
bg-muted/30

// Border between panels
border-r
```

## 🔧 Customization Options

### Adjust Left Panel Width:
```typescript
// Change 400px to your preferred width
grid lg:grid-cols-[500px,1fr]  // Wider
grid lg:grid-cols-[300px,1fr]  // Narrower
```

### Add Search/Filters:
```typescript
<div className="mb-4 space-y-3">
  <Input placeholder="Search jobs..." />
  <Select>...</Select>  // Filters
</div>
```

### Add Pagination:
```typescript
<div className="mt-4">
  <Button variant="outline">Load More</Button>
</div>
```

## 🚀 Enhancement Ideas

### 1. URL-based Selection
```typescript
// Use URL params to persist selection
const [searchParams, setSearchParams] = useSearchParams();
const jobId = searchParams.get('job');
```

### 2. Keyboard Navigation
```typescript
// Arrow keys to navigate list
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') selectNextJob();
    if (e.key === 'ArrowUp') selectPrevJob();
  };
  window.addEventListener('keydown', handleKeyDown);
}, []);
```

### 3. Mobile Modal
```typescript
// Show detail in dialog on mobile
<Dialog open={!!selectedJob && isMobile}>
  <JobDetail job={selectedJob} />
</Dialog>
```

### 4. Save/Bookmark
```typescript
// Add to saved jobs
const [savedJobs, setSavedJobs] = useState<string[]>([]);
```

## 📊 Performance Tips

### 1. Virtualization (for large lists)
```typescript
import { useVirtualizer } from '@tanstack/react-virtual';
```

### 2. Memoization
```typescript
const jobList = useMemo(() =>
  jobs.filter(...), [jobs, filters]
);
```

### 3. Lazy Loading
```typescript
const { data, fetchNextPage } = useInfiniteQuery(...);
```

## ✅ Best Practices

1. **Always default to first item** - Better UX than empty detail panel
2. **Keyboard accessible** - Tab navigation, Enter to select
3. **Loading states** - Show skeletons while fetching
4. **Error handling** - Graceful fallbacks
5. **Responsive** - Mobile-first approach

## 🎓 Real-World Examples

This pattern is used by:
- **Indeed** - Job listings
- **LinkedIn** - Job search
- **Gmail** - Email list/detail
- **Airbnb** - Property listings
- **Spotify** - Playlist/tracks

## 📝 Summary

The split view pattern provides:
- ✅ Efficient browsing (no page reloads)
- ✅ Context preservation (keep your place in list)
- ✅ Fast comparison (switch between jobs quickly)
- ✅ Professional UX (industry standard)

Perfect for any master-detail interface!
