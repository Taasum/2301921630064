# Stage 1

## Priority Logic

Placement > Result > Event

Within the same notification type,
notifications are sorted by latest timestamp.

## Algorithm

1. Fetch notifications
2. Assign priority
3. Sort by priority
4. Sort by timestamp
5. Display top 10
6. Refresh periodically

## Scalability

The application polls the API every 5 seconds to retrieve new notifications. After each fetch, notifications are merged, sorted again, and only the top 10 are displayed.

