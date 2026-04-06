# Delhi Metro Shortest Path API - Knowledge Base

This document provides a comprehensive guide for developers and AI agents to understand, run, and integrate the Delhi Metro API.

## 🚀 Overview
The Delhi Metro API is a Node.js-based service that calculates the shortest route between two metro stations using **Dijkstra's Algorithm**. It accounts for travel time, interchange penalties, and specific transit station logic (like the Yamuna Bank or Ashok Park Main handlers).

## 🛠️ How to Run Locally

### Prerequisites
- Node.js (v8+ recommended for compatibility, but works on modern versions)
- npm

### Installation
1. Navigate to the project root.
2. Install dependencies for the runner and the core functions:
   ```bash
   npm install
   cd functions && npm install
   cd ..
   ```

### Starting the Server
Run the local server using the provided `run.js` script:
```bash
node run.js
```
The server will start at `http://localhost:3000`.

---

## 📡 API Endpoints

### 1. Get Shortest Route
Calculates the path, time, and interchanges between two stations.

- **Endpoint:** `/route-get`
- **Method:** `GET`
- **Params:**
    - `from`: Source station name (e.g., `Dwarka`)
    - `to`: Destination station name (e.g., `Palam`)
- **Example:** `http://localhost:3000/route-get?from=Dwarka&to=Palam`

#### 📝 Standardizing Station Names
When using this API, always cross-reference station names with the `StationList.txt` file located in the root directory. To ensure a 200 OK response:
1. Strip leading/trailing whitespaces.
2. The API is case-insensitive, but keeping the format from the text file is best practice.
3. Replace any special characters if you encounter them (though the current dataset is quite clean).

#### JSON Response Schema:
```json
{
  "status": 200,
  "line1": ["blue"],
  "line2": ["magenta"],
  "interchange": ["janakpuri west"],
  "lineEnds": ["noida electronic city", "botanical garden"],
  "path": ["dwarka", "dwarka mor", ...],
  "time": 26.18
}
```

### 2. Get Station List by Line
Retrieves all stations for a specific metro line.

- **Endpoint:** `/stations-get`
- **Method:** `GET`
- **Params:**
    - `value`: Line name (e.g., `blue`, `yellow`, `magenta`, `violet`, `red`, `green`, `pink`, `orange`, `aqua`, `grey`, `rapid`)
- **Example:** `http://localhost:3000/stations-get?value=blue`

---

## 🧠 AI Agent Integration Instructions

If you are an AI assistant integrating this API into another codebase, follow these rules:

1. **Station Names:** Station names must match the exact strings in `StationList.txt`. They are case-insensitive in the API (converted to lowercase), but consistently using the official names is recommended.
2. **Pathfinding Logic:** The API handles all graph traversals. Do not attempt to calculate routes manually if you have access to the `/route-get` endpoint.
3. **Error Codes (in JSON status):**
    - `200`: Success.
    - `204`: Same source and destination.
    - `400`: Missing parameters.
    - `4061`: Invalid source station.
    - `4062`: Invalid destination station.
    - `406`: Both stations invalid.
4. **Interchange Penalty:** The system adds a **9-minute penalty** for interchanges to reflect real-world walking and waiting times.

## 📁 Project Structure
- `run.js`: Local Express server wrapper.
- `functions/functions/route.js`: Core logic for Dijkstra's and Graph structure.
- `functions/functions/stations.js`: Logic for station list retrieval.
- `functions/functions/lines/`: Directory containing JSON data for each metro line.
- `StationList.txt`: Master list of all supported stations.
