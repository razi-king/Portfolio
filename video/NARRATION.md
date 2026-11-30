# Narration script

Read it at a relaxed pace. Each line starts at the timestamp shown and should be finished before the next one.
The **[to camera]** lines are the fourth-wall breaks: say them warmer, as an aside.

| Time | Line |
|---|---|
| 0:01 | **[to camera]** Hi, I'm Razi. I build the Go services that sell airline seats. |
| 0:05 | **[to camera]** Come along from Mumbai to Dubai to Palm Jumeirah. I'll show you the code behind every tap. |
| 0:10 | I search a return trip. My Go service splits it into two one-way legs and asks every supplier at once. |
| 0:15 | Each call is its own goroutine, so the search takes as long as the slowest call, not the sum of all of them. |
| 0:20 | Every goroutine runs inside my safeGo wrapper. A supplier panics? Recovered, alerted, and the search still returns. |
| 0:25 | Outbound and return fares are paired through a hashmap: O of n plus m instead of nested loops. I benchmarked both. |
| 0:30 | Fares change by the minute, so before booking, the app re-checks the price with the supplier… |
| 0:35 | **[to camera]** Pause. This screen was a real production bug I fixed: bookings kept the old fare after the price changed. |
| 0:40 | **[to camera]** Root cause: app logic, a SQL query and a SQL function. Now nothing is saved until the supplier confirms the fare. |
| 0:45 | Accept, hold, confirm, ticket. I integrated TripJack's full booking flow into a live engine: |
| 0:49 | search, branded fares, price validation, ancillaries, hold-then-confirm and ticket issuance, all in Go. |
| 0:54 | Akasa Air was another one: I fixed its integration defects and drove it through QA to production sign-off. |
| 0:58 | I also keep FlyArystan, SalamAir and ASL Airlines running in production: mapping, booking-flow and SQL fixes. |
| 1:04 | Dubai. Next, a ride to Palm Jumeirah, booked in the same app. |
| 1:10 | This is a transfer booking engine I helped build from scratch, on Amadeus Transfer Quick Connect: |
| 1:15 | search, revalidation, pre-booking, add-ons and confirmation, plus booking-management APIs and PostgreSQL tables. |
| 1:20 | Honest status: it's validated in the supplier's test environment and waiting on their go-live. |
| 1:26 | Twenty-five minutes to the Palm… |
| 1:28 | **[to camera]** Oh, and the price of this ride? It comes from configurable commission rules I built. |
| 1:32 | **[to camera]** I fixed commission, DealCode and markup bugs in flight pricing too. Money logic has to add up. |
| 1:36 | Palm Jumeirah. One trip: two legs searched in parallel, one fare re-checked, one ticket, one transfer. |
| 1:41 | Every step of it runs on Go code I've written. |
| 1:46 | I'm Razi Ahmed, a Go backend engineer in travel tech. If you're hiring, let's talk. The link's on screen. |
