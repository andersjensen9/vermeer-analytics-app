# Databricks Apps Deployment Guide
## Vermeer Fleet Analytics

This guide walks you through deploying the Vermeer Analytics application as a Databricks App.

## Prerequisites

1. **Databricks Workspace**: Access to a Databricks workspace (not Standard tier)
2. **Databricks CLI**: Install the CLI tool
3. **Built Frontend**: Frontend must be built before deployment

## Quick Start

### 1. Install Databricks CLI

```bash
pip install databricks-cli
```

### 2. Configure Authentication

```bash
databricks configure --token
```

You'll be prompted for:
- **Host**: Your Databricks workspace URL (e.g., `https://your-workspace.cloud.databricks.com`)
- **Token**: Personal access token from User Settings → Access Tokens

### 3. Build the Frontend

Before deploying, ensure the frontend is built:

```bash
cd frontend
npm install
npm run build
cd ..
```

This creates the production build in `backend/static/`.

### 4. Deploy the App

From the project root directory:

```bash
databricks apps deploy vermeer-analytics .
```

The CLI will:
- Package your application
- Upload it to Databricks
- Start the app on serverless compute
- Provide you with the app URL

### 5. Access Your App

Once deployed, access at:
```
https://<your-workspace>.cloud.databricks.com/apps/vermeer-analytics
```

## Configuration

### Compute Resources

Edit `app.yml` to adjust compute size:

```yaml
resources:
  size: "small"   # 1 CPU, 2GB RAM - for testing
  # size: "medium"  # 2 CPU, 4GB RAM - recommended
  # size: "large"   # 4 CPU, 8GB RAM - for high traffic
```

### Connect to Databricks Data Sources

To query real fleet data from Unity Catalog, uncomment and configure in `app.yml`:

```yaml
databricks:
  warehouse_id: "your-warehouse-id"
```

Then update your Python routes to use Databricks SQL:

```python
from databricks import sql
import os

def query_fleet_data():
    with sql.connect(
        server_hostname=os.getenv("DATABRICKS_SERVER_HOSTNAME"),
        http_path=os.getenv("DATABRICKS_HTTP_PATH"),
        access_token=os.getenv("DATABRICKS_TOKEN")
    ) as connection:
        with connection.cursor() as cursor:
            cursor.execute("""
                SELECT * FROM catalog.schema.telematics_data
                WHERE date >= current_date() - INTERVAL 30 DAYS
            """)
            return cursor.fetchall()
```

## Managing Your App

### View App Status

```bash
databricks apps list
```

### View App Logs

```bash
databricks apps logs vermeer-analytics
```

### Update the App

After making changes, rebuild frontend and redeploy:

```bash
cd frontend && npm run build && cd ..
databricks apps deploy vermeer-analytics .
```

### Stop the App

```bash
databricks apps stop vermeer-analytics
```

### Delete the App

```bash
databricks apps delete vermeer-analytics
```

## Permissions

### Share with Your Organization

To make the app available to all users in your Databricks account:

```bash
databricks apps permissions vermeer-analytics --share-with-org
```

### Grant Specific Users Access

```bash
databricks apps permissions vermeer-analytics \
  --grant user@company.com:CAN_MANAGE
```

## Monitoring & Troubleshooting

### Check Application Health

Visit: `https://<workspace>/apps/vermeer-analytics/api/hello`

Should return:
```json
{
  "message": "Vermeer Analytics API is running",
  "status": "healthy"
}
```

### View Logs

Logs are available during runtime:
```bash
databricks apps logs vermeer-analytics --follow
```

**Note**: Logs are deleted when the app compute is terminated.

### Common Issues

#### 1. File Too Large Error
**Error**: "File exceeds 10 MB limit"
**Solution**: Check `.databricksignore` to ensure you're not including `node_modules/` or other large directories.

#### 2. Frontend Not Loading
**Error**: Blank page or 404 errors
**Solution**: Ensure `npm run build` completed successfully and `backend/static/` contains `index.html` and `assets/`.

#### 3. Port Already in Use
**Error**: Port 8080 conflicts
**Solution**: The app runs on Databricks serverless compute, so local port conflicts don't apply. Make sure your `app.yml` specifies port 8080.

## Architecture

Your Vermeer Analytics app uses a **hybrid architecture**:

- **Backend**: Python FastAPI serving REST API endpoints
- **Frontend**: React SPA built with Vite (pre-built static files)
- **Deployment**: Single Python command serves both API and static frontend

The `run_app.py` file:
1. Starts FastAPI on port 8080
2. Mounts static files from `backend/static/`
3. Serves `index.html` for all frontend routes (SPA routing)

## Cost & Performance

**Billing**: Databricks Apps are billed per hour of compute time while running.

**Compute Sizes**:
- **Small**: ~$0.10/hour (testing/low traffic)
- **Medium**: ~$0.20/hour (production/moderate traffic)
- **Large**: ~$0.40/hour (high traffic/data-intensive)

*(Prices vary by cloud provider and region)*

## Security

✅ **Authentication**: Only authenticated Databricks users can access  
✅ **Authorization**: Inherits Unity Catalog permissions for data access  
✅ **Encryption**: Data encrypted at rest and in transit  
✅ **Isolation**: Serverless compute provides network segmentation  
✅ **OAuth**: Integrated with Databricks OAuth

❌ **No Public Access**: Apps cannot be accessed by unauthenticated users

## Next Steps

1. **Connect Real Data**: Integrate with Unity Catalog tables for live fleet data
2. **Add AI Models**: Connect to Model Serving endpoints for predictive analytics
3. **Customize Workflows**: Integrate with Lakeflow for automation
4. **Scale Up**: Adjust compute size based on usage patterns

## Support

- **Documentation**: https://docs.databricks.com/aws/en/dev-tools/databricks-apps
- **Databricks CLI**: `databricks apps --help`
- **Community**: Databricks Community Forums

---

**Built for Vermeer Corporation's Fleet Management and Telematics Operations**

