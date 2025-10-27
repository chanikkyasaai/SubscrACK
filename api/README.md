# SubscrACK Azure Functions API

This Azure Functions API provides endpoints for managing subscriptions using the V4 programming model.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Azure Functions Core Tools (if not already installed):
   - For Windows: `npm install -g azure-functions-core-tools@4 --unsafe-perm true`
   - Or download from: https://aka.ms/azfunc-install-v4

3. Run locally:
   ```bash
   func start
   ```

## Functions

### subscriptions
- **Trigger**: HTTP GET
- **Programming Model**: V4
- **Auth Level**: Anonymous
- **URL**: `http://localhost:7071/api/subscriptions`
- **Description**: Returns a list of mock subscription data
- **Response**: JSON object with `data` array containing subscription objects

**Example Response:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Netflix Premium",
      "cost": 19.99,
      "renewalDate": "2025-11-05",
      "isActive": true,
      "category": "Entertainment"
    }
  ]
}
```

## Project Structure

```
api/
├── host.json              # Host configuration
├── local.settings.json    # Local settings (not committed)
├── package.json          # Node.js dependencies
├── src/
│   ├── index.mjs         # Main entry point
│   └── functions/
│       └── subscriptions.mjs  # Subscriptions function
```

## Deployment

To deploy to Azure:
```bash
func azure functionapp publish <your-function-app-name>
```
