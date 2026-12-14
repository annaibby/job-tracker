# Code0 Activity Log

## Activity 1: Explaining the Mongoose schema validation
- **Asked:** "Explain the validation in server/models/Application.js"
- **Code0 produced:** A field-by-field table of the schema rules: company and role are required and trimmed; status is limited to Applied, Interview, Offer, and Rejected, defaulting to Applied; appliedDate defaults to now; link and notes are optional; timestamps are added automatically.
- **What I checked/changed:** I compared each rule against Application.js and confirmed the 400 "Company is required" response by sending a POST with no company field. I made no code changes.
- **Outcome:** Confirmed that validation comes from the Mongoose schema.

## Activity 2: Reviewing the API routes for error handling
- **Asked:** "Review server/routes/applications.js for error handling gaps"
- **Code0 produced:** A review listing several gaps, including an unescaped search regex, an unvalidated status filter, and DELETE returning only a message. Some of its claims were wrong, such as saying there is no global error handler.
- **What I checked/changed:** I checked each claim against server.js and applications.js. I rejected the incorrect claims and accepted the regex point, then added an escapeRegex helper to the search.
- **Outcome:** Fixed the unescaped search input. Learned to verify AI review claims against the code.

## Activity 3: Explaining useEffect and list refresh in App.jsx
- **Asked:** "Explain what useEffect does in client/src/App.jsx and why loadApps runs again after add, update, and delete."
- **Code0 produced:** useEffect loads the list on mount and whenever statusFilter or search changes. Add, update, and delete call loadApps in their .then() chains because they don't change the filter state.
- **What I checked/changed:** I compared the answer with App.jsx and it matched. I made no code changes.
- **Outcome:** Understood why mutations refetch the list explicitly.