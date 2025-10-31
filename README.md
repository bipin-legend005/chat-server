# Chat Server with WebSocket

A real-time chat server using WebSocket, Express, and MongoDB.

## Environment Variables

Create a `.env` file with:
```
MONGODB_URI=your_mongodb_connection_string
PORT=4000
```

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm install
npm start
```

## Deploying to Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Add environment variables in Vercel:
   - Go to your project settings
   - Add MONGODB_URI with your MongoDB connection string